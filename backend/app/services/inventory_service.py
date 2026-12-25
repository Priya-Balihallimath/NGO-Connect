import sqlite3
from app.db import get_db_connection
ALLOWED_RESOURCE_CATEGORIES = (
    "Food",
    "Clothing",
    "Medical Supplies",
    "Books and Education",
    "Shelter and Bedding",
    "Equipment",
    "Other",
)
ALLOWED_ITEM_CONDITIONS = ("New", "Good", "Fair", "Refurbished")
ALLOWED_OFFER_STATUSES = ("Available", "Reserved", "Exhausted", "Closed")
def _clean_text(value):
    """Trim whitespace from a string value, or return None if empty."""
    if value is None or not isinstance(value, str):
        return None
    cleaned = value.strip()
    return cleaned if cleaned else None
def _parse_number(value, field_name, allow_zero=False):
    """Validate that value is a finite number (> 0, or >= 0 when allow_zero=True)."""
    if isinstance(value, bool):
        return None, f"{field_name} must be a valid number."
    try:
        num = round(float(value), 2)
    except (TypeError, ValueError):
        return None, f"{field_name} must be a valid number."
    if allow_zero and num < 0:
        return None, f"{field_name} cannot be negative."
    if not allow_zero and num <= 0:
        return None, f"{field_name} must be greater than 0."
    return num, None
def has_ngo_resource_access(conn, ngo_id, user_id):
    """Return True if user is an active ngo_admin or has can_manage_resources for ngo_id."""
    if not user_id:
        return False
    row = conn.execute(
        """
        SELECT member_role, can_manage_resources
        FROM ngo_members
        WHERE ngo_id = ? AND user_id = ? AND status = 'Active';
        """,
        (ngo_id, user_id),
    ).fetchone()
    if not row:
        return False
    return row["member_role"] == "ngo_admin" or row["can_manage_resources"] == 1
def create_resource_offer(ngo_id, actor_user_id, data):
    """Create a surplus resource offer for an NGO."""
    title = _clean_text(data.get("title"))
    category = _clean_text(data.get("category"))
    unit = _clean_text(data.get("unit"))
    location = _clean_text(data.get("location"))
    if not title or not category or not unit or not location:
        return None, "title, category, unit, and location are required.", 400
    if category not in ALLOWED_RESOURCE_CATEGORIES:
        return None, f"category must be one of: {', '.join(ALLOWED_RESOURCE_CATEGORIES)}.", 400
    quantity, err = _parse_number(data.get("quantity_available"), "quantity_available", allow_zero=False)
    if err:
        return None, err, 400
    raw_desc = data.get("description")
    if raw_desc is not None and not isinstance(raw_desc, str):
        return None, "description must be a text string.", 400
    description = _clean_text(raw_desc)
    item_condition = _clean_text(data.get("item_condition")) or "Good"
    if item_condition not in ALLOWED_ITEM_CONDITIONS:
        return None, f"item_condition must be one of: {', '.join(ALLOWED_ITEM_CONDITIONS)}.", 400
    status = _clean_text(data.get("status")) or "Available"
    if status not in ALLOWED_OFFER_STATUSES:
        return None, f"status must be one of: {', '.join(ALLOWED_OFFER_STATUSES)}.", 400
    conn = get_db_connection()
    try:
        ngo = conn.execute("SELECT id FROM ngos WHERE id = ?;", (ngo_id,)).fetchone()
        if not ngo:
            return None, "NGO not found.", 404
        cursor = conn.execute(
            """
            INSERT INTO resource_offers (
                ngo_id, title, category, description, quantity_available,
                unit, location, item_condition, status, created_by
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?);
            """,
            (
                ngo_id,
                title,
                category,
                description,
                quantity,
                unit,
                location,
                item_condition,
                status,
                actor_user_id,
            ),
        )
        conn.commit()
        row = conn.execute(
            "SELECT * FROM resource_offers WHERE id = ?;",
            (cursor.lastrowid,),
        ).fetchone()
        return dict(row), None, 201
    finally:
        conn.close()
def list_resource_offers(viewer_user_id=None, ngo_id=None, category=None, include_all_for_ngo=False):
    """List Available resource offers publicly, or all statuses for authorised NGO staff."""
    conn = get_db_connection()
    try:
        where_clauses = []
        params = []
        if include_all_for_ngo and ngo_id is not None:
            if not has_ngo_resource_access(conn, ngo_id, viewer_user_id):
                return None, "Forbidden: you do not have permission to manage resources for this NGO.", 403
            where_clauses.append("ro.ngo_id = ?")
            params.append(ngo_id)
        else:
            where_clauses.append("ro.status = 'Available'")
            if ngo_id is not None:
                where_clauses.append("ro.ngo_id = ?")
                params.append(ngo_id)
        if category:
            if category not in ALLOWED_RESOURCE_CATEGORIES:
                return None, f"category must be one of: {', '.join(ALLOWED_RESOURCE_CATEGORIES)}.", 400
            where_clauses.append("ro.category = ?")
            params.append(category)
        rows = conn.execute(
            f"""
            SELECT ro.id, ro.ngo_id, n.name AS ngo_name, ro.title, ro.category,
                   ro.description, ro.quantity_available, ro.unit, ro.location,
                   ro.item_condition, ro.status, ro.created_at, ro.updated_at
            FROM resource_offers ro
            INNER JOIN ngos n ON n.id = ro.ngo_id
            WHERE {' AND '.join(where_clauses)}
            ORDER BY ro.id DESC;
            """,
            params,
        ).fetchall()
        return [dict(r) for r in rows], None, 200
    finally:
        conn.close()
def get_resource_offer(offer_id, viewer_user_id=None):
    """Fetch one offer: Available publicly, non-Available only for owning NGO's authorised staff."""
    conn = get_db_connection()
    try:
        row = conn.execute(
            """
            SELECT ro.id, ro.ngo_id, n.name AS ngo_name, ro.title, ro.category,
                   ro.description, ro.quantity_available, ro.unit, ro.location,
                   ro.item_condition, ro.status, ro.created_by,
                   ro.created_at, ro.updated_at
            FROM resource_offers ro
            INNER JOIN ngos n ON n.id = ro.ngo_id
            WHERE ro.id = ?;
            """,
            (offer_id,),
        ).fetchone()
        if not row:
            return None, "Resource offer not found.", 404

        if row["status"] != "Available" and not has_ngo_resource_access(
            conn, row["ngo_id"], viewer_user_id
        ):
            return None, "Resource offer not found.", 404
        return dict(row), None, 200
    finally:
        conn.close()
def update_resource_offer(offer_id, actor_user_id, data):
    """Update a resource offer (authorised staff of the owning NGO only)."""
    conn = get_db_connection()
    try:
        existing = conn.execute(
            "SELECT * FROM resource_offers WHERE id = ?;",
            (offer_id,),
        ).fetchone()
        if not existing:
            return None, "Resource offer not found.", 404
        if not has_ngo_resource_access(conn, existing["ngo_id"], actor_user_id):
            return None, "Forbidden: you do not have permission to update this resource offer.", 403
        updates = {}
        for req_field in ("title", "unit", "location"):
            if req_field in data:
                if not isinstance(data.get(req_field), str):
                    return None, f"{req_field} must be a text string.", 400
                val = _clean_text(data.get(req_field))
                if not val:
                    return None, f"{req_field} cannot be empty.", 400
                updates[req_field] = val
        if "description" in data:
            raw_desc = data.get("description")
            if raw_desc is not None and not isinstance(raw_desc, str):
                return None, "description must be a text string.", 400
            updates["description"] = _clean_text(raw_desc)
        if "category" in data:
            cat = _clean_text(data.get("category"))
            if cat not in ALLOWED_RESOURCE_CATEGORIES:
                return None, f"category must be one of: {', '.join(ALLOWED_RESOURCE_CATEGORIES)}.", 400
            updates["category"] = cat
        if "item_condition" in data:
            cond = _clean_text(data.get("item_condition"))
            if cond not in ALLOWED_ITEM_CONDITIONS:
                return None, f"item_condition must be one of: {', '.join(ALLOWED_ITEM_CONDITIONS)}.", 400
            updates["item_condition"] = cond
        if "quantity_available" in data:
            qty, err = _parse_number(data.get("quantity_available"), "quantity_available", allow_zero=True)
            if err:
                return None, err, 400
            updates["quantity_available"] = qty
        if "status" in data:
            st = _clean_text(data.get("status"))
            if st not in ALLOWED_OFFER_STATUSES:
                return None, f"status must be one of: {', '.join(ALLOWED_OFFER_STATUSES)}.", 400
            updates["status"] = st
        if not updates:
            return None, "No valid offer fields provided to update.", 400
        set_clause = ", ".join(f"{col} = ?" for col in updates)
        values = list(updates.values()) + [offer_id]
        conn.execute(
            f"""
            UPDATE resource_offers
            SET {set_clause}, updated_at = CURRENT_TIMESTAMP
            WHERE id = ?;
            """,
            values,
        )
        conn.commit()
        updated = conn.execute(
            "SELECT * FROM resource_offers WHERE id = ?;",
            (offer_id,),
        ).fetchone()
        return dict(updated), None, 200
    finally:
        conn.close()
def create_resource_request(offer_id, requesting_ngo_id, actor_user_id, data):
    """Create a request from requesting_ngo_id for another NGO's Available offer."""
    quantity_requested, err = _parse_number(
        data.get("quantity_requested"), "quantity_requested", allow_zero=False
    )
    if err:
        return None, err, 400
    raw_reason = data.get("reason")
    if raw_reason is not None and not isinstance(raw_reason, str):
        return None, "reason must be a text string.", 400
    reason = _clean_text(raw_reason)
    conn = get_db_connection()
    try:
        if not has_ngo_resource_access(conn, requesting_ngo_id, actor_user_id):
            return None, "Forbidden: you do not have permission to request resources for this NGO.", 403
        offer = conn.execute(
            "SELECT * FROM resource_offers WHERE id = ?;",
            (offer_id,),
        ).fetchone()
        if not offer:
            return None, "Resource offer not found.", 404
        if offer["status"] != "Available":
            return None, "This resource offer is not currently Available.", 400
        if offer["ngo_id"] == requesting_ngo_id:
            return None, "An NGO cannot request its own resource offer.", 400
        if quantity_requested > offer["quantity_available"]:
            return None, (
                f"Requested quantity exceeds available stock ({offer['quantity_available']} {offer['unit']})."
            ), 400
        cursor = conn.execute(
            """
            INSERT INTO resource_requests (
                offer_id, offering_ngo_id, requesting_ngo_id,
                quantity_requested, reason, status, requested_by
            )
            VALUES (?, ?, ?, ?, ?, 'Pending', ?);
            """,
            (
                offer_id,
                offer["ngo_id"],
                requesting_ngo_id,
                quantity_requested,
                reason,
                actor_user_id,
            ),
        )
        conn.commit()
        row = conn.execute(
            "SELECT * FROM resource_requests WHERE id = ?;",
            (cursor.lastrowid,),
        ).fetchone()
        return dict(row), None, 201
    except sqlite3.IntegrityError:
        return None, "Invalid resource request.", 400
    finally:
        conn.close()
def list_ngo_resource_requests(ngo_id, actor_user_id, direction="all"):
    """List incoming, outgoing, or all resource requests for an NGO."""
    if direction not in ("all", "incoming", "outgoing"):
        return None, "direction must be one of: all, incoming, outgoing.", 400
    conn = get_db_connection()
    try:
        if not has_ngo_resource_access(conn, ngo_id, actor_user_id):
            return None, "Forbidden: you do not have permission to view resource requests for this NGO.", 403
        if direction == "incoming":
            where_sql = "rr.offering_ngo_id = ?"
            params = (ngo_id,)
        elif direction == "outgoing":
            where_sql = "rr.requesting_ngo_id = ?"
            params = (ngo_id,)
        else:
            where_sql = "(rr.offering_ngo_id = ? OR rr.requesting_ngo_id = ?)"
            params = (ngo_id, ngo_id)
        rows = conn.execute(
            f"""
            SELECT rr.*, ro.title AS offer_title, ro.category, ro.unit,
                   off_ngo.name AS offering_ngo_name,
                   req_ngo.name AS requesting_ngo_name
            FROM resource_requests rr
            INNER JOIN resource_offers ro ON ro.id = rr.offer_id
            INNER JOIN ngos off_ngo ON off_ngo.id = rr.offering_ngo_id
            INNER JOIN ngos req_ngo ON req_ngo.id = rr.requesting_ngo_id
            WHERE {where_sql}
            ORDER BY rr.id DESC;
            """,
            params,
        ).fetchall()
        return [dict(r) for r in rows], None, 200
    finally:
        conn.close()
def review_resource_request(request_id, actor_user_id, data):
    """Approve/reject a Pending request (offering NGO) or cancel it (requesting NGO)."""
    new_status = _clean_text(data.get("status"))
    raw_notes = data.get("review_notes")
    if raw_notes is not None and not isinstance(raw_notes, str):
        return None, "review_notes must be a text string.", 400
    review_notes = _clean_text(raw_notes)
    if new_status not in ("Approved", "Rejected", "Cancelled"):
        return None, "status must be one of: Approved, Rejected, Cancelled.", 400
    conn = get_db_connection()
    try:
        req_row = conn.execute(
            "SELECT * FROM resource_requests WHERE id = ?;",
            (request_id,),
        ).fetchone()
        if not req_row:
            return None, "Resource request not found.", 404
        if req_row["status"] != "Pending":
            return None, f"Only Pending requests can be updated (current status: '{req_row['status']}').", 400
        is_offering_staff = has_ngo_resource_access(conn, req_row["offering_ngo_id"], actor_user_id)
        is_requesting_staff = has_ngo_resource_access(conn, req_row["requesting_ngo_id"], actor_user_id)
        if new_status == "Cancelled":
            if not is_requesting_staff:
                return None, "Forbidden: only the requesting NGO can cancel this request.", 403
            conn.execute(
                """
                UPDATE resource_requests
                SET status = 'Cancelled', updated_at = CURRENT_TIMESTAMP
                WHERE id = ?;
                """,
                (request_id,),
            )
            conn.commit()
            updated = conn.execute(
                "SELECT * FROM resource_requests WHERE id = ?;", (request_id,)
            ).fetchone()
            return dict(updated), None, 200
        if not is_offering_staff:
            return None, "Forbidden: only the offering NGO can approve or reject this request.", 403
        if new_status == "Approved":
            offer = conn.execute(
                "SELECT * FROM resource_offers WHERE id = ?;",
                (req_row["offer_id"],),
            ).fetchone()
            if not offer or offer["quantity_available"] < req_row["quantity_requested"]:
                return None, "Insufficient quantity available to approve this request.", 400
            remaining = round(float(offer["quantity_available"]) - float(req_row["quantity_requested"]), 2)
            new_offer_status = "Exhausted" if remaining <= 0 else offer["status"]
            conn.execute(
                """
                UPDATE resource_offers
                SET quantity_available = ?,
                    status = ?,
                    updated_at = CURRENT_TIMESTAMP
                WHERE id = ?;
                """,
                (remaining, new_offer_status, offer["id"]),
            )
        conn.execute(
            """
            UPDATE resource_requests
            SET status = ?,
                review_notes = ?,
                reviewed_by = ?,
                reviewed_at = CURRENT_TIMESTAMP,
                updated_at = CURRENT_TIMESTAMP
            WHERE id = ?;
            """,
            (new_status, review_notes, actor_user_id, request_id),
        )
        conn.commit()
        updated = conn.execute(
            "SELECT * FROM resource_requests WHERE id = ?;", (request_id,)
        ).fetchone()
        return dict(updated), None, 200
    finally:
        conn.close()
def dispatch_resource_request(request_id, actor_user_id, data):
    """Record dispatch details for an Approved resource request (offering NGO only)."""
    dispatch_date = _clean_text(data.get("dispatch_date"))
    if not dispatch_date:
        return None, "dispatch_date is required.", 400
    for opt_field in ("tracking_info", "dispatch_notes"):
        raw_val = data.get(opt_field)
        if raw_val is not None and not isinstance(raw_val, str):
            return None, f"{opt_field} must be a text string.", 400
    tracking_info = _clean_text(data.get("tracking_info"))
    dispatch_notes = _clean_text(data.get("dispatch_notes"))
    conn = get_db_connection()
    try:
        req_row = conn.execute(
            "SELECT * FROM resource_requests WHERE id = ?;",
            (request_id,),
        ).fetchone()
        if not req_row:
            return None, "Resource request not found.", 404
        if not has_ngo_resource_access(conn, req_row["offering_ngo_id"], actor_user_id):
            return None, "Forbidden: only the offering NGO can dispatch this request.", 403
        if req_row["status"] != "Approved":
            return None, f"Only Approved requests can be dispatched (current status: '{req_row['status']}').", 400
        cursor = conn.execute(
            """
            INSERT INTO resource_dispatches (
                request_id, offering_ngo_id, requesting_ngo_id,
                dispatched_by, dispatch_date, tracking_info, dispatch_notes, status
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, 'Dispatched');
            """,
            (
                request_id,
                req_row["offering_ngo_id"],
                req_row["requesting_ngo_id"],
                actor_user_id,
                dispatch_date,
                tracking_info,
                dispatch_notes,
            ),
        )
        conn.execute(
            """
            UPDATE resource_requests
            SET status = 'Dispatched', updated_at = CURRENT_TIMESTAMP
            WHERE id = ?;
            """,
            (request_id,),
        )
        conn.commit()
        row = conn.execute(
            "SELECT * FROM resource_dispatches WHERE id = ?;",
            (cursor.lastrowid,),
        ).fetchone()
        return dict(row), None, 201
    except sqlite3.IntegrityError:
        return None, "This request has already been dispatched.", 409
    finally:
        conn.close()
def confirm_resource_receipt(dispatch_id, actor_user_id, data):
    """Confirm receipt of a dispatched shipment (requesting NGO only)."""
    raw_notes = data.get("receipt_notes")
    if raw_notes is not None and not isinstance(raw_notes, str):
        return None, "receipt_notes must be a text string.", 400
    receipt_notes = _clean_text(raw_notes)
    conn = get_db_connection()
    try:
        dispatch = conn.execute(
            "SELECT * FROM resource_dispatches WHERE id = ?;",
            (dispatch_id,),
        ).fetchone()
        if not dispatch:
            return None, "Dispatch record not found.", 404
        if not has_ngo_resource_access(conn, dispatch["requesting_ngo_id"], actor_user_id):
            return None, "Forbidden: only the requesting NGO can confirm receipt.", 403
        if dispatch["status"] != "Dispatched":
            return None, "Receipt has already been confirmed for this dispatch.", 400
        conn.execute(
            """
            UPDATE resource_dispatches
            SET status = 'Received',
                received_by = ?,
                received_at = CURRENT_TIMESTAMP,
                receipt_notes = ?,
                updated_at = CURRENT_TIMESTAMP
            WHERE id = ?;
            """,
            (actor_user_id, receipt_notes, dispatch_id),
        )
        conn.execute(
            """
            UPDATE resource_requests
            SET status = 'Received', updated_at = CURRENT_TIMESTAMP
            WHERE id = ?;
            """,
            (dispatch["request_id"],),
        )
        conn.commit()
        updated = conn.execute(
            "SELECT * FROM resource_dispatches WHERE id = ?;",
            (dispatch_id,),
        ).fetchone()
        return dict(updated), None, 200
    finally:
        conn.close()
def list_ngo_exchange_history(ngo_id, actor_user_id):
    """Return full resource exchange history (offers, requests, dispatches) for an NGO."""
    conn = get_db_connection()
    try:
        if not has_ngo_resource_access(conn, ngo_id, actor_user_id):
            return None, "Forbidden: you do not have permission to view exchange history for this NGO.", 403
        rows = conn.execute(
            """
            SELECT rr.id AS request_id,
                   rr.offer_id,
                   ro.title AS offer_title,
                   ro.category,
                   ro.unit,
                   rr.quantity_requested,
                   rr.status AS request_status,
                   rr.offering_ngo_id,
                   off_ngo.name AS offering_ngo_name,
                   rr.requesting_ngo_id,
                   req_ngo.name AS requesting_ngo_name,
                   rd.id AS dispatch_id,
                   rd.dispatch_date,
                   rd.tracking_info,
                   rd.status AS dispatch_status,
                   rd.received_at,
                   rr.created_at AS requested_at
            FROM resource_requests rr
            INNER JOIN resource_offers ro ON ro.id = rr.offer_id
            INNER JOIN ngos off_ngo ON off_ngo.id = rr.offering_ngo_id
            INNER JOIN ngos req_ngo ON req_ngo.id = rr.requesting_ngo_id
            LEFT JOIN resource_dispatches rd ON rd.request_id = rr.id
            WHERE rr.offering_ngo_id = ? OR rr.requesting_ngo_id = ?
            ORDER BY rr.id DESC;
            """,
            (ngo_id, ngo_id),
        ).fetchall()
        return [dict(r) for r in rows], None, 200
    finally:
        conn.close()