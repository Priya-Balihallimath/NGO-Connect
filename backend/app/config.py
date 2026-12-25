import os

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

class config:
    SECRET_KEY = os.environ.get("SECRET_KEY", "ngo-connect-dev-only-key")
    DATABASE = os.path.join(
        BASE_DIR,
        "database",
        "ngo_connect.db"
    )