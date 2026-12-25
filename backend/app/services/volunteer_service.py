import sqlite3
from app.db import get_db_connection
PROFILE_OPTIONAL_FIELDS = (
    "experience",
    "interests",
    "preferred_location",
    "availability",
    "bio",
)
ALLOWED_OPPORTUNITY_STATUSES = (
    "Draft",
    "Open",
    "Closed",
    "Completed",
    "Cancelled",
)
NGO_REVIEW_APPLICATION_STATUSES = (
    "Under Review",
    "Accepted",
    "Rejected",
    "Completed",
)
WITHDRAWABLE_APPLICATION_STATUSES = (
    "Applied",
    "Under Review",
)
def _clean_text(value):
    """Trim whitespace from a string value, or return None if empty."""
    if value is None:
        return None
    if not isinstance(value, str):
        return None
    cleaned = value.strip()
    return cleaned if cleaned else None
def get_volunteer_profile(user_id):
    """Fetch a volunteer profile by user_id."""
    conn = get_db_connection()
    try:
        row = conn.execute(
            """
            SELECT id, user_id, skills, experience, interests,
                   preferred_location, availability, bio,
                   created_at, updated_at
            FROM volunteer_profiles
            WHERE user_id = ?;
            """,
            (user_id,),
        ).fetchone()
        if not row:
            return None, "Volunteer profile not found.", 404
        return dict(row), None, 200
    finally:
        conn.close()
def create_volunteer_profile(user_id, data):
    """Create a profile for a volunteer user (one profile per user)."""
    raw_skills = data.get("skills")
    if raw_skills is not None and not isinstance(raw_skills, str):
        return None, "skills must be a text string.", 400
    skills = _clean_text(raw_skills)
    if not skills:
        return None, "skills is required.", 400
    fields = {}
    for field in PROFILE_OPTIONAL_FIELDS:
        raw_val = data.get(field)
        if raw_val is not None and not isinstance(raw_val, str):
            return None, f"{field} must be a text string.", 400
        fields[field] = _clean_text(raw_val)
    conn = get_db_connection()
    try:
        cursor = conn.execute(
            """
            INSERT INTO volunteer_profiles
                (user_id, skills, experience, interests, preferred_location, availability, bio)
            VALUES (?, ?, ?, ?, ?, ?, ?);
            """,
            (
                user_id,
                skills,
                fields["experience"],
                fields["interests"],
                fields["preferred_location"],
                fields["availability"],
                fields["bio"],
            ),
        )
        conn.commit()
        row = conn.execute(
            "SELECT * FROM volunteer_profiles WHERE id = ?;",
            (cursor.lastrowid,),
        ).fetchone()
        return dict(row), None, 201
    except sqlite3.IntegrityError:
        return None, "Volunteer profile already exists. Use PATCH to update it.", 409
    finally:
        conn.close()
def update_volunteer_profile(user_id, data):
    """Update one or more fields of an existing volunteer profile."""
    updates = {}
    if "skills" in data:
        if not isinstance(data.get("skills"), str):
            return None, "skills must be a text string.", 400
        skills = _clean_text(data.get("skills"))
        if not skills:
            return None, "skills cannot be empty.", 400
        updates["skills"] = skills
    for field in PROFILE_OPTIONAL_FIELDS:
        if field in data:
            raw_val = data.get(field)
            if raw_val is not None and not isinstance(raw_val, str):
                return None, f"{field} must be a text string.", 400
            updates[field] = _clean_text(raw_val)
    if not updates:
        return None, "No valid profile fields provided to update.", 400
    set_clause = ", ".join(f"{col} = ?" for col in updates)
    values = list(updates.values()) + [user_id]
    conn = get_db_connection()
    try:
        existing = conn.execute(
            "SELECT id FROM volunteer_profiles WHERE user_id = ?;",
            (user_id,),
        ).fetchone()
        if not existing:
            return None, "Volunteer profile not found.", 404
        conn.execute(
            f"""
            UPDATE volunteer_profiles
            SET {set_clause}, updated_at = CURRENT_TIMESTAMP
            WHERE user_id = ?;
            """,
            values,
        )
        conn.commit()
        row = conn.execute(
            "SELECT * FROM volunteer_profiles WHERE user_id = ?;",
            (user_id,),
        ).fetchone()
        return dict(row), None, 200
    finally:
        conn.close()
OPPORTUNITY_OPTIONAL_FIELDS = (
    "required_skills",
    "end_date",
    "time_slot",
    "application_deadline",
)
def has_ngo_volunteer_access(conn, ngo_id, user_id):
    """Return True if user is an active ngo_admin or has can_manage_volunteers for ngo_id."""
    if not user_id:
        return False
    row = conn.execute(
        """
        SELECT member_role, can_manage_volunteers
        FROM ngo_members
        WHERE ngo_id = ? AND user_id = ? AND status = 'Active';
        """,
        (ngo_id, user_id),
    ).fetchone()
    if not row:
        return False
    return row["member_role"] == "ngo_admin" or row["can_manage_volunteers"] == 1
def _parse_positive_int(value, field_name):
    """Validate that value is an integer >= 1 (rejecting booleans)."""
    if isinstance(value, bool):
        return None, f"{field_name} must be a positive integer."
    try:
        num = int(value)
    except (TypeError, ValueError):
        return None, f"{field_name} must be a positive integer."
    if num <= 0:
        return None, f"{field_name} must be greater than 0."
    return num, None
def _validate_project_belongs_to_ngo(conn, project_id, ngo_id):
    """Ensure project_id exists and belongs to the same NGO."""
    project = conn.execute(
        "SELECT id, ngo_id FROM projects WHERE id = ?;",
        (project_id,),
    ).fetchone()
    if not project:
        return "Project not found.", 404
    if project["ngo_id"] != ngo_id:
        return "Forbidden: project does not belong to this NGO.", 403
    return None, None
def create_opportunity(ngo_id, actor_user_id, data):
    """Create a volunteer opportunity for an NGO."""
    title = _clean_text(data.get("title"))
    description = _clean_text(data.get("description"))
    location = _clean_text(data.get("location"))
    start_date = _clean_text(data.get("start_date"))
    if not title or not description or not location or not start_date:
        return None, "title, description, location, and start_date are required.", 400
    volunteers_required = 1
    if data.get("volunteers_required") is not None:
        volunteers_required, err = _parse_positive_int(
            data.get("volunteers_required"), "volunteers_required"
        )
        if err:
            return None, err, 400
    status = _clean_text(data.get("status")) or "Open"
    if status not in ALLOWED_OPPORTUNITY_STATUSES:
        return None, f"status must be one of: {', '.join(ALLOWED_OPPORTUNITY_STATUSES)}.", 400
    optional = {}
    for field in OPPORTUNITY_OPTIONAL_FIELDS:
        raw_val = data.get(field)
        if raw_val is not None and not isinstance(raw_val, str):
            return None, f"{field} must be a text string.", 400
        optional[field] = _clean_text(raw_val)
    project_id = data.get("project_id")
    if project_id is not None:
        project_id, err = _parse_positive_int(project_id, "project_id")
        if err:
            return None, err, 400
    conn = get_db_connection()
    try:
        ngo = conn.execute(
            "SELECT id, verification_status FROM ngos WHERE id = ?;",
            (ngo_id,),
        ).fetchone()
        if not ngo:
            return None, "NGO not found.", 404
        if project_id is not None:
            proj_err, proj_code = _validate_project_belongs_to_ngo(conn, project_id, ngo_id)
            if proj_err:
                return None, proj_err, proj_code
        cursor = conn.execute(
            """
            INSERT INTO volunteer_opportunities (
                ngo_id, project_id, title, description, required_skills,
                location, start_date, end_date, time_slot,
                volunteers_required, application_deadline, status, created_by
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?);
            """,
            (
                ngo_id,
                project_id,
                title,
                description,
                optional["required_skills"],
                location,
                start_date,
                optional["end_date"],
                optional["time_slot"],
                volunteers_required,
                optional["application_deadline"],
                status,
                actor_user_id,
            ),
        )
        conn.commit()
        row = conn.execute(
            "SELECT * FROM volunteer_opportunities WHERE id = ?;",
            (cursor.lastrowid,),
        ).fetchone()
        return dict(row), None, 201
    finally:
        conn.close()
def list_opportunities(viewer_user_id=None, ngo_id=None, include_all_for_ngo=False):
    """List open opportunities publicly, or all statuses for authorised NGO staff."""
    conn = get_db_connection()
    try:
        if include_all_for_ngo and ngo_id is not None:
            if not has_ngo_volunteer_access(conn, ngo_id, viewer_user_id):
                return None, "Forbidden: you do not have permission to manage volunteers for this NGO.", 403
            rows = conn.execute(
                """
                SELECT vo.*, n.name AS ngo_name
                FROM volunteer_opportunities vo
                INNER JOIN ngos n ON n.id = vo.ngo_id
                WHERE vo.ngo_id = ?
                ORDER BY vo.id DESC;
                """,
                (ngo_id,),
            ).fetchall()
            return [dict(r) for r in rows], None, 200
        params = []
        where_clauses = ["vo.status = 'Open'"]
        if ngo_id is not None:
            where_clauses.append("vo.ngo_id = ?")
            params.append(ngo_id)
        rows = conn.execute(
            f"""
            SELECT vo.id, vo.ngo_id, n.name AS ngo_name, vo.project_id,
                   vo.title, vo.description, vo.required_skills,
                   vo.location, vo.start_date, vo.end_date, vo.time_slot,
                   vo.volunteers_required, vo.application_deadline, vo.status,
                   vo.created_at
            FROM volunteer_opportunities vo
            INNER JOIN ngos n ON n.id = vo.ngo_id
            WHERE {' AND '.join(where_clauses)}
            ORDER BY vo.id DESC;
            """,
            params,
        ).fetchall()
        return [dict(r) for r in rows], None, 200
    finally:
        conn.close()
def get_opportunity(opportunity_id, viewer_user_id=None):
    """Fetch one opportunity: Open ones publicly, non-Open ones only for its authorised NGO staff."""
    conn = get_db_connection()
    try:
        row = conn.execute(
            """
            SELECT vo.id, vo.ngo_id, n.name AS ngo_name, vo.project_id,
                   vo.title, vo.description, vo.required_skills,
                   vo.location, vo.start_date, vo.end_date, vo.time_slot,
                   vo.volunteers_required, vo.application_deadline, vo.status,
                   vo.created_by, vo.created_at, vo.updated_at
            FROM volunteer_opportunities vo
            INNER JOIN ngos n ON n.id = vo.ngo_id
            WHERE vo.id = ?;
            """,
            (opportunity_id,),
        ).fetchone()
        if not row:
            return None, "Volunteer opportunity not found.", 404
        if row["status"] != "Open":
            if not has_ngo_volunteer_access(conn, row["ngo_id"], viewer_user_id):
                return None, "Volunteer opportunity not found.", 404
        return dict(row), None, 200
    finally:
        conn.close()
def update_opportunity(opportunity_id, actor_user_id, data):
    """Update an opportunity (only authorised NGO staff belonging to the same NGO)."""
    conn = get_db_connection()
    try:
        existing = conn.execute(
            "SELECT * FROM volunteer_opportunities WHERE id = ?;",
            (opportunity_id,),
        ).fetchone()
        if not existing:
            return None, "Volunteer opportunity not found.", 404
        if not has_ngo_volunteer_access(conn, existing["ngo_id"], actor_user_id):
            return None, "Forbidden: you do not have permission to update this opportunity.", 403
        updates = {}
        for req_field in ("title", "description", "location", "start_date"):
            if req_field in data:
                if not isinstance(data.get(req_field), str):
                    return None, f"{req_field} must be a text string.", 400
                val = _clean_text(data.get(req_field))
                if not val:
                    return None, f"{req_field} cannot be empty.", 400
                updates[req_field] = val
        for opt_field in OPPORTUNITY_OPTIONAL_FIELDS:
            if opt_field in data:
                raw_val = data.get(opt_field)
                if raw_val is not None and not isinstance(raw_val, str):
                    return None, f"{opt_field} must be a text string.", 400
                updates[opt_field] = _clean_text(raw_val)
        if "volunteers_required" in data:
            vol_count, err = _parse_positive_int(
                data.get("volunteers_required"), "volunteers_required"
            )
            if err:
                return None, err, 400
            updates["volunteers_required"] = vol_count
        if "status" in data:
            new_status = _clean_text(data.get("status"))
            if new_status not in ALLOWED_OPPORTUNITY_STATUSES:
                return None, f"status must be one of: {', '.join(ALLOWED_OPPORTUNITY_STATUSES)}.", 400
            updates["status"] = new_status
        if "project_id" in data:
            raw_proj = data.get("project_id")
            if raw_proj is None:
                updates["project_id"] = None
            else:
                proj_id, err = _parse_positive_int(raw_proj, "project_id")
                if err:
                    return None, err, 400
                proj_err, proj_code = _validate_project_belongs_to_ngo(
                    conn, proj_id, existing["ngo_id"]
                )
                if proj_err:
                    return None, proj_err, proj_code
                updates["project_id"] = proj_id
        if not updates:
            return None, "No valid opportunity fields provided to update.", 400
        set_clause = ", ".join(f"{col} = ?" for col in updates)
        values = list(updates.values()) + [opportunity_id]
        conn.execute(
            f"""
            UPDATE volunteer_opportunities
            SET {set_clause}, updated_at = CURRENT_TIMESTAMP
            WHERE id = ?;
            """,
            values,
        )
        conn.commit()
        updated = conn.execute(
            "SELECT * FROM volunteer_opportunities WHERE id = ?;",
            (opportunity_id,),
        ).fetchone()
        return dict(updated), None, 200
    finally:
        conn.close()
        NGO_REVIEW_APPLICATION_STATUSES = ("Under Review", "Accepted", "Rejected", "Completed")
WITHDRAWABLE_APPLICATION_STATUSES = ("Applied", "Under Review")
def apply_to_opportunity(opportunity_id, volunteer_user_id, message=None):
    """Submit a volunteer application to an Open opportunity."""
    if message is not None and not isinstance(message, str):
        return None, "message must be a text string.", 400
    clean_message = _clean_text(message)
    conn = get_db_connection()
    try:
        opp = conn.execute(
            "SELECT id, ngo_id, status FROM volunteer_opportunities WHERE id = ?;",
            (opportunity_id,),
        ).fetchone()
        if not opp:
            return None, "Volunteer opportunity not found.", 404
        if opp["status"] != "Open":
            return None, "Applications are only accepted for Open opportunities.", 400
        cursor = conn.execute(
            """
            INSERT INTO volunteer_applications
                (opportunity_id, ngo_id, volunteer_user_id, message, status)
            VALUES (?, ?, ?, ?, 'Applied');
            """,
            (opportunity_id, opp["ngo_id"], volunteer_user_id, clean_message),
        )
        conn.commit()
        row = conn.execute(
            "SELECT * FROM volunteer_applications WHERE id = ?;",
            (cursor.lastrowid,),
        ).fetchone()
        return dict(row), None, 201
    except sqlite3.IntegrityError:
        return None, "You have already applied to this opportunity.", 409
    finally:
        conn.close()
def list_volunteer_applications(volunteer_user_id):
    """List applications submitted by the authenticated volunteer."""
    conn = get_db_connection()
    try:
        rows = conn.execute(
            """
            SELECT va.id, va.opportunity_id, va.ngo_id, va.message, va.status,
                   va.review_notes, va.reviewed_at, va.created_at, va.updated_at,
                   vo.title AS opportunity_title, vo.location, vo.start_date,
                   n.name AS ngo_name
            FROM volunteer_applications va
            INNER JOIN volunteer_opportunities vo ON vo.id = va.opportunity_id
            INNER JOIN ngos n ON n.id = va.ngo_id
            WHERE va.volunteer_user_id = ?
            ORDER BY va.id DESC;
            """,
            (volunteer_user_id,),
        ).fetchall()
        return [dict(r) for r in rows], None, 200
    finally:
        conn.close()
def list_ngo_applications(ngo_id, actor_user_id):
    """List applications for an NGO (authorised NGO staff only)."""
    conn = get_db_connection()
    try:
        if not has_ngo_volunteer_access(conn, ngo_id, actor_user_id):
            return None, "Forbidden: you do not have permission to view applications for this NGO.", 403
        rows = conn.execute(
            """
            SELECT va.id, va.opportunity_id, va.ngo_id, va.volunteer_user_id,
                   va.message, va.status, va.review_notes, va.reviewed_by,
                   va.reviewed_at, va.created_at, va.updated_at,
                   vo.title AS opportunity_title,
                   u.full_name AS volunteer_name,
                   vp.skills AS volunteer_skills
            FROM volunteer_applications va
            INNER JOIN volunteer_opportunities vo ON vo.id = va.opportunity_id
            INNER JOIN users u ON u.id = va.volunteer_user_id
            LEFT JOIN volunteer_profiles vp ON vp.user_id = va.volunteer_user_id
            WHERE va.ngo_id = ?
            ORDER BY va.id DESC;
            """,
            (ngo_id,),
        ).fetchall()
        return [dict(r) for r in rows], None, 200
    finally:
        conn.close()
def update_application(application_id, actor_user_id, data):
    """Allow a volunteer to withdraw their own application, or authorised NGO staff to review it."""
    new_status = _clean_text(data.get("status"))
    raw_notes = data.get("review_notes")
    if raw_notes is not None and not isinstance(raw_notes, str):
        return None, "review_notes must be a text string.", 400
    review_notes = _clean_text(raw_notes)
    conn = get_db_connection()
    try:
        app_row = conn.execute(
            "SELECT * FROM volunteer_applications WHERE id = ?;",
            (application_id,),
        ).fetchone()
        if not app_row:
            return None, "Volunteer application not found.", 404
        is_owner = app_row["volunteer_user_id"] == actor_user_id
        has_ngo_access = has_ngo_volunteer_access(conn, app_row["ngo_id"], actor_user_id)
        if is_owner and new_status == "Withdrawn":
            if app_row["status"] not in WITHDRAWABLE_APPLICATION_STATUSES:
                return None, f"Cannot withdraw an application with status '{app_row['status']}'.", 400
            conn.execute(
                """
                UPDATE volunteer_applications
                SET status = 'Withdrawn', updated_at = CURRENT_TIMESTAMP
                WHERE id = ?;
                """,
                (application_id,),
            )
            conn.commit()
            updated = conn.execute(
                "SELECT * FROM volunteer_applications WHERE id = ?;",
                (application_id,),
            ).fetchone()
            return dict(updated), None, 200
        if is_owner and has_ngo_access:
            return None, "Forbidden: you cannot review your own volunteer application.", 403
        if not has_ngo_access:
            return None, "Forbidden: you do not have permission to update this application.", 403
        if new_status not in NGO_REVIEW_APPLICATION_STATUSES:
            return None, (
                f"status must be one of: {', '.join(NGO_REVIEW_APPLICATION_STATUSES)}."
            ), 400
        if app_row["status"] == "Withdrawn":
            return None, "Cannot review a withdrawn application.", 400
        conn.execute(
            """
            UPDATE volunteer_applications
            SET status = ?,
                review_notes = ?,
                reviewed_by = ?,
                reviewed_at = CURRENT_TIMESTAMP,
                updated_at = CURRENT_TIMESTAMP
            WHERE id = ?;
            """,
            (new_status, review_notes, actor_user_id, application_id),
        )
        conn.commit()
        updated = conn.execute(
            "SELECT * FROM volunteer_applications WHERE id = ?;",
            (application_id,),
        ).fetchone()
        return dict(updated), None, 200
    finally:
        conn.close()
ALLOWED_ASSIGNMENT_STATUSES = ("Assigned", "In Progress", "Completed", "Cancelled")
def create_assignment(application_id, actor_user_id, data):
    """Create a task assignment for an Accepted volunteer application."""
    task_title = _clean_text(data.get("task_title"))
    scheduled_date = _clean_text(data.get("scheduled_date"))
    if not task_title or not scheduled_date:
        return None, "task_title and scheduled_date are required.", 400
    for opt_field in ("task_description", "time_slot"):
        raw_val = data.get(opt_field)
        if raw_val is not None and not isinstance(raw_val, str):
            return None, f"{opt_field} must be a text string.", 400
    task_description = _clean_text(data.get("task_description"))
    time_slot = _clean_text(data.get("time_slot"))
    conn = get_db_connection()
    try:
        app_row = conn.execute(
            "SELECT * FROM volunteer_applications WHERE id = ?;",
            (application_id,),
        ).fetchone()
        if not app_row:
            return None, "Volunteer application not found.", 404
        if not has_ngo_volunteer_access(conn, app_row["ngo_id"], actor_user_id):
            return None, "Forbidden: you do not have permission to assign volunteers for this NGO.", 403
        if app_row["volunteer_user_id"] == actor_user_id:
            return None, "Forbidden: you cannot assign yourself to an opportunity.", 403
        if app_row["status"] != "Accepted":
            return None, "Only Accepted applications can be assigned a task.", 400
        cursor = conn.execute(
            """
            INSERT INTO volunteer_assignments (
                application_id, ngo_id, opportunity_id, volunteer_user_id,
                task_title, task_description, scheduled_date, time_slot,
                status, assigned_by
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'Assigned', ?);
            """,
            (
                application_id,
                app_row["ngo_id"],
                app_row["opportunity_id"],
                app_row["volunteer_user_id"],
                task_title,
                task_description,
                scheduled_date,
                time_slot,
                actor_user_id,
            ),
        )
        conn.commit()
        row = conn.execute(
            "SELECT * FROM volunteer_assignments WHERE id = ?;",
            (cursor.lastrowid,),
        ).fetchone()
        return dict(row), None, 201
    except sqlite3.IntegrityError:
        return None, "An assignment already exists for this application.", 409
    finally:
        conn.close()
def list_volunteer_assignments(volunteer_user_id):
    """List assignments belonging to the authenticated volunteer."""
    conn = get_db_connection()
    try:
        rows = conn.execute(
            """
            SELECT vas.id, vas.application_id, vas.ngo_id, vas.opportunity_id,
                   vas.task_title, vas.task_description, vas.scheduled_date,
                   vas.time_slot, vas.status, vas.created_at, vas.updated_at,
                   vo.title AS opportunity_title, vo.location,
                   n.name AS ngo_name
            FROM volunteer_assignments vas
            INNER JOIN volunteer_opportunities vo ON vo.id = vas.opportunity_id
            INNER JOIN ngos n ON n.id = vas.ngo_id
            WHERE vas.volunteer_user_id = ?
            ORDER BY vas.id DESC;
            """,
            (volunteer_user_id,),
        ).fetchall()
        return [dict(r) for r in rows], None, 200
    finally:
        conn.close()
def list_ngo_assignments(ngo_id, actor_user_id):
    """List assignments for an NGO (authorised NGO staff only)."""
    conn = get_db_connection()
    try:
        if not has_ngo_volunteer_access(conn, ngo_id, actor_user_id):
            return None, "Forbidden: you do not have permission to view assignments for this NGO.", 403
        rows = conn.execute(
            """
            SELECT vas.*, vo.title AS opportunity_title, u.full_name AS volunteer_name
            FROM volunteer_assignments vas
            INNER JOIN volunteer_opportunities vo ON vo.id = vas.opportunity_id
            INNER JOIN users u ON u.id = vas.volunteer_user_id
            WHERE vas.ngo_id = ?
            ORDER BY vas.id DESC;
            """,
            (ngo_id,),
        ).fetchall()
        return [dict(r) for r in rows], None, 200
    finally:
        conn.close()
def update_assignment(assignment_id, actor_user_id, data):
    """Update task details or status of an assignment (authorised NGO staff only)."""
    conn = get_db_connection()
    try:
        existing = conn.execute(
            "SELECT * FROM volunteer_assignments WHERE id = ?;",
            (assignment_id,),
        ).fetchone()
        if not existing:
            return None, "Volunteer assignment not found.", 404
        if not has_ngo_volunteer_access(conn, existing["ngo_id"], actor_user_id):
            return None, "Forbidden: you do not have permission to update this assignment.", 403
        updates = {}
        for req_field in ("task_title", "scheduled_date"):
            if req_field in data:
                if not isinstance(data.get(req_field), str):
                    return None, f"{req_field} must be a text string.", 400
                val = _clean_text(data.get(req_field))
                if not val:
                    return None, f"{req_field} cannot be empty.", 400
                updates[req_field] = val
        for opt_field in ("task_description", "time_slot"):
            if opt_field in data:
                raw_val = data.get(opt_field)
                if raw_val is not None and not isinstance(raw_val, str):
                    return None, f"{opt_field} must be a text string.", 400
                updates[opt_field] = _clean_text(raw_val)
        if "status" in data:
            new_status = _clean_text(data.get("status"))
            if new_status not in ALLOWED_ASSIGNMENT_STATUSES:
                return None, f"status must be one of: {', '.join(ALLOWED_ASSIGNMENT_STATUSES)}.", 400
            updates["status"] = new_status
        if not updates:
            return None, "No valid assignment fields provided to update.", 400
        set_clause = ", ".join(f"{col} = ?" for col in updates)
        values = list(updates.values()) + [assignment_id]
        conn.execute(
            f"""
            UPDATE volunteer_assignments
            SET {set_clause}, updated_at = CURRENT_TIMESTAMP
            WHERE id = ?;
            """,
            values,
        )
        conn.commit()
        updated = conn.execute(
            "SELECT * FROM volunteer_assignments WHERE id = ?;",
            (assignment_id,),
        ).fetchone()
        return dict(updated), None, 200
    finally:
        conn.close()
def _parse_positive_hours(value):
    """Validate hours_completed is a finite number > 0 (rejecting booleans)."""
    if isinstance(value, bool):
        return None, "hours_completed must be a positive number."
    try:
        hours = round(float(value), 2)
    except (TypeError, ValueError):
        return None, "hours_completed must be a valid number."
    if hours <= 0:
        return None, "hours_completed must be greater than 0."
    return hours, None
def record_attendance(assignment_id, actor_user_id, data):
    """Record attendance and hours completed for an assignment (starts unverified)."""
    attendance_date = _clean_text(data.get("attendance_date"))
    if not attendance_date:
        return None, "attendance_date is required.", 400
    hours_completed, err = _parse_positive_hours(data.get("hours_completed"))
    if err:
        return None, err, 400
    raw_notes = data.get("notes")
    if raw_notes is not None and not isinstance(raw_notes, str):
        return None, "notes must be a text string.", 400
    notes = _clean_text(raw_notes)
    conn = get_db_connection()
    try:
        assignment = conn.execute(
            "SELECT * FROM volunteer_assignments WHERE id = ?;",
            (assignment_id,),
        ).fetchone()
        if not assignment:
            return None, "Volunteer assignment not found.", 404
        is_owner = assignment["volunteer_user_id"] == actor_user_id
        has_ngo_access = has_ngo_volunteer_access(conn, assignment["ngo_id"], actor_user_id)
        if not (is_owner or has_ngo_access):
            return None, "Forbidden: you cannot record attendance for this assignment.", 403
        if assignment["status"] == "Cancelled":
            return None, "Cannot record attendance for a Cancelled assignment.", 400
        cursor = conn.execute(
            """
            INSERT INTO volunteer_attendance (
                assignment_id, ngo_id, volunteer_user_id,
                attendance_date, hours_completed, verified, verified_by, notes
            )
            VALUES (?, ?, ?, ?, ?, 0, NULL, ?);
            """,
            (
                assignment_id,
                assignment["ngo_id"],
                assignment["volunteer_user_id"],
                attendance_date,
                hours_completed,
                notes,
            ),
        )
        conn.commit()
        row = conn.execute(
            "SELECT * FROM volunteer_attendance WHERE id = ?;",
            (cursor.lastrowid,),
        ).fetchone()
        return dict(row), None, 201
    finally:
        conn.close()
def list_volunteer_attendance(volunteer_user_id):
    """List the authenticated volunteer's attendance and total verified hours."""
    conn = get_db_connection()
    try:
        rows = conn.execute(
            """
            SELECT va.*, vas.task_title, n.name AS ngo_name
            FROM volunteer_attendance va
            INNER JOIN volunteer_assignments vas ON vas.id = va.assignment_id
            INNER JOIN ngos n ON n.id = va.ngo_id
            WHERE va.volunteer_user_id = ?
            ORDER BY va.id DESC;
            """,
            (volunteer_user_id,),
        ).fetchall()
        total_verified = conn.execute(
            """
            SELECT COALESCE(SUM(hours_completed), 0) AS total
            FROM volunteer_attendance
            WHERE volunteer_user_id = ? AND verified = 1;
            """,
            (volunteer_user_id,),
        ).fetchone()["total"]
        return {
            "attendance": [dict(r) for r in rows],
            "total_verified_hours": round(float(total_verified), 2),
        }, None, 200
    finally:
        conn.close()
def list_ngo_attendance(ngo_id, actor_user_id):
    """List attendance records and total verified hours for an NGO (authorised staff only)."""
    conn = get_db_connection()
    try:
        if not has_ngo_volunteer_access(conn, ngo_id, actor_user_id):
            return None, "Forbidden: you do not have permission to view attendance for this NGO.", 403
        rows = conn.execute(
            """
            SELECT va.*, vas.task_title, u.full_name AS volunteer_name
            FROM volunteer_attendance va
            INNER JOIN volunteer_assignments vas ON vas.id = va.assignment_id
            INNER JOIN users u ON u.id = va.volunteer_user_id
            WHERE va.ngo_id = ?
            ORDER BY va.id DESC;
            """,
            (ngo_id,),
        ).fetchall()
        total_verified = conn.execute(
            """
            SELECT COALESCE(SUM(hours_completed), 0) AS total
            FROM volunteer_attendance
            WHERE ngo_id = ? AND verified = 1;
            """,
            (ngo_id,),
        ).fetchone()["total"]
        return {
            "attendance": [dict(r) for r in rows],
            "total_verified_hours": round(float(total_verified), 2),
        }, None, 200
    finally:
        conn.close()
def verify_attendance(attendance_id, actor_user_id):
    """Verify a volunteer attendance record (authorised NGO staff only, no self-verification)."""
    conn = get_db_connection()
    try:
        record = conn.execute(
            "SELECT * FROM volunteer_attendance WHERE id = ?;",
            (attendance_id,),
        ).fetchone()
        if not record:
            return None, "Attendance record not found.", 404
        if not has_ngo_volunteer_access(conn, record["ngo_id"], actor_user_id):
            return None, "Forbidden: you do not have permission to verify attendance for this NGO.", 403
        if record["volunteer_user_id"] == actor_user_id:
            return None, "Forbidden: you cannot verify your own attendance.", 403
        if record["verified"] == 1:
            return None, "Attendance record is already verified.", 400
        conn.execute(
            """
            UPDATE volunteer_attendance
            SET verified = 1, verified_by = ?
            WHERE id = ?;
            """,
            (actor_user_id, attendance_id),
        )
        conn.commit()
        updated = conn.execute(
            "SELECT * FROM volunteer_attendance WHERE id = ?;",
            (attendance_id,),
        ).fetchone()
        return dict(updated), None, 200
    finally:
        conn.close()
