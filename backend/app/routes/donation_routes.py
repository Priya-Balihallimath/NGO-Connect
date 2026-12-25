
import io

from flask import Blueprint, g, jsonify, request, send_file

from app.auth_utils import login_required, ngo_permission_required
from app.db import get_db_connection

from app.services.donation_service import (
    configure_ngo_payout_account,
    create_payment_order,
    create_pending_donation,
    generate_receipt_pdf_bytes,
    process_payment_webhook,
)


donation_bp = Blueprint("donations", __name__, url_prefix="/api")


def _can_view_donation(conn, donation_row, current_user):
    """Check whether the user can view a donation."""

    if donation_row["donor_user_id"] == current_user["id"]:
        return True

    if "super_admin" in current_user["roles"]:
        return True

    membership = conn.execute(
        """
        SELECT member_role, can_view_donations
        FROM ngo_members
        WHERE ngo_id = ?
        AND user_id = ?
        AND status = 'Active';
        """,
        (donation_row["ngo_id"], current_user["id"]),
    ).fetchone()

    if not membership:
        return False

    return (
        membership["member_role"] == "ngo_admin"
        or membership["can_view_donations"] == 1
    )


# --------------------------------------------------
# 1. NGO PAYOUT ACCOUNT ONBOARDING
# --------------------------------------------------

@donation_bp.route(
    "/ngos/<int:ngo_id>/payout-onboarding",
    methods=["POST"]
)
@ngo_permission_required()
def onboard_ngo_payout(ngo_id):

    if g.ngo_membership["member_role"] != "ngo_admin":
        return jsonify({
            "error": "Forbidden: only an NGO Admin can configure payout accounts."
        }), 403

    data = request.get_json(silent=True)

    if not data:
        return jsonify({
            "error": "Request body must be valid JSON."
        }), 400

    result, error, status_code = configure_ngo_payout_account(
        ngo_id=ngo_id,
        actor_user_id=g.current_user["id"],
        bank_name=data.get("bank_name"),
        account_number=data.get("account_number"),
        ifsc_code=data.get("ifsc_code"),
        ip_address=request.remote_addr,
    )

    if error:
        return jsonify({"error": error}), status_code

    return jsonify({
        "message": "Official NGO payout account configured and donations enabled.",
        "payout_account": result,
    }), status_code


# --------------------------------------------------
# 2. LIST NGO REPRESENTATIVES
# --------------------------------------------------

@donation_bp.route(
    "/ngos/<int:ngo_id>/representatives",
    methods=["GET"]
)
def list_ngo_representatives(ngo_id):

    conn = get_db_connection()

    try:
        ngo = conn.execute(
            """
            SELECT id, name, verification_status
            FROM ngos
            WHERE id = ?;
            """,
            (ngo_id,),
        ).fetchone()

        if not ngo or ngo["verification_status"] != "Verified":
            return jsonify({
                "error": "Verified NGO not found."
            }), 404

        rows = conn.execute(
            """
            SELECT
                nm.id AS representative_member_id,
                u.full_name,
                nm.designation
            FROM ngo_members nm
            INNER JOIN users u ON u.id = nm.user_id
            WHERE nm.ngo_id = ?
            AND nm.status = 'Active'
            AND nm.is_representative = 1
            ORDER BY nm.id ASC;
            """,
            (ngo_id,),
        ).fetchall()

        return jsonify({
            "ngo_id": ngo_id,
            "ngo_name": ngo["name"],
            "representatives": [dict(r) for r in rows],
        }), 200

    finally:
        conn.close()


# --------------------------------------------------
# 3. CREATE DONATION
# --------------------------------------------------

@donation_bp.route("/donations", methods=["POST"])
@login_required
def create_donation():

    data = request.get_json(silent=True)

    if not data:
        return jsonify({
            "error": "Request body must be valid JSON."
        }), 400

    try:
        ngo_id = int(data.get("ngo_id"))
    except (TypeError, ValueError):
        return jsonify({
            "error": "ngo_id must be a valid integer."
        }), 400

    project_id = data.get("project_id")

    if project_id is not None:
        try:
            project_id = int(project_id)
        except (TypeError, ValueError):
            return jsonify({
                "error": "project_id must be a valid integer."
            }), 400

    rep_id = data.get("representative_member_id")

    if rep_id is not None:
        try:
            rep_id = int(rep_id)
        except (TypeError, ValueError):
            return jsonify({
                "error": "representative_member_id must be a valid integer."
            }), 400

    result, error, status_code = create_pending_donation(
        donor_user_id=g.current_user["id"],
        ngo_id=ngo_id,
        amount=data.get("amount"),
        project_id=project_id,
        representative_member_id=rep_id,
        is_anonymous=data.get("is_anonymous", False),
    )

    if error:
        return jsonify({"error": error}), status_code

    return jsonify({
        "message": "Pending donation created. Proceed to create a payment order.",
        "donation": result,
    }), status_code
@donation_bp.route(
    "/payments/create-order",
    methods=["POST"]
)
@login_required
def create_order():
    data = request.get_json(silent=True)
    if not data:
        return jsonify({
            "error": "Request body must be valid JSON."
        }), 400
    try:
        donation_id = int(data.get("donation_id"))
    except (TypeError, ValueError):
        return jsonify({
            "error": "donation_id must be a valid integer."
        }), 400
    result, error, status_code = create_payment_order(
        donor_user_id=g.current_user["id"],
        donation_id=donation_id,
    )
    if error:
        return jsonify({"error": error}), status_code

    return jsonify({
        "message": "Test-gateway payment order created.",
        "payment_order": result,
    }), status_code
@donation_bp.route(
    "/payments/webhook",
    methods=["POST"]
)
def payment_webhook():
    data = request.get_json(silent=True)
    signature = request.headers.get("X-Webhook-Signature")

    result, error, status_code = process_payment_webhook(
        data,
        signature
    )
    if error:
        return jsonify({"error": error}), status_code
    return jsonify(result), status_code
@donation_bp.route(
    "/donations/history",
    methods=["GET"]
)
@login_required
def donation_history():
    conn = get_db_connection()
    try:
        rows = conn.execute(
            """
            SELECT
                d.id,
                d.ngo_id,
                n.name AS ngo_name,
                d.project_id,
                p.title AS project_title,
                d.representative_member_id,
                rep_u.full_name AS representative_name,
                d.amount,
                d.currency,
                d.is_anonymous,
                d.status,
                d.created_at,
                dr.receipt_number
            FROM donations d
            INNER JOIN ngos n ON n.id = d.ngo_id
            LEFT JOIN projects p ON p.id = d.project_id
            LEFT JOIN ngo_members nm
                ON nm.id = d.representative_member_id
            LEFT JOIN users rep_u ON rep_u.id = nm.user_id
            LEFT JOIN donation_receipts dr
                ON dr.donation_id = d.id
            WHERE d.donor_user_id = ?
            ORDER BY d.id DESC;
            """,
            (g.current_user["id"],),
        ).fetchall()
        return jsonify({
            "count": len(rows),
            "donations": [dict(r) for r in rows],
        }), 200
    finally:
        conn.close()
@donation_bp.route(
    "/ngos/<int:ngo_id>/donations",
    methods=["GET"]
)
@ngo_permission_required("can_view_donations")
def list_ngo_donations(ngo_id):
    conn = get_db_connection()
    try:
        rows = conn.execute(
            """
            SELECT
                d.id,
                d.project_id,
                p.title AS project_title,
                CASE
                    WHEN d.is_anonymous = 1
                    THEN 'Anonymous Donor'
                    ELSE u.full_name
                END AS donor_display_name,
                d.representative_member_id,
                rep_u.full_name AS representative_name,
                d.amount,
                d.currency,
                d.is_anonymous,
                d.status,
                d.created_at,
                dr.receipt_number
            FROM donations d
            INNER JOIN users u ON u.id = d.donor_user_id
            LEFT JOIN projects p ON p.id = d.project_id
            LEFT JOIN ngo_members nm
                ON nm.id = d.representative_member_id
            LEFT JOIN users rep_u ON rep_u.id = nm.user_id
            LEFT JOIN donation_receipts dr
                ON dr.donation_id = d.id
            WHERE d.ngo_id = ?
            ORDER BY d.id DESC;
            """,
            (ngo_id,),
        ).fetchall()

        return jsonify({
            "ngo_id": ngo_id,
            "count": len(rows),
            "donations": [dict(r) for r in rows],
        }), 200

    finally:
        conn.close()
@donation_bp.route(
    "/donations/<int:donation_id>",
    methods=["GET"]
)
@login_required
def get_donation_detail(donation_id):
    conn = get_db_connection()
    try:
        row = conn.execute(
            """
            SELECT
                d.*,
                n.name AS ngo_name,
                p.title AS project_title,
                rep_u.full_name AS representative_name,
                dr.receipt_number
            FROM donations d
            INNER JOIN ngos n ON n.id = d.ngo_id
            LEFT JOIN projects p ON p.id = d.project_id
            LEFT JOIN ngo_members nm
                ON nm.id = d.representative_member_id
            LEFT JOIN users rep_u ON rep_u.id = nm.user_id
            LEFT JOIN donation_receipts dr
                ON dr.donation_id = d.id
            WHERE d.id = ?;
            """,
            (donation_id,),
        ).fetchone()
        if not row:
            return jsonify({
                "error": "Donation not found."
            }), 404
        if not _can_view_donation(conn, row, g.current_user):
            return jsonify({
                "error": "Forbidden: you cannot view this donation."
            }), 403
        return jsonify({
            "donation": dict(row)
        }), 200
    finally:
        conn.close()
@donation_bp.route(
    "/donations/<int:donation_id>/receipt",
    methods=["GET"]
)
@login_required
def get_donation_receipt(donation_id):
    conn = get_db_connection()
    try:
        donation = conn.execute(
            """
            SELECT id, ngo_id, donor_user_id, status
            FROM donations
            WHERE id = ?;
            """,
            (donation_id,),
        ).fetchone()
        if not donation:
            return jsonify({
                "error": "Donation not found."
            }), 404
        if not _can_view_donation(conn, donation, g.current_user):
            return jsonify({
                "error": "Forbidden: you cannot view this receipt."
            }), 403
        receipt = conn.execute(
            """
            SELECT *
            FROM donation_receipts
            WHERE donation_id = ?;
            """,
            (donation_id,),
        ).fetchone()
        if not receipt:
            return jsonify({
                "error": f"No receipt available. Donation status is '{donation['status']}'."
            }), 404
        return jsonify({
            "receipt": dict(receipt)
        }), 200
    finally:
        conn.close()
@donation_bp.route(
    "/donations/<int:donation_id>/receipt/pdf",
    methods=["GET"]
)
@login_required
def download_donation_receipt_pdf(donation_id):
    conn = get_db_connection()
    try:
        donation = conn.execute(
            """
            SELECT id, ngo_id, donor_user_id, status
            FROM donations
            WHERE id = ?;
            """,
            (donation_id,),
        ).fetchone()

        if not donation:
            return jsonify({
                "error": "Donation not found."
            }), 404
        if not _can_view_donation(conn, donation, g.current_user):
            return jsonify({
                "error": "Forbidden: you cannot download this receipt."
            }), 403
        receipt = conn.execute(
            """
            SELECT *
            FROM donation_receipts
            WHERE donation_id = ?;
            """,
            (donation_id,),
        ).fetchone()
        if not receipt:
            return jsonify({
                "error": f"No receipt available. Donation status is '{donation['status']}'."
            }), 404
        pdf_bytes = generate_receipt_pdf_bytes(dict(receipt))
        return send_file(
            io.BytesIO(pdf_bytes),
            mimetype="application/pdf",
            as_attachment=True,
            download_name=f"{receipt['receipt_number']}.pdf",
        )
    finally:
        conn.close()