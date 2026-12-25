from datetime import datetime, timezone
import hashlib
import hmac
import json
import sqlite3
import uuid
from app.config import config
from app.db import get_db_connection
from fpdf import FPDF
from fpdf.enums import XPos, YPos
def _get_webhook_secret():
    """Return the server-side secret used to verify payment webhook signatures."""
    return getattr(config, "WEBHOOK_SECRET", f"{config.SECRET_KEY}_test_webhook")
def compute_webhook_signature(provider_order_id, provider_payment_id, event_status, amount, webhook_event_id):
    """Compute an HMAC-SHA256 signature for test-gateway webhook payloads."""
    message = f"{provider_order_id}|{provider_payment_id}|{event_status}|{float(amount):.2f}|{webhook_event_id}"
    return hmac.new(
        _get_webhook_secret().encode("utf-8"),
        message.encode("utf-8"),
        hashlib.sha256,
    ).hexdigest()
def verify_webhook_signature(provider_order_id, provider_payment_id, event_status, amount, webhook_event_id, provided_sig):
    """Safely verify a webhook signature in constant time."""
    if not provided_sig:
        return False
    expected = compute_webhook_signature(
        provider_order_id, provider_payment_id, event_status, amount, webhook_event_id
    )
    return hmac.compare_digest(expected, str(provided_sig).strip())
def configure_ngo_payout_account(ngo_id, actor_user_id, bank_name, account_number, ifsc_code, ip_address=None):
    """Onboard a verified NGO's official institutional payout account (NGO Admin only).
    Stores only the last 4 digits of the account number and activates donation_enabled = 1.
    """
    bank_name = (bank_name or "").strip()
    digits = "".join(ch for ch in str(account_number or "") if ch.isdigit())
    ifsc_code = (ifsc_code or "").strip().upper()
    if not bank_name or len(digits) < 6 or len(ifsc_code) < 4:
        return None, "Valid bank_name, account_number (min 6 digits), and ifsc_code are required.", 400
    account_last4 = digits[-4:]
    merchant_id = f"MERCH-{ngo_id}-{uuid.uuid4().hex[:6].upper()}"
    conn = get_db_connection()
    try:
        ngo = conn.execute(
            "SELECT id, name, verification_status FROM ngos WHERE id = ?;",
            (ngo_id,),
        ).fetchone()
        if not ngo:
            return None, "NGO not found.", 404
        if ngo["verification_status"] != "Verified":
            return None, "NGO must be Verified before configuring payout onboarding.", 403
        existing = conn.execute(
            "SELECT id FROM ngo_payout_accounts WHERE ngo_id = ?;",
            (ngo_id,),
        ).fetchone()
        if existing:
            conn.execute(
                """
                UPDATE ngo_payout_accounts
                SET account_holder_name = ?, bank_name = ?, account_last4 = ?,
                    ifsc_code = ?, status = 'Active', configured_by = ?, updated_at = CURRENT_TIMESTAMP
                WHERE ngo_id = ?;
                """,
                (ngo["name"], bank_name, account_last4, ifsc_code, actor_user_id, ngo_id),
            )
        else:
            conn.execute(
                """
                INSERT INTO ngo_payout_accounts (
                    ngo_id, account_holder_name, bank_name, account_last4,
                    ifsc_code, provider_name, provider_merchant_id, status, configured_by
                )
                VALUES (?, ?, ?, ?, ?, 'test_gateway', ?, 'Active', ?);
                """,
                (ngo_id, ngo["name"], bank_name, account_last4, ifsc_code, merchant_id, actor_user_id),
            )
        conn.execute(
            "UPDATE ngos SET donation_enabled = 1, updated_at = CURRENT_TIMESTAMP WHERE id = ?;",
            (ngo_id,),
        )
        conn.execute(
            """
            INSERT INTO audit_logs (actor_user_id, ngo_id, action, entity_type, entity_id, details, ip_address)
            VALUES (?, ?, ?, ?, ?, ?, ?);
            """,
            (
                actor_user_id,
                ngo_id,
                "NGO_PAYOUT_CONFIGURED",
                "ngo_payout_account",
                ngo_id,
                f"Configured official institutional payout account ending in {account_last4} ({bank_name})",
                ip_address,
            ),
        )
        conn.commit()
        payout = conn.execute(
            "SELECT id, ngo_id, account_holder_name, bank_name, account_last4, ifsc_code, provider_name, provider_merchant_id, status FROM ngo_payout_accounts WHERE ngo_id = ?;",
            (ngo_id,),
        ).fetchone()
        return dict(payout), None, 200
    finally:
        conn.close()
def create_pending_donation(donor_user_id, ngo_id, amount, project_id=None, representative_member_id=None, is_anonymous=False):
    try:
        amount_val = round(float(amount), 2)
    except (TypeError, ValueError):
        return None, "amount must be a valid number.", 400
    if amount_val <= 0:
        return None, "amount must be greater than 0.", 400
    anon_flag = 1 if is_anonymous in (1, True, "1", "true", "True") else 0
    conn = get_db_connection()
    try:
        ngo = conn.execute(
            "SELECT id, name, verification_status, donation_enabled FROM ngos WHERE id = ?;",
            (ngo_id,),
        ).fetchone()
        if not ngo:
            return None, "NGO not found.", 404
        if ngo["verification_status"] != "Verified" or ngo["donation_enabled"] != 1:
            return None, "This NGO is not verified and activated to accept donations yet.", 403
        if project_id is not None:
            project = conn.execute(
                "SELECT id, ngo_id, title, status FROM projects WHERE id = ?;",
                (project_id,),
            ).fetchone()
            if not project or project["ngo_id"] != ngo_id:
                return None, "Selected project does not belong to this NGO.", 400
            if project["status"] not in ("Published", "Active"):
                return None, "Donations are only allowed for Published or Active projects.", 400
        if representative_member_id is not None:
            rep = conn.execute(
                """
                SELECT id, ngo_id, is_representative, status
                FROM ngo_members
                WHERE id = ? AND ngo_id = ?;
                """,
                (representative_member_id, ngo_id),
            ).fetchone()
            if not rep or rep["status"] != "Active" or rep["is_representative"] != 1:
                return None, "Selected representative is not an active contact representative for this NGO.", 400
        cursor = conn.execute(
            """
            INSERT INTO donations (
                ngo_id, project_id, donor_user_id, representative_member_id,
                amount, currency, is_anonymous, status
            )
            VALUES (?, ?, ?, ?, ?, 'INR', ?, 'Pending');
            """,
            (ngo_id, project_id, donor_user_id, representative_member_id, amount_val, anon_flag),
        )
        donation_id = cursor.lastrowid
        conn.commit()
        row = conn.execute("SELECT * FROM donations WHERE id = ?;", (donation_id,)).fetchone()
        return dict(row), None, 201
    finally:
        conn.close()
def create_payment_order(donor_user_id, donation_id):
    """Initiate a test-gateway payment order for a Pending donation."""
    conn = get_db_connection()
    try:
        donation = conn.execute(
            """
            SELECT d.*, n.verification_status, n.donation_enabled
            FROM donations d
            INNER JOIN ngos n ON n.id = d.ngo_id
            WHERE d.id = ?;
            """,
            (donation_id,),
        ).fetchone()
        if not donation:
            return None, "Donation not found.", 404
        if donation["donor_user_id"] != donor_user_id:
            return None, "Forbidden: you can only pay for your own donation.", 403
        if donation["status"] != "Pending":
            return None, f"Cannot create order for donation in '{donation['status']}' status.", 409
        if donation["verification_status"] != "Verified" or donation["donation_enabled"] != 1:
            return None, "NGO is not active for donations.", 403
        provider_order_id = f"ORD-{uuid.uuid4().hex[:10].upper()}"
        cursor = conn.execute(
            """
            INSERT INTO payment_transactions (
                donation_id, ngo_id, provider, provider_order_id, amount, currency, status
            )
            VALUES (?, ?, 'test_gateway', ?, ?, ?, 'Created');
            """,
            (donation_id, donation["ngo_id"], provider_order_id, donation["amount"], donation["currency"]),
        )
        tx_id = cursor.lastrowid
        conn.commit()
        tx = conn.execute("SELECT * FROM payment_transactions WHERE id = ?;", (tx_id,)).fetchone()
        return dict(tx), None, 201
    finally:
        conn.close()
def process_payment_webhook(payload, provided_signature):
    """Verify signed payment webhook and idempotently update donation, project, and receipt."""
    if not isinstance(payload, dict):
        return None, "Webhook payload must be JSON.", 400
    provider_order_id = (payload.get("provider_order_id") or "").strip()
    provider_payment_id = (payload.get("provider_payment_id") or "").strip()
    webhook_event_id = (payload.get("webhook_event_id") or "").strip()
    event_status = (payload.get("status") or "").strip()
    amount = payload.get("amount")
    if not provider_order_id or not provider_payment_id or not webhook_event_id or event_status not in ("Captured", "Failed", "Cancelled"):
        return None, "Missing or invalid webhook fields.", 400
    try:
        amount_val = round(float(amount), 2)
    except (TypeError, ValueError):
        return None, "Invalid webhook amount.", 400
    if not verify_webhook_signature(
        provider_order_id, provider_payment_id, event_status, amount_val, webhook_event_id, provided_signature
    ):
        return None, "Invalid webhook signature.", 401
    conn = get_db_connection()
    try:
        existing_event = conn.execute(
            "SELECT id, donation_id, status FROM payment_transactions WHERE webhook_event_id = ?;",
            (webhook_event_id,),
        ).fetchone()
        if existing_event:
            return {
                "already_processed": True,
                "transaction_id": existing_event["id"],
                "donation_id": existing_event["donation_id"],
                "status": existing_event["status"],
            }, None, 200
        tx = conn.execute(
            "SELECT * FROM payment_transactions WHERE provider_order_id = ?;",
            (provider_order_id,),
        ).fetchone()
        if not tx:
            return None, "Payment order not found.", 404
        if round(float(tx["amount"]), 2) != amount_val:
            return None, "Webhook amount does not match order amount.", 400
        if tx["status"] in ("Captured", "Failed", "Cancelled", "Refunded"):
            return {
                "already_processed": True,
                "transaction_id": tx["id"],
                "donation_id": tx["donation_id"],
                "status": tx["status"],
            }, None, 200
        safe_summary = json.dumps({
            "provider_order_id": provider_order_id,
            "provider_payment_id": provider_payment_id,
            "webhook_event_id": webhook_event_id,
            "status": event_status,
            "amount": amount_val,
        })
        conn.execute(
            """
            UPDATE payment_transactions
            SET provider_payment_id = ?,
                webhook_event_id = ?,
                status = ?,
                signature_verified = 1,
                raw_payload_summary = ?,
                updated_at = CURRENT_TIMESTAMP
            WHERE id = ?;
            """,
            (provider_payment_id, webhook_event_id, event_status, safe_summary, tx["id"]),
        )
        donation = conn.execute(
            """
            SELECT d.*, n.name AS ngo_name, u.full_name AS donor_name,
                   p.title AS project_title, rep_u.full_name AS rep_name
            FROM donations d
            INNER JOIN ngos n ON n.id = d.ngo_id
            INNER JOIN users u ON u.id = d.donor_user_id
            LEFT JOIN projects p ON p.id = d.project_id
            LEFT JOIN ngo_members nm ON nm.id = d.representative_member_id
            LEFT JOIN users rep_u ON rep_u.id = nm.user_id
            WHERE d.id = ?;
            """,
            (tx["donation_id"],),
        ).fetchone()
        receipt_data = None
        if event_status == "Captured":
            conn.execute(
                "UPDATE donations SET status = 'Successful', updated_at = CURRENT_TIMESTAMP WHERE id = ?;",
                (donation["id"],),
            )
            if donation["project_id"] is not None:
                conn.execute(
                    """
                    UPDATE projects
                    SET amount_received = amount_received + ?, updated_at = CURRENT_TIMESTAMP
                    WHERE id = ?;
                    """,
                    (donation["amount"], donation["project_id"]),
                )
            year = datetime.now(timezone.utc).year
            receipt_number = f"RCPT-{year}-{uuid.uuid4().hex[:8].upper()}"
            donor_display = "Anonymous Donor" if donation["is_anonymous"] == 1 else donation["donor_name"]
            conn.execute(
                """
                INSERT INTO donation_receipts (
                    receipt_number, donation_id, ngo_id, donor_display_name,
                    ngo_name, representative_name, project_title,
                    amount, currency, payment_reference, payment_status
                )
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Successful');
                """,
                (
                    receipt_number,
                    donation["id"],
                    donation["ngo_id"],
                    donor_display,
                    donation["ngo_name"],
                    donation["rep_name"],
                    donation["project_title"],
                    donation["amount"],
                    donation["currency"],
                    provider_payment_id,
                ),
            )
            conn.execute(
                """
                INSERT INTO audit_logs (actor_user_id, ngo_id, action, entity_type, entity_id, details)
                VALUES (?, ?, ?, ?, ?, ?);
                """,
                (
                    donation["donor_user_id"],
                    donation["ngo_id"],
                    "DONATION_CAPTURED",
                    "donation",
                    donation["id"],
                    f"Confirmed {donation['currency']} {donation['amount']:.2f} via {provider_payment_id} -> {receipt_number}",
                ),
            )
            receipt_row = conn.execute(
                "SELECT * FROM donation_receipts WHERE donation_id = ?;",
                (donation["id"],),
            ).fetchone()
            receipt_data = dict(receipt_row)
        else:
            conn.execute(
                "UPDATE donations SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?;",
                (event_status, donation["id"]),
            )
        conn.commit()
        return {
            "already_processed": False,
            "transaction_id": tx["id"],
            "donation_id": donation["id"],
            "status": "Successful" if event_status == "Captured" else event_status,
            "receipt": receipt_data,
        }, None, 200
    except sqlite3.IntegrityError:
        conn.rollback()
        return None, "Duplicate or conflicting payment reference.", 409
    finally:
        conn.close()
def _safe_pdf_text(value):
     return str(value or "-").encode("latin-1", "replace").decode("latin-1")
def generate_receipt_pdf_bytes(receipt):
    """Generate a formatted PDF donation receipt in memory and return its bytes."""
    pdf = FPDF()
    pdf.set_auto_page_break(auto=True, margin=15)
    pdf.add_page()
    pdf.set_font("Helvetica", "B", 18)
    pdf.cell(0, 10, "NGO CONNECT", new_x=XPos.LMARGIN, new_y=YPos.NEXT, align="C")
    pdf.set_font("Helvetica", "I", 10)
    pdf.cell(0, 6, "Connecting Generosity with Accountability", new_x=XPos.LMARGIN, new_y=YPos.NEXT, align="C")
    pdf.ln(4)
    pdf.set_font("Helvetica", "B", 14)
    pdf.cell(0, 9, "DONATION RECEIPT", new_x=XPos.LMARGIN, new_y=YPos.NEXT, align="C")
    pdf.ln(6)
    rows = [
        ("Receipt Number", receipt["receipt_number"]),
        ("Donation ID", str(receipt["donation_id"])),
        ("Donor Name", receipt["donor_display_name"]),
        ("NGO Name", receipt["ngo_name"]),
        ("Project", receipt["project_title"] or "General NGO Fund"),
        ("Contact Representative", receipt["representative_name"] or "Official Institutional Account"),
        ("Amount", f"{receipt['currency']} {float(receipt['amount']):,.2f}"),
        ("Payment Reference", receipt["payment_reference"]),
        ("Payment Status", receipt["payment_status"]),
        ("Issued At (UTC)", str(receipt["issued_at"])),
    ]
    for label, val in rows:
        pdf.set_font("Helvetica", "B", 11)
        pdf.cell(62, 8, _safe_pdf_text(label), border=1)
        pdf.set_font("Helvetica", "", 11)
        pdf.cell(0, 8, _safe_pdf_text(val), border=1, new_x=XPos.LMARGIN, new_y=YPos.NEXT)
    pdf.ln(8)
    pdf.set_font("Helvetica", "I", 9)
    pdf.multi_cell(
        0,
        5,
        _safe_pdf_text(
            f"Note: {receipt['tax_note']} "
            "All funds are directed to the verified NGO's official institutional account."
        ),
    )
    return bytes(pdf.output())