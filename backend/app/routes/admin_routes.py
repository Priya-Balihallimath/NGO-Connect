import sqlite3
from flask import Blueprint, g, jsonify, request
from app.auth_utils import login_required, role_required
from app.db import get_db_connection
admin_bp = Blueprint("admin", __name__, url_prefix="/api/admin")
REVIEWABLE_STATUSES = {
    "Pending Review",
    "Under Review",
    "Additional Information Required",
}
def _write_audit_log(conn, actor_user_id, action, entity_type, entity_id, details, ngo_id=None):
    """Record a sensitive administrative action inside audit_logs."""
    conn.execute(
        """
        INSERT INTO audit_logs (actor_user_id, ngo_id, action, entity_type, entity_id, details, ip_address)
        VALUES (?, ?, ?, ?, ?, ?, ?);
        """,
        (
            actor_user_id,
            ngo_id,
            action,
            entity_type,
            entity_id,
            details,
            request.remote_addr,
        ),
    )
def _fetch_reviewable_application(conn, application_id):
    """Load an application and check whether it can still be reviewed.
    Returns (application_row, None) on success, or (None, (json_response, status_code)).
    """
    application = conn.execute(
        "SELECT * FROM ngo_applications WHERE id = ?;",
        (application_id,),
    ).fetchone()
    if not application:
        return None, (jsonify({"error": "NGO application not found."}), 404)
    if application["status"] not in REVIEWABLE_STATUSES:
        return None, (
            jsonify({
                "error": f"Application cannot be modified from current status '{application['status']}'."
            }),
            409,
        )
    return application, None
@admin_bp.route("/ngos/pending", methods=["GET"])
@role_required("super_admin")
def list_pending_ngos():
    """List NGO applications awaiting Super Admin review."""
    conn = get_db_connection()
    try:
        rows = conn.execute(
            """
            SELECT
                na.id,
                na.application_ref_id,
                na.org_name,
                na.org_type,
                na.registration_number,
                na.city,
                na.state,
                na.official_email,
                na.rep_name,
                na.status,
                na.review_notes,
                na.created_at,
                u.full_name AS submitted_by_name,
                u.email AS submitted_by_email
            FROM ngo_applications na
            INNER JOIN users u ON u.id = na.submitted_by_user_id
            WHERE na.status IN ('Pending Review', 'Under Review', 'Additional Information Required')
            ORDER BY na.created_at ASC, na.id ASC;
            """
        ).fetchall()
        return jsonify({
            "count": len(rows),
            "applications": [dict(row) for row in rows],
        }), 200
    finally:
        conn.close()
@admin_bp.route("/ngos/applications/<int:application_id>", methods=["GET"])
@role_required("super_admin")
def view_ngo_application(application_id):
    """View full details and uploaded documents for one NGO application."""
    conn = get_db_connection()
    try:
        application = conn.execute(
            "SELECT * FROM ngo_applications WHERE id = ?;",
            (application_id,),
        ).fetchone()

        if not application:
            return jsonify({"error": "NGO application not found."}), 404
        documents = conn.execute(
            """
            SELECT id, document_type, original_filename, mime_type, file_size_bytes, uploaded_at
            FROM ngo_documents
            WHERE application_id = ?
            ORDER BY id ASC;
            """,
            (application_id,),
        ).fetchall()
        return jsonify({
            "application": dict(application),
            "documents": [dict(doc) for doc in documents],
        }), 200
    finally:
        conn.close()
@admin_bp.route("/ngos/<int:application_id>/approve", methods=["POST"])
@role_required("super_admin")
def approve_ngo_application(application_id):
    """Approve an NGO application, create its NGO workspace, and assign its founder as ngo_admin."""
    data = request.get_json(silent=True) or {}
    review_notes = (data.get("review_notes") or "").strip() or "Application verified and approved."
    conn = get_db_connection()
    try:
        application, error_response = _fetch_reviewable_application(conn, application_id)
        if error_response:
            return error_response
        duplicate_ngo = conn.execute(
            """
            SELECT id FROM ngos
            WHERE application_id = ? OR registration_number = ?;
            """,
            (application["id"], application["registration_number"]),
        ).fetchone()
        if duplicate_ngo:
            return jsonify({
                "error": "An NGO record already exists for this application or registration number."
            }), 409
        conn.execute(
            """
            UPDATE ngo_applications
            SET status = 'Verified',
                review_notes = ?,
                reviewed_by = ?,
                reviewed_at = CURRENT_TIMESTAMP,
                updated_at = CURRENT_TIMESTAMP
            WHERE id = ?;
            """,
            (review_notes, g.current_user["id"], application["id"]),
        )
        ngo_cursor = conn.execute(
            """
            INSERT INTO ngos (
                application_id, name, org_type, establishment_year, registration_number,
                registered_address, city, state, pin_code, official_email, official_phone,
                website, mission, vision, focus_areas,
                verification_status, donation_enabled, verified_at, verified_by
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Verified', 0, CURRENT_TIMESTAMP, ?);
            """,
            (
                application["id"],
                application["org_name"],
                application["org_type"],
                application["establishment_year"],
                application["registration_number"],
                application["registered_address"],
                application["city"],
                application["state"],
                application["pin_code"],
                application["official_email"],
                application["official_phone"],
                application["website"],
                application["mission"],
                application["vision"],
                application["focus_areas"],
                g.current_user["id"],
            ),
        )
        new_ngo_id = ngo_cursor.lastrowid
        conn.execute(
            "UPDATE ngo_documents SET ngo_id = ? WHERE application_id = ?;",
            (new_ngo_id, application["id"]),
        )
        ngo_admin_role = conn.execute(
            "SELECT id FROM roles WHERE name = 'ngo_admin';"
        ).fetchone()
        if not ngo_admin_role:
            conn.rollback()
            return jsonify({"error": "Configured 'ngo_admin' role not found."}), 500
        conn.execute(
            "INSERT OR IGNORE INTO user_roles (user_id, role_id) VALUES (?, ?);",
            (application["submitted_by_user_id"], ngo_admin_role["id"]),
        )
        conn.execute(
            """
            INSERT INTO ngo_members (
                ngo_id, user_id, member_role, designation,
                can_manage_projects, can_view_donations, can_manage_expenses,
                can_manage_volunteers, can_manage_resources, can_manage_members,
                is_representative, status
            )
            VALUES (?, ?, 'ngo_admin', ?, 1, 1, 1, 1, 1, 1, 1, 'Active');
            """,
            (
                new_ngo_id,
                application["submitted_by_user_id"],
                application["rep_designation"],
            ),
        )
        _write_audit_log(
            conn,
            actor_user_id=g.current_user["id"],
            action="NGO_APPLICATION_APPROVED",
            entity_type="ngo_application",
            entity_id=application["id"],
            details=f"Approved {application['application_ref_id']} ({application['org_name']}) -> NGO ID {new_ngo_id}",
            ngo_id=new_ngo_id,
        )
        conn.commit()
        return jsonify({
            "message": "NGO application approved successfully.",
            "ngo": {
                "id": new_ngo_id,
                "application_id": application["id"],
                "name": application["org_name"],
                "verification_status": "Verified",
                "donation_enabled": 0,
            },
        }), 200
    except sqlite3.IntegrityError:
        conn.rollback()
        return jsonify({"error": "Could not approve NGO due to conflicting data."}), 409
    finally:
        conn.close()
@admin_bp.route("/ngos/<int:application_id>/reject", methods=["POST"])
@role_required("super_admin")
def reject_ngo_application(application_id):
    """Reject an NGO application with a mandatory review reason."""
    data = request.get_json(silent=True) or {}
    reason = (data.get("review_notes") or data.get("reason") or "").strip()
    if not reason:
        return jsonify({"error": "review_notes (rejection reason) is required."}), 400
    conn = get_db_connection()
    try:
        application, error_response = _fetch_reviewable_application(conn, application_id)
        if error_response:
            return error_response
        conn.execute(
            """
            UPDATE ngo_applications
            SET status = 'Rejected',
                review_notes = ?,
                reviewed_by = ?,
                reviewed_at = CURRENT_TIMESTAMP,
                updated_at = CURRENT_TIMESTAMP
            WHERE id = ?;
            """,
            (reason, g.current_user["id"], application["id"]),
        )
        _write_audit_log(
            conn,
            actor_user_id=g.current_user["id"],
            action="NGO_APPLICATION_REJECTED",
            entity_type="ngo_application",
            entity_id=application["id"],
            details=f"Rejected {application['application_ref_id']} ({application['org_name']}): {reason}",
        )
        conn.commit()
        return jsonify({
            "message": "NGO application rejected.",
            "application": {
                "id": application["id"],
                "application_ref_id": application["application_ref_id"],
                "status": "Rejected",
                "review_notes": reason,
            },
        }), 200
    finally:
        conn.close()
@admin_bp.route("/ngos/<int:application_id>/request-documents", methods=["POST"])
@role_required("super_admin")
def request_additional_documents(application_id):
    """Request additional documents or clarification for an NGO application."""
    data = request.get_json(silent=True) or {}
    notes = (data.get("review_notes") or data.get("message") or "").strip()
    if not notes:
        return jsonify({"error": "review_notes describing required documents is required."}), 400
    conn = get_db_connection()
    try:
        application, error_response = _fetch_reviewable_application(conn, application_id)
        if error_response:
            return error_response
        conn.execute(
            """
            UPDATE ngo_applications
            SET status = 'Additional Information Required',
                review_notes = ?,
                reviewed_by = ?,
                reviewed_at = CURRENT_TIMESTAMP,
                updated_at = CURRENT_TIMESTAMP
            WHERE id = ?;
            """,
            (notes, g.current_user["id"], application["id"]),
        )
        _write_audit_log(
            conn,
            actor_user_id=g.current_user["id"],
            action="NGO_DOCUMENTS_REQUESTED",
            entity_type="ngo_application",
            entity_id=application["id"],
            details=f"Requested documents for {application['application_ref_id']}: {notes}",
        )
        conn.commit()
        return jsonify({
            "message": "Additional information requested from applicant.",
            "application": {
                "id": application["id"],
                "application_ref_id": application["application_ref_id"],
                "status": "Additional Information Required",
                "review_notes": notes,
            },
        }), 200
    finally:
        conn.close()
@admin_bp.route("/dashboard", methods=["GET"])
@role_required("super_admin")
def admin_dashboard():
    """Return live platform-wide summary metrics for Super Admins."""
    conn = get_db_connection()
    try:
        total_users = conn.execute("SELECT COUNT(*) FROM users;").fetchone()[0]
        active_users = conn.execute("SELECT COUNT(*) FROM users WHERE is_active = 1;").fetchone()[0]
        total_ngos = conn.execute("SELECT COUNT(*) FROM ngos;").fetchone()[0]
        verified_ngos = conn.execute(
            "SELECT COUNT(*) FROM ngos WHERE verification_status = 'Verified';"
        ).fetchone()[0]
        pending_ngo_apps = conn.execute(
            """
            SELECT COUNT(*) FROM ngo_applications
            WHERE status IN ('Pending Review', 'Under Review', 'Additional Information Required');
            """
        ).fetchone()[0]
        total_projects = conn.execute("SELECT COUNT(*) FROM projects;").fetchone()[0]
        total_donations = conn.execute(
            "SELECT COALESCE(SUM(amount), 0) FROM donations WHERE status = 'Successful';"
        ).fetchone()[0]
        total_approved_expenses = conn.execute(
            "SELECT COALESCE(SUM(amount), 0) FROM expenses WHERE approval_status = 'Approved';"
        ).fetchone()[0]
        open_opportunities = conn.execute(
            "SELECT COUNT(*) FROM volunteer_opportunities WHERE status = 'Open';"
        ).fetchone()[0]
        verified_volunteer_hours = conn.execute(
            "SELECT COALESCE(SUM(hours_completed), 0) FROM volunteer_attendance WHERE verified = 1;"
        ).fetchone()[0]
        available_offers = conn.execute(
            "SELECT COUNT(*) FROM resource_offers WHERE status = 'Available';"
        ).fetchone()[0]
        open_complaints = conn.execute(
            "SELECT COUNT(*) FROM complaints WHERE status IN ('Open', 'Under Review');"
        ).fetchone()[0]

        return jsonify({
            "dashboard": {
                "total_users": total_users,
                "active_users": active_users,
                "total_ngos": total_ngos,
                "verified_ngos": verified_ngos,
                "pending_ngo_applications": pending_ngo_apps,
                "total_projects": total_projects,
                "total_donations_received": round(float(total_donations), 2),
                "total_approved_expenses": round(float(total_approved_expenses), 2),
                "open_volunteer_opportunities": open_opportunities,
                "total_verified_volunteer_hours": round(float(verified_volunteer_hours), 2),
                "available_resource_offers": available_offers,
                "open_complaints": open_complaints,
            }
        }), 200
    finally:
        conn.close()


@admin_bp.route("/users", methods=["GET"])
@role_required("super_admin")
def list_users():
    """List all registered users and their roles (excluding password hashes)."""
    conn = get_db_connection()
    try:
        rows = conn.execute(
            """
            SELECT u.id, u.full_name, u.email, u.phone, u.is_active,
                   u.created_at, u.updated_at,
                   GROUP_CONCAT(r.name) AS roles
            FROM users u
            LEFT JOIN user_roles ur ON ur.user_id = u.id
            LEFT JOIN roles r ON r.id = ur.role_id
            GROUP BY u.id
            ORDER BY u.id ASC;
            """
        ).fetchall()
        users = []
        for row in rows:
            item = dict(row)
            item["roles"] = item["roles"].split(",") if item["roles"] else []
            users.append(item)
        return jsonify({"count": len(users), "users": users}), 200
    finally:
        conn.close()


@admin_bp.route("/users/<int:user_id>/status", methods=["PATCH"])
@role_required("super_admin")
def update_user_status(user_id):
    """Activate or deactivate a user account (Super Admin cannot deactivate self)."""
    data = request.get_json(silent=True)
    if not isinstance(data, dict) or "is_active" not in data:
        return jsonify({"error": "is_active (0 or 1 / boolean) is required."}), 400

    raw_active = data.get("is_active")
    if isinstance(raw_active, bool):
        is_active = 1 if raw_active else 0
    elif raw_active in (0, 1):
        is_active = int(raw_active)
    else:
        return jsonify({"error": "is_active must be a boolean, 0, or 1."}), 400

    if user_id == g.current_user["id"] and is_active == 0:
        return jsonify({"error": "You cannot deactivate your own Super Admin account."}), 400

    conn = get_db_connection()
    try:
        user = conn.execute(
            "SELECT id, email, is_active FROM users WHERE id = ?;",
            (user_id,),
        ).fetchone()
        if not user:
            return jsonify({"error": "User not found."}), 404

        conn.execute(
            """
            UPDATE users
            SET is_active = ?, updated_at = CURRENT_TIMESTAMP
            WHERE id = ?;
            """,
            (is_active, user_id),
        )
        _write_audit_log(
            conn,
            actor_user_id=g.current_user["id"],
            action="USER_STATUS_UPDATED",
            entity_type="user",
            entity_id=user_id,
            details=f"Set is_active={is_active} for {user['email']}",
        )
        conn.commit()
        return jsonify({
            "message": "User status updated successfully.",
            "user": {"id": user_id, "email": user["email"], "is_active": is_active},
        }), 200
    finally:
        conn.close()


@admin_bp.route("/ngos", methods=["GET"])
@role_required("super_admin")
def list_all_ngos():
    """List all NGOs with verification status."""
    conn = get_db_connection()
    try:
        rows = conn.execute(
            """
            SELECT id, application_id, name, org_type, registration_number,
                   city, state, official_email, verification_status,
                   donation_enabled, verified_at, created_at
            FROM ngos
            ORDER BY id ASC;
            """
        ).fetchall()
        return jsonify({"count": len(rows), "ngos": [dict(r) for r in rows]}), 200
    finally:
        conn.close()


@admin_bp.route("/ngos/<int:ngo_id>/status", methods=["PATCH"])
@role_required("super_admin")
def update_ngo_status(ngo_id):
    """Suspend or reinstate an NGO (Verified / Suspended)."""
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify({"error": "Request body must be valid JSON."}), 400

    new_status = (data.get("verification_status") or "").strip()
    if new_status not in ("Verified", "Suspended"):
        return jsonify({"error": "verification_status must be 'Verified' or 'Suspended'."}), 400

    reason = (data.get("reason") or "").strip()
    conn = get_db_connection()
    try:
        ngo = conn.execute(
            "SELECT id, name, verification_status FROM ngos WHERE id = ?;",
            (ngo_id,),
        ).fetchone()
        if not ngo:
            return jsonify({"error": "NGO not found."}), 404

        conn.execute(
            """
            UPDATE ngos
            SET verification_status = ?, updated_at = CURRENT_TIMESTAMP
            WHERE id = ?;
            """,
            (new_status, ngo_id),
        )
        _write_audit_log(
            conn,
            actor_user_id=g.current_user["id"],
            action="NGO_STATUS_UPDATED",
            entity_type="ngo",
            entity_id=ngo_id,
            details=f"Changed status of '{ngo['name']}' to {new_status}" + (f": {reason}" if reason else ""),
            ngo_id=ngo_id,
        )
        conn.commit()
        return jsonify({
            "message": "NGO status updated successfully.",
            "ngo": {"id": ngo_id, "name": ngo["name"], "verification_status": new_status},
        }), 200
    finally:
        conn.close()


@admin_bp.route("/audit-logs", methods=["GET"])
@role_required("super_admin")
def list_audit_logs():
    """View recent platform audit logs (default limit 50, max 200)."""
    raw_limit = request.args.get("limit", "50")
    try:
        limit = int(raw_limit)
    except ValueError:
        return jsonify({"error": "limit must be an integer."}), 400
    limit = max(1, min(limit, 200))

    conn = get_db_connection()
    try:
        rows = conn.execute(
            """
            SELECT al.*, u.full_name AS actor_name, u.email AS actor_email
            FROM audit_logs al
            LEFT JOIN users u ON u.id = al.actor_user_id
            ORDER BY al.id DESC
            LIMIT ?;
            """,
            (limit,),
        ).fetchall()
        return jsonify({"count": len(rows), "audit_logs": [dict(r) for r in rows]}), 200
    finally:
        conn.close()


platform_bp = Blueprint("platform", __name__, url_prefix="/api")
ALLOWED_COMPLAINT_STATUSES = ("Open", "Under Review", "Resolved", "Dismissed")

@platform_bp.route("/complaints", methods=["POST"])
@login_required
def submit_complaint():
    """Submit a complaint about an NGO or the platform (any logged-in user)."""
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify({"error": "Request body must be valid JSON."}), 400

    subject = (data.get("subject") or "").strip() if isinstance(data.get("subject"), str) else ""
    description = (data.get("description") or "").strip() if isinstance(data.get("description"), str) else ""
    if not subject or not description:
        return jsonify({"error": "subject and description are required."}), 400

    ngo_id = data.get("ngo_id")
    if ngo_id is not None:
        if isinstance(ngo_id, bool):
            return jsonify({"error": "ngo_id must be a valid integer."}), 400
        try:
            ngo_id = int(ngo_id)
        except (TypeError, ValueError):
            return jsonify({"error": "ngo_id must be a valid integer."}), 400

    conn = get_db_connection()
    try:
        if ngo_id is not None:
            ngo = conn.execute("SELECT id FROM ngos WHERE id = ?;", (ngo_id,)).fetchone()
            if not ngo:
                return jsonify({"error": "NGO not found."}), 404

        cur = conn.execute(
            """
            INSERT INTO complaints (submitted_by_user_id, ngo_id, subject, description, status)
            VALUES (?, ?, ?, ?, 'Open');
            """,
            (g.current_user["id"], ngo_id, subject, description),
        )
        conn.commit()
        row = conn.execute("SELECT * FROM complaints WHERE id = ?;", (cur.lastrowid,)).fetchone()
        return jsonify({"message": "Complaint submitted successfully.", "complaint": dict(row)}), 201
    finally:
        conn.close()


@platform_bp.route("/complaints/mine", methods=["GET"])
@login_required
def my_complaints():
    """View complaints submitted by the authenticated user."""
    conn = get_db_connection()
    try:
        rows = conn.execute(
            """
            SELECT c.*, n.name AS ngo_name
            FROM complaints c
            LEFT JOIN ngos n ON n.id = c.ngo_id
            WHERE c.submitted_by_user_id = ?
            ORDER BY c.id DESC;
            """,
            (g.current_user["id"],),
        ).fetchall()
        return jsonify({"complaints": [dict(r) for r in rows]}), 200
    finally:
        conn.close()


@admin_bp.route("/complaints", methods=["GET"])
@role_required("super_admin")
def list_all_complaints():
    """List all complaints for Super Admin review (optional ?status= filter)."""
    status_filter = request.args.get("status")
    conn = get_db_connection()
    try:
        if status_filter:
            if status_filter not in ALLOWED_COMPLAINT_STATUSES:
                return jsonify({"error": f"status must be one of: {', '.join(ALLOWED_COMPLAINT_STATUSES)}."}), 400
            rows = conn.execute(
                """
                SELECT c.*, u.full_name AS submitted_by_name, u.email AS submitted_by_email,
                       n.name AS ngo_name
                FROM complaints c
                INNER JOIN users u ON u.id = c.submitted_by_user_id
                LEFT JOIN ngos n ON n.id = c.ngo_id
                WHERE c.status = ?
                ORDER BY c.id DESC;
                """,
                (status_filter,),
            ).fetchall()
        else:
            rows = conn.execute(
                """
                SELECT c.*, u.full_name AS submitted_by_name, u.email AS submitted_by_email,
                       n.name AS ngo_name
                FROM complaints c
                INNER JOIN users u ON u.id = c.submitted_by_user_id
                LEFT JOIN ngos n ON n.id = c.ngo_id
                ORDER BY c.id DESC;
                """
            ).fetchall()
        return jsonify({"count": len(rows), "complaints": [dict(r) for r in rows]}), 200
    finally:
        conn.close()


@admin_bp.route("/complaints/<int:complaint_id>", methods=["PATCH"])
@role_required("super_admin")
def update_complaint(complaint_id):
    """Update complaint status and resolution notes (Super Admin only)."""
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify({"error": "Request body must be valid JSON."}), 400

    new_status = (data.get("status") or "").strip() if isinstance(data.get("status"), str) else ""
    if new_status not in ("Under Review", "Resolved", "Dismissed"):
        return jsonify({"error": "status must be one of: Under Review, Resolved, Dismissed."}), 400

    notes = (data.get("resolution_notes") or "").strip() if isinstance(data.get("resolution_notes"), str) else None
    conn = get_db_connection()
    try:
        complaint = conn.execute("SELECT * FROM complaints WHERE id = ?;", (complaint_id,)).fetchone()
        if not complaint:
            return jsonify({"error": "Complaint not found."}), 404

        resolved_by = g.current_user["id"] if new_status in ("Resolved", "Dismissed") else complaint["resolved_by"]
        conn.execute(
            """
            UPDATE complaints
            SET status = ?,
                resolution_notes = ?,
                resolved_by = ?,
                resolved_at = CASE WHEN ? IN ('Resolved', 'Dismissed') THEN CURRENT_TIMESTAMP ELSE resolved_at END,
                updated_at = CURRENT_TIMESTAMP
            WHERE id = ?;
            """,
            (new_status, notes, resolved_by, new_status, complaint_id),
        )
        _write_audit_log(
            conn,
            actor_user_id=g.current_user["id"],
            action="COMPLAINT_UPDATED",
            entity_type="complaint",
            entity_id=complaint_id,
            details=f"Set complaint #{complaint_id} to {new_status}",
            ngo_id=complaint["ngo_id"],
        )
        conn.commit()
        updated = conn.execute("SELECT * FROM complaints WHERE id = ?;", (complaint_id,)).fetchone()
        return jsonify({"message": "Complaint updated successfully.", "complaint": dict(updated)}), 200
    finally:
        conn.close()


@platform_bp.route("/announcements", methods=["GET"])
def public_announcements():
    """Publicly list published platform announcements."""
    conn = get_db_connection()
    try:
        rows = conn.execute(
            """
            SELECT a.id, a.title, a.content, a.published_at, a.created_at,
                   u.full_name AS author_name
            FROM announcements a
            INNER JOIN users u ON u.id = a.created_by
            WHERE a.is_published = 1
            ORDER BY a.id DESC;
            """
        ).fetchall()
        return jsonify({"announcements": [dict(r) for r in rows]}), 200
    finally:
        conn.close()


@admin_bp.route("/announcements", methods=["POST"])
@role_required("super_admin")
def create_announcement():
    """Create a platform announcement (Super Admin only)."""
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify({"error": "Request body must be valid JSON."}), 400

    title = (data.get("title") or "").strip() if isinstance(data.get("title"), str) else ""
    content = (data.get("content") or "").strip() if isinstance(data.get("content"), str) else ""
    if not title or not content:
        return jsonify({"error": "title and content are required."}), 400

    raw_pub = data.get("is_published", 1)
    if isinstance(raw_pub, bool):
        is_published = 1 if raw_pub else 0
    elif raw_pub in (0, 1):
        is_published = int(raw_pub)
    else:
        return jsonify({"error": "is_published must be a boolean, 0, or 1."}), 400

    conn = get_db_connection()
    try:
        cur = conn.execute(
            """
            INSERT INTO announcements (title, content, is_published, created_by, published_at)
            VALUES (?, ?, ?, ?, CASE WHEN ? = 1 THEN CURRENT_TIMESTAMP ELSE NULL END);
            """,
            (title, content, is_published, g.current_user["id"], is_published),
        )
        _write_audit_log(
            conn,
            actor_user_id=g.current_user["id"],
            action="ANNOUNCEMENT_CREATED",
            entity_type="announcement",
            entity_id=cur.lastrowid,
            details=f"Created announcement '{title}' (published={is_published})",
        )
        conn.commit()
        row = conn.execute("SELECT * FROM announcements WHERE id = ?;", (cur.lastrowid,)).fetchone()
        return jsonify({"message": "Announcement created successfully.", "announcement": dict(row)}), 201
    finally:
        conn.close()


@admin_bp.route("/announcements/<int:announcement_id>", methods=["PATCH"])
@role_required("super_admin")
def update_announcement(announcement_id):
    """Update or publish/unpublish an announcement (Super Admin only)."""
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify({"error": "Request body must be valid JSON."}), 400

    conn = get_db_connection()
    try:
        existing = conn.execute("SELECT * FROM announcements WHERE id = ?;", (announcement_id,)).fetchone()
        if not existing:
            return jsonify({"error": "Announcement not found."}), 404

        title = existing["title"]
        if "title" in data:
            title = (data.get("title") or "").strip() if isinstance(data.get("title"), str) else ""
            if not title:
                return jsonify({"error": "title cannot be empty."}), 400

        content = existing["content"]
        if "content" in data:
            content = (data.get("content") or "").strip() if isinstance(data.get("content"), str) else ""
            if not content:
                return jsonify({"error": "content cannot be empty."}), 400

        is_published = existing["is_published"]
        if "is_published" in data:
            raw_pub = data.get("is_published")
            if isinstance(raw_pub, bool):
                is_published = 1 if raw_pub else 0
            elif raw_pub in (0, 1):
                is_published = int(raw_pub)
            else:
                return jsonify({"error": "is_published must be a boolean, 0, or 1."}), 400

        conn.execute(
            """
            UPDATE announcements
            SET title = ?,
                content = ?,
                is_published = ?,
                published_at = CASE
                    WHEN ? = 1 AND published_at IS NULL THEN CURRENT_TIMESTAMP
                    ELSE published_at
                END,
                updated_at = CURRENT_TIMESTAMP
            WHERE id = ?;
            """,
            (title, content, is_published, is_published, announcement_id),
        )
        conn.commit()
        updated = conn.execute("SELECT * FROM announcements WHERE id = ?;", (announcement_id,)).fetchone()
        return jsonify({"message": "Announcement updated successfully.", "announcement": dict(updated)}), 200
    finally:
        conn.close()