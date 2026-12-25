# NGO Connect — Frontend Integration API Guide

**Tagline:** Connecting Generosity with Accountability
**Backend:** Python, Flask, SQLite
**Base URL (local):** `http://127.0.0.1:5000`

---

## 1. Authentication & Sessions

- Authentication uses **server-side Flask session cookies** (`HttpOnly`, `SameSite=Lax`).
- In frontend `fetch(...)` requests, always include `credentials: "include"` so cookies are sent and saved.
- Standard error format:
  ```json
  { "error": "Human-readable message" }
  ```
- Common HTTP status codes:
  - `200` / `201`: Success / Created
  - `400`: Invalid or missing input
  - `401`: Not logged in
  - `403`: Logged in, but missing required role or NGO permission
  - `404`: Resource not found (or hidden if Draft/private)
  - `409`: Duplicate record or conflicting state

### Quick Auth Example (JavaScript)

```js
const res = await fetch("http://127.0.0.1:5000/api/auth/login", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  credentials: "include",
  body: JSON.stringify({ email: "donor1@example.com", password: "your-password" }),
});
const data = await res.json();
```

---

## 2. User Roles & NGO Permissions

- Platform roles: `super_admin`, `ngo_admin`, `ngo_member`, `donor`, `volunteer`
- NGO workspace permissions (on `ngo_members`):
  - `can_manage_projects`
  - `can_view_donations`
  - `can_manage_expenses`
  - `can_manage_volunteers`
  - `can_manage_resources`
  - `can_manage_members`
  - *(Active `ngo_admin` members automatically have all NGO permissions.)*

---

## 3. Complete Endpoint Reference (89 API Routes)

### Health
| Method | Endpoint | Access |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Public |

### Authentication
| Method | Endpoint | Access |
| :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Public |
| `POST` | `/api/auth/login` | Public |
| `POST` | `/api/auth/logout` | Logged in |
| `GET` | `/api/auth/me` | Logged in |

### NGOs, Workspaces & Members
| Method | Endpoint | Access |
| :--- | :--- | :--- |
| `GET` | `/api/ngos/verified` | Public |
| `POST` | `/api/ngos/apply` | Logged in |
| `GET` | `/api/ngos/my-applications` | Logged in |
| `GET` | `/api/ngos/application/<id>` | Owner / Super Admin |
| `GET` | `/api/ngos/my-workspaces` | Logged in |
| `GET` | `/api/ngos/<ngo_id>/profile` | NGO Member / Public fields |
| `PATCH` | `/api/ngos/<ngo_id>/profile` | NGO Admin |
| `GET` | `/api/ngos/<ngo_id>/members` | NGO Member |
| `POST` | `/api/ngos/<ngo_id>/members/invite` | NGO Admin / `can_manage_members` |
| `POST` | `/api/ngos/invitations/accept` | Logged in |
| `PATCH` | `/api/ngos/<ngo_id>/members/<member_id>` | NGO Admin / `can_manage_members` |
| `DELETE` | `/api/ngos/<ngo_id>/members/<member_id>` | NGO Admin / `can_manage_members` |

### Projects & Updates
| Method | Endpoint | Access |
| :--- | :--- | :--- |
| `GET` | `/api/projects/public` | Public |
| `GET` | `/api/projects/<project_id>` | Public (if published) / NGO Member |
| `GET` | `/api/ngos/<ngo_id>/projects` | NGO Member |
| `POST` | `/api/ngos/<ngo_id>/projects` | NGO Admin / `can_manage_projects` |
| `PATCH` | `/api/projects/<project_id>` | NGO Admin / `can_manage_projects` |
| `POST` | `/api/projects/<project_id>/updates` | NGO Admin / `can_manage_projects` |

### Donations, Payments & Receipts
| Method | Endpoint | Access |
| :--- | :--- | :--- |
| `POST` | `/api/ngos/<ngo_id>/payout-onboarding` | NGO Admin |
| `GET` | `/api/ngos/<ngo_id>/representatives` | Public / Logged in |
| `POST` | `/api/donations` | Logged in |
| `POST` | `/api/payments/create-order` | Donor |
| `POST` | `/api/payments/webhook` | Payment gateway |
| `GET` | `/api/donations/history` | Logged in (own donations) |
| `GET` | `/api/donations/<donation_id>` | Donor / authorised NGO staff |
| `GET` | `/api/donations/<donation_id>/receipt` | Donor / authorised NGO staff |
| `GET` | `/api/donations/<donation_id>/receipt/pdf` | Donor / authorised NGO staff (`application/pdf`) |
| `GET` | `/api/ngos/<ngo_id>/donations` | NGO Admin / `can_view_donations` |

### Fund Allocations, Expenses & Transparency
| Method | Endpoint | Access |
| :--- | :--- | :--- |
| `POST` | `/api/projects/<project_id>/allocations` | NGO Admin |
| `GET` | `/api/projects/<project_id>/allocations` | NGO Admin / `can_manage_expenses` / `can_view_donations` |
| `POST` | `/api/projects/<project_id>/expenses` | NGO Admin / `can_manage_expenses` |
| `GET` | `/api/projects/<project_id>/expenses` | Authorised NGO staff |
| `POST` | `/api/expenses/<expense_id>/review` | NGO Admin (cannot self-approve) |
| `POST` | `/api/expenses/<expense_id>/documents` | NGO Admin / `can_manage_expenses` (multipart PDF/PNG/JPG, ≤ 5 MB) |
| `POST` | `/api/ngos/<ngo_id>/impact-reports` | NGO Admin |
| `GET` | `/api/ngos/<ngo_id>/transparency` | Public |
| `GET` | `/api/ngos/<ngo_id>/financial-report/csv` | Authorised NGO staff |

### Volunteer Management (Phase 5)
| Method | Endpoint | Access | Key Body / Query Fields |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/volunteers/profile` | `volunteer` | `skills` (req), `experience`, `interests`, `preferred_location`, `availability`, `bio` |
| `GET` | `/api/volunteers/profile` | `volunteer` | — |
| `PATCH` | `/api/volunteers/profile` | `volunteer` | Any profile field |
| `POST` | `/api/opportunities` | NGO Admin / `can_manage_volunteers` | `ngo_id`, `title`, `description`, `location`, `start_date`, optional `project_id`, `required_skills`, `end_date`, `time_slot`, `volunteers_required`, `application_deadline`, `status` |
| `GET` | `/api/opportunities` | Public (Open only) / NGO staff (`?ngo_id=&include_all=true`) | Optional query: `ngo_id`, `include_all` |
| `GET` | `/api/opportunities/<id>` | Public (Open) / NGO staff (non-Open) | — |
| `PATCH` | `/api/opportunities/<id>` | NGO Admin / `can_manage_volunteers` | Any opportunity field / `status` |
| `POST` | `/api/opportunities/<id>/apply` | `volunteer` | Optional `message` |
| `GET` | `/api/volunteers/applications` | `volunteer` | — |
| `GET` | `/api/ngos/<ngo_id>/applications` | NGO Admin / `can_manage_volunteers` | — |
| `PATCH` | `/api/applications/<id>` | Volunteer (`Withdrawn`) or NGO staff (`Under Review`, `Accepted`, `Rejected`, `Completed`) | `status`, optional `review_notes` |
| `POST` | `/api/applications/<id>/assign` | NGO Admin / `can_manage_volunteers` (no self-assign) | `task_title`, `scheduled_date`, optional `task_description`, `time_slot` |
| `GET` | `/api/volunteers/assignments` | `volunteer` | — |
| `GET` | `/api/ngos/<ngo_id>/assignments` | NGO Admin / `can_manage_volunteers` | — |
| `PATCH` | `/api/assignments/<id>` | NGO Admin / `can_manage_volunteers` | Any assignment field / `status` |
| `POST` | `/api/assignments/<id>/attendance` | Volunteer (owner) or NGO staff | `attendance_date`, `hours_completed`, optional `notes` |
| `GET` | `/api/volunteers/attendance` | `volunteer` | Returns `attendance` + `total_verified_hours` |
| `GET` | `/api/ngos/<ngo_id>/attendance` | NGO Admin / `can_manage_volunteers` | Returns `attendance` + `total_verified_hours` |
| `PATCH` | `/api/attendance/<id>/verify` | NGO Admin / `can_manage_volunteers` (no self-verify) | — |

### Resource Exchange (Phase 6)
| Method | Endpoint | Access | Key Body / Query Fields |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/resources/offers` | NGO Admin / `can_manage_resources` | `ngo_id`, `title`, `category`, `quantity_available`, `unit`, `location`, optional `description`, `item_condition`, `status` |
| `GET` | `/api/resources/offers` | Public (Available) / NGO staff (`?ngo_id=&include_all=true`) | Optional query: `ngo_id`, `category`, `include_all` |
| `GET` | `/api/resources/offers/<id>` | Public (Available) / NGO staff (non-Available) | — |
| `PATCH` | `/api/resources/offers/<id>` | NGO Admin / `can_manage_resources` | Any offer field / `status` |
| `POST` | `/api/resources/offers/<id>/requests` | Requesting NGO (`can_manage_resources`) | `requesting_ngo_id`, `quantity_requested`, optional `reason` |
| `GET` | `/api/ngos/<ngo_id>/resource-requests` | NGO Admin / `can_manage_resources` | Optional `?direction=incoming|outgoing|all` |
| `PATCH` | `/api/resources/requests/<id>` | Offering NGO (`Approved`/`Rejected`) or Requesting NGO (`Cancelled`) | `status`, optional `review_notes` |
| `POST` | `/api/resources/requests/<id>/dispatch` | Offering NGO | `dispatch_date`, optional `tracking_info`, `dispatch_notes` |
| `PATCH` | `/api/resources/dispatches/<id>/receive` | Requesting NGO | Optional `receipt_notes` |
| `GET` | `/api/ngos/<ngo_id>/resource-exchanges` | NGO Admin / `can_manage_resources` | Returns full sent/received history |

### Platform Administration, Complaints & Announcements (Phase 7)
| Method | Endpoint | Access | Key Body / Query Fields |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/admin/dashboard` | `super_admin` | Live platform summary counts & totals |
| `GET` | `/api/admin/users` | `super_admin` | Never returns `password_hash` |
| `PATCH` | `/api/admin/users/<id>/status` | `super_admin` (no self-deactivate) | `is_active` (`0`/`1` or boolean) |
| `GET` | `/api/admin/ngos` | `super_admin` | All NGOs + status |
| `PATCH` | `/api/admin/ngos/<id>/status` | `super_admin` | `verification_status` (`Verified`/`Suspended`), optional `reason` |
| `GET` | `/api/admin/audit-logs` | `super_admin` | Optional `?limit=` (default `50`, max `200`) |
| `GET` | `/api/admin/ngos/pending` | `super_admin` | Pending NGO applications |
| `GET` | `/api/admin/ngos/applications/<id>` | `super_admin` | Full application + documents |
| `POST` | `/api/admin/ngos/<id>/approve` | `super_admin` | Optional `review_notes` |
| `POST` | `/api/admin/ngos/<id>/reject` | `super_admin` | `review_notes` (required) |
| `POST` | `/api/admin/ngos/<id>/request-documents` | `super_admin` | `review_notes` (required) |
| `POST` | `/api/complaints` | Logged in | `subject`, `description`, optional `ngo_id` |
| `GET` | `/api/complaints/mine` | Logged in | Own submitted complaints |
| `GET` | `/api/admin/complaints` | `super_admin` | Optional `?status=` |
| `PATCH` | `/api/admin/complaints/<id>` | `super_admin` | `status` (`Under Review`/`Resolved`/`Dismissed`), optional `resolution_notes` |
| `GET` | `/api/announcements` | Public | Published announcements only |
| `POST` | `/api/admin/announcements` | `super_admin` | `title`, `content`, optional `is_published` |
| `PATCH` | `/api/admin/announcements/<id>` | `super_admin` | `title`, `content`, `is_published` |

---

## 4. Valid Enum Values (Important for Dropdowns)

- **Opportunity statuses:** `Draft`, `Open`, `Closed`, `Completed`, `Cancelled`
- **Application statuses:** `Applied`, `Under Review`, `Accepted`, `Rejected`, `Withdrawn`, `Completed`
- **Assignment statuses:** `Assigned`, `In Progress`, `Completed`, `Cancelled`
- **Resource categories:** `Food`, `Clothing`, `Medical Supplies`, `Books and Education`, `Shelter and Bedding`, `Equipment`, `Other`
- **Item conditions:** `New`, `Good`, `Fair`, `Refurbished`
- **Offer statuses:** `Available`, `Reserved`, `Exhausted`, `Closed`
- **Complaint statuses:** `Open`, `Under Review`, `Resolved`, `Dismissed`
