from flask import Blueprint, g, jsonify, request, session
from app.auth_utils import login_required, ngo_permission_required
from app.db import get_db_connection
project_bp = Blueprint("projects", __name__, url_prefix="/api")
ALLOWED_PROJECT_STATUSES = {
    "Draft",
    "Published",
    "Active",
    "Completed",
    "On Hold",
    "Cancelled",
}
PUBLIC_PROJECT_STATUSES = ("Published", "Active", "Completed")
EDITABLE_PROJECT_FIELDS = {
    "title",
    "description",
    "objectives",
    "location",
    "start_date",
    "expected_end_date",
    "funding_goal",
    "status",
}
def _get_active_membership(conn, ngo_id, user_id):
    """Return the user's active ngo_members row for ngo_id, or None."""
    if not user_id:
        return None
    return conn.execute(
        """
        SELECT *
        FROM ngo_members
        WHERE ngo_id = ? AND user_id = ? AND status = 'Active';
        """,
        (ngo_id, user_id),
    ).fetchone()
def _can_manage_ngo_projects(membership):
    """Return True if the membership allows creating/editing projects."""
    if not membership:
        return False
    return (
        membership["member_role"] == "ngo_admin"
        or membership["can_manage_projects"] == 1
    )
def _get_session_user_id_if_active(conn):
    """Return user_id from session if the user still exists and is active."""
    user_id = session.get("user_id")
    if not user_id:
        return None
    user = conn.execute(
        "SELECT id FROM users WHERE id = ? AND is_active = 1;",
        (user_id,),
    ).fetchone()
    return user["id"] if user else None
@project_bp.route("/ngos/<int:ngo_id>/projects", methods=["POST"])
@ngo_permission_required("can_manage_projects")
def create_project(ngo_id):
    """Create a project inside an NGO workspace (defaults to Draft)."""
    data = request.get_json(silent=True)
    if not data:
        return jsonify({"error": "Request body must be valid JSON."}), 400
    required_fields = ["title", "description", "objectives", "location", "start_date"]
    cleaned = {}
    for field in required_fields:
        value = str(data.get(field) or "").strip()
        if not value:
            return jsonify({"error": f"{field} is required."}), 400
        cleaned[field] = value
    expected_end_date = (data.get("expected_end_date") or "").strip() or None
    status = (data.get("status") or "Draft").strip()
    if status not in ALLOWED_PROJECT_STATUSES:
        return jsonify({
            "error": "status must be one of: Draft, Published, Active, Completed, On Hold, Cancelled."
        }), 400
    try:
        funding_goal = float(data.get("funding_goal", 0))
    except (TypeError, ValueError):
        return jsonify({"error": "funding_goal must be a valid number."}), 400
    if funding_goal < 0:
        return jsonify({"error": "funding_goal cannot be negative."}), 400
    conn = get_db_connection()
    try:
        ngo = conn.execute(
            "SELECT id, verification_status FROM ngos WHERE id = ?;",
            (ngo_id,),
        ).fetchone()
        if not ngo:
            return jsonify({"error": "NGO not found."}), 404
        if ngo["verification_status"] != "Verified" and status in PUBLIC_PROJECT_STATUSES:
            return jsonify({"error": "Only verified NGOs can publish projects."}), 403
        published_at_sql = "CURRENT_TIMESTAMP" if status in PUBLIC_PROJECT_STATUSES else "NULL"
        cursor = conn.execute(
            f"""
            INSERT INTO projects (
                ngo_id, title, description, objectives, location,
                start_date, expected_end_date, funding_goal, status,
                created_by, published_at
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, {published_at_sql});
            """,
            (
                ngo_id,
                cleaned["title"],
                cleaned["description"],
                cleaned["objectives"],
                cleaned["location"],
                cleaned["start_date"],
                expected_end_date,
                funding_goal,
                status,
                g.current_user["id"],
            ),
        )
        project_id = cursor.lastrowid
        conn.execute(
            """
            INSERT INTO audit_logs (actor_user_id, ngo_id, action, entity_type, entity_id, details, ip_address)
            VALUES (?, ?, ?, ?, ?, ?, ?);
            """,
            (
                g.current_user["id"],
                ngo_id,
                "PROJECT_CREATED",
                "project",
                project_id,
                f"Created project '{cleaned['title']}' with status '{status}'",
                request.remote_addr,
            ),
        )
        conn.commit()
        project = conn.execute(
            "SELECT * FROM projects WHERE id = ?;",
            (project_id,),
        ).fetchone()
        return jsonify({
            "message": "Project created successfully.",
            "project": dict(project),
        }), 201
    finally:
        conn.close()
@project_bp.route("/ngos/<int:ngo_id>/projects", methods=["GET"])
def list_ngo_projects(ngo_id):
    """List projects for an NGO.
    Active members of this NGO see all statuses (including Draft).
    Public visitors/donors/other NGOs see only published/active/completed projects.
    """
    conn = get_db_connection()
    try:
        ngo = conn.execute(
            "SELECT id, name, verification_status FROM ngos WHERE id = ?;",
            (ngo_id,),
        ).fetchone()
        if not ngo:
            return jsonify({"error": "NGO not found."}), 404
        viewer_id = _get_session_user_id_if_active(conn)
        membership = _get_active_membership(conn, ngo_id, viewer_id)
        if membership:
            rows = conn.execute(
                "SELECT * FROM projects WHERE ngo_id = ? ORDER BY id DESC;",
                (ngo_id,),
            ).fetchall()
        else:
            if ngo["verification_status"] != "Verified":
                return jsonify({"count": 0, "projects": []}), 200
            rows = conn.execute(
                """
                SELECT * FROM projects
                WHERE ngo_id = ? AND status IN ('Published', 'Active', 'Completed')
                ORDER BY id DESC;
                """,
                (ngo_id,),
            ).fetchall()
        return jsonify({
            "ngo_id": ngo_id,
            "count": len(rows),
            "projects": [dict(row) for row in rows],
        }), 200
    finally:
        conn.close()
@project_bp.route("/projects/public", methods=["GET"])
def list_public_projects():
    """Public directory of intentionally published projects across verified NGOs."""
    conn = get_db_connection()
    try:
        rows = conn.execute(
            """
            SELECT
                p.id, p.ngo_id, n.name AS ngo_name, n.city AS ngo_city, n.state AS ngo_state,
                p.title, p.description, p.objectives, p.location,
                p.start_date, p.expected_end_date,
                p.funding_goal, p.amount_received, p.amount_allocated, p.actual_expenditure,
                p.status, p.published_at
            FROM projects p
            INNER JOIN ngos n ON n.id = p.ngo_id
            WHERE n.verification_status = 'Verified'
              AND p.status IN ('Published', 'Active', 'Completed')
            ORDER BY p.id DESC;
            """
        ).fetchall()

        return jsonify({
            "count": len(rows),
            "projects": [dict(row) for row in rows],
        }), 200
    finally:
        conn.close()
@project_bp.route("/projects/<int:project_id>", methods=["GET"])
def get_project_detail(project_id):
    """View one project and its permitted progress updates."""
    conn = get_db_connection()
    try:
        project = conn.execute(
            """
            SELECT p.*, n.name AS ngo_name, n.verification_status
            FROM projects p
            INNER JOIN ngos n ON n.id = p.ngo_id
            WHERE p.id = ?;
            """,
            (project_id,),
        ).fetchone()
        if not project:
            return jsonify({"error": "Project not found."}), 404
        viewer_id = _get_session_user_id_if_active(conn)
        membership = _get_active_membership(conn, project["ngo_id"], viewer_id)
        is_public_project = (
            project["verification_status"] == "Verified"
            and project["status"] in PUBLIC_PROJECT_STATUSES
        )
        if not membership and not is_public_project:
            return jsonify({"error": "Forbidden: this project is not publicly visible."}), 403
        if membership:
            updates = conn.execute(
                """
                SELECT pu.*, u.full_name AS posted_by_name
                FROM project_updates pu
                INNER JOIN users u ON u.id = pu.posted_by
                WHERE pu.project_id = ?
                ORDER BY pu.id DESC;
                """,
                (project_id,),
            ).fetchall()
        else:
            updates = conn.execute(
                """
                SELECT pu.id, pu.project_id, pu.ngo_id, pu.title, pu.content, pu.created_at,
                      u.full_name AS posted_by_name
                FROM project_updates pu
                INNER JOIN users u ON u.id = pu.posted_by
                WHERE pu.project_id = ? AND pu.is_public = 1
                ORDER BY pu.id DESC;
                """,
                (project_id,),
            ).fetchall()
        return jsonify({
            "project": dict(project),
            "updates": [dict(u) for u in updates],
        }), 200
    finally:
        conn.close()
@project_bp.route("/projects/<int:project_id>", methods=["PATCH"])
@login_required
def update_project(project_id):
    """Update a project's details or status (NGO Admin or can_manage_projects member only)."""
    data = request.get_json(silent=True)
    if not data:
        return jsonify({"error": "Request body must be valid JSON."}), 400
    conn = get_db_connection()
    try:
        project = conn.execute(
            """
            SELECT p.*, n.verification_status
            FROM projects p
            INNER JOIN ngos n ON n.id = p.ngo_id
            WHERE p.id = ?;
            """,
            (project_id,),
        ).fetchone()
        if not project:
            return jsonify({"error": "Project not found."}), 404
        membership = _get_active_membership(conn, project["ngo_id"], g.current_user["id"])
        if not _can_manage_ngo_projects(membership):
            return jsonify({"error": "Forbidden: you do not have permission to edit this project."}), 403
        updates = {}
        for field in ("title", "description", "objectives", "location", "start_date"):
            if field in data:
                val = str(data.get(field) or "").strip()
                if not val:
                    return jsonify({"error": f"{field} cannot be empty."}), 400
                updates[field] = val
        if "expected_end_date" in data:
            updates["expected_end_date"] = (data.get("expected_end_date") or "").strip() or None
        if "funding_goal" in data:
            try:
                goal = float(data.get("funding_goal"))
            except (TypeError, ValueError):
                return jsonify({"error": "funding_goal must be a valid number."}), 400
            if goal < 0:
                return jsonify({"error": "funding_goal cannot be negative."}), 400
            updates["funding_goal"] = goal
        set_published_at = False
        if "status" in data:
            new_status = str(data.get("status") or "").strip()
            if new_status not in ALLOWED_PROJECT_STATUSES:
                return jsonify({
                    "error": "status must be one of: Draft, Published, Active, Completed, On Hold, Cancelled."
                }), 400
            if new_status in PUBLIC_PROJECT_STATUSES and project["verification_status"] != "Verified":
                return jsonify({"error": "Only verified NGOs can publish projects."}), 403
            updates["status"] = new_status
            if new_status in PUBLIC_PROJECT_STATUSES and not project["published_at"]:
                set_published_at = True
        if not updates:
            return jsonify({"error": "No valid editable fields provided."}), 400
        set_clauses = [f"{col} = ?" for col in updates.keys()]
        if set_published_at:
            set_clauses.append("published_at = CURRENT_TIMESTAMP")
        set_clauses.append("updated_at = CURRENT_TIMESTAMP")
        values = list(updates.values()) + [project_id]
        conn.execute(
            f"UPDATE projects SET {', '.join(set_clauses)} WHERE id = ?;",
            values,
        )
        conn.execute(
            """
            INSERT INTO audit_logs (actor_user_id, ngo_id, action, entity_type, entity_id, details, ip_address)
            VALUES (?, ?, ?, ?, ?, ?, ?);
            """,
            (
                g.current_user["id"],
                project["ngo_id"],
                "PROJECT_UPDATED",
                "project",
                project_id,
                f"Updated project {project_id}: {', '.join(sorted(updates.keys()))}",
                request.remote_addr,
            ),
        )
        conn.commit()
        updated_project = conn.execute(
            "SELECT * FROM projects WHERE id = ?;",
            (project_id,),
        ).fetchone()
        return jsonify({
            "message": "Project updated successfully.",
            "project": dict(updated_project),
        }), 200
    finally:
        conn.close()
@project_bp.route("/projects/<int:project_id>/updates", methods=["POST"])
@login_required
def add_project_update(project_id):
    """Post a progress update for a project (NGO Admin or can_manage_projects member only)."""
    data = request.get_json(silent=True)
    if not data:
        return jsonify({"error": "Request body must be valid JSON."}), 400
    title = str(data.get("title") or "").strip()
    content = str(data.get("content") or "").strip()
    is_public_raw = data.get("is_public", 1)

    if not title or not content:
        return jsonify({"error": "title and content are required."}), 400
    if is_public_raw not in (0, 1, True, False):
        return jsonify({"error": "is_public must be 0/1 or boolean."}), 400
    is_public = 1 if is_public_raw else 0
    conn = get_db_connection()
    try:
        project = conn.execute(
            "SELECT id, ngo_id, title FROM projects WHERE id = ?;",
            (project_id,),
        ).fetchone()
        if not project:
            return jsonify({"error": "Project not found."}), 404
        membership = _get_active_membership(conn, project["ngo_id"], g.current_user["id"])
        if not _can_manage_ngo_projects(membership):
            return jsonify({"error": "Forbidden: you do not have permission to post updates."}), 403
        cursor = conn.execute(
            """
            INSERT INTO project_updates (project_id, ngo_id, title, content, is_public, posted_by)
            VALUES (?, ?, ?, ?, ?, ?);
            """,
            (project_id, project["ngo_id"], title, content, is_public, g.current_user["id"]),
        )
        update_id = cursor.lastrowid
        conn.execute(
            """
            INSERT INTO audit_logs (actor_user_id, ngo_id, action, entity_type, entity_id, details, ip_address)
            VALUES (?, ?, ?, ?, ?, ?, ?);
            """,
            (
                g.current_user["id"],
                project["ngo_id"],
                "PROJECT_UPDATE_POSTED",
                "project_update",
                update_id,
                f"Posted update '{title}' on project {project_id}",
                request.remote_addr,
            ),
        )
        conn.commit()
        row = conn.execute(
            "SELECT * FROM project_updates WHERE id = ?;",
            (update_id,),
        ).fetchone()
        return jsonify({
            "message": "Project update posted successfully.",
            "update": dict(row),
        }), 201
    finally:
        conn.close()