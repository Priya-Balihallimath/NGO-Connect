from datetime import datetime
import sqlite3
from app.db import get_db_connection
ALLOWED_EXPENSE_CATEGORIES = {
    "Food and Supplies",
    "Education",
    "Medical Support",
    "Transportation",
    "Infrastructure",
    "Administrative Expenses",
    "Other",
}
def _parse_positive_amount(raw_amount):
    """Validate and round a monetary amount to 2 decimal places."""
    try:
        amount = round(float(raw_amount), 2)
    except (TypeError, ValueError):
        return None, "amount must be a valid number."
    if amount <= 0:
        return None, "amount must be greater than 0."
    return amount, None
def _get_ngo_totals(conn, ngo_id):
    """Compute live received, allocated, and spent totals from database records."""
    total_received = conn.execute(
        """
        SELECT COALESCE(SUM(amount), 0) AS total
        FROM donations
        WHERE ngo_id = ? AND status = 'Successful';
        """,
        (ngo_id,),
    ).fetchone()["total"]
    total_allocated = conn.execute(
        """
        SELECT COALESCE(SUM(amount), 0) AS total
        FROM fund_allocations
        WHERE ngo_id = ?;
        """,
        (ngo_id,),
    ).fetchone()["total"]
    project_spent = conn.execute(
        """
        SELECT COALESCE(SUM(amount), 0) AS total
        FROM expenses
        WHERE ngo_id = ? AND project_id IS NOT NULL AND approval_status = 'Approved';
        """,
        (ngo_id,),
    ).fetchone()["total"]
    total_spent = conn.execute(
        """
        SELECT COALESCE(SUM(amount), 0) AS total
        FROM expenses
        WHERE ngo_id = ? AND approval_status = 'Approved';
        """,
        (ngo_id,),
    ).fetchone()["total"]
    return {
        "total_received": round(float(total_received), 2),
        "total_allocated": round(float(total_allocated), 2),
        "project_spent": round(float(project_spent), 2),
        "total_spent": round(float(total_spent), 2),
        "unallocated_funds": round(float(total_received) - float(total_allocated), 2),
        "allocated_but_unspent": round(float(total_allocated) - float(project_spent), 2),
    }
def allocate_funds_to_project(ngo_id, project_id, raw_amount, actor_user_id, notes=None, ip_address=None):
    """Allocate verified unallocated NGO funds to a specific project inside the same NGO."""
    amount, err = _parse_positive_amount(raw_amount)
    if err:
        return None, err, 400
    clean_notes = (notes or "").strip() or None
    conn = get_db_connection()
    try:
        project = conn.execute(
            "SELECT id, ngo_id, title, amount_allocated FROM projects WHERE id = ?;",
            (project_id,),
        ).fetchone()
        if not project:
            return None, "Project not found.", 404
        if project["ngo_id"] != ngo_id:
            return None, "Forbidden: project does not belong to this NGO workspace.", 403

        totals = _get_ngo_totals(conn, ngo_id)
        if amount > totals["unallocated_funds"]:
            return None, (
                f"Insufficient unallocated funds. Available to allocate: INR {totals['unallocated_funds']:.2f}."
            ), 400
        cursor = conn.execute(
            """
            INSERT INTO fund_allocations (ngo_id, project_id, amount, currency, notes, allocated_by)
            VALUES (?, ?, ?, 'INR', ?, ?);
            """,
            (ngo_id, project_id, amount, clean_notes, actor_user_id),
        )
        allocation_id = cursor.lastrowid
        conn.execute(
            """
            UPDATE projects
            SET amount_allocated = amount_allocated + ?,
                updated_at = CURRENT_TIMESTAMP
            WHERE id = ?;
            """,
            (amount, project_id),
        )
        conn.execute(
            """
            INSERT INTO audit_logs (actor_user_id, ngo_id, action, entity_type, entity_id, details, ip_address)
            VALUES (?, ?, ?, ?, ?, ?, ?);
            """,
            (
                actor_user_id,
                ngo_id,
                "FUND_ALLOCATED",
                "fund_allocation",
                allocation_id,
                f"Allocated INR {amount:.2f} to project '{project['title']}' (ID {project_id})",
                ip_address,
            ),
        )
        conn.commit()
        allocation = conn.execute(
            "SELECT * FROM fund_allocations WHERE id = ?;",
            (allocation_id,),
        ).fetchone()
        updated_totals = _get_ngo_totals(conn, ngo_id)

        return {
            "allocation": dict(allocation),
            "ngo_fund_summary": updated_totals,
        }, None, 201
    except sqlite3.IntegrityError:
        conn.rollback()
        return None, "Could not record allocation due to database constraint error.", 409
    finally:
        conn.close()
def record_expense(
    ngo_id,
    raw_amount,
    category,
    description,
    expense_date,
    recorded_by,
    project_id=None,
    is_admin=False,
    ip_address=None,
):
    """Record a project or general NGO expense.
    NGO Admin expenses are auto-approved; NGO Member expenses stay 'Pending' for Admin review.
    """
    amount, err = _parse_positive_amount(raw_amount)
    if err:
        return None, err, 400
    clean_category = (category or "").strip()
    if clean_category not in ALLOWED_EXPENSE_CATEGORIES:
        return None, (
            "Invalid category. Allowed: " + ", ".join(sorted(ALLOWED_EXPENSE_CATEGORIES)) + "."
        ), 400
    clean_desc = (description or "").strip()
    if not clean_desc:
        return None, "description is required.", 400
    clean_date = (expense_date or "").strip()
    try:
        datetime.strptime(clean_date, "%Y-%m-%d")
    except ValueError:
        return None, "expense_date must be in YYYY-MM-DD format.", 400
    conn = get_db_connection()
    try:
        project = None
        if project_id is not None:
            project = conn.execute(
                """
                SELECT id, ngo_id, title, amount_allocated, actual_expenditure
                FROM projects
                WHERE id = ?;
                """,
                (project_id,),
            ).fetchone()
            if not project:
                return None, "Project not found.", 404
            if project["ngo_id"] != ngo_id:
                return None, "Forbidden: project does not belong to this NGO workspace.", 403

            available_in_project = round(
                float(project["amount_allocated"]) - float(project["actual_expenditure"]), 2
            )
            if amount > available_in_project:
                return None, (
                    f"Insufficient allocated funds in project. Available: INR {available_in_project:.2f}."
                ), 400
        approval_status = "Approved" if is_admin else "Pending"
        approved_by = recorded_by if is_admin else None
        approved_at_sql = "CURRENT_TIMESTAMP" if is_admin else "NULL"
        cursor = conn.execute(
            f"""
            INSERT INTO expenses (
                ngo_id, project_id, amount, currency, category, description,
                expense_date, approval_status, recorded_by, approved_by, approved_at
            )
            VALUES (?, ?, ?, 'INR', ?, ?, ?, ?, ?, ?, {approved_at_sql});
            """,
            (
                ngo_id,
                project_id,
                amount,
                clean_category,
                clean_desc,
                clean_date,
                approval_status,
                recorded_by,
                approved_by,
            ),
        )
        expense_id = cursor.lastrowid

        if is_admin and project_id is not None:
            conn.execute(
                """
                UPDATE projects
                SET actual_expenditure = actual_expenditure + ?,
                    updated_at = CURRENT_TIMESTAMP
                WHERE id = ?;
                """,
                (amount, project_id),
            )
        conn.execute(
            """
            INSERT INTO audit_logs (actor_user_id, ngo_id, action, entity_type, entity_id, details, ip_address)
            VALUES (?, ?, ?, ?, ?, ?, ?);
            """,
            (
                recorded_by,
                ngo_id,
                "EXPENSE_RECORDED",
                "expense",
                expense_id,
                f"Recorded {approval_status} expense INR {amount:.2f} ({clean_category})",
                ip_address,
            ),
        )
        conn.commit()
        expense = conn.execute("SELECT * FROM expenses WHERE id = ?;", (expense_id,)).fetchone()
        return dict(expense), None, 201
    finally:
        conn.close()
def review_expense(ngo_id, expense_id, decision, reviewer_user_id, review_notes=None, ip_address=None):
    """Approve or reject a Pending expense (NGO Admin only, no self-approval)."""
    clean_decision = (decision or "").strip()
    if clean_decision not in ("Approved", "Rejected"):
        return None, "decision must be 'Approved' or 'Rejected'.", 400
    clean_notes = (review_notes or "").strip() or None
    conn = get_db_connection()
    try:
        expense = conn.execute(
            "SELECT * FROM expenses WHERE id = ? AND ngo_id = ?;",
            (expense_id, ngo_id),
        ).fetchone()
        if not expense:
            return None, "Expense not found in this NGO workspace.", 404
        if expense["approval_status"] != "Pending":
            return None, f"Expense is already '{expense['approval_status']}'.", 409
        if expense["recorded_by"] == reviewer_user_id:
            return None, "Forbidden: you cannot approve or reject an expense you recorded yourself.", 403
        if clean_decision == "Approved" and expense["project_id"] is not None:
            project = conn.execute(
                "SELECT amount_allocated, actual_expenditure FROM projects WHERE id = ?;",
                (expense["project_id"],),
            ).fetchone()
            available_in_project = round(
                float(project["amount_allocated"]) - float(project["actual_expenditure"]), 2
            )
            if float(expense["amount"]) > available_in_project:
                return None, (
                    f"Cannot approve: insufficient allocated funds in project (available INR {available_in_project:.2f})."
                ), 400
            conn.execute(
                """
                UPDATE projects
                SET actual_expenditure = actual_expenditure + ?,
                    updated_at = CURRENT_TIMESTAMP
                WHERE id = ?;
                """,
                (expense["amount"], expense["project_id"]),
            )
        conn.execute(
            """
            UPDATE expenses
            SET approval_status = ?,
                approved_by = ?,
                approved_at = CURRENT_TIMESTAMP,
                review_notes = ?,
                updated_at = CURRENT_TIMESTAMP
            WHERE id = ?;
            """,
            (clean_decision, reviewer_user_id, clean_notes, expense_id),
        )
        action_name = "EXPENSE_APPROVED" if clean_decision == "Approved" else "EXPENSE_REJECTED"
        conn.execute(
            """
            INSERT INTO audit_logs (actor_user_id, ngo_id, action, entity_type, entity_id, details, ip_address)
            VALUES (?, ?, ?, ?, ?, ?, ?);
            """,
            (
                reviewer_user_id,
                ngo_id,
                action_name,
                "expense",
                expense_id,
                f"{clean_decision} expense #{expense_id} (INR {float(expense['amount']):.2f})",
                ip_address,
            ),
        )
        conn.commit()

        updated = conn.execute("SELECT * FROM expenses WHERE id = ?;", (expense_id,)).fetchone()
        return dict(updated), None, 200
    finally:
        conn.close()
def get_ngo_transparency_summary(ngo_id):
    """Build a public, database-derived financial transparency summary for a verified NGO."""
    conn = get_db_connection()
    try:
        ngo = conn.execute(
            """
            SELECT id, name, org_type, city, state, mission, focus_areas, verification_status
            FROM ngos
            WHERE id = ?;
            """,
            (ngo_id,),
        ).fetchone()
        if not ngo or ngo["verification_status"] != "Verified":
            return None, "Verified NGO not found.", 404
        totals = _get_ngo_totals(conn, ngo_id)
        project_rows = conn.execute(
            """
            SELECT
                id, title, location, status,
                funding_goal, amount_received, amount_allocated, actual_expenditure,
                ROUND(amount_allocated - actual_expenditure, 2) AS allocated_but_unspent
            FROM projects
            WHERE ngo_id = ? AND status IN ('Published', 'Active', 'Completed')
            ORDER BY id DESC;
            """,
            (ngo_id,),
        ).fetchall()
        category_rows = conn.execute(
            """
            SELECT category, ROUND(SUM(amount), 2) AS total_spent, COUNT(*) AS expense_count
            FROM expenses
            WHERE ngo_id = ? AND approval_status = 'Approved'
            GROUP BY category
            ORDER BY total_spent DESC;
            """,
            (ngo_id,),
        ).fetchall()
        update_rows = conn.execute(
            """
            SELECT pu.id, pu.project_id, p.title AS project_title, pu.title, pu.content, pu.created_at
            FROM project_updates pu
            INNER JOIN projects p ON p.id = pu.project_id
            WHERE pu.ngo_id = ?
              AND pu.is_public = 1
              AND p.status IN ('Published', 'Active', 'Completed')
            ORDER BY pu.id DESC
            LIMIT 10;
            """,
            (ngo_id,),
        ).fetchall()
        report_rows = conn.execute(
            """
            SELECT id, project_id, title, summary, total_received, total_allocated, total_spent, published_at
            FROM impact_reports
            WHERE ngo_id = ? AND is_public = 1
            ORDER BY id DESC;
            """,
            (ngo_id,),
        ).fetchall()
        return {
            "ngo": dict(ngo),
            "currency": "INR",
            "financial_summary": totals,
            "project_breakdown": [dict(r) for r in project_rows],
            "expense_category_breakdown": [dict(r) for r in category_rows],
            "recent_public_updates": [dict(r) for r in update_rows],
            "published_reports": [dict(r) for r in report_rows],
        }, None, 200
    finally:
        conn.close()