import os
import sqlite3
from app.config import BASE_DIR, config
from app.db import get_db_connection

def init_database():
    """Read database/schema.sql and run it against ngo_connect.db."""
    schema_path = os.path.join(BASE_DIR, "database", "schema.sql")

    if not os.path.exists(schema_path):
        print("Error: schema.sql was not found at:", schema_path)
        return

    with open(schema_path, "r", encoding="utf-8") as schema_file:
        schema_sql = schema_file.read()

    if not schema_sql.strip():
        print("Error: schema.sql is empty.")
        return

    conn = get_db_connection()
    try:
        conn.executescript(schema_sql)
        conn.commit()

        tables = conn.execute(
            "SELECT name FROM sqlite_master WHERE type = ? ORDER BY name;",
            ("table",),
        ).fetchall()
        roles = conn.execute("SELECT id, name FROM roles ORDER BY id;").fetchall()

        print("Database initialized successfully!")
        print("Database file:", config.DATABASE)
        print("Tables in database:", [row["name"] for row in tables])
        print("Default roles:", [dict(row) for row in roles])
    except sqlite3.Error as err:
        conn.rollback()
        print("Database error while running schema.sql:", err)
    finally:
        conn.close()
if __name__ == "__main__":
    init_database()
