import getpass
import sqlite3
from werkzeug.security import generate_password_hash
from app.db import get_db_connection
def create_super_admin():
    print("===NGO Connect: Create Platform Super Admin===")
    full_name = input("Full name: ").strip()
    email = input("Email address: ").strip().lower()
    phone = input("Phone (optional, press Enter to skip): ").strip() or None
    password = getpass.getpass("Password (min 8 chars): ")
    confirm_password = getpass.getpass("Confirm password: ")
    if not full_name:
        print("Error: Full name is required.")
        return
    if not email or "@" not in email or "." not in email.split("@")[-1]:
        print("Error: Please enter a valid email adress.")
        return
    if len(password) < 8:
        print("Error: Password must be at least 8 characters long.")
        return
    if password != confirm_password:
        print("Error: passwords do not match.")
        return
    password_hash = generate_password_hash(password)
    conn = get_db_connection()
    try:
        existing_user = conn.execute(
            "SELECT id FROM users WHERE email = ?;",
            (email,),
        ).fetchone()
        if existing_user:
            print("Error: A user with this email already exists.")
            return
        role_row = conn.execute(
            "SELECT id FROM roles WHERE name = ?;",
            ("super_admin",),
        ).fetchone()
        if not role_row:
               print("Error: 'super_admin' role not found. Run init_db.py first.")
               return
        cursor = conn.execute(
            """
            INSERT INTO users (full_name, email, phone, password_hash)
            VALUES (?, ?, ?, ?);
            """,
            (full_name, email, phone, password_hash),
        )
        new_user_id = cursor.lastrowid
        conn.execute(
            "INSERT INTO user_roles(user_id, role_id) VALUES(?, ?);",
            (new_user_id, role_row["id"])
        )
        conn.execute(
            """
            INSERT INTO audit_logs (actor_user_id, action, entity_type, entity_id, details)
            VALUES (?, ?, ?, ?, ?);
            """,
            (
                new_user_id,
                "SUPER_ADMIN_CREATED",
                "user",
                new_user_id,
                f"Super Admin account created via CLI for {email}",
            ),
        )
        conn.commit()
        print(f"Super Admin created successfully! (User ID: {new_user_id}, Email:{email})")
    except sqlite3.Error as err:
        conn.rollback()
        print("Database error while creating Super Admin:", err)
    finally:
        conn.close()
if __name__ == "__main__":
    create_super_admin()