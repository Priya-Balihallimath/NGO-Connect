import sqlite3
from flask import Blueprint, jsonify, request, session
from werkzeug.security import check_password_hash, generate_password_hash
from app.db import get_db_connection

auth_bp = Blueprint("auth", __name__, url_prefix="/api/auth")
ALLOWED_PUBLIC_ROLES = {"donor", "volunteer",}
def _get_user_roles(conn, user_id):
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
@auth_bp.route("/register", methods=["POST"])
def register():
    data = request.get_json(silent=True)
    if not data:
        return jsonify({"error": "Request body must be valid JSON."}), 400

    full_name = (data.get("full_name") or "").strip()
    email = (data.get("email") or "").strip().lower()
    phone = (data.get("phone") or "").strip() or None
    password = data.get("password") or ""
    role_name = (data.get("role") or "donor").strip().lower()

    if not full_name:
        return jsonify({"error": "full_name is required."}), 400
    if not email or "@" not in email or "." not in email.split("@")[-1]:
        return jsonify({"error": "A valid email address is required."}), 400
    if len(password) < 8:
        return jsonify({"error": "Password must be at least 8 characters long."}), 400
    if role_name not in ALLOWED_PUBLIC_ROLES:
        return jsonify({
            "error": "Invalid or restricted role. Allowed roles: donor, volunteer, ngo_admin."
        }), 403
    password_hash = generate_password_hash(password)
    conn = get_db_connection()
    try:
        existing_user = conn.execute(
            "SELECT id FROM users WHERE email = ?;",
            (email,),
        ).fetchone()
        if existing_user:
            return jsonify({"error": "An account with this email already exists."}), 409
        role_row = conn.execute(
            "SELECT id, name FROM roles WHERE name = ?;",
            (role_name,),
        ).fetchone()
        if not role_row:
            return jsonify({"error": "Configured role was not found in database."}), 500
        cursor = conn.execute(
            """
            INSERT INTO users (full_name, email, phone, password_hash)
            VALUES (?, ?, ?, ?);
            """,
            (full_name, email, phone, password_hash),
        )
        new_user_id = cursor.lastrowid
        conn.execute(
            "INSERT INTO user_roles (user_id, role_id) VALUES (?, ?);",
            (new_user_id, role_row["id"]),
        )
        conn.commit()
        return jsonify({
            "message": "User registered successfully.",
            "user": {
                "id": new_user_id,
                "full_name": full_name,
                "email": email,
                "phone": phone,
                "roles": [role_row["name"]],
            },
        }), 201
    except sqlite3.IntegrityError:
        conn.rollback()
        return jsonify({"error": "Could not create account due to duplicate or invalid data."}), 409
    finally:
        conn.close()
@auth_bp.route("/login", methods=["POST"])
def login():
    data = request.get_json(silent=True)
    if not data:
        return jsonify({"error": "Request body must be valid JSON."}), 400

    email = (data.get("email") or "").strip().lower()
    password = data.get("password") or ""

    if not email or not password:
        return jsonify({"error": "email and password are required."}), 400

    conn = get_db_connection()
    try:
        user = conn.execute(
            """
            SELECT id, full_name, email, phone, password_hash, is_active
            FROM users
            WHERE email = ?;
            """,
            (email,),
        ).fetchone()

        if not user or not check_password_hash(user["password_hash"], password):
            return jsonify({"error": "Invalid email or password."}), 401

        if user["is_active"] != 1:
            return jsonify({"error": "Your account is inactive. Please contact support."}), 403

        roles = _get_user_roles(conn, user["id"])

        session.clear()
        session["user_id"] = user["id"]

        return jsonify({
            "message": "Login successful.",
            "user": {
                "id": user["id"],
                "full_name": user["full_name"],
                "email": user["email"],
                "phone": user["phone"],
                "roles": roles,
            },
        }), 200
    finally:
        conn.close()


@auth_bp.route("/logout", methods=["POST"])
def logout():
    session.clear()
    return jsonify({"message": "Logged out successfully."}), 200


@auth_bp.route("/me", methods=["GET"])
def get_current_user():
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

        roles = _get_user_roles(conn, user["id"])

        return jsonify({
            "user": {
                "id": user["id"],
                "full_name": user["full_name"],
                "email": user["email"],
                "phone": user["phone"],
                "roles": roles,
                "created_at": user["created_at"],
            }
        }), 200
    finally:
        conn.close()