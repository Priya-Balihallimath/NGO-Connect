CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    full_name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    phone TEXT,
    password_hash TEXT NOT NULL,
    is_active INTEGER NOT NULL DEFAULT 1 CHECK (is_active IN (0, 1)),
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS roles (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE,
    description TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS user_roles (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    role_id INTEGER NOT NULL,
    assigned_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE RESTRICT,
    UNIQUE (user_id, role_id)
);

CREATE INDEX IF NOT EXISTS idx_user_roles_user_id ON user_roles(user_id);
CREATE INDEX IF NOT EXISTS idx_user_roles_role_id ON user_roles(role_id);

INSERT OR IGNORE INTO roles (name, description) VALUES
    ('super_admin', 'Platform administrator with verification and governance access'),
    ('ngo_admin', 'Authorised NGO leader who manages an NGO workspace'),
    ('ngo_member', 'Staff or member inside an NGO workspace with restricted permissions'),
    ('donor', 'Registered donor who contributes to verified NGOs and tracks impact'),
    ('volunteer', 'Registered volunteer who applies for NGO opportunities');

CREATE TABLE IF NOT EXISTS ngo_applications (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    application_ref_id TEXT NOT NULL UNIQUE,
    submitted_by_user_id INTEGER NOT NULL,
    org_name TEXT NOT NULL,
    org_type TEXT NOT NULL CHECK (org_type IN ('Trust', 'Society', 'Section 8 Company', 'Other')),
    establishment_year INTEGER NOT NULL,
    registration_number TEXT NOT NULL,
    registered_address TEXT NOT NULL,
    city TEXT NOT NULL,
    state TEXT NOT NULL,
    pin_code TEXT NOT NULL,
    official_email TEXT NOT NULL,
    official_phone TEXT NOT NULL,
    website TEXT,
    rep_name TEXT NOT NULL,
    rep_designation TEXT NOT NULL,
    rep_email TEXT NOT NULL,
    rep_phone TEXT NOT NULL,
    mission TEXT NOT NULL,
    vision TEXT,
    activity_description TEXT NOT NULL,
    focus_areas TEXT NOT NULL,
    operational_locations TEXT,
    communities_served TEXT,
    status TEXT NOT NULL DEFAULT 'Pending Review' CHECK (
        status IN (
            'Pending Review',
            'Under Review',
            'Additional Information Required',
            'Verified',
            'Rejected',
            'Suspended'
        )
    ),
    review_notes TEXT,
    reviewed_by INTEGER,
    reviewed_at TEXT,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (submitted_by_user_id) REFERENCES users(id) ON DELETE RESTRICT,
    FOREIGN KEY (reviewed_by) REFERENCES users(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS ngos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    application_id INTEGER UNIQUE,
    name TEXT NOT NULL,
    org_type TEXT NOT NULL CHECK (org_type IN ('Trust', 'Society', 'Section 8 Company', 'Other')),
    establishment_year INTEGER NOT NULL,
    registration_number TEXT NOT NULL UNIQUE,
    registered_address TEXT NOT NULL,
    city TEXT NOT NULL,
    state TEXT NOT NULL,
    pin_code TEXT NOT NULL,
    official_email TEXT NOT NULL,
    official_phone TEXT NOT NULL,
    website TEXT,
    mission TEXT NOT NULL,
    vision TEXT,
    focus_areas TEXT NOT NULL,
    verification_status TEXT NOT NULL DEFAULT 'Verified' CHECK (
        verification_status IN ('Verified', 'Suspended')
    ),
    donation_enabled INTEGER NOT NULL DEFAULT 0 CHECK (donation_enabled IN (0, 1)),
    verified_at TEXT,
    verified_by INTEGER,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (application_id) REFERENCES ngo_applications(id) ON DELETE RESTRICT,
    FOREIGN KEY (verified_by) REFERENCES users(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS ngo_documents (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    application_id INTEGER NOT NULL,
    ngo_id INTEGER,
    document_type TEXT NOT NULL CHECK (
        document_type IN (
            'Registration Certificate',
            'PAN Card',
            'Address Proof',
            'Authorisation Letter',
            '80G Certificate',
            '12A Certificate',
            'Representative ID',
            'Other'
        )
    ),
    original_filename TEXT NOT NULL,
    stored_path TEXT NOT NULL,
    mime_type TEXT NOT NULL,
    file_size_bytes INTEGER NOT NULL CHECK (file_size_bytes > 0),
    uploaded_by INTEGER NOT NULL,
    uploaded_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (application_id) REFERENCES ngo_applications(id) ON DELETE CASCADE,
    FOREIGN KEY (ngo_id) REFERENCES ngos(id) ON DELETE SET NULL,
    FOREIGN KEY (uploaded_by) REFERENCES users(id) ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS ngo_members (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ngo_id INTEGER NOT NULL,
    user_id INTEGER NOT NULL,
    member_role TEXT NOT NULL DEFAULT 'ngo_member' CHECK (member_role IN ('ngo_admin', 'ngo_member')),
    designation TEXT,
    can_manage_projects INTEGER NOT NULL DEFAULT 0 CHECK (can_manage_projects IN (0, 1)),
    can_view_donations INTEGER NOT NULL DEFAULT 0 CHECK (can_view_donations IN (0, 1)),
    can_manage_expenses INTEGER NOT NULL DEFAULT 0 CHECK (can_manage_expenses IN (0, 1)),
    can_manage_volunteers INTEGER NOT NULL DEFAULT 0 CHECK (can_manage_volunteers IN (0, 1)),
    can_manage_resources INTEGER NOT NULL DEFAULT 0 CHECK (can_manage_resources IN (0, 1)),
    can_manage_members INTEGER NOT NULL DEFAULT 0 CHECK (can_manage_members IN (0, 1)),
    is_representative INTEGER NOT NULL DEFAULT 0 CHECK (is_representative IN (0, 1)),
    status TEXT NOT NULL DEFAULT 'Active' CHECK (status IN ('Active', 'Inactive')),
    joined_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (ngo_id) REFERENCES ngos(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    UNIQUE (ngo_id, user_id)
);

CREATE TABLE IF NOT EXISTS ngo_invitations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ngo_id INTEGER NOT NULL,
    invited_email TEXT NOT NULL,
    invited_role TEXT NOT NULL DEFAULT 'ngo_member' CHECK (invited_role IN ('ngo_admin', 'ngo_member')),
    token_hash TEXT NOT NULL UNIQUE,
    invited_by INTEGER NOT NULL,
    status TEXT NOT NULL DEFAULT 'Pending' CHECK (status IN ('Pending', 'Accepted', 'Expired', 'Revoked')),
    expires_at TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (ngo_id) REFERENCES ngos(id) ON DELETE CASCADE,
    FOREIGN KEY (invited_by) REFERENCES users(id) ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS audit_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    actor_user_id INTEGER,
    ngo_id INTEGER,
    action TEXT NOT NULL,
    entity_type TEXT NOT NULL,
    entity_id INTEGER,
    details TEXT,
    ip_address TEXT,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (actor_user_id) REFERENCES users(id) ON DELETE SET NULL,
    FOREIGN KEY (ngo_id) REFERENCES ngos(id) ON DELETE SET NULL
);

CREATE INDEX IF NOT EXISTS idx_ngo_applications_status ON ngo_applications(status);
CREATE INDEX IF NOT EXISTS idx_ngo_applications_user ON ngo_applications(submitted_by_user_id);
CREATE INDEX IF NOT EXISTS idx_ngos_verification_status ON ngos(verification_status);
CREATE INDEX IF NOT EXISTS idx_ngo_documents_application ON ngo_documents(application_id);
CREATE INDEX IF NOT EXISTS idx_ngo_members_ngo_user ON ngo_members(ngo_id, user_id);
CREATE INDEX IF NOT EXISTS idx_ngo_invitations_ngo_email ON ngo_invitations(ngo_id, invited_email);
CREATE INDEX IF NOT EXISTS idx_audit_logs_created_at ON audit_logs(created_at);

CREATE TABLE IF NOT EXISTS projects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ngo_id INTEGER NOT NULL,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    objectives TEXT NOT NULL,
    location TEXT NOT NULL,
    start_date TEXT NOT NULL,
    expected_end_date TEXT,
    funding_goal REAL NOT NULL DEFAULT 0 CHECK (funding_goal >= 0),
    amount_received REAL NOT NULL DEFAULT 0 CHECK (amount_received >= 0),
    amount_allocated REAL NOT NULL DEFAULT 0 CHECK (amount_allocated >= 0),
    actual_expenditure REAL NOT NULL DEFAULT 0 CHECK (actual_expenditure >= 0),
    status TEXT NOT NULL DEFAULT 'Draft' CHECK (
        status IN ('Draft', 'Published', 'Active', 'Completed', 'On Hold', 'Cancelled')
    ),
    created_by INTEGER NOT NULL,
    published_at TEXT,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (ngo_id) REFERENCES ngos(id) ON DELETE CASCADE,
    FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS project_updates (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    project_id INTEGER NOT NULL,
    ngo_id INTEGER NOT NULL,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    is_public INTEGER NOT NULL DEFAULT 1 CHECK (is_public IN (0, 1)),
    posted_by INTEGER NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
    FOREIGN KEY (ngo_id) REFERENCES ngos(id) ON DELETE CASCADE,
    FOREIGN KEY (posted_by) REFERENCES users(id) ON DELETE RESTRICT
);

CREATE INDEX IF NOT EXISTS idx_projects_ngo_status ON projects(ngo_id, status);
CREATE INDEX IF NOT EXISTS idx_project_updates_project ON project_updates(project_id);
CREATE INDEX IF NOT EXISTS idx_project_updates_ngo ON project_updates(ngo_id);

CREATE TABLE IF NOT EXISTS ngo_payout_accounts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ngo_id INTEGER NOT NULL UNIQUE,
    account_holder_name TEXT NOT NULL,
    bank_name TEXT NOT NULL,
    account_last4 TEXT NOT NULL,
    ifsc_code TEXT NOT NULL,
    provider_name TEXT NOT NULL DEFAULT 'test_gateway',
    provider_merchant_id TEXT NOT NULL UNIQUE,
    status TEXT NOT NULL DEFAULT 'Active' CHECK (status IN ('Active', 'Disabled')),
    configured_by INTEGER NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (ngo_id) REFERENCES ngos(id) ON DELETE CASCADE,
    FOREIGN KEY (configured_by) REFERENCES users(id) ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS donations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ngo_id INTEGER NOT NULL,
    project_id INTEGER,
    donor_user_id INTEGER NOT NULL,
    representative_member_id INTEGER,
    amount REAL NOT NULL CHECK (amount > 0),
    currency TEXT NOT NULL DEFAULT 'INR',
    is_anonymous INTEGER NOT NULL DEFAULT 0 CHECK (is_anonymous IN (0, 1)),
    status TEXT NOT NULL DEFAULT 'Pending' CHECK (
        status IN ('Pending', 'Successful', 'Failed', 'Refunded', 'Cancelled')
    ),
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (ngo_id) REFERENCES ngos(id) ON DELETE RESTRICT,
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE RESTRICT,
    FOREIGN KEY (donor_user_id) REFERENCES users(id) ON DELETE RESTRICT,
    FOREIGN KEY (representative_member_id) REFERENCES ngo_members(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS payment_transactions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    donation_id INTEGER NOT NULL,
    ngo_id INTEGER NOT NULL,
    provider TEXT NOT NULL DEFAULT 'test_gateway',
    provider_order_id TEXT NOT NULL UNIQUE,
    provider_payment_id TEXT UNIQUE,
    webhook_event_id TEXT UNIQUE,
    amount REAL NOT NULL CHECK (amount > 0),
    currency TEXT NOT NULL DEFAULT 'INR',
    status TEXT NOT NULL DEFAULT 'Created' CHECK (
        status IN ('Created', 'Pending', 'Captured', 'Failed', 'Refunded', 'Cancelled')
    ),
    signature_verified INTEGER NOT NULL DEFAULT 0 CHECK (signature_verified IN (0, 1)),
    raw_payload_summary TEXT,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (donation_id) REFERENCES donations(id) ON DELETE RESTRICT,
    FOREIGN KEY (ngo_id) REFERENCES ngos(id) ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS donation_receipts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    receipt_number TEXT NOT NULL UNIQUE,
    donation_id INTEGER NOT NULL UNIQUE,
    ngo_id INTEGER NOT NULL,
    donor_display_name TEXT NOT NULL,
    ngo_name TEXT NOT NULL,
    representative_name TEXT,
    project_title TEXT,
    amount REAL NOT NULL CHECK (amount > 0),
    currency TEXT NOT NULL DEFAULT 'INR',
    payment_reference TEXT NOT NULL,
    payment_status TEXT NOT NULL,
    tax_note TEXT NOT NULL DEFAULT 'Standard donation receipt. Not an 80G tax-deduction certificate.',
    issued_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (donation_id) REFERENCES donations(id) ON DELETE RESTRICT,
    FOREIGN KEY (ngo_id) REFERENCES ngos(id) ON DELETE RESTRICT
);

CREATE INDEX IF NOT EXISTS idx_donations_ngo_status ON donations(ngo_id, status);
CREATE INDEX IF NOT EXISTS idx_donations_donor ON donations(donor_user_id);
CREATE INDEX IF NOT EXISTS idx_donations_project ON donations(project_id);
CREATE INDEX IF NOT EXISTS idx_payment_tx_donation ON payment_transactions(donation_id);

CREATE TABLE IF NOT EXISTS fund_allocations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ngo_id INTEGER NOT NULL,
    project_id INTEGER NOT NULL,
    amount REAL NOT NULL CHECK (amount > 0),
    currency TEXT NOT NULL DEFAULT 'INR',
    notes TEXT,
    allocated_by INTEGER NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (ngo_id) REFERENCES ngos(id) ON DELETE RESTRICT,
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE RESTRICT,
    FOREIGN KEY (allocated_by) REFERENCES users(id) ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS expenses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ngo_id INTEGER NOT NULL,
    project_id INTEGER,
    amount REAL NOT NULL CHECK (amount > 0),
    currency TEXT NOT NULL DEFAULT 'INR',
    category TEXT NOT NULL CHECK (
        category IN (
            'Food and Supplies',
            'Education',
            'Medical Support',
            'Transportation',
            'Infrastructure',
            'Administrative Expenses',
            'Other'
        )
    ),
    description TEXT NOT NULL,
    expense_date TEXT NOT NULL,
    approval_status TEXT NOT NULL DEFAULT 'Pending' CHECK (
        approval_status IN ('Pending', 'Approved', 'Rejected')
    ),
    recorded_by INTEGER NOT NULL,
    approved_by INTEGER,
    approved_at TEXT,
    review_notes TEXT,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (ngo_id) REFERENCES ngos(id) ON DELETE RESTRICT,
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE RESTRICT,
    FOREIGN KEY (recorded_by) REFERENCES users(id) ON DELETE RESTRICT,
    FOREIGN KEY (approved_by) REFERENCES users(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS expense_documents (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    expense_id INTEGER NOT NULL,
    ngo_id INTEGER NOT NULL,
    original_filename TEXT NOT NULL,
    stored_path TEXT NOT NULL,
    mime_type TEXT NOT NULL,
    file_size_bytes INTEGER NOT NULL CHECK (file_size_bytes > 0),
    uploaded_by INTEGER NOT NULL,
    uploaded_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (expense_id) REFERENCES expenses(id) ON DELETE CASCADE,
    FOREIGN KEY (ngo_id) REFERENCES ngos(id) ON DELETE RESTRICT,
    FOREIGN KEY (uploaded_by) REFERENCES users(id) ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS impact_reports (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ngo_id INTEGER NOT NULL,
    project_id INTEGER,
    title TEXT NOT NULL,
    summary TEXT NOT NULL,
    total_received REAL NOT NULL DEFAULT 0,
    total_allocated REAL NOT NULL DEFAULT 0,
    total_spent REAL NOT NULL DEFAULT 0,
    is_public INTEGER NOT NULL DEFAULT 0 CHECK (is_public IN (0, 1)),
    published_by INTEGER NOT NULL,
    published_at TEXT,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (ngo_id) REFERENCES ngos(id) ON DELETE RESTRICT,
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE SET NULL,
    FOREIGN KEY (published_by) REFERENCES users(id) ON DELETE RESTRICT
);

CREATE INDEX IF NOT EXISTS idx_fund_allocations_ngo_project ON fund_allocations(ngo_id, project_id);
CREATE INDEX IF NOT EXISTS idx_expenses_ngo_project ON expenses(ngo_id, project_id);
CREATE INDEX IF NOT EXISTS idx_expenses_category ON expenses(ngo_id, category);
CREATE INDEX IF NOT EXISTS idx_expense_documents_expense ON expense_documents(expense_id);
CREATE INDEX IF NOT EXISTS idx_impact_reports_ngo_public ON impact_reports(ngo_id, is_public);

CREATE TABLE IF NOT EXISTS volunteer_profiles (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL UNIQUE,
    skills TEXT NOT NULL,
    experience TEXT,
    interests TEXT,
    preferred_location TEXT,
    availability TEXT,
    bio TEXT,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS volunteer_opportunities (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ngo_id INTEGER NOT NULL,
    project_id INTEGER,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    required_skills TEXT,
    location TEXT NOT NULL,
    start_date TEXT NOT NULL,
    end_date TEXT,
    time_slot TEXT,
    volunteers_required INTEGER NOT NULL DEFAULT 1 CHECK (volunteers_required > 0),
    application_deadline TEXT,
    status TEXT NOT NULL DEFAULT 'Open' CHECK (
        status IN ('Draft', 'Open', 'Closed', 'Completed', 'Cancelled')
    ),
    created_by INTEGER NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (ngo_id) REFERENCES ngos(id) ON DELETE CASCADE,
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE SET NULL,
    FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS volunteer_applications (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    opportunity_id INTEGER NOT NULL,
    ngo_id INTEGER NOT NULL,
    volunteer_user_id INTEGER NOT NULL,
    message TEXT,
    status TEXT NOT NULL DEFAULT 'Applied' CHECK (
        status IN ('Applied', 'Under Review', 'Accepted', 'Rejected', 'Withdrawn', 'Completed')
    ),
    review_notes TEXT,
    reviewed_by INTEGER,
    reviewed_at TEXT,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (opportunity_id) REFERENCES volunteer_opportunities(id) ON DELETE CASCADE,
    FOREIGN KEY (ngo_id) REFERENCES ngos(id) ON DELETE CASCADE,
    FOREIGN KEY (volunteer_user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (reviewed_by) REFERENCES users(id) ON DELETE SET NULL,
    UNIQUE (opportunity_id, volunteer_user_id)
);

CREATE TABLE IF NOT EXISTS volunteer_assignments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    application_id INTEGER NOT NULL UNIQUE,
    ngo_id INTEGER NOT NULL,
    opportunity_id INTEGER NOT NULL,
    volunteer_user_id INTEGER NOT NULL,
    task_title TEXT NOT NULL,
    task_description TEXT,
    scheduled_date TEXT NOT NULL,
    time_slot TEXT,
    status TEXT NOT NULL DEFAULT 'Assigned' CHECK (
        status IN ('Assigned', 'In Progress', 'Completed', 'Cancelled')
    ),
    assigned_by INTEGER NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (application_id) REFERENCES volunteer_applications(id) ON DELETE CASCADE,
    FOREIGN KEY (ngo_id) REFERENCES ngos(id) ON DELETE CASCADE,
    FOREIGN KEY (opportunity_id) REFERENCES volunteer_opportunities(id) ON DELETE CASCADE,
    FOREIGN KEY (volunteer_user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (assigned_by) REFERENCES users(id) ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS volunteer_attendance (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    assignment_id INTEGER NOT NULL,
    ngo_id INTEGER NOT NULL,
    volunteer_user_id INTEGER NOT NULL,
    attendance_date TEXT NOT NULL,
    hours_completed REAL NOT NULL CHECK (hours_completed > 0),
    verified INTEGER NOT NULL DEFAULT 0 CHECK (verified IN (0, 1)),
    verified_by INTEGER,
    notes TEXT,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (assignment_id) REFERENCES volunteer_assignments(id) ON DELETE CASCADE,
    FOREIGN KEY (ngo_id) REFERENCES ngos(id) ON DELETE CASCADE,
    FOREIGN KEY (volunteer_user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (verified_by) REFERENCES users(id) ON DELETE SET NULL
);

CREATE INDEX IF NOT EXISTS idx_vol_opp_ngo_status ON volunteer_opportunities(ngo_id, status);
CREATE INDEX IF NOT EXISTS idx_vol_app_opp ON volunteer_applications(opportunity_id);
CREATE INDEX IF NOT EXISTS idx_vol_app_ngo ON volunteer_applications(ngo_id);
CREATE INDEX IF NOT EXISTS idx_vol_app_user ON volunteer_applications(volunteer_user_id);
CREATE INDEX IF NOT EXISTS idx_vol_att_user ON volunteer_attendance(volunteer_user_id);

CREATE TABLE IF NOT EXISTS resource_offers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ngo_id INTEGER NOT NULL,
    title TEXT NOT NULL,
    category TEXT NOT NULL CHECK (
        category IN (
            'Food',
            'Clothing',
            'Medical Supplies',
            'Books and Education',
            'Shelter and Bedding',
            'Equipment',
            'Other'
        )
    ),
    description TEXT,
    quantity_available REAL NOT NULL CHECK (quantity_available >= 0),
    unit TEXT NOT NULL,
    location TEXT NOT NULL,
    item_condition TEXT NOT NULL DEFAULT 'Good' CHECK (
        item_condition IN ('New', 'Good', 'Fair', 'Refurbished')
    ),
    status TEXT NOT NULL DEFAULT 'Available' CHECK (
        status IN ('Available', 'Reserved', 'Exhausted', 'Closed')
    ),
    created_by INTEGER NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (ngo_id) REFERENCES ngos(id) ON DELETE CASCADE,
    FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS resource_requests (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    offer_id INTEGER NOT NULL,
    offering_ngo_id INTEGER NOT NULL,
    requesting_ngo_id INTEGER NOT NULL,
    quantity_requested REAL NOT NULL CHECK (quantity_requested > 0),
    reason TEXT,
    status TEXT NOT NULL DEFAULT 'Pending' CHECK (
        status IN ('Pending', 'Approved', 'Rejected', 'Cancelled', 'Dispatched', 'Received')
    ),
    requested_by INTEGER NOT NULL,
    reviewed_by INTEGER,
    review_notes TEXT,
    reviewed_at TEXT,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (offer_id) REFERENCES resource_offers(id) ON DELETE CASCADE,
    FOREIGN KEY (offering_ngo_id) REFERENCES ngos(id) ON DELETE CASCADE,
    FOREIGN KEY (requesting_ngo_id) REFERENCES ngos(id) ON DELETE CASCADE,
    FOREIGN KEY (requested_by) REFERENCES users(id) ON DELETE RESTRICT,
    FOREIGN KEY (reviewed_by) REFERENCES users(id) ON DELETE SET NULL,
    CHECK (offering_ngo_id != requesting_ngo_id)
);

CREATE TABLE IF NOT EXISTS resource_dispatches (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    request_id INTEGER NOT NULL UNIQUE,
    offering_ngo_id INTEGER NOT NULL,
    requesting_ngo_id INTEGER NOT NULL,
    dispatched_by INTEGER NOT NULL,
    dispatch_date TEXT NOT NULL,
    tracking_info TEXT,
    dispatch_notes TEXT,
    status TEXT NOT NULL DEFAULT 'Dispatched' CHECK (
        status IN ('Dispatched', 'Received')
    ),
    received_by INTEGER,
    received_at TEXT,
    receipt_notes TEXT,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (request_id) REFERENCES resource_requests(id) ON DELETE CASCADE,
    FOREIGN KEY (offering_ngo_id) REFERENCES ngos(id) ON DELETE CASCADE,
    FOREIGN KEY (requesting_ngo_id) REFERENCES ngos(id) ON DELETE CASCADE,
    FOREIGN KEY (dispatched_by) REFERENCES users(id) ON DELETE RESTRICT,
    FOREIGN KEY (received_by) REFERENCES users(id) ON DELETE SET NULL
);

CREATE INDEX IF NOT EXISTS idx_resource_offers_ngo_status ON resource_offers(ngo_id, status);
CREATE INDEX IF NOT EXISTS idx_resource_requests_offer ON resource_requests(offer_id);
CREATE INDEX IF NOT EXISTS idx_resource_requests_offering_ngo ON resource_requests(offering_ngo_id);
CREATE INDEX IF NOT EXISTS idx_resource_requests_requesting_ngo ON resource_requests(requesting_ngo_id);

CREATE TABLE IF NOT EXISTS complaints(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    submitted_by_user_id INTEGER NOT NULL,
    ngo_id INTEGER,
    subject TEXT NOT NULL,
    description TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'Open' CHECK (
        status IN ('Open', 'Under Review', 'Resolved', 'Dismissed')
    ),
     resolution_notes TEXT,
    resolved_by INTEGER,
    resolved_at TEXT,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (submitted_by_user_id) REFERENCES users(id) ON DELETE RESTRICT,
    FOREIGN KEY (ngo_id) REFERENCES ngos(id) ON DELETE SET NULL,
    FOREIGN KEY (resolved_by) REFERENCES users(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS announcements (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    is_published INTEGER NOT NULL DEFAULT 1 CHECK (is_published IN (0, 1)),
    created_by INTEGER NOT NULL,
    published_at TEXT,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE RESTRICT
);

CREATE INDEX IF NOT EXISTS idx_complaints_status ON complaints(status);
CREATE INDEX IF NOT EXISTS idx_announcements_published ON announcements(is_published);