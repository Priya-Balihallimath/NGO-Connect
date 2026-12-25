from functools import wraps
from flask import g, jsonify, session
from app.db import get_db_connection
def get_user_roles(conn, user_id):
    rows = conn.execute(
        """
        SELECT r.name
        FROM roles r
        INNER JOIN user_roles ur ON ur.role_id = r.id
        WHERE ur.user_id = ?
        ORDER BY r.name;
        """,
        (user_id,),
    ).fetchall()
    return [row["name"] for row in rows]
def login_required(view_func):
    @wraps(view_func)
    def wrapper(*args, **kwargs):
        user_id = session.get("user_id")
        if not user_id:
            return jsonify({"error": "Authentication required."}), 401
        conn = get_db_connection()
        try:
            user = conn.execute(
                """
                SELECT id, full_name, email, phone, is_active, created_at
                FROM users
                WHERE id = ?;
                """,
                (user_id,),
            ).fetchone()
            if not user or user["is_active"] != 1:
                session.clear()
                return jsonify({"error": "Authentication required."}), 401
            roles = get_user_roles(conn, user["id"])
            g.current_user = {
                "id": user["id"],
                "full_name": user["full_name"],
                "email": user["email"],
                "phone": user["phone"],
                "roles": roles,
                "created_at": user["created_at"],
            }
        finally:
            conn.close()
        return view_func(*args, **kwargs)
    return wrapper
def role_required(*allowed_roles):
    def decorator(view_func):
        @wraps(view_func)
        @login_required
        def wrapper(*args, **kwargs):
            user_roles = set(g.current_user["roles"])
            if not user_roles.intersection(allowed_roles):
                return jsonify({
                    "error": "Forbidden: you do not have the required role."
                }), 403
            return view_func(*args, **kwargs)
        return wrapper
    return decorator
def ngo_permission_required(permission=None):
    def decorator(view_func):
        @wraps(view_func)
        @login_required
        def wrapper(*args, **kwargs):
            ngo_id = kwargs.get("ngo_id")
            if ngo_id is None:
                return jsonify({"error": "NGO ID is required."}), 400
            conn = get_db_connection()
            try:
                membership = conn.execute(
                    """
                    SELECT *
                    FROM ngo_members
                    WHERE ngo_id = ? AND user_id = ? AND status = 'Active';
                    """,
                    (ngo_id, g.current_user["id"]),
                ).fetchone()
                if not membership:
                    return jsonify({
                        "error": "Forbidden: you do not belong to this NGO workspace."
                    }), 403
                if permission and membership["member_role"] != "ngo_admin":
                    if membership[permission] != 1:
                        return jsonify({
                            "error": f"Forbidden: missing NGO permission '{permission}'."
                        }), 403
                g.ngo_membership = dict(membership)
            finally:
                conn.close()
            return view_func(*args, **kwargs)
        return wrapper
    return decorator