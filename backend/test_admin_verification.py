import getpass
from app import create_app
from app.db import get_db_connection

def run_tests():
    app = create_app()
    client = app.test_client()

    print("=== Step 1: Security Checks (Must Block Non-Super-Admins) ===")
    r_unauth = client.get("/api/admin/ngos/pending")
    print("Unauthenticated GET pending ->", r_unauth.status_code, "(expected 401)")
    assert r_unauth.status_code == 401

    client.post("/api/auth/login", json={"email": "donor1@example.com", "password": "Password123"})
    r_donor = client.post("/api/admin/ngos/1/approve", json={})
    print("Donor POST approve ->", r_donor.status_code, "(expected 403)")
    assert r_donor.status_code == 403

    client.post("/api/auth/login", json={"email": "ngo1@example.com", "password": "Password123"})
    r_ngo = client.post("/api/admin/ngos/1/reject", json={"review_notes": "test"})
    print("NGO user POST reject ->", r_ngo.status_code, "(expected 403)")
    assert r_ngo.status_code == 403

    print("\n=== Step 2: Super Admin Login ===")
    admin_email = input("Enter Super Admin email: ").strip()
    admin_password = getpass.getpass("Enter Super Admin password: ")
    r_login = client.post("/api/auth/login", json={"email": admin_email, "password": admin_password})
    print("Super Admin login ->", r_login.status_code, r_login.get_json())
    assert r_login.status_code == 200

    print("\n=== Step 3: List Pending Applications & Test 404 ===")
    r_pending = client.get("/api/admin/ngos/pending")
    pending_data = r_pending.get_json()
    print("Pending count ->", pending_data["count"])
    assert r_pending.status_code == 200

    r_missing = client.get("/api/admin/ngos/applications/99999")
    print("Missing app 99999 ->", r_missing.status_code, "(expected 404)")
    assert r_missing.status_code == 404

    pending_apps = [a for a in pending_data["applications"] if a["status"] == "Pending Review"]
    if len(pending_apps) < 2:
        print("Need at least 2 'Pending Review' applications to test approve & reject.")
        return

    app_approve_id = pending_apps[0]["id"]
    app_reject_id = pending_apps[1]["id"]

    print(f"\n=== Step 4: Request Documents & Approve Application #{app_approve_id} ===")
    r_req_bad = client.post(f"/api/admin/ngos/{app_approve_id}/request-documents", json={})
    print("Request docs without notes ->", r_req_bad.status_code, "(expected 400)")
    assert r_req_bad.status_code == 400

    r_req_ok = client.post(
        f"/api/admin/ngos/{app_approve_id}/request-documents",
        json={"review_notes": "Please upload signed PAN card copy."},
    )
    print("Request docs valid ->", r_req_ok.status_code, r_req_ok.get_json()["application"]["status"])
    assert r_req_ok.status_code == 200

    r_approve = client.post(
        f"/api/admin/ngos/{app_approve_id}/approve",
        json={"review_notes": "All verification checks passed."},
    )
    approve_json = r_approve.get_json()
    print("Approve app ->", r_approve.status_code, approve_json)
    assert r_approve.status_code == 200
    created_ngo_id = approve_json["ngo"]["id"]

    r_reapprove = client.post(f"/api/admin/ngos/{app_approve_id}/approve", json={})
    print("Re-approve same app ->", r_reapprove.status_code, "(expected 409)")
    assert r_reapprove.status_code == 409

    print(f"\n=== Step 5: Reject Application #{app_reject_id} & Block Post-Reject Approval ===")
    r_rej_bad = client.post(f"/api/admin/ngos/{app_reject_id}/reject", json={})
    print("Reject without reason ->", r_rej_bad.status_code, "(expected 400)")
    assert r_rej_bad.status_code == 400

    r_rej_ok = client.post(
        f"/api/admin/ngos/{app_reject_id}/reject",
        json={"review_notes": "Duplicate test submission."},
    )
    print("Reject valid ->", r_rej_ok.status_code, r_rej_ok.get_json()["application"]["status"])
    assert r_rej_ok.status_code == 200
    r_approve_rejected = client.post(f"/api/admin/ngos/{app_reject_id}/approve", json={})
    print("Approve after reject ->", r_approve_rejected.status_code, "(expected 409)")
    assert r_approve_rejected.status_code == 409
    print("\n=== Step 6: Verify Database Tables (ngos, ngo_members, audit_logs) ===")
    conn = get_db_connection()
    try:
        ngo_row = conn.execute(
            "SELECT id, name, verification_status, donation_enabled FROM ngos WHERE id = ?;",
            (created_ngo_id,),
        ).fetchone()
        member_row = conn.execute(
            "SELECT ngo_id, user_id, member_role, is_representative, status FROM ngo_members WHERE ngo_id = ?;",
            (created_ngo_id,),
        ).fetchone()
        audit_rows = conn.execute(
            """
            SELECT action, entity_id, ngo_id
            FROM audit_logs
            WHERE action IN ('NGO_DOCUMENTS_REQUESTED', 'NGO_APPLICATION_APPROVED', 'NGO_APPLICATION_REJECTED')
            ORDER BY id DESC
            LIMIT 5;
            """
        ).fetchall()
        print("Created NGO row:", dict(ngo_row))
        print("Created NGO Admin member:", dict(member_row))
        print("Recent verification audit logs:", [dict(row) for row in audit_rows])
        assert ngo_row["verification_status"] == "Verified"
        assert ngo_row["donation_enabled"] == 0
        assert member_row["member_role"] == "ngo_admin"
    finally:
        conn.close()
    print("\nALL SUPER ADMIN VERIFICATION TESTS PASSED!")
if __name__ == "__main__":
    run_tests()