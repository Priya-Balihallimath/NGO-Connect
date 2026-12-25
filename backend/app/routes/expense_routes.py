import os
import uuid
import csv
import io
from flask import send_file
from flask import Blueprint, g, jsonify, request, session
from werkzeug.utils import secure_filename
from app.auth_utils import login_required, ngo_permission_required
from app.config import BASE_DIR
from app.db import get_db_connection
from app.services.expense_service import (
    _get_ngo_totals,
    allocate_funds_to_project,
    get_ngo_transparency_summary,
    record_expense,
    review_expense,
)
expense_bp = Blueprint("expenses", __name__, url_prefix="/api")
PRIVATE_UPLOAD_DIR = os.path.join(BASE_DIR, "private_uploads", "expenses")
ALLOWED_DOC_EXTENSIONS = {".pdf", ".png", ".jpg", ".jpeg"}
MAX_DOC_SIZE_BYTES = 5 * 1024 * 1024  # 5 MB
PUBLIC_PROJECT_STATUSES = ("Published", "Active", "Completed")
def _get_membership(conn, ngo_id, user_id):
    """Return active ngo_members row for ngo_id and user_id, or None."""
    if not user_id:
        return None
    return conn.execute(
        """
        SELECT *
        FROM ngo_members
        WHERE ngo_id = ? AND user_id = ? AND status = 'Active';
        """,
        (ngo_id, user_id),
    ).fetchone()
def _is_valid_file_signature(ext, header_bytes):
    """Basic magic-byte check to ensure file content matches its extension."""
    if ext == ".pdf":
        return header_bytes.startswith(b"%PDF")
    if ext == ".png":
        return header_bytes.startswith(b"\x89PNG")
    if ext in (".jpg", ".jpeg"):
        return header_bytes.startswith(b"\xff\xd8\xff")
    return False
@expense_bp.route("/projects/<int:project_id>/allocations", methods=["POST"])
@login_required
def create_allocation(project_id):
    """Allocate unallocated NGO funds to a project (NGO Admin only)."""
    data = request.get_json(silent=True)
    if not data:
        return jsonify({"error": "Request body must be valid JSON."}), 400
    conn = get_db_connection()
    try:
        project = conn.execute(
            "SELECT id, ngo_id FROM projects WHERE id = ?;",
            (project_id,),
        ).fetchone()
        if not project:
            return jsonify({"error": "Project not found."}), 404
        membership = _get_membership(conn, project["ngo_id"], g.current_user["id"])
        if not membership or membership["member_role"] != "ngo_admin":
            return jsonify({"error": "Forbidden: only an NGO Admin can allocate funds."}), 403
        ngo_id = project["ngo_id"]
    finally:
        conn.close()
    result, error, status_code = allocate_funds_to_project(
        ngo_id=ngo_id,
        project_id=project_id,
        raw_amount=data.get("amount"),
        actor_user_id=g.current_user["id"],
        notes=data.get("notes"),
        ip_address=request.remote_addr,
    )
    if error:
        return jsonify({"error": error}), status_code
    return jsonify({
        "message": "Funds allocated to project successfully.",
        **result,
    }), status_code
@expense_bp.route("/projects/<int:project_id>/allocations", methods=["GET"])
@login_required
def list_project_allocations(project_id):
    """List fund allocations for a project (authorised NGO members only)."""
    conn = get_db_connection()
    try:
        project = conn.execute(
            "SELECT id, ngo_id, title, amount_allocated FROM projects WHERE id = ?;",
            (project_id,),
        ).fetchone()
        if not project:
            return jsonify({"error": "Project not found."}), 404
        membership = _get_membership(conn, project["ngo_id"], g.current_user["id"])
        can_view = membership and (
            membership["member_role"] == "ngo_admin"
            or membership["can_manage_expenses"] == 1
            or membership["can_view_donations"] == 1
        )
        if not can_view:
            return jsonify({"error": "Forbidden: you cannot view allocations for this project."}), 403
        rows = conn.execute(
            """
            SELECT fa.*, u.full_name AS allocated_by_name
            FROM fund_allocations fa
            INNER JOIN users u ON u.id = fa.allocated_by
            WHERE fa.project_id = ?
            ORDER BY fa.id DESC;
            """,
            (project_id,),
        ).fetchall()
        return jsonify({
            "project_id": project_id,
            "project_title": project["title"],
            "total_allocated": project["amount_allocated"],
            "allocations": [dict(r) for r in rows],
        }), 200
    finally:
        conn.close()
@expense_bp.route("/projects/<int:project_id>/expenses", methods=["POST"])
@login_required
def create_project_expense(project_id):
    """Record an expense against a project (NGO Admin or can_manage_expenses)."""
    data = request.get_json(silent=True)
    if not data:
        return jsonify({"error": "Request body must be valid JSON."}), 400
    conn = get_db_connection()
    try:
        project = conn.execute(
            "SELECT id, ngo_id FROM projects WHERE id = ?;",
            (project_id,),
        ).fetchone()
        if not project:
            return jsonify({"error": "Project not found."}), 404
        membership = _get_membership(conn, project["ngo_id"], g.current_user["id"])
        can_record = membership and (
            membership["member_role"] == "ngo_admin"
            or membership["can_manage_expenses"] == 1
        )
        if not can_record:
            return jsonify({"error": "Forbidden: missing permission to record expenses."}), 403
        ngo_id = project["ngo_id"]
        is_admin = membership["member_role"] == "ngo_admin"
    finally:
        conn.close()
    result, error, status_code = record_expense(
        ngo_id=ngo_id,
        raw_amount=data.get("amount"),
        category=data.get("category"),
        description=data.get("description"),
        expense_date=data.get("expense_date"),
        recorded_by=g.current_user["id"],
        project_id=project_id,
        is_admin=is_admin,
        ip_address=request.remote_addr,
    )
    if error:
        return jsonify({"error": error}), status_code
    return jsonify({
        "message": f"Expense recorded with status '{result['approval_status']}'.",
        "expense": result,
    }), status_code
@expense_bp.route("/projects/<int:project_id>/expenses", methods=["GET"])
def list_project_expenses(project_id):
    """List expenses for a project.
    Active NGO members see all statuses; public/donors see only Approved expenses on published projects.
    """
    conn = get_db_connection()
    try:
        project = conn.execute(
            """
            SELECT p.id, p.ngo_id, p.title, p.status, n.verification_status
            FROM projects p
            INNER JOIN ngos n ON n.id = p.ngo_id
            WHERE p.id = ?;
            """,
            (project_id,),
        ).fetchone()
        if not project:
            return jsonify({"error": "Project not found."}), 404
        viewer_id = session.get("user_id")
        membership = _get_membership(conn, project["ngo_id"], viewer_id)
        if membership:
            rows = conn.execute(
                """
                SELECT e.*, u.full_name AS recorded_by_name
                FROM expenses e
                INNER JOIN users u ON u.id = e.recorded_by
                WHERE e.project_id = ?
                ORDER BY e.id DESC;
                """,
                (project_id,),
            ).fetchall()
        else:
            is_public = (
                project["verification_status"] == "Verified"
                and project["status"] in PUBLIC_PROJECT_STATUSES
            )
            if not is_public:
                return jsonify({"error": "Forbidden: this project is not publicly visible."}), 403
            rows = conn.execute(
                """
                SELECT id, project_id, ngo_id, amount, currency, category,
                       description, expense_date, approval_status, approved_at
                FROM expenses
                WHERE project_id = ? AND approval_status = 'Approved'
                ORDER BY id DESC;
                """,
                (project_id,),
            ).fetchall()
        return jsonify({
            "project_id": project_id,
            "count": len(rows),
            "expenses": [dict(r) for r in rows],
        }), 200
    finally:
        conn.close()
@expense_bp.route("/expenses/<int:expense_id>/review", methods=["POST"])
@login_required
def review_project_expense(expense_id):
    """Approve or reject a Pending expense (NGO Admin only, no self-approval)."""
    data = request.get_json(silent=True)
    if not data:
        return jsonify({"error": "Request body must be valid JSON."}), 400
    conn = get_db_connection()
    try:
        expense = conn.execute(
            "SELECT id, ngo_id FROM expenses WHERE id = ?;",
            (expense_id,),
        ).fetchone()
        if not expense:
            return jsonify({"error": "Expense not found."}), 404
        membership = _get_membership(conn, expense["ngo_id"], g.current_user["id"])
        if not membership or membership["member_role"] != "ngo_admin":
            return jsonify({"error": "Forbidden: only an NGO Admin can review expenses."}), 403
        ngo_id = expense["ngo_id"]
    finally:
        conn.close()
    result, error, status_code = review_expense(
        ngo_id=ngo_id,
        expense_id=expense_id,
        decision=data.get("decision"),
        reviewer_user_id=g.current_user["id"],
        review_notes=data.get("review_notes"),
        ip_address=request.remote_addr,
    )
    if error:
        return jsonify({"error": error}), status_code
    return jsonify({
        "message": f"Expense {result['approval_status'].lower()} successfully.",
        "expense": result,
    }), status_code
@expense_bp.route("/expenses/<int:expense_id>/documents", methods=["POST"])
@login_required
def upload_expense_document(expense_id):
    """Upload a supporting bill or invoice for an expense into private storage."""
    if "file" not in request.files:
        return jsonify({"error": "No file uploaded. Use form field name 'file'."}), 400
    file = request.files["file"]
    if not file or not file.filename:
        return jsonify({"error": "Filename cannot be empty."}), 400
    safe_original = secure_filename(file.filename)
    _, ext = os.path.splitext(safe_original.lower())
    if ext not in ALLOWED_DOC_EXTENSIONS:
        return jsonify({
            "error": "Invalid file type. Allowed: .pdf, .png, .jpg, .jpeg."
        }), 400
    conn = get_db_connection()
    try:
        expense = conn.execute(
            "SELECT id, ngo_id FROM expenses WHERE id = ?;",
            (expense_id,),
        ).fetchone()
        if not expense:
            return jsonify({"error": "Expense not found."}), 404
        membership = _get_membership(conn, expense["ngo_id"], g.current_user["id"])
        can_upload = membership and (
            membership["member_role"] == "ngo_admin"
            or membership["can_manage_expenses"] == 1
        )
        if not can_upload:
            return jsonify({"error": "Forbidden: missing permission to upload expense documents."}), 403
        file_bytes = file.read()
        file_size = len(file_bytes)
        if file_size == 0:
            return jsonify({"error": "Uploaded file is empty."}), 400
        if file_size > MAX_DOC_SIZE_BYTES:
            return jsonify({"error": "File exceeds maximum allowed size of 5 MB."}), 400
        if not _is_valid_file_signature(ext, file_bytes[:8]):
            return jsonify({"error": "File content does not match the declared file type."}), 400
        os.makedirs(PRIVATE_UPLOAD_DIR, exist_ok=True)
        stored_name = f"exp_{expense_id}_{uuid.uuid4().hex}{ext}"
        stored_path = os.path.join(PRIVATE_UPLOAD_DIR, stored_name)
        with open(stored_path, "wb") as f:
            f.write(file_bytes)
        mime_map = {
            ".pdf": "application/pdf",
            ".png": "image/png",
            ".jpg": "image/jpeg",
            ".jpeg": "image/jpeg",
        }
        cursor = conn.execute(
            """
            INSERT INTO expense_documents (
                expense_id, ngo_id, original_filename, stored_path,
                mime_type, file_size_bytes, uploaded_by
            )
            VALUES (?, ?, ?, ?, ?, ?, ?);
            """,
            (
                expense_id,
                expense["ngo_id"],
                safe_original,
                stored_path,
                mime_map[ext],
                file_size,
                g.current_user["id"],
            ),
        )
        doc_id = cursor.lastrowid
        conn.execute(
            """
            INSERT INTO audit_logs (actor_user_id, ngo_id, action, entity_type, entity_id, details, ip_address)
            VALUES (?, ?, ?, ?, ?, ?, ?);
            """,
            (
                g.current_user["id"],
                expense["ngo_id"],
                "EXPENSE_DOCUMENT_UPLOADED",
                "expense_document",
                doc_id,
                f"Uploaded '{safe_original}' ({file_size} bytes) for expense #{expense_id}",
                request.remote_addr,
            ),
        )
        conn.commit()
        return jsonify({
            "message": "Expense document uploaded securely.",
            "document": {
                "id": doc_id,
                "expense_id": expense_id,
                "original_filename": safe_original,
                "mime_type": mime_map[ext],
                "file_size_bytes": file_size,
            },
        }), 201
    finally:
        conn.close()
@expense_bp.route("/ngos/<int:ngo_id>/transparency", methods=["GET"])
def ngo_transparency_dashboard(ngo_id):
    """Public transparency dashboard derived strictly from real database records."""
    result, error, status_code = get_ngo_transparency_summary(ngo_id)
    if error:
        return jsonify({"error": error}), status_code
    return jsonify(result), status_code
@expense_bp.route("/ngos/<int:ngo_id>/impact-reports", methods=["POST"])
@ngo_permission_required()
def publish_impact_report(ngo_id):
    """Publish a transparency/impact report snapshot using live database totals (NGO Admin only)."""
    if g.ngo_membership["member_role"] != "ngo_admin":
        return jsonify({"error": "Forbidden: only an NGO Admin can publish impact reports."}), 403
    data = request.get_json(silent=True)
    if not data:
        return jsonify({"error": "Request body must be valid JSON."}), 400
    title = str(data.get("title") or "").strip()
    summary = str(data.get("summary") or "").strip()
    project_id = data.get("project_id")
    is_public = 1 if data.get("is_public", True) in (1, True, "1", "true", "True") else 0
    if not title or not summary:
        return jsonify({"error": "title and summary are required."}), 400
    conn = get_db_connection()
    try:
        if project_id is not None:
            try:
                project_id = int(project_id)
            except (TypeError, ValueError):
                return jsonify({"error": "project_id must be a valid integer."}), 400
            project = conn.execute(
                "SELECT id FROM projects WHERE id = ? AND ngo_id = ?;",
                (project_id, ngo_id),
            ).fetchone()
            if not project:
                return jsonify({"error": "Project not found in this NGO workspace."}), 404
        totals = _get_ngo_totals(conn, ngo_id)
        published_at_sql = "CURRENT_TIMESTAMP" if is_public else "NULL"
        cursor = conn.execute(
            f"""
            INSERT INTO impact_reports (
                ngo_id, project_id, title, summary,
                total_received, total_allocated, total_spent,
                is_public, published_by, published_at
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, {published_at_sql});
            """,
            (
                ngo_id,
                project_id,
                title,
                summary,
                totals["total_received"],
                totals["total_allocated"],
                totals["total_spent"],
                is_public,
                g.current_user["id"],
            ),
        )
        report_id = cursor.lastrowid
        conn.commit()
        row = conn.execute("SELECT * FROM impact_reports WHERE id = ?;", (report_id,)).fetchone()
        return jsonify({
            "message": "Impact report created successfully.",
            "report": dict(row),
        }), 201
    finally:
        conn.close()

@expense_bp.route("/ngos/<int:ngo_id>/financial-report/csv", methods=["GET"])
@login_required
def export_financial_report(ngo_id):
    """Download NGO financial records as a CSV file."""

    conn = get_db_connection()

    try:
        membership = _get_membership(
            conn, ngo_id, g.current_user["id"]
        )

        if not membership or membership["member_role"] != "ngo_admin":
            return jsonify({
                "error": "Forbidden: only an NGO Admin can export financial reports."
            }), 403

        ngo = conn.execute(
            "SELECT name FROM ngos WHERE id = ?;",
            (ngo_id,)
        ).fetchone()

        if not ngo:
            return jsonify({"error": "NGO not found."}), 404

        totals = _get_ngo_totals(conn, ngo_id)

        output = io.StringIO()
        writer = csv.writer(output)

        writer.writerow(["NGO Connect - Financial Report"])
        writer.writerow(["NGO Name", ngo["name"]])
        writer.writerow(["Currency", "INR"])
        writer.writerow([])
        writer.writerow(["Financial Summary"])
        writer.writerow(["Metric", "Amount (INR)"])

        for key, value in totals.items():
            writer.writerow([key.replace("_", " ").title(), value])

        writer.writerow([])
        writer.writerow(["Donation Records"])
        writer.writerow([
            "Donation ID", "Project ID", "Amount",
            "Currency", "Status", "Date"
        ])

        donations = conn.execute(
            """
            SELECT id, project_id, amount, currency, status, created_at
            FROM donations
            WHERE ngo_id = ?
            ORDER BY id;
            """,
            (ngo_id,)
        ).fetchall()

        for row in donations:
            writer.writerow(list(row))

        writer.writerow([])
        writer.writerow(["Fund Allocations"])
        writer.writerow([
            "Allocation ID", "Project ID", "Amount",
            "Currency", "Notes", "Allocated By", "Date"
        ])

        allocations = conn.execute(
            """
            SELECT id, project_id, amount, currency,
                   notes, allocated_by, created_at
            FROM fund_allocations
            WHERE ngo_id = ?
            ORDER BY id;
            """,
            (ngo_id,)
        ).fetchall()

        for row in allocations:
            writer.writerow(list(row))

        writer.writerow([])
        writer.writerow(["Approved Expenses"])
        writer.writerow([
            "Expense ID", "Project ID", "Amount",
            "Currency", "Category", "Description", "Date"
        ])

        expenses = conn.execute(
            """
            SELECT id, project_id, amount, currency,
                   category, description, expense_date
            FROM expenses
            WHERE ngo_id = ?
              AND approval_status = 'Approved'
            ORDER BY id;
            """,
            (ngo_id,)
        ).fetchall()

        for row in expenses:
            writer.writerow(list(row))

        output.seek(0)

        return send_file(
            io.BytesIO(output.getvalue().encode("utf-8-sig")),
            mimetype="text/csv",
            as_attachment=True,
            download_name=f"ngo_{ngo_id}_financial_report.csv"
        )

    finally:
        conn.close()
