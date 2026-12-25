    (function () {
      'use strict';

      const STORAGE_KEY = 'ngoConnectBeneficiaryHouseholdState_v1';
      const DRAFT_KEY = 'ngoConnectBeneficiaryDraft_v1';

      function todayISO(offsetDays = 0) {
        const d = new Date();
        d.setDate(d.getDate() + offsetDays);
        return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      }

      function nowTimestamp() {
        const d = new Date();
        return `${todayISO()} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
      }

      function escapeHTML(str) {
        return String(str ?? '')
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;')
          .replace(/'/g, '&#39;');
      }

      function sanitizeCSVField(val) {
        let s = String(val ?? '');
        if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
        if (/[",\n\r]/.test(s)) s = '"' + s.replace(/"/g, '""') + '"';
        return s;
      }

      function createDefaultState() {
        return {
          role: 'Super Admin',
          beneficiaries: [
            {
              id: 'BEN-1001',
              name: 'Sunita Devi',
              initials: 'SD',
              householdId: 'HH-501',
              age: 28,
              ageGroup: '18–35',
              gender: 'Female',
              phone: '+91 98112 44019',
              email: 'sunita.cluster@example.org',
              address: 'Ward 3, Chamoli Block, UK',
              location: 'Chamoli, UK',
              emergencyContact: 'Rameshwar Prasad (+91 98112 44020)',
              programme: 'Maternal Nutrition Support',
              caseworker: 'Meera Nair',
              regDate: todayISO(-18),
              verificationStatus: 'Verified',
              status: 'Active',
              docType: 'Ration Card',
              docRef: 'RC-UK-4410',
              docFile: 'sunita_ration_card.pdf',
              reviewer: 'Vikram Kulkarni',
              remarks: 'Verified during Chamoli nutrition camp; consent signed.',
              verifHistory: [`${todayISO(-16)}: Verified by Vikram Kulkarni`]
            },
            {
              id: 'BEN-1002',
              name: 'Aarav Bishnoi',
              initials: 'AB',
              householdId: 'HH-502',
              age: 14,
              ageGroup: 'Under 18',
              gender: 'Male',
              phone: '+91 94140 77812',
              email: '',
              address: 'Dhanau Cluster, Barmer, RJ',
              location: 'Barmer, RJ',
              emergencyContact: 'Kailash Bishnoi (+91 94140 77811)',
              programme: 'Digital Learning Fellowship',
              caseworker: 'Raghav Joshi',
              regDate: todayISO(-9),
              verificationStatus: 'Pending Verification',
              status: 'Pending',
              docType: 'Community ID / Panchayat Letter',
              docRef: 'PAN-RJ-2209',
              docFile: 'aarav_school_cert.pdf',
              reviewer: 'Ananya Sharma',
              remarks: 'Awaiting school attendance confirmation.',
              verifHistory: [`${todayISO(-9)}: Submitted for review`]
            },
            {
              id: 'BEN-1003',
              name: 'Lakshmi Kumari',
              initials: 'LK',
              householdId: 'HH-503',
              age: 34,
              ageGroup: '18–35',
              gender: 'Female',
              phone: '+91 99345 12098',
              email: '',
              address: 'Benipur Block, Darbhanga, BR',
              location: 'Darbhanga, BR',
              emergencyContact: 'Sita Devi (+91 99345 12099)',
              programme: 'Women Livelihood Collective',
              caseworker: 'Kavita Rao',
              regDate: todayISO(-25),
              verificationStatus: 'Verified',
              status: 'Active',
              docType: 'Aadhaar (Masked Ref Only)',
              docRef: 'XXXX-XXXX-4821',
              docFile: 'lakshmi_kyc_masked.pdf',
              reviewer: 'Vikram Kulkarni',
              remarks: 'Tailoring & micro-enterprise cohort enrolled.',
              verifHistory: [`${todayISO(-22)}: Verified by Vikram Kulkarni`]
            },
            {
              id: 'BEN-1004',
              name: 'Bhabani Gogoi',
              initials: 'BG',
              householdId: 'HH-504',
              age: 46,
              ageGroup: '36–60',
              gender: 'Female',
              phone: '+91 94350 66123',
              email: '',
              address: 'Kamalabari Camp, Majuli, AS',
              location: 'Majuli, AS',
              emergencyContact: 'Nikhil Gogoi (+91 94350 66124)',
              programme: 'Clean Water Access',
              caseworker: 'Bikash Das',
              regDate: todayISO(-12),
              verificationStatus: 'Requires Additional Info',
              status: 'Pending',
              docType: 'Health Card',
              docRef: 'HC-AS-7712',
              docFile: 'bhabani_camp_slip.pdf',
              reviewer: 'Meera Nair',
              remarks: 'Requested updated camp household member count.',
              verifHistory: [`${todayISO(-10)}: Additional info requested by Meera Nair`]
            },
            {
              id: 'BEN-1005',
              name: 'Harishankar Patel',
              initials: 'HP',
              householdId: 'HH-505',
              age: 64,
              ageGroup: '60+',
              gender: 'Male',
              phone: '+91 97551 33401',
              email: '',
              address: 'Ward 8, Chamoli Block, UK',
              location: 'Chamoli, UK',
              emergencyContact: '',
              programme: 'Clean Water Access',
              caseworker: 'Meera Nair',
              regDate: todayISO(-40),
              verificationStatus: 'Rejected',
              status: 'Inactive',
              docType: 'Ration Card',
              docRef: 'RC-UK-1102',
              docFile: '',
              reviewer: 'Ananya Sharma',
              remarks: 'Rejected: Outside programme catchment boundary.',
              verifHistory: [`${todayISO(-36)}: Rejected by Ananya Sharma`]
            },
            {
              id: 'BEN-1006',
              name: 'Sunita D.',
              initials: 'SD',
              householdId: 'HH-501',
              age: 28,
              ageGroup: '18–35',
              gender: 'Female',
              phone: '+91 98112 44019',
              email: '',
              address: 'Ward 3, Chamoli, UK',
              location: 'Chamoli, UK',
              emergencyContact: '',
              programme: 'Maternal Nutrition Support',
              caseworker: 'Meera Nair',
              regDate: todayISO(-6),
              verificationStatus: 'Pending Verification',
              status: 'Pending',
              docType: 'Ration Card',
              docRef: 'RC-UK-4410',
              docFile: '',
              reviewer: 'Unassigned',
              remarks: 'Flagged for potential duplicate review against BEN-1001.',
              verifHistory: [`${todayISO(-6)}: Auto-flagged for duplicate check`]
            }
          ],
          households: [
            {
              id: 'HH-501',
              head: 'Rameshwar Prasad',
              location: 'Chamoli, UK',
              regDate: todayISO(-20),
              programmes: ['Maternal Nutrition Support'],
              verificationStatus: 'Verified',
              status: 'Active',
              members: [
                { beneficiaryId: null, name: 'Rameshwar Prasad', relation: 'Head' },
                { beneficiaryId: 'BEN-1001', name: 'Sunita Devi', relation: 'Spouse' },
                { beneficiaryId: null, name: 'Ananya Prasad', relation: 'Child' },
                { beneficiaryId: null, name: 'Kabir Prasad', relation: 'Child' }
              ]
            },
            {
              id: 'HH-502',
              head: 'Kailash Bishnoi',
              location: 'Barmer, RJ',
              regDate: todayISO(-11),
              programmes: ['Digital Learning Fellowship'],
              verificationStatus: 'Pending Verification',
              status: 'Pending',
              members: [
                { beneficiaryId: null, name: 'Kailash Bishnoi', relation: 'Head' },
                { beneficiaryId: 'BEN-1002', name: 'Aarav Bishnoi', relation: 'Child' },
                { beneficiaryId: null, name: 'Meena Bishnoi', relation: 'Spouse' }
              ]
            },
            {
              id: 'HH-503',
              head: 'Lakshmi Kumari',
              location: 'Darbhanga, BR',
              regDate: todayISO(-25),
              programmes: ['Women Livelihood Collective'],
              verificationStatus: 'Verified',
              status: 'Active',
              members: [
                { beneficiaryId: 'BEN-1003', name: 'Lakshmi Kumari', relation: 'Head' },
                { beneficiaryId: null, name: 'Riya Kumari', relation: 'Child' }
              ]
            },
            {
              id: 'HH-504',
              head: 'Bhabani Gogoi',
              location: 'Majuli, AS',
              regDate: todayISO(-12),
              programmes: ['Clean Water Access'],
              verificationStatus: 'Requires Additional Info',
              status: 'Pending',
              members: [
                { beneficiaryId: 'BEN-1004', name: 'Bhabani Gogoi', relation: 'Head' },
                { beneficiaryId: null, name: 'Nikhil Gogoi', relation: 'Spouse' },
                { beneficiaryId: null, name: 'Priti Gogoi', relation: 'Dependent' }
              ]
            }
          ],
          enrollments: [
            { id: 'ENR-301', benId: 'BEN-1001', benName: 'Sunita Devi', programme: 'Maternal Nutrition Support', date: todayISO(-15), eligibility: 'Eligible', coordinator: 'Meera Nair', status: 'Active', updated: todayISO(-15) },
            { id: 'ENR-302', benId: 'BEN-1003', benName: 'Lakshmi Kumari', programme: 'Women Livelihood Collective', date: todayISO(-21), eligibility: 'Eligible', coordinator: 'Kavita Rao', status: 'Active', updated: todayISO(-5) },
            { id: 'ENR-303', benId: 'BEN-1004', benName: 'Bhabani Gogoi', programme: 'Clean Water Access', date: todayISO(-10), eligibility: 'Pending Docs', coordinator: 'Bikash Das', status: 'Pending', updated: todayISO(-10) }
          ],
          assistance: [
            { id: 'AST-801', beneficiaryIds: ['BEN-1001'], householdIds: ['HH-501'], targetId: 'BEN-1001 / HH-501', programme: 'Maternal Nutrition Support', category: 'Nutrition & Health', desc: 'Iron-Fortified Nutrition Kit (Monthly)', qty: '2 Packs', date: todayISO(-5), location: 'Chamoli Block Centre', status: 'Confirmed Received', distRef: 'DEL-4001' },
            { id: 'AST-802', beneficiaryIds: ['BEN-1003'], householdIds: ['HH-503'], targetId: 'BEN-1003 / HH-503', programme: 'Women Livelihood Collective', category: 'Livelihood Equipment', desc: 'Foot-Pedal Sewing Machine & Starter Kit', qty: '1 Unit', date: todayISO(-12), location: 'Darbhanga Hub', status: 'Delivered', distRef: 'DEL-4003' },
            { id: 'AST-803', beneficiaryIds: ['BEN-1004'], householdIds: ['HH-504'], targetId: 'BEN-1004 / HH-504', programme: 'Clean Water Access', category: 'WASH Support', desc: 'Portable Biosand Water Filter', qty: '1 Unit', date: todayISO(2), location: 'Majuli Camp', status: 'Planned', distRef: 'DEL-4004' }
          ],
          duplicates: [
            { id: 'DUP-01', primaryId: 'BEN-1001', candidateId: 'BEN-1006', reason: 'Matching contact number and Ration Card reference RC-UK-4410', status: 'Open' }
          ],
          auditLog: [
            { action: 'Verified beneficiary profile & documents', ref: 'BEN-1001', staff: 'Vikram Kulkarni (Verification Officer)', timestamp: `${todayISO(-16)} 14:15`, category: 'Verification' },
            { action: 'Enrolled beneficiary in programme', ref: 'ENR-302 / BEN-1003', staff: 'Kavita Rao (Programme Coordinator)', timestamp: `${todayISO(-5)} 10:30`, category: 'Enrollment' },
            { action: 'Flagged potential duplicate record for review', ref: 'DUP-01 (BEN-1001 / BEN-1006)', staff: 'System Data Quality Check', timestamp: `${todayISO(-6)} 09:05`, category: 'Data Quality' }
          ],
          currentPage: 1,
          pageSize: 5
        };
      }

      function loadState() {
        try {
          const raw = localStorage.getItem(STORAGE_KEY);
          if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed && Array.isArray(parsed.beneficiaries)) return parsed;
          }
        } catch (e) { /* ignore storage errors */ }
        return createDefaultState();
      }

      function saveState() {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch (e) { /* ignore */ }
      }

      let state = loadState();
      const RESTRICTED_ROLES = new Set(['Auditor', 'Read-only Viewer']);

      function isPiiMasked() {
        return RESTRICTED_ROLES.has(state.role);
      }

      function canMutate() {
        return !RESTRICTED_ROLES.has(state.role);
      }

      function guardMutation(actionLabel) {
        if (!canMutate()) {
          showToast(`Access restricted: ${state.role} cannot ${actionLabel}.`, 'error');
          return false;
        }
        return true;
      }

      function maskPII(val, type = 'phone') {
        if (!isPiiMasked()) return val || '—';
        if (!val) return '—';
        if (type === 'phone') return String(val).replace(/\d(?=\d{2})/g, '•');
        if (type === 'doc') return '••••-RESTRICTED';
        return 'Restricted';
      }

      function nextId(prefix, items, baseNum) {
        let max = baseNum;
        const re = new RegExp('^' + prefix + '-(\\d+)$');
        items.forEach(item => {
          const m = re.exec(String(item.id || ''));
          if (m) max = Math.max(max, Number(m[1]));
        });
        return `${prefix}-${max + 1}`;
      }

      function matchesAssistanceTarget(a, ben) {
        if (!a || !ben) return false;
        const fallbackTokens = String(a.targetId || '').split('/').map(s => s.trim()).filter(Boolean);
        const benIds = Array.isArray(a.beneficiaryIds) ? a.beneficiaryIds : fallbackTokens;
        const hhIds = Array.isArray(a.householdIds) ? a.householdIds : fallbackTokens;
        return benIds.includes(ben.id) || (Boolean(ben.householdId) && ben.householdId !== 'UNASSIGNED' && hhIds.includes(ben.householdId));
      }

      function normalizePhone(phone) {
        return String(phone || '').replace(/\D+/g, '');
      }

      function findDuplicateBeneficiary({ name, phone, docRef, householdId }) {
        const normName = String(name || '').trim().toLowerCase();
        const normPhone = normalizePhone(phone);
        const normDoc = String(docRef || '').trim().toUpperCase();
        return state.beneficiaries.find(b => {
          if (b.mergedInto) return false;
          if (normDoc && normDoc !== 'PENDING-REF' && String(b.docRef || '').trim().toUpperCase() === normDoc) return true;
          if (normName && normPhone && b.name.trim().toLowerCase() === normName && normalizePhone(b.phone) === normPhone) return true;
          if (normName && householdId && householdId !== 'NEW' && b.householdId === householdId && b.name.trim().toLowerCase() === normName) return true;
          return false;
        });
      }

      function addAudit(action, ref, category = 'Profile') {
        state.auditLog.unshift({
          action,
          ref,
          staff: `Ananya Sharma (${state.role})`,
          timestamp: nowTimestamp(),
          category
        });
        if (state.auditLog.length > 40) state.auditLog.pop();
      }

      function showToast(message, type = 'success') {
        const container = document.getElementById('toast-container');
        const el = document.createElement('div');
        const bg = type === 'error'
          ? 'bg-light-error-container text-light-on-error-container border-light-error/30'
          : 'bg-light-primary text-light-on-primary border-light-primary';
        el.className = `px-4 py-3 rounded-lg border shadow-lg font-label text-label-md flex items-center gap-2 ${bg}`;
        el.innerHTML = `<span class="material-symbols-outlined text-title-md" aria-hidden="true">${type === 'error' ? 'error' : 'check_circle'}</span><span>${escapeHTML(message)}</span>`;
        container.appendChild(el);
        setTimeout(() => el.remove(), 3600);
      }

      // Modal & Focus Trap
      let activeModal = null;
      let lastFocusedEl = null;

      function getFocusable(container) {
        return Array.from(container.querySelectorAll('a[href], button:not([disabled]):not([hidden]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')).filter(el => el.offsetParent !== null);
      }

      function openModal(id) {
        const modal = document.getElementById(id);
        if (!modal) return;
        lastFocusedEl = document.activeElement;
        modal.hidden = false;
        activeModal = modal;
        const focusables = getFocusable(modal);
        if (focusables.length) focusables[0].focus();
      }

      function closeModal(id) {
        const modal = document.getElementById(id);
        if (!modal) return;
        modal.hidden = true;
        if (activeModal === modal) activeModal = null;
        if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
          lastFocusedEl.focus();
          lastFocusedEl = null;
        }
      }

      document.addEventListener('keydown', (e) => {
        if (!activeModal) return;
        if (e.key === 'Escape') {
          e.preventDefault();
          closeModal(activeModal.id);
          return;
        }
        if (e.key === 'Tab') {
          const focusables = getFocusable(activeModal);
          if (!focusables.length) return;
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      });

      document.querySelectorAll('[data-close-modal]').forEach(btn => {
        btn.addEventListener('click', () => closeModal(btn.getAttribute('data-close-modal')));
      });

      // Confirmation dialog
      let pendingConfirmCallback = null;
      function requestConfirm(title, message, onConfirm) {
        document.getElementById('confirm-action-title').textContent = title;
        document.getElementById('confirm-action-message').textContent = message;
        pendingConfirmCallback = onConfirm;
        openModal('modal-confirm-action');
      }

      document.getElementById('confirm-action-cancel').addEventListener('click', () => {
        pendingConfirmCallback = null;
        closeModal('modal-confirm-action');
      });

      document.getElementById('confirm-action-proceed').addEventListener('click', () => {
        const cb = pendingConfirmCallback;
        pendingConfirmCallback = null;
        closeModal('modal-confirm-action');
        if (typeof cb === 'function') cb();
      });

      // Badges
      function statusBadge(status) {
        const map = {
          'Verified': 'bg-light-primary-container text-light-on-primary-container',
          'Active': 'bg-light-primary-container text-light-on-primary-container',
          'Confirmed Received': 'bg-light-primary-container text-light-on-primary-container',
          'Completed': 'bg-light-primary-container text-light-on-primary-container',
          'Pending Verification': 'bg-light-tertiary-container text-light-on-tertiary-container',
          'Pending': 'bg-light-tertiary-container text-light-on-tertiary-container',
          'Planned': 'bg-light-tertiary-container text-light-on-tertiary-container',
          'Requires Additional Info': 'bg-light-secondary-container text-light-on-secondary-container',
          'Dispatched': 'bg-light-secondary-container text-light-on-secondary-container',
          'Delivered': 'bg-light-secondary-container text-light-on-secondary-container',
          'Rejected': 'bg-light-error-container text-light-on-error-container',
          'Withdrawn': 'bg-light-error-container text-light-on-error-container',
          'Inactive': 'bg-light-surface-container-high text-light-on-surface-variant'
        };
        const cls = map[status] || 'bg-light-surface-container text-light-on-surface';
        return `<span class="inline-flex items-center px-2.5 py-0.5 rounded-full font-label text-label-sm whitespace-nowrap ${cls}">${escapeHTML(status)}</span>`;
      }

      // Render KPIs & Notifications
      function renderKPIs() {
        const total = state.beneficiaries.length;
        const active = state.beneficiaries.filter(b => b.status === 'Active').length;
        const pending = state.beneficiaries.filter(b => b.verificationStatus === 'Pending Verification' || b.verificationStatus === 'Requires Additional Info').length;
        const verified = state.beneficiaries.filter(b => b.verificationStatus === 'Verified').length;
        const rejected = state.beneficiaries.filter(b => b.verificationStatus === 'Rejected').length;
        const households = state.households.length;
        const cutoff = todayISO(-30);
        const recentEnrolled = state.enrollments.filter(e => e.status === 'Active' && e.date >= cutoff).length;

        document.getElementById('kpi-total-beneficiaries').textContent = total;
        document.getElementById('kpi-active-beneficiaries').textContent = active;
        document.getElementById('kpi-pending-verification').textContent = pending;
        document.getElementById('kpi-verified-beneficiaries').textContent = verified;
        document.getElementById('kpi-rejected-applications').textContent = rejected;
        document.getElementById('kpi-households-registered').textContent = households;
        document.getElementById('kpi-recently-enrolled').textContent = recentEnrolled;

        const openDups = state.duplicates.filter(d => d.status === 'Open').length;
        const alertCount = pending + openDups;
        document.getElementById('notif-badge').textContent = alertCount;
        const notifList = document.getElementById('notif-dropdown-list');
        const items = [];
        state.beneficiaries.filter(b => b.verificationStatus === 'Pending Verification').forEach(b => {
          items.push(`<div class="p-2 rounded-md bg-light-tertiary-container/60"><p class="font-label text-label-sm">${escapeHTML(b.id)} · Pending Verification</p><p class="text-label-sm text-light-on-surface-variant">${escapeHTML(b.name)} (${escapeHTML(b.programme)})</p></div>`);
        });
        state.duplicates.filter(d => d.status === 'Open').forEach(d => {
          items.push(`<div class="p-2 rounded-md bg-light-error-container/50"><p class="font-label text-label-sm">${escapeHTML(d.id)} · Potential Duplicate</p><p class="text-label-sm text-light-on-surface-variant">${escapeHTML(d.primaryId)} &amp; ${escapeHTML(d.candidateId)}</p></div>`);
        });
        notifList.innerHTML = items.length ? items.join('') : '<p class="text-body-sm text-light-on-surface-variant py-2">No pending verification or duplicate alerts.</p>';

        try {
          document.getElementById('draft-indicator-pill').hidden = !localStorage.getItem(DRAFT_KEY);
        } catch (e) { /* ignore */ }
      }

      // Render Beneficiary Directory
      function getFilteredBeneficiaries() {
        const q = (document.getElementById('dir-search-input').value || document.getElementById('header-search-input').value || '').trim().toLowerCase();
        const verifF = document.getElementById('dir-verif-filter').value;
        const statusF = document.getElementById('dir-status-filter').value;
        const progF = document.getElementById('dir-programme-filter').value;
        const sortBy = document.getElementById('dir-sort-select').value;

        const list = state.beneficiaries.filter(b => {
          if (verifF !== 'ALL' && b.verificationStatus !== verifF) return false;
          if (statusF !== 'ALL' && b.status !== statusF) return false;
          if (progF !== 'ALL' && b.programme !== progF) return false;
          if (q) {
            const hay = `${b.id} ${b.name} ${b.householdId} ${b.location} ${b.programme} ${isPiiMasked() ? '' : b.phone}`.toLowerCase();
            if (!hay.includes(q)) return false;
          }
          return true;
        });

        list.sort((a, b) => {
          if (sortBy === 'reg-asc') return a.regDate.localeCompare(b.regDate);
          if (sortBy === 'name-asc') return a.name.localeCompare(b.name);
          if (sortBy === 'id-asc') return a.id.localeCompare(b.id);
          return b.regDate.localeCompare(a.regDate);
        });
        return list;
      }

      function renderDirectory() {
        const list = getFilteredBeneficiaries();
        const total = list.length;
        const totalPages = Math.max(1, Math.ceil(total / state.pageSize));
        if (state.currentPage > totalPages) state.currentPage = totalPages;
        const startIdx = (state.currentPage - 1) * state.pageSize;
        const pageItems = list.slice(startIdx, startIdx + state.pageSize);

        const tbody = document.getElementById('directory-tbody');
        const emptyEl = document.getElementById('directory-empty-state');

        if (!total) {
          tbody.innerHTML = '';
          emptyEl.hidden = false;
        } else {
          emptyEl.hidden = true;
          tbody.innerHTML = pageItems.map(b => `
            <tr class="hover:bg-light-surface-container-low/60 transition-colors">
              <td class="py-3 px-3 font-mono text-label-sm text-light-primary font-semibold whitespace-nowrap">${escapeHTML(b.id)}</td>
              <td class="py-3 px-3">
                <div class="flex items-center gap-2.5">
                  <span class="w-8 h-8 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm flex items-center justify-center shrink-0">${escapeHTML(b.initials)}</span>
                  <div>
                    <p class="font-label text-label-md text-light-on-surface">${escapeHTML(b.name)}</p>
                    <p class="text-label-sm text-light-on-surface-variant font-mono">${escapeHTML(maskPII(b.phone, 'phone'))}</p>
                  </div>
                </div>
              </td>
              <td class="py-3 px-3 font-mono text-label-sm text-light-on-surface whitespace-nowrap">${escapeHTML(b.householdId)}</td>
              <td class="py-3 px-3 text-light-on-surface-variant whitespace-nowrap">${escapeHTML(b.ageGroup)} · ${escapeHTML(b.gender)}</td>
              <td class="py-3 px-3 text-light-on-surface">${escapeHTML(b.location)}</td>
              <td class="py-3 px-3 text-light-on-surface">${escapeHTML(b.programme)}</td>
              <td class="py-3 px-3 font-mono text-label-sm tabular-nums whitespace-nowrap">${escapeHTML(b.regDate)}</td>
              <td class="py-3 px-3">${statusBadge(b.verificationStatus)}</td>
              <td class="py-3 px-3">${statusBadge(b.status)}</td>
              <td class="py-3 px-3 text-right whitespace-nowrap">
                <div class="inline-flex items-center gap-1">
                  <button type="button" data-ben-action="view" data-id="${escapeHTML(b.id)}" class="px-2 py-1 rounded-md border border-light-outline-variant font-label text-label-sm hover:bg-light-surface-container">View</button>
                  <button type="button" data-ben-action="edit" data-id="${escapeHTML(b.id)}" class="px-2 py-1 rounded-md border border-light-outline-variant font-label text-label-sm hover:bg-light-surface-container">Edit</button>
                  <button type="button" data-ben-action="verify" data-id="${escapeHTML(b.id)}" class="px-2 py-1 rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-sm hover:opacity-90">Verify</button>
                  <button type="button" data-ben-action="history" data-id="${escapeHTML(b.id)}" class="px-2 py-1 rounded-md border border-light-outline-variant font-label text-label-sm hover:bg-light-surface-container">History</button>
                </div>
              </td>
            </tr>
          `).join('');
        }

        const from = total ? startIdx + 1 : 0;
        const to = Math.min(startIdx + state.pageSize, total);
        document.getElementById('dir-pagination-info').textContent = `Showing ${from}–${to} of ${total} beneficiaries`;
        document.getElementById('dir-page-label').textContent = `Page ${state.currentPage} of ${totalPages}`;
        document.getElementById('dir-prev-btn').disabled = state.currentPage <= 1;
        document.getElementById('dir-next-btn').disabled = state.currentPage >= totalPages;
      }

      // Render Households
      function renderHouseholds() {
        document.getElementById('households-tbody').innerHTML = state.households.map(h => `
          <tr class="hover:bg-light-surface-container-low/60">
            <td class="py-2.5 px-3 font-mono text-label-sm text-light-primary font-semibold whitespace-nowrap">${escapeHTML(h.id)}</td>
            <td class="py-2.5 px-3 font-label text-label-md text-light-on-surface">${escapeHTML(h.head)}</td>
            <td class="py-2.5 px-3 font-mono text-label-sm tabular-nums">${h.members.length} members</td>
            <td class="py-2.5 px-3 text-light-on-surface">${escapeHTML(h.location)}</td>
            <td class="py-2.5 px-3 font-mono text-label-sm tabular-nums whitespace-nowrap">${escapeHTML(h.regDate)}</td>
            <td class="py-2.5 px-3 text-light-on-surface-variant">${escapeHTML(h.programmes.join(', '))}</td>
            <td class="py-2.5 px-3">${statusBadge(h.verificationStatus)}</td>
            <td class="py-2.5 px-3">${statusBadge(h.status)}</td>
            <td class="py-2.5 px-3 text-right whitespace-nowrap">
              <button type="button" data-hh-view="${escapeHTML(h.id)}" class="px-2.5 py-1 rounded-md border border-light-outline-variant font-label text-label-sm hover:bg-light-surface-container">Manage Members</button>
            </td>
          </tr>
        `).join('');
      }

      // Render Verification Queue
      function renderVerificationQueue() {
        const filter = document.getElementById('verif-queue-filter').value;
        const list = state.beneficiaries.filter(b => filter === 'ALL' || b.verificationStatus === filter);
        const container = document.getElementById('verif-queue-list');
        if (!list.length) {
          container.innerHTML = '<p class="text-body-sm text-light-on-surface-variant py-4 text-center">No verification records match this filter.</p>';
          return;
        }
        container.innerHTML = list.slice(0, 5).map(b => `
          <article class="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div class="space-y-1">
              <div class="flex flex-wrap items-center gap-2">
                <span class="font-mono text-label-sm text-light-primary">${escapeHTML(b.id)}</span>
                <span class="font-label text-label-md text-light-on-surface">${escapeHTML(b.name)}</span>
                ${statusBadge(b.verificationStatus)}
              </div>
              <p class="text-label-sm text-light-on-surface-variant">${escapeHTML(b.programme)} · Submitted: <span class="font-mono tabular-nums">${escapeHTML(b.regDate)}</span> · Reviewer: ${escapeHTML(b.reviewer)}</p>
              <p class="text-label-sm text-light-on-surface-variant">Doc: <span class="font-mono">${escapeHTML(maskPII(b.docRef, 'doc'))}</span> (${escapeHTML(b.docType)})</p>
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
              <button type="button" data-ben-action="verify" data-id="${escapeHTML(b.id)}" class="px-3 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm hover:opacity-90">Review</button>
            </div>
          </article>
        `).join('');
      }

      // Render Data Quality & Duplicates
      function renderDataQuality() {
        const openDups = state.duplicates.filter(d => d.status === 'Open').length;
        const incomplete = state.beneficiaries.filter(b => !b.docFile || !b.emergencyContact).length;
        const unverified = state.beneficiaries.filter(b => b.verificationStatus !== 'Verified').length;

        document.getElementById('quality-summary-grid').innerHTML = `
          <div class="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-3">
            <p class="text-label-sm text-light-on-surface-variant">Potential Duplicates</p>
            <p class="font-headline text-headline-md text-light-error tabular-nums">${openDups}</p>
          </div>
          <div class="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-3">
            <p class="text-label-sm text-light-on-surface-variant">Incomplete Profiles</p>
            <p class="font-headline text-headline-md text-light-on-surface tabular-nums">${incomplete}</p>
          </div>
          <div class="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-3">
            <p class="text-label-sm text-light-on-surface-variant">Unverified Records</p>
            <p class="font-headline text-headline-md text-light-on-surface tabular-nums">${unverified}</p>
          </div>
          <div class="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-3">
            <p class="text-label-sm text-light-on-surface-variant">Household Conflicts</p>
            <p class="font-headline text-headline-md text-light-on-surface tabular-nums">${openDups}</p>
          </div>
        `;

        const dupList = document.getElementById('duplicates-list');
        const activeDups = state.duplicates.filter(d => d.status === 'Open');
        dupList.innerHTML = activeDups.length ? activeDups.map(d => `
          <article class="rounded-lg bg-light-error-container/35 border border-light-error/30 p-3.5 flex flex-col gap-2">
            <div class="flex items-center justify-between gap-2">
              <span class="font-mono text-label-sm text-light-error font-semibold">${escapeHTML(d.id)} · ${escapeHTML(d.primaryId)} &amp; ${escapeHTML(d.candidateId)}</span>
              <button type="button" data-dup-review="${escapeHTML(d.id)}" class="px-3 py-1 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm">Review &amp; Resolve</button>
            </div>
            <p class="text-label-sm text-light-on-surface">${escapeHTML(d.reason)}</p>
          </article>
        `).join('') : '<p class="text-body-sm text-light-on-surface-variant py-2">No unresolved duplicate records detected.</p>';
      }

      // Render Enrollments
      function renderEnrollments() {
        document.getElementById('enrollments-list').innerHTML = state.enrollments.map(en => `
          <article class="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div class="space-y-1">
              <div class="flex flex-wrap items-center gap-2">
                <span class="font-mono text-label-sm text-light-primary">${escapeHTML(en.id)}</span>
                <span class="font-label text-label-md text-light-on-surface">${escapeHTML(en.benName)} (${escapeHTML(en.benId)})</span>
                ${statusBadge(en.status)}
              </div>
              <p class="text-label-sm text-light-on-surface-variant">${escapeHTML(en.programme)} · Coordinator: ${escapeHTML(en.coordinator)}</p>
              <p class="text-label-sm text-light-on-surface-variant">Enrolled: <span class="font-mono tabular-nums">${escapeHTML(en.date)}</span> · Updated: <span class="font-mono tabular-nums">${escapeHTML(en.updated)}</span></p>
            </div>
            <button type="button" data-enroll-upd="${escapeHTML(en.id)}" class="px-3 py-1.5 rounded-md border border-light-outline-variant font-label text-label-sm hover:bg-light-surface-container shrink-0">Update</button>
          </article>
        `).join('');
      }

      // Render Assistance History
      function renderAssistance() {
        const filter = document.getElementById('assist-status-filter').value;
        const rows = state.assistance.filter(a => filter === 'ALL' || a.status === filter);
        document.getElementById('assistance-list').innerHTML = rows.length ? rows.map(a => `
          <article class="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-3.5 flex flex-col gap-1.5">
            <div class="flex items-center justify-between gap-2">
              <span class="font-mono text-label-sm text-light-primary">${escapeHTML(a.id)} · ${escapeHTML(a.targetId)}</span>
              ${statusBadge(a.status)}
            </div>
            <p class="font-label text-label-md text-light-on-surface">${escapeHTML(a.desc)} (${escapeHTML(a.qty)})</p>
            <p class="text-label-sm text-light-on-surface-variant">${escapeHTML(a.programme)} · ${escapeHTML(a.location)} · <span class="font-mono tabular-nums">${escapeHTML(a.date)}</span> · Ref: <span class="font-mono">${escapeHTML(a.distRef)}</span></p>
          </article>
        `).join('') : '<p class="text-body-sm text-light-on-surface-variant py-4 text-center">No assistance records match this status filter.</p>';
      }

      // Render Analytics Charts
      function renderAnalytics() {
        const loc = document.getElementById('analytics-location-filter').value;
        const list = state.beneficiaries.filter(b => loc === 'ALL' || b.location === loc);
        const total = list.length || 1;
        const verified = list.filter(b => b.verificationStatus === 'Verified').length;
        const pending = list.filter(b => b.verificationStatus === 'Pending Verification' || b.verificationStatus === 'Requires Additional Info').length;
        const rejected = list.filter(b => b.verificationStatus === 'Rejected').length;

        const byProgramme = {};
        const byAge = {};
        list.forEach(b => {
          byProgramme[b.programme] = (byProgramme[b.programme] || 0) + 1;
          byAge[b.ageGroup] = (byAge[b.ageGroup] || 0) + 1;
        });

        const programmeEntries = Object.entries(byProgramme);
        const ageEntries = Object.entries(byAge);

        document.getElementById('analytics-charts-grid').innerHTML = `
          <div class="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-4 flex flex-col gap-3">
            <h3 class="font-label text-label-lg text-light-on-surface">Verification Status Breakdown</h3>
            <div class="space-y-2 text-label-sm">
              <div class="flex justify-between"><span>Verified</span><span class="font-mono tabular-nums">${verified} (${list.length ? Math.round((verified / total) * 100) : 0}%)</span></div>
              <div class="w-full h-2 rounded-full bg-light-surface-container-high"><div class="h-full bg-light-primary rounded-full" style="width:${list.length ? Math.round((verified / total) * 100) : 0}%"></div></div>
              <div class="flex justify-between"><span>Pending / Review</span><span class="font-mono tabular-nums">${pending} (${list.length ? Math.round((pending / total) * 100) : 0}%)</span></div>
              <div class="w-full h-2 rounded-full bg-light-surface-container-high"><div class="h-full bg-accent rounded-full" style="width:${list.length ? Math.round((pending / total) * 100) : 0}%"></div></div>
              <div class="flex justify-between"><span>Rejected</span><span class="font-mono tabular-nums">${rejected} (${list.length ? Math.round((rejected / total) * 100) : 0}%)</span></div>
              <div class="w-full h-2 rounded-full bg-light-surface-container-high"><div class="h-full bg-light-error rounded-full" style="width:${list.length ? Math.round((rejected / total) * 100) : 0}%"></div></div>
            </div>
          </div>
          <div class="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-4 flex flex-col gap-3">
            <h3 class="font-label text-label-lg text-light-on-surface">Programme-wise Distribution</h3>
            <div class="space-y-2 text-label-sm">
              ${programmeEntries.length ? programmeEntries.map(([p, cnt]) => `
                <div class="flex justify-between"><span>${escapeHTML(p)}</span><span class="font-mono tabular-nums text-light-primary font-semibold">${cnt}</span></div>
              `).join('') : '<p class="text-body-sm text-light-on-surface-variant py-2">No programme records match the selected location.</p>'}
            </div>
          </div>
          <div class="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-4 flex flex-col gap-3">
            <h3 class="font-label text-label-lg text-light-on-surface">Age Group Breakdown</h3>
            <div class="space-y-2 text-label-sm">
              ${ageEntries.length ? ageEntries.map(([ag, cnt]) => `
                <div class="flex justify-between"><span>${escapeHTML(ag)}</span><span class="font-mono tabular-nums text-light-primary font-semibold">${cnt}</span></div>
              `).join('') : '<p class="text-body-sm text-light-on-surface-variant py-2">No age-group records match the selected location.</p>'}
            </div>
          </div>
        `;
      }

      function categoryBadge(cat) {
        const cls = cat === 'Verification'
          ? 'bg-light-primary-container text-light-on-primary-container'
          : (cat === 'Data Quality'
            ? 'bg-light-tertiary-container text-light-on-tertiary-container'
            : 'bg-light-secondary-container text-light-on-secondary-container');
        return `<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-label-sm font-label whitespace-nowrap ${cls}">${escapeHTML(cat)}</span>`;
      }

      // Render Audit Log
      function renderAuditLog() {
        document.getElementById('audit-count-pill').textContent = `${state.auditLog.length} events`;
        document.getElementById('audit-tbody').innerHTML = state.auditLog.slice(0, 12).map(a => `
          <tr class="hover:bg-light-surface-container-low/60">
            <td class="py-2.5 px-3 text-light-on-surface">${escapeHTML(a.action)}</td>
            <td class="py-2.5 px-3 font-mono text-label-sm text-light-primary">${escapeHTML(a.ref)}</td>
            <td class="py-2.5 px-3 font-label text-label-md text-light-on-surface">${escapeHTML(a.staff)}</td>
            <td class="py-2.5 px-3 font-mono text-label-sm text-light-on-surface-variant tabular-nums whitespace-nowrap">${escapeHTML(a.timestamp)}</td>
            <td class="py-2.5 px-3">${categoryBadge(a.category)}</td>
          </tr>
        `).join('');
      }

      function renderRoleUI() {
        document.getElementById('demo-role-select').value = state.role;
        document.getElementById('sidebar-role-label').textContent = `${state.role} · Demo`;
        document.getElementById('hero-role-pill').textContent = `Role: ${state.role}`;
        document.getElementById('hero-privacy-pill').textContent = isPiiMasked() ? 'PII Access: Masked' : 'PII Access: Full';
        document.getElementById('role-notice-banner').hidden = !isPiiMasked();
      }

      function renderAll() {
        renderRoleUI();
        renderKPIs();
        renderDirectory();
        renderHouseholds();
        renderVerificationQueue();
        renderDataQuality();
        renderEnrollments();
        renderAssistance();
        renderAnalytics();
        renderAuditLog();
      }

      // 5-Step Registration Wizard
      let regStep = 1;
      function setRegStep(step) {
        regStep = step;
        const labels = ['', 'Personal Details', 'Household Information', 'Programme Information', 'Supporting Documents', 'Review & Submit'];
        document.getElementById('reg-step-label').textContent = `Step ${step} of 5 · ${labels[step]}`;
        for (let i = 1; i <= 5; i++) {
          document.getElementById(`reg-step-${i}`).hidden = i !== step;
          const ind = document.querySelector(`[data-step-ind="${i}"]`);
          ind.className = i === step
            ? 'py-1.5 rounded-md bg-light-primary text-light-on-primary font-label'
            : (i < step ? 'py-1.5 rounded-md bg-light-primary-container text-light-on-primary-container font-label' : 'py-1.5 rounded-md bg-light-surface-container text-light-on-surface-variant');
        }
        document.getElementById('rb-prev-btn').hidden = step === 1;
        document.getElementById('rb-next-btn').hidden = step === 5;
        document.getElementById('rb-submit-btn').hidden = step !== 5;
        document.getElementById('rb-error').hidden = true;

        if (step === 5) {
          document.getElementById('reg-review-summary').innerHTML = `
            <p><strong>Full Name:</strong> ${escapeHTML(document.getElementById('rb-name').value)}</p>
            <p><strong>Age / Gender:</strong> ${escapeHTML(document.getElementById('rb-age').value)} · ${escapeHTML(document.getElementById('rb-gender').value)}</p>
            <p><strong>Contact:</strong> ${escapeHTML(document.getElementById('rb-phone').value)}</p>
            <p><strong>Household:</strong> ${escapeHTML(document.getElementById('rb-household-id').value)} (${escapeHTML(document.getElementById('rb-relation').value)})</p>
            <p><strong>Programme:</strong> ${escapeHTML(document.getElementById('rb-programme').value)}</p>
            <p><strong>Location:</strong> ${escapeHTML(document.getElementById('rb-location').value)}</p>
            <p><strong>Document:</strong> ${escapeHTML(document.getElementById('rb-doc-type').value)} (${escapeHTML(document.getElementById('rb-doc-ref').value)})</p>
            <p><strong>Caseworker:</strong> ${escapeHTML(document.getElementById('rb-caseworker').value)}</p>
          `;
        }
      }

      function openRegBeneficiaryModal() {
        if (!guardMutation('register beneficiaries')) return;
        const hhSel = document.getElementById('rb-household-id');
        hhSel.innerHTML = `<option value="NEW">+ Create New Household</option>` + state.households.map(h => `<option value="${escapeHTML(h.id)}">${escapeHTML(h.id)} — ${escapeHTML(h.head)} (${escapeHTML(h.location)})</option>`).join('');
        document.getElementById('rb-reg-date').value = todayISO(0);
        try {
          const draft = localStorage.getItem(DRAFT_KEY);
          if (draft) {
            const d = JSON.parse(draft);
            if (d.name) document.getElementById('rb-name').value = d.name;
            if (d.age) document.getElementById('rb-age').value = d.age;
            if (d.phone) document.getElementById('rb-phone').value = d.phone;
            if (d.address) document.getElementById('rb-address').value = d.address;
          }
        } catch (e) { /* ignore */ }
        setRegStep(1);
        openModal('modal-register-beneficiary');
      }

      function validateRegStep(step) {
        if (step === 1) {
          const name = document.getElementById('rb-name').value.trim();
          const ageRaw = document.getElementById('rb-age').value;
          const age = Number(ageRaw);
          const phone = document.getElementById('rb-phone').value.trim();
          const address = document.getElementById('rb-address').value.trim();
          if (!name || ageRaw === '' || !phone || !address) {
            return 'Please complete all required personal fields.';
          }
          if (!Number.isFinite(age) || age < 0 || age > 120) {
            return 'Age must be a valid number between 0 and 120.';
          }
          if (normalizePhone(phone).length < 7) {
            return 'Please enter a valid contact number (at least 7 digits).';
          }
        } else if (step === 2) {
          const hhId = document.getElementById('rb-household-id').value;
          const relation = document.getElementById('rb-relation').value;
          const hhHead = document.getElementById('rb-hh-head').value.trim();
          if (!hhId) return 'Please select a household association.';
          if (hhId === 'NEW' && relation !== 'Self (Head)' && !hhHead) {
            return 'Please enter the Household Head Name for a new household.';
          }
          if (hhId !== 'NEW' && !state.households.some(h => h.id === hhId)) {
            return 'Selected household no longer exists. Please choose another household.';
          }
        } else if (step === 3) {
          const programme = document.getElementById('rb-programme').value;
          const location = document.getElementById('rb-location').value;
          const caseworker = document.getElementById('rb-caseworker').value.trim();
          const regDate = document.getElementById('rb-reg-date').value;
          if (!programme || !location || !caseworker || !regDate) {
            return 'Please complete programme, location, caseworker, and registration date.';
          }
        } else if (step === 4) {
          const docType = document.getElementById('rb-doc-type').value;
          const docRef = document.getElementById('rb-doc-ref').value.trim();
          if (!docType || !docRef) {
            return 'Please provide a supporting document type and reference.';
          }
        }
        return null;
      }

      document.getElementById('rb-next-btn').addEventListener('click', () => {
        const err = document.getElementById('rb-error');
        err.hidden = true;
        const msg = validateRegStep(regStep);
        if (msg) {
          err.textContent = msg;
          err.hidden = false;
          return;
        }
        setRegStep(Math.min(5, regStep + 1));
      });

      document.getElementById('rb-prev-btn').addEventListener('click', () => setRegStep(Math.max(1, regStep - 1)));

      document.getElementById('rb-save-draft-btn').addEventListener('click', () => {
        const err = document.getElementById('rb-error');
        err.hidden = true;
        try {
          localStorage.setItem(DRAFT_KEY, JSON.stringify({
            name: document.getElementById('rb-name').value,
            age: document.getElementById('rb-age').value,
            phone: document.getElementById('rb-phone').value,
            address: document.getElementById('rb-address').value
          }));
          renderKPIs();
          showToast('Registration draft saved.');
        } catch (e) {
          err.textContent = 'Unable to save draft: browser storage is unavailable or full.';
          err.hidden = false;
          showToast('Failed to save registration draft.', 'error');
        }
      });

      document.getElementById('form-register-beneficiary').addEventListener('submit', (e) => {
        e.preventDefault();
        if (!guardMutation('register beneficiaries')) return;
        const err = document.getElementById('rb-error');
        err.hidden = true;

        for (let s = 1; s <= 4; s++) {
          const stepErr = validateRegStep(s);
          if (stepErr) {
            err.textContent = `Step ${s}: ${stepErr}`;
            err.hidden = false;
            return;
          }
        }
        if (!document.getElementById('rb-consent').checked) {
          err.textContent = 'Consent and privacy acknowledgment is required before submission.';
          err.hidden = false;
          return;
        }

        const name = document.getElementById('rb-name').value.trim();
        const age = Number(document.getElementById('rb-age').value);
        const ageGroup = age < 18 ? 'Under 18' : (age <= 35 ? '18–35' : (age <= 60 ? '36–60' : '60+'));
        const initials = name.split(/\s+/).filter(Boolean).map(w => w[0]).join('').slice(0, 2).toUpperCase() || 'BN';
        let hhId = document.getElementById('rb-household-id').value;
        const phone = document.getElementById('rb-phone').value.trim();
        const address = document.getElementById('rb-address').value.trim();
        const location = document.getElementById('rb-location').value;
        const programme = document.getElementById('rb-programme').value;
        const caseworker = document.getElementById('rb-caseworker').value.trim();
        const regDate = document.getElementById('rb-reg-date').value;
        const docType = document.getElementById('rb-doc-type').value;
        const docRef = document.getElementById('rb-doc-ref').value.trim();
        const relation = document.getElementById('rb-relation').value;
        const hhHeadInput = document.getElementById('rb-hh-head').value.trim();

        const potentialDup = findDuplicateBeneficiary({ name, phone, docRef, householdId: hhId });
        if (potentialDup) {
          err.textContent = `Potential duplicate detected: ${potentialDup.id} (${potentialDup.name}) already shares this document reference, contact, or household name.`;
          err.hidden = false;
          return;
        }

        const newId = nextId('BEN', state.beneficiaries, 1000);

        if (hhId === 'NEW') {
          hhId = nextId('HH', state.households, 500);
          const isSelfHead = relation === 'Self (Head)' || !hhHeadInput || hhHeadInput.toLowerCase() === name.toLowerCase();
          const headName = isSelfHead ? name : hhHeadInput;
          const members = [];

          if (isSelfHead) {
            members.push({ beneficiaryId: newId, name, relation: 'Head' });
          } else {
            const headBenId = `BEN-${Number(newId.split('-')[1]) + 1}`;
            const headInitials = headName.split(/\s+/).filter(Boolean).map(w => w[0]).join('').slice(0, 2).toUpperCase() || 'HH';
            state.beneficiaries.unshift({
              id: headBenId,
              name: headName,
              initials: headInitials,
              householdId: hhId,
              age: 35,
              ageGroup: '18–35',
              gender: 'Prefer not to say',
              phone,
              email: '',
              address,
              location,
              emergencyContact: '',
              programme,
              caseworker,
              regDate,
              verificationStatus: 'Pending Verification',
              status: 'Pending',
              docType: 'Community ID / Panchayat Letter',
              docRef: 'PENDING-HEAD-REF',
              docFile: '',
              reviewer: 'Unassigned',
              remarks: `Auto-created household head record for ${hhId}.`,
              verifHistory: [`${todayISO(0)}: Created as household head for ${hhId}`]
            });
            members.push({ beneficiaryId: headBenId, name: headName, relation: 'Head' });
            members.push({ beneficiaryId: newId, name, relation });
          }

          state.households.unshift({
            id: hhId,
            head: headName,
            location,
            regDate,
            programmes: [programme],
            verificationStatus: 'Pending Verification',
            status: 'Pending',
            members
          });
        } else {
          const hh = state.households.find(h => h.id === hhId);
          if (!hh) {
            err.textContent = 'Selected household no longer exists. Please refresh household selection.';
            err.hidden = false;
            return;
          }
          const existingMember = hh.members.find(m => m.name.trim().toLowerCase() === name.toLowerCase());
          if (existingMember) {
            if (existingMember.beneficiaryId) {
              err.textContent = `${name} is already registered as a linked member (${existingMember.beneficiaryId}) in ${hhId}.`;
              err.hidden = false;
              return;
            }
            existingMember.beneficiaryId = newId;
          } else {
            hh.members.push({
              beneficiaryId: newId,
              name,
              relation: relation === 'Self (Head)' ? 'Dependent' : relation
            });
          }
          if (!hh.programmes.includes(programme)) hh.programmes.push(programme);
        }

        state.beneficiaries.unshift({
          id: newId,
          name,
          initials,
          householdId: hhId,
          age,
          ageGroup,
          gender: document.getElementById('rb-gender').value,
          phone,
          email: document.getElementById('rb-email').value.trim(),
          address,
          location,
          emergencyContact: '',
          programme,
          caseworker,
          regDate,
          verificationStatus: 'Pending Verification',
          status: 'Pending',
          docType,
          docRef,
          docFile: document.getElementById('rb-doc-file').value.trim(),
          reviewer: 'Unassigned',
          remarks: document.getElementById('rb-verif-notes').value.trim() || 'Consent signed upon registration.',
          verifHistory: [`${todayISO(0)}: Submitted for verification`]
        });
        try { localStorage.removeItem(DRAFT_KEY); } catch (e2) { /* ignore */ }
        addAudit('Registered new beneficiary', newId, 'Registration');
        saveState();
        renderAll();
        closeModal('modal-register-beneficiary');
        e.target.reset();
        showToast(`Beneficiary ${newId} registered.`);
      });

      // Register Household
      document.getElementById('form-register-household').addEventListener('submit', (e) => {
        e.preventDefault();
        if (!guardMutation('register households')) return;
        const head = document.getElementById('rh-head').value.trim();
        if (!head) {
          showToast('Household Head Name is required.', 'error');
          return;
        }
        const location = document.getElementById('rh-location').value;
        const programme = document.getElementById('rh-programme').value;
        const newHhId = nextId('HH', state.households, 500);
        const headBenId = nextId('BEN', state.beneficiaries, 1000);
        const initials = head.split(/\s+/).filter(Boolean).map(w => w[0]).join('').slice(0, 2).toUpperCase() || 'HH';

        state.beneficiaries.unshift({
          id: headBenId,
          name: head,
          initials,
          householdId: newHhId,
          age: 35,
          ageGroup: '18–35',
          gender: 'Prefer not to say',
          phone: 'Pending',
          email: '',
          address: location,
          location,
          emergencyContact: '',
          programme,
          caseworker: 'Unassigned',
          regDate: todayISO(0),
          verificationStatus: 'Pending Verification',
          status: 'Pending',
          docType: 'Community ID / Panchayat Letter',
          docRef: 'PENDING-HEAD-REF',
          docFile: '',
          reviewer: 'Unassigned',
          remarks: `Household head beneficiary record created with ${newHhId}.`,
          verifHistory: [`${todayISO(0)}: Created as household head for ${newHhId}`]
        });

        state.households.unshift({
          id: newHhId,
          head,
          location,
          regDate: todayISO(0),
          programmes: [programme],
          verificationStatus: 'Pending Verification',
          status: 'Pending',
          members: [{ beneficiaryId: headBenId, name: head, relation: 'Head' }]
        });
        addAudit(`Registered household ${newHhId} & head ${headBenId}`, newHhId, 'Household');
        saveState();
        renderAll();
        closeModal('modal-register-household');
        e.target.reset();
        showToast(`Household ${newHhId} registered with head ${headBenId}.`);
      });

      // Export CSV
      function openExportModal() {
        if (!guardMutation('export beneficiary records')) return;
        const headers = ['Beneficiary ID', 'Name', 'Household ID', 'Age Group', 'Location', 'Programme', 'Reg Date', 'Verification Status', 'Status'];
        const rows = state.beneficiaries.map(b => [
          b.id, b.name, b.householdId, b.ageGroup, b.location, b.programme, b.regDate, b.verificationStatus, b.status
        ].map(sanitizeCSVField).join(','));
        document.getElementById('export-csv-textarea').value = [headers.map(sanitizeCSVField).join(','), ...rows].join('\r\n');
        openModal('modal-export-records');
      }

      function fallbackCopyTextarea(ta) {
        try {
          ta.focus();
          ta.select();
          const ok = document.execCommand('copy');
          if (ok) {
            showToast('CSV copied to clipboard.');
          } else {
            showToast('Clipboard access was denied. Please copy the selected CSV manually.', 'error');
          }
        } catch (err) {
          showToast('Clipboard copy failed. Please copy the selected CSV manually.', 'error');
        }
      }

      document.getElementById('copy-csv-btn').addEventListener('click', () => {
        const ta = document.getElementById('export-csv-textarea');
        ta.select();
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          navigator.clipboard.writeText(ta.value)
            .then(() => showToast('CSV copied to clipboard.'))
            .catch(() => fallbackCopyTextarea(ta));
        } else {
          fallbackCopyTextarea(ta);
        }
      });

      // Top & Section Action Buttons
      document.getElementById('open-register-beneficiary-btn').addEventListener('click', openRegBeneficiaryModal);
      document.getElementById('dir-register-btn').addEventListener('click', openRegBeneficiaryModal);
      document.getElementById('open-register-household-btn').addEventListener('click', () => {
        if (!guardMutation('register households')) return;
        openModal('modal-register-household');
      });
      document.getElementById('section-register-household-btn').addEventListener('click', () => {
        if (!guardMutation('register households')) return;
        openModal('modal-register-household');
      });
      document.getElementById('header-export-records-btn').addEventListener('click', openExportModal);
      document.getElementById('analytics-export-btn').addEventListener('click', openExportModal);

      document.getElementById('open-enroll-btn').addEventListener('click', () => {
        if (!guardMutation('enroll beneficiaries')) return;
        const verified = state.beneficiaries.filter(b => b.verificationStatus === 'Verified');
        document.getElementById('ep-ben-id').innerHTML = verified.map(b => `<option value="${escapeHTML(b.id)}">${escapeHTML(b.id)} — ${escapeHTML(b.name)}</option>`).join('');
        document.getElementById('ep-error').hidden = true;
        openModal('modal-enroll-programme');
      });

      // Beneficiary Directory & Verification Actions
      function handleBeneficiaryAction(action, id) {
        const b = state.beneficiaries.find(x => x.id === id);
        if (!b) return;
        if (action === 'view') {
          document.getElementById('view-beneficiary-body').innerHTML = `
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <p><strong>Beneficiary ID:</strong> <span class="font-mono">${escapeHTML(b.id)}</span></p>
              <p><strong>Full Name:</strong> ${escapeHTML(b.name)}</p>
              <p><strong>Age / Gender:</strong> ${escapeHTML(b.age)} yrs (${escapeHTML(b.ageGroup)}) · ${escapeHTML(b.gender)}</p>
              <p><strong>Household ID:</strong> <span class="font-mono">${escapeHTML(b.householdId)}</span></p>
              <p><strong>Contact:</strong> ${escapeHTML(maskPII(b.phone, 'phone'))}</p>
              <p><strong>Emergency Contact:</strong> ${escapeHTML(isPiiMasked() ? 'Restricted' : (b.emergencyContact || 'Not provided'))}</p>
              <p class="sm:col-span-2"><strong>Address:</strong> ${escapeHTML(b.address)}</p>
              <p><strong>Programme:</strong> ${escapeHTML(b.programme)}</p>
              <p><strong>Caseworker:</strong> ${escapeHTML(b.caseworker)}</p>
              <p><strong>Verification:</strong> ${statusBadge(b.verificationStatus)}</p>
              <p><strong>Status:</strong> ${statusBadge(b.status)}</p>
              <p class="sm:col-span-2"><strong>Document Ref:</strong> <span class="font-mono">${escapeHTML(maskPII(b.docRef, 'doc'))}</span> (${escapeHTML(b.docType)})</p>
              <p class="sm:col-span-2"><strong>Internal Remarks:</strong> ${escapeHTML(b.remarks)}</p>
            </div>
          `;
          openModal('modal-view-beneficiary');
        } else if (action === 'edit') {
          if (!guardMutation('edit beneficiary profiles')) return;
          document.getElementById('eb-id').value = b.id;
          document.getElementById('eb-name').value = b.name;
          document.getElementById('eb-phone').value = b.phone;
          document.getElementById('eb-caseworker').value = b.caseworker;
          document.getElementById('eb-address').value = b.address;
          document.getElementById('eb-remarks').value = b.remarks;
          openModal('modal-edit-beneficiary');
        } else if (action === 'verify') {
          if (!guardMutation('verify beneficiaries')) return;
          document.getElementById('vb-id').value = b.id;
          document.getElementById('verify-ben-summary').innerHTML = `
            <p class="font-label text-label-md">${escapeHTML(b.id)} · ${escapeHTML(b.name)}</p>
            <p class="text-label-sm text-light-on-surface-variant">Programme: ${escapeHTML(b.programme)} · Doc: ${escapeHTML(b.docType)} (${escapeHTML(maskPII(b.docRef, 'doc'))})</p>
            <p class="text-label-sm text-light-on-surface-variant mt-1">History: ${escapeHTML(b.verifHistory.join(' | '))}</p>
          `;
          document.getElementById('vb-notes').value = '';
          openModal('modal-verify-beneficiary');
        } else if (action === 'history') {
          const hist = state.assistance.filter(a => matchesAssistanceTarget(a, b));
          document.getElementById('view-assistance-body').innerHTML = hist.length ? hist.map(a => `
            <div class="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-3">
              <div class="flex justify-between"><span class="font-mono text-label-sm text-light-primary">${escapeHTML(a.id)}</span>${statusBadge(a.status)}</div>
              <p class="font-label text-label-md mt-1">${escapeHTML(a.desc)} (${escapeHTML(a.qty)})</p>
              <p class="text-label-sm text-light-on-surface-variant">${escapeHTML(a.date)} · ${escapeHTML(a.location)}</p>
            </div>
          `).join('') : '<p class="text-body-sm text-light-on-surface-variant">No assistance records found for this beneficiary or household.</p>';
          openModal('modal-view-assistance');
        }
      }

      document.getElementById('directory-tbody').addEventListener('click', (e) => {
        const btn = e.target.closest('button[data-ben-action]');
        if (btn) handleBeneficiaryAction(btn.getAttribute('data-ben-action'), btn.getAttribute('data-id'));
      });

      document.getElementById('verif-queue-list').addEventListener('click', (e) => {
        const btn = e.target.closest('button[data-ben-action]');
        if (btn) handleBeneficiaryAction(btn.getAttribute('data-ben-action'), btn.getAttribute('data-id'));
      });

      // Edit Profile Submit
      document.getElementById('form-edit-beneficiary').addEventListener('submit', (e) => {
        e.preventDefault();
        if (!guardMutation('edit beneficiary profiles')) return;
        const b = state.beneficiaries.find(x => x.id === document.getElementById('eb-id').value);
        if (!b) return;
        b.name = document.getElementById('eb-name').value.trim();
        b.phone = document.getElementById('eb-phone').value.trim();
        b.caseworker = document.getElementById('eb-caseworker').value.trim();
        b.address = document.getElementById('eb-address').value.trim();
        b.remarks = document.getElementById('eb-remarks').value.trim();
        addAudit('Updated beneficiary profile', b.id, 'Profile');
        saveState();
        renderAll();
        closeModal('modal-edit-beneficiary');
        showToast(`Profile ${b.id} updated.`);
      });

      // Verification Approval / Request Info / Reject
      document.getElementById('form-verify-beneficiary').addEventListener('submit', (e) => {
        e.preventDefault();
        if (!guardMutation('approve verification')) return;
        const id = document.getElementById('vb-id').value;
        const notes = document.getElementById('vb-notes').value.trim();
        const b = state.beneficiaries.find(x => x.id === id);
        if (!b) return;
        requestConfirm('Approve Verification', `Confirm identity & eligibility verification for ${b.id} (${b.name})?`, () => {
          b.verificationStatus = 'Verified';
          b.status = 'Active';
          b.reviewer = `Ananya Sharma (${state.role})`;
          b.remarks = notes;
          b.verifHistory.unshift(`${todayISO(0)}: Verified (${notes})`);
          addAudit('Approved beneficiary verification', b.id, 'Verification');
          saveState();
          renderAll();
          closeModal('modal-verify-beneficiary');
          showToast(`${b.id} verified.`);
        });
      });

      document.getElementById('vb-request-info-btn').addEventListener('click', () => {
        if (!guardMutation('request additional verification information')) return;
        document.getElementById('ri-ben-id').value = document.getElementById('vb-id').value;
        closeModal('modal-verify-beneficiary');
        openModal('modal-request-info');
      });

      document.getElementById('form-request-info').addEventListener('submit', (e) => {
        e.preventDefault();
        if (!guardMutation('request additional verification information')) return;
        const b = state.beneficiaries.find(x => x.id === document.getElementById('ri-ben-id').value);
        if (!b) return;
        const details = document.getElementById('ri-details').value.trim();
        b.verificationStatus = 'Requires Additional Info';
        b.verifHistory.unshift(`${todayISO(0)}: Info requested (${details})`);
        addAudit('Requested additional verification info', b.id, 'Verification');
        saveState();
        renderAll();
        closeModal('modal-request-info');
        showToast(`Information request logged for ${b.id}.`);
      });

      document.getElementById('vb-reject-btn').addEventListener('click', () => {
        if (!guardMutation('reject beneficiary verification')) return;
        document.getElementById('rv-ben-id').value = document.getElementById('vb-id').value;
        closeModal('modal-verify-beneficiary');
        openModal('modal-reject-verification');
      });

      document.getElementById('form-reject-verification').addEventListener('submit', (e) => {
        e.preventDefault();
        if (!guardMutation('reject beneficiary verification')) return;
        const b = state.beneficiaries.find(x => x.id === document.getElementById('rv-ben-id').value);
        if (!b) return;
        const reason = document.getElementById('rv-reason').value.trim();
        requestConfirm('Confirm Verification Rejection', `Reject application ${b.id} (${b.name})? This action will be logged.`, () => {
          b.verificationStatus = 'Rejected';
          b.status = 'Inactive';
          b.remarks = `Rejected: ${reason}`;
          b.verifHistory.unshift(`${todayISO(0)}: Rejected (${reason})`);
          addAudit('Rejected beneficiary verification', b.id, 'Verification');
          saveState();
          renderAll();
          closeModal('modal-reject-verification');
          showToast(`${b.id} rejected.`);
        });
      });

      // Household Member Management
      function renderHouseholdDetailModal(hhId) {
        const h = state.households.find(x => x.id === hhId);
        if (!h) return;
        document.getElementById('hhm-hh-id').value = h.id;
        document.getElementById('hhr-hh-id').value = h.id;
        const addForm = document.getElementById('form-add-hh-member');
        const reassignForm = document.getElementById('form-reassign-hh-head');
        addForm.hidden = !canMutate();
        const eligibleHeads = h.members.map((m, idx) => ({ m, idx })).filter(item => item.m.relation !== 'Head');
        reassignForm.hidden = !canMutate() || eligibleHeads.length === 0;
        document.getElementById('hhr-member-select').innerHTML = eligibleHeads.map(item => `
          <option value="${item.idx}">Reassign Head to: ${escapeHTML(item.m.name)} (${escapeHTML(item.m.relation)})</option>
        `).join('');
        document.getElementById('view-household-body').innerHTML = `
          <div class="grid grid-cols-2 gap-2 bg-light-surface-container-low p-3 rounded-lg border border-light-outline-variant">
            <p><strong>Household ID:</strong> <span class="font-mono">${escapeHTML(h.id)}</span></p>
            <p><strong>Head:</strong> ${escapeHTML(h.head)}</p>
            <p><strong>Location:</strong> ${escapeHTML(h.location)}</p>
            <p><strong>Status:</strong> ${statusBadge(h.status)}</p>
          </div>
          <div>
            <p class="font-label text-label-md mb-2">Household Members &amp; Relationships</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
              ${h.members.map((m, idx) => `
                <div class="flex items-center justify-between p-2.5 rounded-lg border border-light-outline-variant bg-light-surface-container-low">
                  <div>
                    <p class="font-label text-label-md">${escapeHTML(m.name)}</p>
                    <p class="text-label-sm text-light-on-surface-variant">${escapeHTML(m.relation)}${m.beneficiaryId ? ` · <span class="font-mono text-light-primary">${escapeHTML(m.beneficiaryId)}</span>` : ''}</p>
                  </div>
                  ${(m.relation !== 'Head' && canMutate()) ? `<button type="button" data-hh-remove="${idx}" class="text-label-sm text-light-error hover:underline">Remove</button>` : ''}
                </div>
              `).join('')}
            </div>
          </div>
        `;
      }

      document.getElementById('form-reassign-hh-head').addEventListener('submit', (e) => {
        e.preventDefault();
        if (!guardMutation('reassign household head')) return;
        const hhId = document.getElementById('hhr-hh-id').value;
        const idx = Number(document.getElementById('hhr-member-select').value);
        const h = state.households.find(x => x.id === hhId);
        if (!h || !Number.isInteger(idx) || !h.members[idx]) return;
        const nextHead = h.members[idx];
        if (nextHead.relation === 'Head') return;
        requestConfirm('Reassign Household Head', `Reassign household head of ${h.id} from ${h.head} to ${nextHead.name}?`, () => {
          h.members.forEach(m => {
            if (m.relation === 'Head') m.relation = 'Member';
          });
          nextHead.relation = 'Head';
          h.head = nextHead.name;
          addAudit(`Reassigned household head to ${nextHead.name}`, h.id, 'Household');
          saveState();
          renderAll();
          renderHouseholdDetailModal(h.id);
          showToast(`Household head for ${h.id} reassigned to ${nextHead.name}.`);
        });
      });

      document.getElementById('households-tbody').addEventListener('click', (e) => {
        const btn = e.target.closest('button[data-hh-view]');
        if (!btn) return;
        renderHouseholdDetailModal(btn.getAttribute('data-hh-view'));
        openModal('modal-view-household');
      });

      document.getElementById('view-household-body').addEventListener('click', (e) => {
        const btn = e.target.closest('button[data-hh-remove]');
        if (!btn) return;
        if (!guardMutation('remove household members')) return;
        const hhId = document.getElementById('hhm-hh-id').value;
        const idx = Number(btn.getAttribute('data-hh-remove'));
        const h = state.households.find(x => x.id === hhId);
        if (!h || !h.members[idx]) return;
        const candidate = h.members[idx];
        if (candidate.relation === 'Head') {
          showToast('The household head cannot be removed directly. Reassign the household head first.', 'error');
          return;
        }
        const linkedBen = candidate.beneficiaryId
          ? state.beneficiaries.find(b => b.id === candidate.beneficiaryId)
          : state.beneficiaries.find(b => b.householdId === h.id && b.name.trim().toLowerCase() === candidate.name.trim().toLowerCase());

        if (linkedBen) {
          const hasActiveEnroll = state.enrollments.some(en => en.benId === linkedBen.id && (en.status === 'Active' || en.status === 'Pending'));
          const hasAssist = state.assistance.some(a => matchesAssistanceTarget(a, linkedBen));
          const hasOpenDup = state.duplicates.some(d => d.status === 'Open' && (d.primaryId === linkedBen.id || d.candidateId === linkedBen.id));
          if (hasActiveEnroll || hasAssist || hasOpenDup) {
            showToast(`Cannot remove ${candidate.name} (${linkedBen.id}): linked enrollments, assistance records, or open duplicate reviews exist.`, 'error');
            return;
          }
          linkedBen.householdId = 'UNASSIGNED';
          linkedBen.remarks = `${linkedBen.remarks ? linkedBen.remarks + ' ' : ''}Removed from ${h.id} on ${todayISO(0)}.`;
        }

        const removed = h.members.splice(idx, 1)[0];
        addAudit(`Removed member ${removed.name}${linkedBen ? ` (${linkedBen.id})` : ''}`, h.id, 'Household');
        saveState();
        renderAll();
        renderHouseholdDetailModal(h.id);
        showToast(`${removed.name} removed from ${h.id}.`);
      });

      document.getElementById('form-add-hh-member').addEventListener('submit', (e) => {
        e.preventDefault();
        if (!guardMutation('add household members')) return;
        const hhId = document.getElementById('hhm-hh-id').value;
        const h = state.households.find(x => x.id === hhId);
        if (!h) return;
        const name = document.getElementById('hhm-name').value.trim();
        const relation = document.getElementById('hhm-relation').value;
        if (!name) return;
        if (h.members.some(m => m.name.trim().toLowerCase() === name.toLowerCase())) {
          showToast(`${name} is already listed in ${h.id}.`, 'error');
          return;
        }
        const newBenId = nextId('BEN', state.beneficiaries, 1000);
        const initials = name.split(/\s+/).filter(Boolean).map(w => w[0]).join('').slice(0, 2).toUpperCase() || 'HM';
        state.beneficiaries.unshift({
          id: newBenId,
          name,
          initials,
          householdId: h.id,
          age: 25,
          ageGroup: '18–35',
          gender: 'Prefer not to say',
          phone: 'Pending',
          email: '',
          address: h.location,
          location: h.location,
          emergencyContact: '',
          programme: h.programmes[0] || 'Clean Water Access',
          caseworker: 'Unassigned',
          regDate: todayISO(0),
          verificationStatus: 'Pending Verification',
          status: 'Pending',
          docType: 'Community ID / Panchayat Letter',
          docRef: 'PENDING-MEMBER-REF',
          docFile: '',
          reviewer: 'Unassigned',
          remarks: `Added as ${relation} under household ${h.id}.`,
          verifHistory: [`${todayISO(0)}: Added via household ${h.id}`]
        });
        h.members.push({ beneficiaryId: newBenId, name, relation });
        addAudit(`Added household member ${name} (${relation}) & created ${newBenId}`, h.id, 'Household');
        saveState();
        renderAll();
        renderHouseholdDetailModal(h.id);
        e.target.reset();
        showToast(`Member ${name} (${newBenId}) added to ${h.id}.`);
      });

      // Programme Enrollment (prevents duplicate active enrollment & revalidates eligibility)
      document.getElementById('form-enroll-programme').addEventListener('submit', (e) => {
        e.preventDefault();
        if (!guardMutation('enroll beneficiaries')) return;
        const err = document.getElementById('ep-error');
        err.hidden = true;
        const benId = document.getElementById('ep-ben-id').value;
        const prog = document.getElementById('ep-programme').value;
        const b = state.beneficiaries.find(x => x.id === benId);
        if (!b) {
          err.textContent = 'Selected beneficiary record no longer exists.';
          err.hidden = false;
          return;
        }
        if (b.verificationStatus !== 'Verified' || b.status !== 'Active') {
          err.textContent = `${b.id} (${b.name}) is not eligible for enrollment (current status: ${b.verificationStatus} / ${b.status}).`;
          err.hidden = false;
          return;
        }
        const dup = state.enrollments.find(en => en.benId === benId && en.programme === prog && en.status === 'Active');
        if (dup) {
          err.textContent = `${benId} is already actively enrolled in ${prog} (${dup.id}). Duplicate active enrollment is not permitted.`;
          err.hidden = false;
          return;
        }
        const newId = nextId('ENR', state.enrollments, 300);
        state.enrollments.unshift({
          id: newId,
          benId,
          benName: b.name,
          programme: prog,
          date: todayISO(0),
          eligibility: 'Eligible',
          coordinator: document.getElementById('ep-coordinator').value.trim(),
          status: 'Active',
          updated: todayISO(0)
        });
        addAudit(`Enrolled ${benId} in ${prog}`, newId, 'Enrollment');
        saveState();
        renderAll();
        closeModal('modal-enroll-programme');
        showToast(`${benId} enrolled in ${prog}.`);
      });

      document.getElementById('enrollments-list').addEventListener('click', (e) => {
        const btn = e.target.closest('button[data-enroll-upd]');
        if (!btn) return;
        if (!guardMutation('update enrollments')) return;
        const en = state.enrollments.find(x => x.id === btn.getAttribute('data-enroll-upd'));
        if (!en) return;
        document.getElementById('ue-id').value = en.id;
        document.getElementById('ue-summary').textContent = `${en.id} · ${en.benName} — ${en.programme}`;
        document.getElementById('ue-status').value = en.status;
        openModal('modal-update-enrollment');
      });

      document.getElementById('form-update-enrollment').addEventListener('submit', (e) => {
        e.preventDefault();
        if (!guardMutation('update enrollment status')) return;
        const en = state.enrollments.find(x => x.id === document.getElementById('ue-id').value);
        if (!en) return;
        en.status = document.getElementById('ue-status').value;
        en.updated = todayISO(0);
        addAudit(`Updated enrollment status to ${en.status}`, en.id, 'Enrollment');
        saveState();
        renderAll();
        closeModal('modal-update-enrollment');
        showToast(`Enrollment ${en.id} updated.`);
      });

      // Duplicate Review & Merge
      document.getElementById('duplicates-list').addEventListener('click', (e) => {
        const btn = e.target.closest('button[data-dup-review]');
        if (!btn) return;
        if (!guardMutation('review duplicate records')) return;
        const dup = state.duplicates.find(x => x.id === btn.getAttribute('data-dup-review'));
        if (!dup) return;
        const p = state.beneficiaries.find(x => x.id === dup.primaryId);
        const c = state.beneficiaries.find(x => x.id === dup.candidateId);
        if (!p || !c) return;
        document.getElementById('dup-id').value = dup.id;
        document.getElementById('dup-comparison-body').innerHTML = `
          <div class="rounded-lg border border-light-primary bg-light-primary-container/25 p-3 space-y-1">
            <p class="font-label text-label-md text-light-primary">Primary Record: ${escapeHTML(p.id)}</p>
            <p><strong>Name:</strong> ${escapeHTML(p.name)}</p>
            <p><strong>Contact:</strong> ${escapeHTML(maskPII(p.phone, 'phone'))}</p>
            <p><strong>Doc Ref:</strong> ${escapeHTML(maskPII(p.docRef, 'doc'))}</p>
            <p><strong>Status:</strong> ${escapeHTML(p.verificationStatus)}</p>
          </div>
          <div class="rounded-lg border border-light-error/40 bg-light-error-container/25 p-3 space-y-1">
            <p class="font-label text-label-md text-light-error">Candidate Duplicate: ${escapeHTML(c.id)}</p>
            <p><strong>Name:</strong> ${escapeHTML(c.name)}</p>
            <p><strong>Contact:</strong> ${escapeHTML(maskPII(c.phone, 'phone'))}</p>
            <p><strong>Doc Ref:</strong> ${escapeHTML(maskPII(c.docRef, 'doc'))}</p>
            <p><strong>Status:</strong> ${escapeHTML(c.verificationStatus)}</p>
          </div>
        `;
        openModal('modal-review-duplicate');
      });

      document.getElementById('dup-dismiss-btn').addEventListener('click', () => {
        if (!guardMutation('dismiss duplicate flags')) return;
        const dup = state.duplicates.find(x => x.id === document.getElementById('dup-id').value);
        if (!dup) return;
        dup.status = 'Dismissed';
        addAudit('Dismissed duplicate flag after review', dup.id, 'Data Quality');
        saveState();
        renderAll();
        closeModal('modal-review-duplicate');
        showToast(`${dup.id} marked not a duplicate.`);
      });

      document.getElementById('dup-merge-btn').addEventListener('click', () => {
        if (!guardMutation('merge duplicate records')) return;
        const dup = state.duplicates.find(x => x.id === document.getElementById('dup-id').value);
        if (!dup) return;
        requestConfirm('Confirm Duplicate Merge', `Reconcile ${dup.candidateId} into primary record ${dup.primaryId} (transferring missing details, enrollments, assistance, and household links) and archive ${dup.candidateId}?`, () => {
          const prim = state.beneficiaries.find(x => x.id === dup.primaryId);
          const cand = state.beneficiaries.find(x => x.id === dup.candidateId);
          if (!prim || !cand) return;

          if (!prim.email && cand.email) prim.email = cand.email;
          if (!prim.emergencyContact && cand.emergencyContact) prim.emergencyContact = cand.emergencyContact;
          if (!prim.docFile && cand.docFile) prim.docFile = cand.docFile;
          if (!prim.address && cand.address) prim.address = cand.address;
          prim.verifHistory.unshift(`${todayISO(0)}: Reconciled & merged candidate ${cand.id} (${cand.name})`);

          state.households.forEach(h => {
            h.members = h.members.filter((m, _, arr) => {
              if (m.beneficiaryId !== cand.id) return true;
              const primAlreadyInHh = arr.some(other => other.beneficiaryId === prim.id);
              if (primAlreadyInHh) return false;
              m.beneficiaryId = prim.id;
              m.name = prim.name;
              return true;
            });
          });

          state.enrollments.forEach(en => {
            if (en.benId === cand.id) {
              const primHasActive = state.enrollments.some(other => other.benId === prim.id && other.programme === en.programme && other.status === 'Active');
              if (primHasActive) {
                en.status = 'Withdrawn';
                en.updated = todayISO(0);
              } else {
                en.benId = prim.id;
                en.benName = prim.name;
                en.updated = todayISO(0);
              }
            }
          });

          state.assistance.forEach(a => {
            if (Array.isArray(a.beneficiaryIds) && a.beneficiaryIds.includes(cand.id)) {
              a.beneficiaryIds = Array.from(new Set(a.beneficiaryIds.map(id => (id === cand.id ? prim.id : id))));
              a.targetId = `${a.beneficiaryIds.join(', ')} / ${(a.householdIds || []).join(', ')}`;
            }
          });

          cand.status = 'Inactive';
          cand.verificationStatus = 'Rejected';
          cand.mergedInto = prim.id;
          cand.remarks = `Merged into ${prim.id} after authorized review; related records reconciled.`;
          cand.verifHistory.unshift(`${todayISO(0)}: Archived & merged into ${prim.id}`);
          dup.status = 'Merged';

          addAudit(`Merged & reconciled ${cand.id} into ${prim.id}`, dup.id, 'Data Quality');
          saveState();
          renderAll();
          closeModal('modal-review-duplicate');
          showToast(`${cand.id} reconciled and merged into ${prim.id}.`);
        });
      });

      // Filters & Pagination
      ['dir-search-input', 'header-search-input', 'dir-verif-filter', 'dir-status-filter', 'dir-programme-filter', 'dir-sort-select'].forEach(id => {
        document.getElementById(id).addEventListener('input', () => {
          state.currentPage = 1;
          renderDirectory();
        });
      });

      document.getElementById('dir-prev-btn').addEventListener('click', () => {
        if (state.currentPage > 1) {
          state.currentPage -= 1;
          renderDirectory();
        }
      });

      document.getElementById('dir-next-btn').addEventListener('click', () => {
        state.currentPage += 1;
        renderDirectory();
      });

      document.getElementById('verif-queue-filter').addEventListener('change', renderVerificationQueue);
      document.getElementById('assist-status-filter').addEventListener('change', renderAssistance);
      document.getElementById('analytics-location-filter').addEventListener('change', renderAnalytics);

      document.getElementById('demo-role-select').addEventListener('change', (e) => {
        state.role = e.target.value;
        saveState();
        renderAll();
        showToast(`Active role switched to ${state.role}.`);
      });

      document.getElementById('reset-demo-data-btn').addEventListener('click', () => {
        if (!guardMutation('reset demo data')) return;
        requestConfirm('Reset Demo Data', 'Restore all beneficiary, household, verification, and audit records to default demo data?', () => {
          state = createDefaultState();
          saveState();
          renderAll();
          showToast('Demo data restored.');
        });
      });

      // Sidebar & Header Dropdowns
      const sidebar = document.getElementById('admin-sidebar');
      const backdrop = document.getElementById('sidebar-backdrop');
      document.getElementById('open-sidebar-btn').addEventListener('click', () => {
        sidebar.classList.remove('-translate-x-full');
        backdrop.hidden = false;
      });
      document.getElementById('close-sidebar-btn').addEventListener('click', () => {
        sidebar.classList.add('-translate-x-full');
        backdrop.hidden = true;
      });
      backdrop.addEventListener('click', () => {
        sidebar.classList.add('-translate-x-full');
        backdrop.hidden = true;
      });
      document.getElementById('collapse-sidebar-btn').addEventListener('click', () => {
        const isHidden = sidebar.classList.toggle('lg:hidden');
        document.getElementById('collapse-sidebar-btn').setAttribute('aria-expanded', String(!isHidden));
      });

      const notifBtn = document.getElementById('notif-menu-btn');
      const notifDrop = document.getElementById('notif-dropdown');
      const acctBtn = document.getElementById('account-menu-btn');
      const acctDrop = document.getElementById('account-dropdown');

      notifBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        acctDrop.hidden = true;
        notifDrop.hidden = !notifDrop.hidden;
        notifBtn.setAttribute('aria-expanded', String(!notifDrop.hidden));
      });

      acctBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        notifDrop.hidden = true;
        acctDrop.hidden = !acctDrop.hidden;
        acctBtn.setAttribute('aria-expanded', String(!acctDrop.hidden));
      });

      document.addEventListener('click', (e) => {
        if (!notifDrop.contains(e.target) && !notifBtn.contains(e.target)) notifDrop.hidden = true;
        if (!acctDrop.contains(e.target) && !acctBtn.contains(e.target)) acctDrop.hidden = true;
      });

      renderAll();
    })();
 