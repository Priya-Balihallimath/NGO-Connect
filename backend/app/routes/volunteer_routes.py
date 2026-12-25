from flask import Blueprint, g, jsonify, request, session
from app.auth_utils import login_required, role_required
from app.db import get_db_connection
from app.services.volunteer_service import (
    apply_to_opportunity,
    create_assignment,
    create_opportunity,
    create_volunteer_profile,
    get_opportunity,
    get_volunteer_profile,
    has_ngo_volunteer_access,
    list_ngo_applications,
    list_ngo_assignments,
    list_ngo_attendance,
    list_opportunities,
    list_volunteer_applications,
    list_volunteer_assignments,
    list_volunteer_attendance,
    record_attendance,
    update_application,
    update_assignment,
    update_opportunity,
    update_volunteer_profile,
    verify_attendance,
)
volunteer_bp = Blueprint("volunteers", __name__, url_prefix="/api")
@volunteer_bp.route("/volunteers/profile", methods=["POST"])
@role_required("volunteer")
def create_profile():
    """Create the authenticated volunteer's profile."""
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify({"error": "Request body must be valid JSON."}), 400
    profile, error, status_code = create_volunteer_profile(g.current_user["id"], data)
    if error:
        return jsonify({"error": error}), status_code
    return jsonify({
        "message": "Volunteer profile created successfully.",
        "profile": profile,
    }), status_code
@volunteer_bp.route("/volunteers/profile", methods=["GET"])
@role_required("volunteer")
def view_profile():
    """View the authenticated volunteer's profile."""
    profile, error, status_code = get_volunteer_profile(g.current_user["id"])
    if error:
        return jsonify({"error": error}), status_code

    return jsonify({"profile": profile}), status_code
@volunteer_bp.route("/volunteers/profile", methods=["PATCH"])
@role_required("volunteer")
def edit_profile():
    """Update the authenticated volunteer's profile."""
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify({"error": "Request body must be valid JSON."}), 400
    profile, error, status_code = update_volunteer_profile(g.current_user["id"], data)
    if error:
        return jsonify({"error": error}), status_code
    return jsonify({
        "message": "Volunteer profile updated successfully.",
        "profile": profile,
    }), status_code
@volunteer_bp.route("/opportunities", methods=["POST"])
@login_required
def add_opportunity():
    """Create a volunteer opportunity (NGO Admin or can_manage_volunteers only)."""
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify({"error": "Request body must be valid JSON."}), 400
    raw_ngo_id = data.get("ngo_id")
    if isinstance(raw_ngo_id, bool):
        return jsonify({"error": "ngo_id must be a valid integer."}), 400
    try:
        ngo_id = int(raw_ngo_id)
    except (TypeError, ValueError):
        return jsonify({"error": "ngo_id is required and must be a valid integer."}), 400
    conn = get_db_connection()
    try:
        if not has_ngo_volunteer_access(conn, ngo_id, g.current_user["id"]):
            return jsonify({
                "error": "Forbidden: you do not have permission to manage volunteers for this NGO."
            }), 403
    finally:
        conn.close()
    opportunity, error, status_code = create_opportunity(ngo_id, g.current_user["id"], data)
    if error:
        return jsonify({"error": error}), status_code

    return jsonify({
        "message": "Volunteer opportunity created successfully.",
        "opportunity": opportunity,
    }), status_code
@volunteer_bp.route("/opportunities", methods=["GET"])
def browse_opportunities():
    """Publicly list Open opportunities, or all statuses for authorised NGO staff."""
    raw_ngo_id = request.args.get("ngo_id")
    ngo_id = None
    if raw_ngo_id is not None:
        try:
            ngo_id = int(raw_ngo_id)
        except ValueError:
            return jsonify({"error": "ngo_id query parameter must be an integer."}), 400
    include_all = request.args.get("include_all", "").lower() == "true"
    viewer_user_id = session.get("user_id")
    if include_all and ngo_id is None:
        return jsonify({"error": "ngo_id is required when include_all=true."}), 400
    opportunities, error, status_code = list_opportunities(
        viewer_user_id=viewer_user_id,
        ngo_id=ngo_id,
        include_all_for_ngo=include_all,
    )
    if error:
        return jsonify({"error": error}), status_code
    return jsonify({"opportunities": opportunities}), status_code
@volunteer_bp.route("/opportunities/<int:opportunity_id>", methods=["GET"])
def view_opportunity(opportunity_id):
    """View a single opportunity (Open is public; non-Open requires NGO permission)."""
    viewer_user_id = session.get("user_id")
    opportunity, error, status_code = get_opportunity(opportunity_id, viewer_user_id)
    if error:
        return jsonify({"error": error}), status_code
    return jsonify({"opportunity": opportunity}), status_code
@volunteer_bp.route("/opportunities/<int:opportunity_id>", methods=["PATCH"])
@login_required
def edit_opportunity(opportunity_id):
    """Update an opportunity or its status (authorised NGO staff only)."""
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify({"error": "Request body must be valid JSON."}), 400
    opportunity, error, status_code = update_opportunity(
        opportunity_id, g.current_user["id"], data
    )
    if error:
        return jsonify({"error": error}), status_code

    return jsonify({
        "message": "Volunteer opportunity updated successfully.",
        "opportunity": opportunity,
    }), status_code
@volunteer_bp.route("/opportunities/<int:opportunity_id>/apply", methods=["POST"])
@role_required("volunteer")
def apply_opportunity(opportunity_id):
    """Apply to an Open volunteer opportunity (volunteer role only)."""
    data = request.get_json(silent=True) or {}
    if not isinstance(data, dict):
        return jsonify({"error": "Request body must be valid JSON."}), 400
    application, error, status_code = apply_to_opportunity(
        opportunity_id=opportunity_id,
        volunteer_user_id=g.current_user["id"],
        message=data.get("message"),
    )
    if error:
        return jsonify({"error": error}), status_code
    return jsonify({
        "message": "Application submitted successfully.",
        "application": application,
    }), status_code
@volunteer_bp.route("/volunteers/applications", methods=["GET"])
@role_required("volunteer")
def my_applications():
    """View the authenticated volunteer's own applications."""
    applications, error, status_code = list_volunteer_applications(g.current_user["id"])
    if error:
        return jsonify({"error": error}), status_code
    return jsonify({"applications": applications}), status_code
@volunteer_bp.route("/ngos/<int:ngo_id>/applications", methods=["GET"])
@login_required
def ngo_applications(ngo_id):
    """View volunteer applications for an NGO (authorised NGO staff only)."""
    applications, error, status_code = list_ngo_applications(ngo_id, g.current_user["id"])
    if error:
        return jsonify({"error": error}), status_code
    return jsonify({"applications": applications}), status_code
@volunteer_bp.route("/applications/<int:application_id>", methods=["PATCH"])
@login_required
def modify_application(application_id):
    """Withdraw own application (volunteer) or review application (authorised NGO staff)."""
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify({"error": "Request body must be valid JSON."}), 400
    application, error, status_code = update_application(
        application_id=application_id,
        actor_user_id=g.current_user["id"],
        data=data,
    )
    if error:
        return jsonify({"error": error}), status_code
    return jsonify({
        "message": "Application updated successfully.",
        "application": application,
    }), status_code
@volunteer_bp.route("/applications/<int:application_id>/assign", methods=["POST"])
@login_required
def assign_volunteer(application_id):
    """Assign a task to an Accepted volunteer application (authorised NGO staff only)."""
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify({"error": "Request body must be valid JSON."}), 400
    assignment, error, status_code = create_assignment(
        application_id=application_id,
        actor_user_id=g.current_user["id"],
        data=data,
    )
    if error:
        return jsonify({"error": error}), status_code
    return jsonify({
        "message": "Volunteer assigned successfully.",
        "assignment": assignment,
    }), status_code
@volunteer_bp.route("/volunteers/assignments", methods=["GET"])
@role_required("volunteer")
def my_assignments():
    """View the authenticated volunteer's own assignments."""
    assignments, error, status_code = list_volunteer_assignments(g.current_user["id"])
    if error:
        return jsonify({"error": error}), status_code
    return jsonify({"assignments": assignments}), status_code
@volunteer_bp.route("/ngos/<int:ngo_id>/assignments", methods=["GET"])
@login_required
def ngo_assignments(ngo_id):
    """View volunteer assignments for an NGO (authorised NGO staff only)."""
    assignments, error, status_code = list_ngo_assignments(ngo_id, g.current_user["id"])
    if error:
        return jsonify({"error": error}), status_code
    return jsonify({"assignments": assignments}), status_code
@volunteer_bp.route("/assignments/<int:assignment_id>", methods=["PATCH"])
@login_required
def modify_assignment(assignment_id):
    """Update task details or status of a volunteer assignment (authorised NGO staff only)."""
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify({"error": "Request body must be valid JSON."}), 400
    assignment, error, status_code = update_assignment(
        assignment_id=assignment_id,
        actor_user_id=g.current_user["id"],
        data=data,
    )
    if error:
        return jsonify({"error": error}), status_code
    return jsonify({
        "message": "Volunteer assignment updated successfully.",
        "assignment": assignment,
    }), status_code
@volunteer_bp.route("/assignments/<int:assignment_id>/attendance", methods=["POST"])
@login_required
def add_attendance(assignment_id):
    """Record attendance and completed hours for an assignment (starts unverified)."""
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify({"error": "Request body must be valid JSON."}), 400
    attendance, error, status_code = record_attendance(
        assignment_id=assignment_id,
        actor_user_id=g.current_user["id"],
        data=data,
    )
    if error:
        return jsonify({"error": error}), status_code
    return jsonify({
        "message": "Attendance recorded successfully.",
        "attendance": attendance,
    }), status_code
@volunteer_bp.route("/volunteers/attendance", methods=["GET"])
@role_required("volunteer")
def my_attendance():
    """View the authenticated volunteer's attendance records and verified hours."""
    result, error, status_code = list_volunteer_attendance(g.current_user["id"])
    if error:
        return jsonify({"error": error}), status_code
    return jsonify(result), status_code
@volunteer_bp.route("/ngos/<int:ngo_id>/attendance", methods=["GET"])
@login_required
def ngo_attendance(ngo_id):
    """View attendance records and verified hours for an NGO (authorised staff only)."""
    result, error, status_code = list_ngo_attendance(ngo_id, g.current_user["id"])
    if error:
        return jsonify({"error": error}), status_code
    return jsonify(result), status_code
@volunteer_bp.route("/attendance/<int:attendance_id>/verify", methods=["PATCH"])
@login_required
def approve_attendance(attendance_id):
    """Verify a volunteer attendance record (authorised NGO staff only, no self-verify)."""
    attendance, error, status_code = verify_attendance(
        attendance_id=attendance_id,
        actor_user_id=g.current_user["id"],
    )
    if error:
        return jsonify({"error": error}), status_code
    return jsonify({
        "message": "Attendance verified successfully.",
        "attendance": attendance,
    }), status_code