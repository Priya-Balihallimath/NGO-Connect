from flask import Blueprint, g, jsonify, request, session
from app.auth_utils import login_required
from app.db import get_db_connection
from app.services.inventory_service import (
    confirm_resource_receipt,
    create_resource_offer,
    create_resource_request,
    dispatch_resource_request,
    get_resource_offer,
    has_ngo_resource_access,
    list_ngo_exchange_history,
    list_ngo_resource_requests,
    list_resource_offers,
    review_resource_request,
    update_resource_offer,
)
inventory_bp = Blueprint("inventory", __name__, url_prefix="/api")
@inventory_bp.route("/resources/offers", methods=["POST"])
@login_required
def add_resource_offer():
    """Create a surplus resource offer (NGO Admin or can_manage_resources only)."""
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
        if not has_ngo_resource_access(conn, ngo_id, g.current_user["id"]):
            return jsonify({
                "error": "Forbidden: you do not have permission to manage resources for this NGO."
            }), 403
    finally:
        conn.close()
    offer, error, status_code = create_resource_offer(ngo_id, g.current_user["id"], data)
    if error:
        return jsonify({"error": error}), status_code
    return jsonify({
        "message": "Resource offer created successfully.",
        "offer": offer,
    }), status_code
@inventory_bp.route("/resources/offers", methods=["GET"])
def browse_resource_offers():
    """Publicly list Available resource offers (optional ?ngo_id=, ?category=, ?include_all=true)."""
    raw_ngo_id = request.args.get("ngo_id")
    ngo_id = None
    if raw_ngo_id is not None:
        try:
            ngo_id = int(raw_ngo_id)
        except ValueError:
            return jsonify({"error": "ngo_id query parameter must be an integer."}), 400
    category = request.args.get("category")
    include_all = request.args.get("include_all", "").lower() == "true"
    if include_all and ngo_id is None:
        return jsonify({"error": "ngo_id is required when include_all=true."}), 400
    offers, error, status_code = list_resource_offers(
        viewer_user_id=session.get("user_id"),
        ngo_id=ngo_id,
        category=category,
        include_all_for_ngo=include_all,
    )
    if error:
        return jsonify({"error": error}), status_code
    return jsonify({"offers": offers}), status_code
@inventory_bp.route("/resources/offers/<int:offer_id>", methods=["GET"])
def view_resource_offer(offer_id):
    """View a single resource offer (Available is public; others require NGO permission)."""
    offer, error, status_code = get_resource_offer(offer_id, session.get("user_id"))
    if error:
        return jsonify({"error": error}), status_code
    return jsonify({"offer": offer}), status_code
@inventory_bp.route("/resources/offers/<int:offer_id>", methods=["PATCH"])
@login_required
def edit_resource_offer(offer_id):
    """Update a resource offer (authorised NGO staff only)."""
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify({"error": "Request body must be valid JSON."}), 400
    offer, error, status_code = update_resource_offer(
        offer_id, g.current_user["id"], data
    )
    if error:
        return jsonify({"error": error}), status_code
    return jsonify({
        "message": "Resource offer updated successfully.",
        "offer": offer,
    }), status_code
@inventory_bp.route("/resources/offers/<int:offer_id>/requests", methods=["POST"])
@login_required
def request_resource(offer_id):
    """Request resources from another NGO's Available offer."""
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify({"error": "Request body must be valid JSON."}), 400
    raw_req_ngo_id = data.get("requesting_ngo_id")
    if isinstance(raw_req_ngo_id, bool):
        return jsonify({"error": "requesting_ngo_id must be a valid integer."}), 400
    try:
        requesting_ngo_id = int(raw_req_ngo_id)
    except (TypeError, ValueError):
        return jsonify({"error": "requesting_ngo_id is required and must be a valid integer."}), 400
    req_row, error, status_code = create_resource_request(
        offer_id=offer_id,
        requesting_ngo_id=requesting_ngo_id,
        actor_user_id=g.current_user["id"],
        data=data,
    )
    if error:
        return jsonify({"error": error}), status_code
    return jsonify({
        "message": "Resource request submitted successfully.",
        "request": req_row,
    }), status_code
@inventory_bp.route("/ngos/<int:ngo_id>/resource-requests", methods=["GET"])
@login_required
def ngo_resource_requests(ngo_id):
    """List incoming, outgoing, or all resource requests for an NGO."""
    direction = request.args.get("direction", "all").lower()
    requests_list, error, status_code = list_ngo_resource_requests(
        ngo_id=ngo_id,
        actor_user_id=g.current_user["id"],
        direction=direction,
    )
    if error:
        return jsonify({"error": error}), status_code
    return jsonify({"requests": requests_list}), status_code
@inventory_bp.route("/resources/requests/<int:request_id>", methods=["PATCH"])
@login_required
def update_resource_request(request_id):
    """Approve/reject a Pending request (offering NGO) or cancel it (requesting NGO)."""
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify({"error": "Request body must be valid JSON."}), 400
    req_row, error, status_code = review_resource_request(
        request_id=request_id,
        actor_user_id=g.current_user["id"],
        data=data,
    )
    if error:
        return jsonify({"error": error}), status_code
    return jsonify({
        "message": "Resource request updated successfully.",
        "request": req_row,
    }), status_code
@inventory_bp.route("/resources/requests/<int:request_id>/dispatch", methods=["POST"])
@login_required
def dispatch_request(request_id):
    """Mark an Approved resource request as Dispatched (offering NGO only)."""
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify({"error": "Request body must be valid JSON."}), 400
    dispatch, error, status_code = dispatch_resource_request(
        request_id=request_id,
        actor_user_id=g.current_user["id"],
        data=data,
    )
    if error:
        return jsonify({"error": error}), status_code
    return jsonify({
        "message": "Resource dispatched successfully.",
        "dispatch": dispatch,
    }), status_code
@inventory_bp.route("/resources/dispatches/<int:dispatch_id>/receive", methods=["PATCH"])
@login_required
def receive_dispatch(dispatch_id):
    """Confirm receipt of a dispatched resource (requesting NGO only)."""
    data = request.get_json(silent=True) or {}
    if not isinstance(data, dict):
        return jsonify({"error": "Request body must be valid JSON."}), 400
    dispatch, error, status_code = confirm_resource_receipt(
        dispatch_id=dispatch_id,
        actor_user_id=g.current_user["id"],
        data=data,
    )
    if error:
        return jsonify({"error": error}), status_code
    return jsonify({
        "message": "Resource receipt confirmed successfully.",
        "dispatch": dispatch,
    }), status_code
@inventory_bp.route("/ngos/<int:ngo_id>/resource-exchanges", methods=["GET"])
@login_required
def ngo_exchange_history(ngo_id):
    """View full resource exchange history for an NGO (authorised staff only)."""
    history, error, status_code = list_ngo_exchange_history(
        ngo_id=ngo_id,
        actor_user_id=g.current_user["id"],
    )
    if error:
        return jsonify({"error": error}), status_code

    return jsonify({"exchanges": history}), status_code