from flask import Flask, jsonify, render_template
from app.config import config
from app.db import get_db_connection
from app.routes.auth_routes import auth_bp
from app.routes.ngo_routes import ngo_bp
from app.routes.admin_routes import admin_bp
from app.routes.project_routes import project_bp
from app.routes.donation_routes import donation_bp
from app.routes.expense_routes import expense_bp
from app.routes.volunteer_routes import volunteer_bp
from app.routes.inventory_routes import inventory_bp
from app.routes.admin_routes import admin_bp, platform_bp

def create_app():
    app = Flask(__name__, template_folder='../../frontend')
    app.config.from_object(config)
    app.config["SESSION_COOKIE_HTTPONLY"] = True
    app.config["SESSION_COOKIE_SAMESITE"] = "Lax"

    app.register_blueprint(auth_bp)
    app.register_blueprint(ngo_bp)
    app.register_blueprint(admin_bp)
    app.register_blueprint(project_bp)
    app.register_blueprint(donation_bp)
    app.register_blueprint(expense_bp)
    app.register_blueprint(volunteer_bp)
    app.register_blueprint(inventory_bp)
    app.register_blueprint(platform_bp)

    @app.route("/")
    def landing_page():
        return render_template("public-landing.html")

    @app.route("/api/health", methods=["GET"])
    def health_check():
        conn = get_db_connection()
        try:
            conn.execute("SELECT 1;").fetchone()
            return jsonify({
                "status": "ok",
                "app": "NGO Connect Backend",
                "database": "connected"
            }), 200
        finally:
            conn.close()

    return app