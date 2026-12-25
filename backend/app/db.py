import sqlite3
from app.config import config
def get_db_connection():
    conn = sqlite3.connect(config.DATABASE)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON;")
    return conn
if __name__ == "__main__":
    conn = get_db_connection()
    version = conn.execute("SELECT sqlite_version();").fetchone()[0]
    fk_status = conn.execute("PRAGMA foreign_keys;").fetchone()[0]
    print("Database connected successfully!")
    print("Database file path:",config.DATABASE)
    print("SQLite version:",version)
    print("Foreign keys enabled (1 = YES):",fk_status)
    conn.close()
