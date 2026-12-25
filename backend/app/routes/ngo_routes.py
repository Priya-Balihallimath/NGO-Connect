from datetime import datetime, timedelta, timezone
import hashlib
import secrets
import sqlite3
import uuid
from flask import Blueprint, g, jsonify, request
from app.auth_utils import login_required, ngo_permission_required
from app.db import get_db_connection
ngo_bp = Blueprint("ngos", __name__, url_prefix="/api/ngos")
ALLOWED_ORG_TYPES = {"Trust", "Society", "Section 8 Company", "Other"}
REQUIRED_TEXT_FIELDS = [
    "org_name",
    "org_type",
    "registration_number",
    "registered_address",
    "city",
    "state",
    "pin_code",
    "official_email",
    "official_phone",
    "rep_name",
    "rep_designation",
    "rep_email",
    "rep_phone",
    "mission",
    "activity_description",
    "focus_areas",
]
EDITABLE_PROFILE_FIELDS = {
    "registered_address",
    "city",
    "state",
    "pin_code",
    "official_phone",
    "website",
    "mission",
    "vision",
    "focus_areas",
}
MEMBER_PERMISSION_FLAGS = {
    "can_manage_projects",
    "can_view_donations",
    "can_manage_expenses",
    "can_manage_volunteers",
    "can_manage_resources",
    "can_manage_members",
    "is_representative",
}
def _is_valid_email(value):
    """Return True if value looks like a basic email address."""
    return bool(value and "@" in value and "." in value.split("@")[-1])
@ngo_bp.route("/apply", methods=["POST"])
@login_required
def apply_for_ngo():
    """Submit an NGO registration application for Super Admin verification."""
    data = request.get_json(silent=True)
    if not data:
        return jsonify({"error": "Request body must be valid JSON."}), 400
    cleaned = {}
    for field in REQUIRED_TEXT_FIELDS:
        value = str(data.get(field) or "").strip()
        if not value:
            return jsonify({"error": f"{field} is required."}), 400
        cleaned[field] = value
    if cleaned["org_type"] not in ALLOWED_ORG_TYPES:
        return jsonify({
            "error": "org_type must be one of: Trust, Society, Section 8 Company, Other."
        }), 400
    cleaned["official_email"] = cleaned["official_email"].lower()
    cleaned["rep_email"] = cleaned["rep_email"].lower()

    if not _is_valid_email(cleaned["official_email"]) or not _is_valid_email(cleaned["rep_email"]):
        return jsonify({"error": "official_email and rep_email must be valid email addresses."}), 400
    try:
        establishment_year = int(data.get("establishment_year"))
    except (TypeError, ValueError):
        return jsonify({"error": "establishment_year must be a valid integer year."}), 400
    current_year = datetime.now().year
    if establishment_year < 1800 or establishment_year > current_year:
        return jsonify({
            "error": f"establishment_year must be between 1800 and {current_year}."
        }), 400
    website = (data.get("website") or "").strip() or None
    vision = (data.get("vision") or "").strip() or None
    operational_locations = (data.get("operational_locations") or "").strip() or None
    communities_served = (data.get("communities_served") or "").strip() or None
    application_ref_id = f"APP-{uuid.uuid4().hex[:8].upper()}"
    conn = get_db_connection()
    try:
        existing_ngo = conn.execute(
            "SELECT id FROM ngos WHERE registration_number = ?;",
            (cleaned["registration_number"],),
        ).fetchone()
        if existing_ngo:
            return jsonify({"error": "An NGO with this registration_number is already registered."}), 409
        existing_app = conn.execute(
            """
            SELECT id FROM ngo_applications
            WHERE registration_number = ?
              AND status IN ('Pending Review', 'Under Review', 'Additional Information Required');
            """,
            (cleaned["registration_number"],),
        ).fetchone()
        if existing_app:
            return jsonify({"error": "An active application with this registration_number already exists."}), 409
        cursor = conn.execute(
            """
            INSERT INTO ngo_applications (
                application_ref_id, submitted_by_user_id, org_name, org_type,
                establishment_year, registration_number, registered_address,
                city, state, pin_code, official_email, official_phone, website,
                rep_name, rep_designation, rep_email, rep_phone,
                mission, vision, activity_description, focus_areas,
                operational_locations, communities_served, status
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Pending Review');
            """,
            (
                application_ref_id,
                g.current_user["id"],
                cleaned["org_name"],
                cleaned["org_type"],
                establishment_year,
                cleaned["registration_number"],
                cleaned["registered_address"],
                cleaned["city"],
                cleaned["state"],
                cleaned["pin_code"],
                cleaned["official_email"],
                cleaned["official_phone"],
                website,
                cleaned["rep_name"],
                cleaned["rep_designation"],
                cleaned["rep_email"],
                cleaned["rep_phone"],
                cleaned["mission"],
                vision,
                cleaned["activity_description"],
                cleaned["focus_areas"],
                operational_locations,
                communities_served,
            ),
        )
        application_id = cursor.lastrowid
        conn.execute(
            """
            INSERT INTO audit_logs (actor_user_id, action, entity_type, entity_id, details)
            VALUES (?, ?, ?, ?, ?);
            """,
            (
                g.current_user["id"],
                "NGO_APPLICATION_SUBMITTED",
                "ngo_application",
                application_id,
                f"Submitted NGO application {application_ref_id} for {cleaned['org_name']}",
            ),
        )
        conn.commit()
        return jsonify({
            "message": "NGO application submitted successfully and is pending review.",
            "application": {
                "id": application_id,
                "application_ref_id": application_ref_id,
                "org_name": cleaned["org_name"],
                "status": "Pending Review",
            },
        }), 201
    except sqlite3.IntegrityError:
        conn.rollback()
        return jsonify({"error": "Could not submit application due to conflicting data."}), 409
    finally:
        conn.close()
@ngo_bp.route("/application/<int:application_id>", methods=["GET"])
@login_required
def get_application_detail(application_id):
    """View one NGO application (only the applicant or a Super Admin)."""
    conn = get_db_connection()
    try:
        application = conn.execute(
            "SELECT * FROM ngo_applications WHERE id = ?;",
            (application_id,),
        ).fetchone()
        if not application:
            return jsonify({"error": "Application not found."}), 404
        is_owner = application["submitted_by_user_id"] == g.current_user["id"]
        is_super_admin = "super_admin" in g.current_user["roles"]
        if not is_owner and not is_super_admin:
            return jsonify({"error": "Forbidden: you cannot view this application."}), 403
        return jsonify({"application": dict(application)}), 200
    finally:
        conn.close()
@ngo_bp.route("/my-applications", methods=["GET"])
@login_required
def get_my_applications():
    """List NGO applications submitted by the currently logged-in user."""
    conn = get_db_connection()
    try:
        rows = conn.execute(
            """
            SELECT id, application_ref_id, org_name, org_type, status, review_notes, created_at, updated_at
            FROM ngo_applications
            WHERE submitted_by_user_id = ?
            ORDER BY id DESC;
            """,
            (g.current_user["id"],),
        ).fetchall()

        return jsonify({"applications": [dict(row) for row in rows]}), 200
    finally:
        conn.close()
@ngo_bp.route("/verified", methods=["GET"])
def list_verified_ngos():
    """Public directory of verified NGOs (only safe public fields)."""
    conn = get_db_connection()
    try:
        rows = conn.execute(
            """
            SELECT
                id, name, org_type, establishment_year, city, state,
                website, mission, vision, focus_areas,
                verification_status, donation_enabled, verified_at
            FROM ngos
            WHERE verification_status = 'Verified'
            ORDER BY name ASC;
            """
        ).fetchall()

        return jsonify({
            "count": len(rows),
            "ngos": [dict(row) for row in rows],
        }), 200
    finally:
        conn.close()
@ngo_bp.route("/my-workspaces", methods=["GET"])
@login_required
def list_my_workspaces():
    """List NGO workspaces that the logged-in user belongs to."""
    conn = get_db_connection()
    try:
        rows = conn.execute(
            """
            SELECT
                n.id AS ngo_id,
                n.name,
                n.org_type,
                n.city,
                n.state,
                n.verification_status,
                n.donation_enabled,
                nm.member_role,
                nm.designation,
                nm.can_manage_projects,
                nm.can_view_donations,
                nm.can_manage_expenses,
                nm.can_manage_volunteers,
                nm.can_manage_resources,
                nm.can_manage_members,
                nm.is_representative
            FROM ngo_members nm
            INNER JOIN ngos n ON n.id = nm.ngo_id
            WHERE nm.user_id = ? AND nm.status = 'Active'
            ORDER BY n.name ASC;
            """,
            (g.current_user["id"],),
        ).fetchall()
        return jsonify({
            "count": len(rows),
            "workspaces": [dict(row) for row in rows],
        }), 200
    finally:
        conn.close()
@ngo_bp.route("/<int:ngo_id>/profile", methods=["GET"])
@ngo_permission_required()
def get_ngo_profile(ngo_id):
    """View full private profile of an NGO workspace (active members only)."""
    conn = get_db_connection()
    try:
        ngo = conn.execute(
            "SELECT * FROM ngos WHERE id = ?;",
            (ngo_id,),
        ).fetchone()
        if not ngo:
            return jsonify({"error": "NGO not found."}), 404

        return jsonify({
            "ngo": dict(ngo),
            "my_membership": g.ngo_membership,
        }), 200
    finally:
        conn.close()
@ngo_bp.route("/<int:ngo_id>/profile", methods=["PATCH"])
@ngo_permission_required()
def update_ngo_profile(ngo_id):
    """Update editable NGO profile fields (NGO Admin only)."""
    if g.ngo_membership["member_role"] != "ngo_admin":
        return jsonify({"error": "Forbidden: only an NGO Admin can update the NGO profile."}), 403
    data = request.get_json(silent=True)
    if not data:
        return jsonify({"error": "Request body must be valid JSON."}), 400
    updates = {}
    optional_nullable = {"website", "vision"}
    for field in EDITABLE_PROFILE_FIELDS:
        if field in data:
            value = (data.get(field) or "").strip()
            if not value and field not in optional_nullable:
                return jsonify({"error": f"{field} cannot be empty."}), 400
            updates[field] = value or None
    if not updates:
        return jsonify({"error": "No valid editable fields provided."}), 400
    set_clauses = ", ".join(f"{col} = ?" for col in updates.keys())
    values = list(updates.values()) + [ngo_id]
    conn = get_db_connection()
    try:
        conn.execute(
            f"""
            UPDATE ngos
            SET {set_clauses}, updated_at = CURRENT_TIMESTAMP
            WHERE id = ?;
            """,
            values,
        )
        conn.execute(
            """
            INSERT INTO audit_logs (actor_user_id, ngo_id, action, entity_type, entity_id, details, ip_address)
            VALUES (?, ?, ?, ?, ?, ?, ?);
            """,
            (
                g.current_user["id"],
                ngo_id,
                "NGO_PROFILE_UPDATED",
                "ngo",
                ngo_id,
                f"Updated NGO profile fields: {', '.join(sorted(updates.keys()))}",
                request.remote_addr,
            ),
        )
        conn.commit()
        updated_ngo = conn.execute(
            "SELECT * FROM ngos WHERE id = ?;",
            (ngo_id,),
        ).fetchone()
        return jsonify({
            "message": "NGO profile updated successfully.",
            "ngo": dict(updated_ngo),
        }), 200
    finally:
        conn.close()
def _hash_token(raw_token):
    return hashlib.sha256(raw_token.encode("utf-8")).hexdigest()
def _count_active_admins(conn, ngo_id):
    row = conn.execute(
        """
        SELECT COUNT(*) AS total
        FROM ngo_members
        WHERE ngo_id = ? AND member_role = 'ngo_admin' AND status = 'Active';
        """,
        (ngo_id,),
    ).fetchone()
    return row["total"]
@ngo_bp.route("/<int:ngo_id>/members/invite", methods=["POST"])
@ngo_permission_required("can_manage_members")
def invite_ngo_member(ngo_id):
    """Invite a user by email to join this NGO workspace."""
    data = request.get_json(silent=True)
    if not data:
        return jsonify({"error": "Request body must be valid JSON."}), 400

    invited_email = (data.get("email") or "").strip().lower()
    invited_role = (data.get("invited_role") or "ngo_member").strip().lower()

    if not _is_valid_email(invited_email):
        return jsonify({"error": "A valid email address is required."}), 400

    if invited_role not in {"ngo_member", "ngo_admin"}:
        return jsonify({"error": "invited_role must be 'ngo_member' or 'ngo_admin'."}), 400

    if invited_role == "ngo_admin" and g.ngo_membership["member_role"] != "ngo_admin":
        return jsonify({"error": "Forbidden: only an NGO Admin can invite another NGO Admin."}), 403

    raw_token = secrets.token_urlsafe(32)
    token_hash = _hash_token(raw_token)
    expires_at = (datetime.now(timezone.utc) + timedelta(days=7)).isoformat()

    conn = get_db_connection()
    try:
        already_member = conn.execute(
            """
            SELECT nm.id
            FROM ngo_members nm
            INNER JOIN users u ON u.id = nm.user_id
            WHERE nm.ngo_id = ? AND u.email = ? AND nm.status = 'Active';
            """,
            (ngo_id, invited_email),
        ).fetchone()
        if already_member:
            return jsonify({"error": "This user is already an active member of this NGO."}), 409

        cursor = conn.execute(
            """
            INSERT INTO ngo_invitations (ngo_id, invited_email, invited_role, token_hash, invited_by, expires_at)
            VALUES (?, ?, ?, ?, ?, ?);
            """,
            (ngo_id, invited_email, invited_role, token_hash, g.current_user["id"], expires_at),
        )
        invitation_id = cursor.lastrowid

        conn.execute(
            """
            INSERT INTO audit_logs (actor_user_id, ngo_id, action, entity_type, entity_id, details, ip_address)
            VALUES (?, ?, ?, ?, ?, ?, ?);
            """,
            (
                g.current_user["id"],
                ngo_id,
                "NGO_MEMBER_INVITED",
                "ngo_invitation",
                invitation_id,
                f"Invited {invited_email} as {invited_role}",
                request.remote_addr,
            ),
        )
        conn.commit()

        return jsonify({
            "message": "Invitation created successfully.",
            "invitation": {
                "id": invitation_id,
                "ngo_id": ngo_id,
                "invited_email": invited_email,
                "invited_role": invited_role,
                "expires_at": expires_at,
                "invite_token": raw_token,
            },
        }), 201
    finally:
        conn.close()


@ngo_bp.route("/invitations/accept", methods=["POST"])
@login_required
def accept_ngo_invitation():
    """Accept an NGO workspace invitation using its token."""
    data = request.get_json(silent=True)
    if not data or not (data.get("token") or "").strip():
        return jsonify({"error": "Invitation token is required."}), 400

    raw_token = data["token"].strip()
    token_hash = _hash_token(raw_token)

    conn = get_db_connection()
    try:
        invite = conn.execute(
            "SELECT * FROM ngo_invitations WHERE token_hash = ?;",
            (token_hash,),
        ).fetchone()

        if not invite:
            return jsonify({"error": "Invalid invitation token."}), 404

        if invite["status"] != "Pending":
            return jsonify({"error": f"Invitation is already '{invite['status']}'."}), 409

        if datetime.fromisoformat(invite["expires_at"]) < datetime.now(timezone.utc):
            conn.execute(
                "UPDATE ngo_invitations SET status = 'Expired' WHERE id = ?;",
                (invite["id"],),
            )
            conn.commit()
            return jsonify({"error": "Invitation has expired."}), 410

        if g.current_user["email"].lower() != invite["invited_email"].lower():
            return jsonify({"error": "Forbidden: this invitation was sent to a different email."}), 403

        existing_member = conn.execute(
            "SELECT id, status FROM ngo_members WHERE ngo_id = ? AND user_id = ?;",
            (invite["ngo_id"], g.current_user["id"]),
        ).fetchone()

        if existing_member and existing_member["status"] == "Active":
            return jsonify({"error": "You are already an active member of this NGO."}), 409

        # Only ngo_admin invitations start with workspace permissions; ngo_member starts with all 0s
        default_perm = 1 if invite["invited_role"] == "ngo_admin" else 0

        if existing_member:
            conn.execute(
                """
                UPDATE ngo_members
                SET member_role = ?,
                    can_manage_projects = ?,
                    can_view_donations = ?,
                    can_manage_expenses = ?,
                    can_manage_volunteers = ?,
                    can_manage_resources = ?,
                    can_manage_members = ?,
                    is_representative = ?,
                    status = 'Active',
                    joined_at = CURRENT_TIMESTAMP
                WHERE id = ?;
                """,
                (
                    invite["invited_role"],
                    default_perm, default_perm, default_perm,
                    default_perm, default_perm, default_perm,
                    default_perm,
                    existing_member["id"],
                ),
            )
            member_id = existing_member["id"]
        else:
            cursor = conn.execute(
                """
                INSERT INTO ngo_members (
                    ngo_id, user_id, member_role,
                    can_manage_projects, can_view_donations, can_manage_expenses,
                    can_manage_volunteers, can_manage_resources, can_manage_members,
                    is_representative, status
                )
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Active');
                """,
                (
                    invite["ngo_id"],
                    g.current_user["id"],
                    invite["invited_role"],
                    default_perm, default_perm, default_perm,
                    default_perm, default_perm, default_perm,
                    default_perm,
                ),
            )
            member_id = cursor.lastrowid

        role_row = conn.execute(
            "SELECT id FROM roles WHERE name = ?;",
            (invite["invited_role"],),
        ).fetchone()
        if role_row:
            conn.execute(
                "INSERT OR IGNORE INTO user_roles (user_id, role_id) VALUES (?, ?);",
                (g.current_user["id"], role_row["id"]),
            )

        conn.execute(
            "UPDATE ngo_invitations SET status = 'Accepted' WHERE id = ?;",
            (invite["id"],),
        )

        conn.execute(
            """
            INSERT INTO audit_logs (actor_user_id, ngo_id, action, entity_type, entity_id, details, ip_address)
            VALUES (?, ?, ?, ?, ?, ?, ?);
            """,
            (
                g.current_user["id"],
                invite["ngo_id"],
                "NGO_INVITATION_ACCEPTED",
                "ngo_member",
                member_id,
                f"{g.current_user['email']} joined NGO {invite['ngo_id']} as {invite['invited_role']}",
                request.remote_addr,
            ),
        )
        conn.commit()

        return jsonify({
            "message": "Invitation accepted. You have joined the NGO workspace.",
            "membership": {
                "member_id": member_id,
                "ngo_id": invite["ngo_id"],
                "member_role": invite["invited_role"],
            },
        }), 200
    finally:
        conn.close()


@ngo_bp.route("/<int:ngo_id>/members", methods=["GET"])
@ngo_permission_required("can_manage_members")
def list_ngo_members(ngo_id):
    """List all members and pending invitations for an NGO workspace."""
    conn = get_db_connection()
    try:
        members = conn.execute(
            """
            SELECT
                nm.id, nm.ngo_id, nm.user_id, u.full_name, u.email, u.phone,
                nm.member_role, nm.designation,
                nm.can_manage_projects, nm.can_view_donations, nm.can_manage_expenses,
                nm.can_manage_volunteers, nm.can_manage_resources, nm.can_manage_members,
                nm.is_representative, nm.status, nm.joined_at
            FROM ngo_members nm
            INNER JOIN users u ON u.id = nm.user_id
            WHERE nm.ngo_id = ?
            ORDER BY nm.id ASC;
            """,
            (ngo_id,),
        ).fetchall()

        invitations = conn.execute(
            """
            SELECT id, invited_email, invited_role, status, expires_at, created_at
            FROM ngo_invitations
            WHERE ngo_id = ? AND status = 'Pending'
            ORDER BY id DESC;
            """,
            (ngo_id,),
        ).fetchall()

        return jsonify({
            "members": [dict(m) for m in members],
            "pending_invitations": [dict(inv) for inv in invitations],
        }), 200
    finally:
        conn.close()


@ngo_bp.route("/<int:ngo_id>/members/<int:member_id>", methods=["PATCH"])
@ngo_permission_required("can_manage_members")
def update_ngo_member(ngo_id, member_id):
    """Update a member's designation, role, or explicit permissions."""
    data = request.get_json(silent=True)
    if not data:
        return jsonify({"error": "Request body must be valid JSON."}), 400

    conn = get_db_connection()
    try:
        member = conn.execute(
            "SELECT * FROM ngo_members WHERE id = ? AND ngo_id = ?;",
            (member_id, ngo_id),
        ).fetchone()
        if not member:
            return jsonify({"error": "NGO member not found in this workspace."}), 404

        updates = {}

        if "designation" in data:
            updates["designation"] = (data.get("designation") or "").strip() or None

        if "member_role" in data:
            new_role = (data.get("member_role") or "").strip().lower()
            if new_role not in {"ngo_admin", "ngo_member"}:
                return jsonify({"error": "member_role must be 'ngo_admin' or 'ngo_member'."}), 400
            if g.ngo_membership["member_role"] != "ngo_admin":
                return jsonify({"error": "Forbidden: only an NGO Admin can change member roles."}), 403
            if member["member_role"] == "ngo_admin" and new_role == "ngo_member":
                if _count_active_admins(conn, ngo_id) <= 1:
                    return jsonify({"error": "Cannot demote the last active NGO Admin."}), 409
            updates["member_role"] = new_role

        if "status" in data:
            new_status = (data.get("status") or "").strip()
            if new_status not in {"Active", "Inactive"}:
                return jsonify({"error": "status must be 'Active' or 'Inactive'."}), 400
            if member["member_role"] == "ngo_admin" and new_status == "Inactive":
                if _count_active_admins(conn, ngo_id) <= 1:
                    return jsonify({"error": "Cannot deactivate the last active NGO Admin."}), 409
            updates["status"] = new_status

        for flag in MEMBER_PERMISSION_FLAGS:
            if flag in data:
                if flag == "can_manage_members" and g.ngo_membership["member_role"] != "ngo_admin":
                    return jsonify({"error": "Forbidden: only an NGO Admin can change can_manage_members."}), 403
                val = data.get(flag)
                if val not in (0, 1, True, False):
                    return jsonify({"error": f"{flag} must be 0/1 or boolean."}), 400
                updates[flag] = 1 if val else 0

        if not updates:
            return jsonify({"error": "No valid fields provided to update."}), 400

        set_clauses = ", ".join(f"{col} = ?" for col in updates.keys())
        values = list(updates.values()) + [member_id, ngo_id]

        conn.execute(
            f"UPDATE ngo_members SET {set_clauses} WHERE id = ? AND ngo_id = ?;",
            values,
        )

        if "member_role" in updates:
            role_row = conn.execute(
                "SELECT id FROM roles WHERE name = ?;",
                (updates["member_role"],),
            ).fetchone()
            if role_row:
                conn.execute(
                    "INSERT OR IGNORE INTO user_roles (user_id, role_id) VALUES (?, ?);",
                    (member["user_id"], role_row["id"]),
                )

        conn.execute(
            """
            INSERT INTO audit_logs (actor_user_id, ngo_id, action, entity_type, entity_id, details, ip_address)
            VALUES (?, ?, ?, ?, ?, ?, ?);
            """,
            (
                g.current_user["id"],
                ngo_id,
                "NGO_MEMBER_UPDATED",
                "ngo_member",
                member_id,
                f"Updated member {member_id}: {', '.join(sorted(updates.keys()))}",
                request.remote_addr,
            ),
        )
        conn.commit()

        updated = conn.execute(
            "SELECT * FROM ngo_members WHERE id = ?;",
            (member_id,),
        ).fetchone()

        return jsonify({
            "message": "NGO member updated successfully.",
            "member": dict(updated),
        }), 200
    finally:
        conn.close()


@ngo_bp.route("/<int:ngo_id>/members/<int:member_id>", methods=["DELETE"])
@ngo_permission_required("can_manage_members")
def deactivate_ngo_member(ngo_id, member_id):
    """Deactivate a member from this NGO workspace (soft removal)."""
    conn = get_db_connection()
    try:
        member = conn.execute(
            "SELECT * FROM ngo_members WHERE id = ? AND ngo_id = ?;",
            (member_id, ngo_id),
        ).fetchone()
        if not member:
            return jsonify({"error": "NGO member not found in this workspace."}), 404

        if member["member_role"] == "ngo_admin" and member["status"] == "Active":
            if _count_active_admins(conn, ngo_id) <= 1:
                return jsonify({"error": "Cannot remove the last active NGO Admin."}), 409

        conn.execute(
            "UPDATE ngo_members SET status = 'Inactive' WHERE id = ? AND ngo_id = ?;",
            (member_id, ngo_id),
        )
        conn.execute(
            """
            INSERT INTO audit_logs (actor_user_id, ngo_id, action, entity_type, entity_id, details, ip_address)
            VALUES (?, ?, ?, ?, ?, ?, ?);
            """,
            (
                g.current_user["id"],
                ngo_id,
                "NGO_MEMBER_DEACTIVATED",
                "ngo_member",
                member_id,
                f"Deactivated member {member_id} from NGO {ngo_id}",
                request.remote_addr,
            ),
        )
        conn.commit()

        return jsonify({"message": "NGO member deactivated successfully."}), 200
    finally:
        conn.close()