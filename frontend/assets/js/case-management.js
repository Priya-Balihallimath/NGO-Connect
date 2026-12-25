    (function () {
      'use strict';

      const STORAGE_KEY = 'ngoConnectCaseManagementState_v1';
      const DRAFT_KEY = 'ngoConnectCaseDraft_v1';

      function todayISO(offsetDays = 0) {
        const d = new Date();
        d.setDate(d.getDate() + offsetDays);
        return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      }

      function nowTimestamp() {
        const d = new Date();
        return `${todayISO()} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
      }

      function isValidDateISO(str) {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(String(str || ''))) return false;
        const d = new Date(`${str}T00:00:00Z`);
        return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === str;
      }

      function daysBetween(startISO, endISO) {
        if (!isValidDateISO(startISO) || !isValidDateISO(endISO)) return 0;
        const s = new Date(`${startISO}T00:00:00Z`).getTime();
        const e = new Date(`${endISO}T00:00:00Z`).getTime();
        return Math.max(0, Math.round((e - s) / 86400000));
      }

      // Demo-only authenticated actor abstraction; production backend supplies verified user identity from session/JWT.
      const CURRENT_DEMO_USER = Object.freeze({ id: 'USR-001', name: 'Ananya Sharma' });

      const ALLOWED_TRANSITIONS = Object.freeze({
        escalate: new Set(['New', 'Assigned', 'Assessment', 'Planning', 'Active', 'Monitoring', 'On Hold']),
        hold: new Set(['New', 'Assigned', 'Assessment', 'Planning', 'Active', 'Monitoring', 'Escalated']),
        resume: new Set(['On Hold']),
        reopen: new Set(['Closed']),
        close: new Set(['New', 'Assigned', 'Assessment', 'Planning', 'Active', 'Monitoring', 'On Hold', 'Escalated'])
      });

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

      const CASEWORKERS = [
        'Meera Nair',
        'Raghav Joshi',
        'Kavita Rao',
        'Bikash Das',
        'Priya Deshmukh'
      ];

      const BENEFICIARY_DIRECTORY = [
        { id: 'BEN-1001', name: 'Sunita Devi', householdId: 'HH-501', location: 'Chamoli, UK', ageGroup: '18–35', householdSize: 4, head: 'Rameshwar Prasad', eligible: true },
        { id: 'BEN-1002', name: 'Aarav Bishnoi', householdId: 'HH-502', location: 'Barmer, RJ', ageGroup: 'Under 18', householdSize: 3, head: 'Kailash Bishnoi', eligible: true },
        { id: 'BEN-1003', name: 'Lakshmi Kumari', householdId: 'HH-503', location: 'Darbhanga, BR', ageGroup: '18–35', householdSize: 2, head: 'Lakshmi Kumari', eligible: true },
        { id: 'BEN-1004', name: 'Bhabani Gogoi', householdId: 'HH-504', location: 'Majuli, AS', ageGroup: '36–60', householdSize: 3, head: 'Bhabani Gogoi', eligible: true },
        { id: 'BEN-1007', name: 'Rameshwar Verma', householdId: 'HH-506', location: 'Chamoli, UK', ageGroup: '60+', householdSize: 2, head: 'Rameshwar Verma', eligible: true }
      ];

      function createDefaultState() {
        return {
          role: 'Super Admin',
          cases: [
            {
              id: 'CASE-201',
              benId: 'BEN-1001',
              benName: 'Sunita Devi',
              location: 'Chamoli, UK',
              category: 'Healthcare',
              title: 'Post-natal anaemia & maternal nutrition follow-up',
              priority: 'High',
              status: 'Active',
              caseworker: 'Meera Nair',
              supervisor: 'Ananya Sharma',
              dateOpened: todayISO(-14),
              lastActivity: todayISO(-1),
              nextFollowUp: todayISO(0),
              referralSource: 'ASHA Worker',
              problemStatement: 'Beneficiary presented with low haemoglobin (8.9 g/dL) and missed two antenatal check-ups due to mountain road disruption.',
              needs: 'Iron supplementation, clinic transport voucher, weekly nutritional check.',
              riskIndicators: 'Maternal health risk; remote terrain access barrier.',
              protectiveFactors: 'Supportive spouse (Rameshwar Prasad) and local SHG peer group.',
              documents: ['clinic_hb_report_nov.pdf', 'consent_ben1001.pdf'],
              publicNotes: 'Enrolled in weekly maternal nutrition check-ins and transport support.',
              internalNotes: 'Confidential: Coordinate with CHC Chamoli obstetric nurse on next blood panel.',
              assessments: [
                {
                  date: todayISO(-12),
                  assessor: 'Meera Nair',
                  problem: 'Moderate-to-severe post-natal anaemia',
                  needs: 'Iron-folic supplementation & clinic transport',
                  env: 'Ward 3 hillside dwelling, 9 km from CHC',
                  resources: 'ASHA home visits & CHC nutrition clinic',
                  risk: 'High',
                  protective: 'Family caregiver available',
                  immediate: 'Arrange CHC lab retest within 72 hours',
                  summary: 'Requires bi-weekly follow-up until Hb stabilizes above 11 g/dL.'
                }
              ],
              plans: [
                { id: 'PLN-01', objective: 'Stabilize haemoglobin above 11 g/dL', outcome: 'Complete 3 CHC follow-ups', intervention: 'Transport + Nutrition Pack', resources: 'CHC voucher, Iron kit', staff: 'Meera Nair', targetDate: todayISO(18), status: 'In Progress' }
              ],
              closureHistory: []
            },
            {
              id: 'CASE-202',
              benId: 'BEN-1002',
              benName: 'Aarav Bishnoi',
              location: 'Barmer, RJ',
              category: 'Protection and Safeguarding',
              title: 'School dropout risk & adolescent safeguarding check',
              priority: 'Critical',
              status: 'Escalated',
              caseworker: 'Raghav Joshi',
              supervisor: 'Vikram Kulkarni',
              dateOpened: todayISO(-10),
              lastActivity: todayISO(-2),
              nextFollowUp: todayISO(-1),
              referralSource: 'School Principal',
              problemStatement: 'Student absent for 18 consecutive school days; family reports seasonal migration pressure.',
              needs: 'Family counselling, learning continuity kit, safeguarding review.',
              riskIndicators: 'Child labour / migration dropout risk.',
              protectiveFactors: 'Strong academic interest; school headmaster engaged.',
              documents: ['school_attendance_alert.pdf'],
              publicNotes: 'Family counselling session scheduled with local cluster lead.',
              internalNotes: 'Safeguarding Confidential: Escalated to Safeguarding Officer for joint home visit.',
              assessments: [
                {
                  date: todayISO(-8),
                  assessor: 'Raghav Joshi',
                  problem: 'Prolonged school absence during seasonal work',
                  needs: 'Educational continuity & household livelihood linkage',
                  env: 'Dhanau cluster; drought-affected livelihood',
                  resources: 'Digital Learning Fellowship bridge classes',
                  risk: 'Critical',
                  protective: 'Grandparent supportive of schooling',
                  immediate: 'Supervisor home visit within 48 hours',
                  summary: 'Escalated for safeguarding oversight and bridge learning enrollment.'
                }
              ],
              plans: [
                { id: 'PLN-02', objective: 'Re-engage student in bridge learning', outcome: '90% attendance over 30 days', intervention: 'Home counselling + bridge tablet', resources: 'Learning kit', staff: 'Raghav Joshi', targetDate: todayISO(14), status: 'In Progress' }
              ],
              closureHistory: []
            },
            {
              id: 'CASE-203',
              benId: 'BEN-1003',
              benName: 'Lakshmi Kumari',
              location: 'Darbhanga, BR',
              category: 'Employment',
              title: 'Micro-enterprise tailoring setup & market linkage',
              priority: 'Moderate',
              status: 'Monitoring',
              caseworker: 'Kavita Rao',
              supervisor: 'Ananya Sharma',
              dateOpened: todayISO(-32),
              lastActivity: todayISO(-4),
              nextFollowUp: todayISO(5),
              referralSource: 'Women SHG Collective',
              problemStatement: 'Single-earner household seeking sustainable tailoring income after flood displacement.',
              needs: 'Equipment onboarding, cooperative market access.',
              riskIndicators: 'Low seasonal cashflow buffer.',
              protectiveFactors: 'Completed 6-week tailoring certification.',
              documents: ['shg_cert_ben1003.pdf'],
              publicNotes: 'Tailoring unit operational; monitoring monthly order volume.',
              internalNotes: 'On track for case closure next review cycle.',
              assessments: [
                {
                  date: todayISO(-28),
                  assessor: 'Kavita Rao',
                  problem: 'Post-flood income disruption',
                  needs: 'Livelihood stabilization',
                  env: 'Benipur cluster',
                  resources: 'Women Livelihood Collective',
                  risk: 'Low',
                  protective: 'SHG peer network',
                  immediate: 'Connect to Darbhanga cooperative buyer',
                  summary: 'Strong progress; transition to monitoring stage.'
                }
              ],
              plans: [
                { id: 'PLN-03', objective: 'Achieve steady monthly tailoring orders', outcome: 'Minimum 12 orders/month', intervention: 'Cooperative linkage', resources: 'Buyer directory', staff: 'Kavita Rao', targetDate: todayISO(10), status: 'Completed' }
              ],
              closureHistory: []
            },
            {
              id: 'CASE-204',
              benId: 'BEN-1004',
              benName: 'Bhabani Gogoi',
              location: 'Majuli, AS',
              category: 'Housing',
              title: 'Post-flood shelter repair & WASH safety assessment',
              priority: 'High',
              status: 'Assessment',
              caseworker: 'Bikash Das',
              supervisor: 'Rohan Mehta',
              dateOpened: todayISO(-5),
              lastActivity: todayISO(-3),
              nextFollowUp: todayISO(2),
              referralSource: 'Camp Coordinator',
              problemStatement: 'Riverbank erosion damaged household shelter roof and raised water contamination risk.',
              needs: 'Emergency tarpaulin, biosand filter, shelter elevation assessment.',
              riskIndicators: 'Waterborne illness & monsoon exposure.',
              protectiveFactors: 'Active community camp committee.',
              documents: ['camp_intake_hh504.pdf'],
              publicNotes: 'Initial shelter inspection underway.',
              internalNotes: 'Coordinate with WASH team for safe water testing.',
              assessments: [],
              plans: [],
              closureHistory: []
            },
            {
              id: 'CASE-205',
              benId: 'BEN-1007',
              benName: 'Rameshwar Verma',
              location: 'Chamoli, UK',
              category: 'Disability Support',
              title: 'Mobility aid & pension documentation support',
              priority: 'Low',
              status: 'Closed',
              caseworker: 'Priya Deshmukh',
              supervisor: 'Ananya Sharma',
              dateOpened: todayISO(-60),
              lastActivity: todayISO(-15),
              nextFollowUp: '',
              referralSource: 'Self-referral',
              problemStatement: 'Elderly beneficiary with mobility impairment needed walker and disability certificate renewal.',
              needs: 'Assistive device & district social welfare filing.',
              riskIndicators: 'Low.',
              protectiveFactors: 'Neighbour caregiver support.',
              documents: ['disability_cert_205.pdf'],
              publicNotes: 'Mobility aid delivered and pension approved.',
              internalNotes: 'Closed with supervisor sign-off.',
              assessments: [],
              plans: [],
              closureHistory: [
                {
                  closedDate: todayISO(-15),
                  closedBy: 'Ananya Sharma',
                  reason: 'Case objectives achieved',
                  objectives: 'Walker delivered and pension renewal approved',
                  outstanding: 'None',
                  feedback: 'Beneficiary expressed satisfaction with timely district office support.'
                }
              ]
            }
          ],
          interventions: [
            { id: 'INT-401', caseId: 'CASE-201', benName: 'Sunita Devi', category: 'Healthcare', desc: 'CHC Chamoli antenatal lab panel & iron supplementation', caseworker: 'Meera Nair', startDate: todayISO(-10), targetDate: todayISO(4), status: 'In Progress', outcome: 'First lab panel completed' },
            { id: 'INT-402', caseId: 'CASE-202', benName: 'Aarav Bishnoi', category: 'Protection and Safeguarding', desc: 'Joint safeguarding home visit & bridge learning placement', caseworker: 'Raghav Joshi', startDate: todayISO(-7), targetDate: todayISO(-1), status: 'Delayed', outcome: 'Pending family availability' },
            { id: 'INT-403', caseId: 'CASE-203', benName: 'Lakshmi Kumari', category: 'Employment', desc: 'Darbhanga SHG tailoring buyer linkage', caseworker: 'Kavita Rao', startDate: todayISO(-25), targetDate: todayISO(-5), status: 'Completed', outcome: '14 orders secured in first month' },
            { id: 'INT-404', caseId: 'CASE-204', benName: 'Bhabani Gogoi', category: 'Housing', desc: 'Emergency shelter tarpaulin & WASH safety kit', caseworker: 'Bikash Das', startDate: todayISO(-2), targetDate: todayISO(5), status: 'Assigned', outcome: 'Scheduled for camp delivery' }
          ],
          followUps: [
            { id: 'FUP-601', caseId: 'CASE-201', benName: 'Sunita Devi', caseworker: 'Meera Nair', scheduledDate: todayISO(0), method: 'Phone call', purpose: 'Confirm CHC iron supplement adherence', status: 'Pending', attempts: 0, outcome: '' },
            { id: 'FUP-602', caseId: 'CASE-202', benName: 'Aarav Bishnoi', caseworker: 'Raghav Joshi', scheduledDate: todayISO(-1), method: 'In-person visit', purpose: 'Safeguarding & school re-enrollment check', status: 'Pending', attempts: 1, outcome: '' },
            { id: 'FUP-603', caseId: 'CASE-203', benName: 'Lakshmi Kumari', caseworker: 'Kavita Rao', scheduledDate: todayISO(5), method: 'Community visit', purpose: 'Monthly tailoring order review', status: 'Pending', attempts: 0, outcome: '' },
            { id: 'FUP-604', caseId: 'CASE-205', benName: 'Rameshwar Verma', caseworker: 'Priya Deshmukh', scheduledDate: todayISO(-16), method: 'In-person visit', purpose: 'Confirm walker fit & pension receipt', status: 'Completed', attempts: 1, outcome: 'Confirmed comfortable use and first pension credited.' }
          ],
          risks: [
            { id: 'RSK-901', caseId: 'CASE-202', category: 'Child Safeguarding', level: 'Critical', concern: 'Prolonged school absence & seasonal migration risk', officer: 'Vikram Kulkarni', lastReviewed: todayISO(-2), nextReview: todayISO(1), escalationStatus: 'Escalated to Supervisor' },
            { id: 'RSK-902', caseId: 'CASE-201', category: 'Maternal Health', level: 'High', concern: 'Low haemoglobin with remote transport barrier', officer: 'Meera Nair', lastReviewed: todayISO(-3), nextReview: todayISO(3), escalationStatus: 'Monitoring' },
            { id: 'RSK-903', caseId: 'CASE-204', category: 'Shelter & WASH', level: 'Moderate', concern: 'Flood-damaged roofing & water safety', officer: 'Bikash Das', lastReviewed: todayISO(-3), nextReview: todayISO(4), escalationStatus: 'None' }
          ],
          auditLog: [
            { action: 'Escalated case to Safeguarding Supervisor', ref: 'CASE-202', actor: 'Raghav Joshi (Caseworker)', reason: '18 days unexplained school absence', timestamp: `${todayISO(-2)} 11:20`, category: 'Escalation' },
            { action: 'Recorded structured case assessment', ref: 'CASE-201', actor: 'Meera Nair (Caseworker)', reason: 'CHC lab referral & nutrition plan', timestamp: `${todayISO(-12)} 15:05`, category: 'Assessment' },
            { action: 'Closed case with supervisor sign-off', ref: 'CASE-205', actor: 'Ananya Sharma (Super Admin)', reason: 'Case objectives achieved', timestamp: `${todayISO(-15)} 16:40`, category: 'Closure' }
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
            if (parsed && Array.isArray(parsed.cases)) return parsed;
          }
        } catch (e) { /* ignore */ }
        return createDefaultState();
      }

      function saveState() {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch (e) { /* ignore */ }
      }

      let state = loadState();
      const RESTRICTED_ROLES = new Set(['Auditor', 'Read-only Viewer']);
      const SUPERVISOR_ROLES = new Set(['Super Admin', 'Casework Supervisor', 'Safeguarding Officer']);

      function isConfidentialMasked() {
        return RESTRICTED_ROLES.has(state.role);
      }

      function canViewConfidential() {
        return !isConfidentialMasked();
      }

      function canMutate() {
        return !RESTRICTED_ROLES.has(state.role);
      }

      function canSupervise() {
        return SUPERVISOR_ROLES.has(state.role);
      }

      function getCurrentActorLabel() {
        return `${CURRENT_DEMO_USER.name} (${state.role})`;
      }

      function guardMutation(actionLabel, requireSupervisor = false) {
        if (!canMutate()) {
          showToast(`Access restricted: ${state.role} cannot ${actionLabel}.`, 'error');
          return false;
        }
        if (requireSupervisor && !canSupervise()) {
          showToast(`Supervisor authorization required: ${state.role} cannot ${actionLabel}.`, 'error');
          return false;
        }
        return true;
      }

      function maskConfidential(val) {
        if (canViewConfidential()) return val || '—';
        return 'Restricted — Confidential safeguarding/internal note masked for current role.';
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

      function addAudit(action, ref, category = 'Casework', reason = '—') {
        state.auditLog.unshift({
          action,
          ref,
          actor: getCurrentActorLabel(),
          reason: reason || '—',
          timestamp: nowTimestamp(),
          category
        });
        if (state.auditLog.length > 50) state.auditLog.pop();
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

      function statusBadge(val) {
        const map = {
          'Active': 'bg-light-primary-container text-light-on-primary-container',
          'Closed': 'bg-light-secondary-container text-light-on-secondary-container',
          'Completed': 'bg-light-primary-container text-light-on-primary-container',
          'Monitoring': 'bg-light-primary-container text-light-on-primary-container',
          'New': 'bg-light-tertiary-container text-light-on-tertiary-container',
          'Assigned': 'bg-light-tertiary-container text-light-on-tertiary-container',
          'Assessment': 'bg-light-tertiary-container text-light-on-tertiary-container',
          'Planning': 'bg-light-tertiary-container text-light-on-tertiary-container',
          'Planned': 'bg-light-surface-container text-light-on-surface-variant',
          'In Progress': 'bg-light-primary-container text-light-on-primary-container',
          'Pending': 'bg-light-tertiary-container text-light-on-tertiary-container',
          'On Hold': 'bg-light-surface-container-high text-light-on-surface',
          'Delayed': 'bg-light-error-container text-light-on-error-container',
          'Escalated': 'bg-light-error-container text-light-on-error-container',
          'Critical': 'bg-light-error text-light-on-error',
          'High': 'bg-light-error-container text-light-on-error-container',
          'Moderate': 'bg-light-tertiary-container text-light-on-tertiary-container',
          'Low': 'bg-light-surface-container text-light-on-surface-variant',
          'Cancelled': 'bg-light-surface-container text-light-on-surface-variant'
        };
        const cls = map[val] || 'bg-light-surface-container text-light-on-surface';
        return `<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-label-sm font-label whitespace-nowrap ${cls}">${escapeHTML(val)}</span>`;
      }

      function categoryBadge(cat) {
        const cls = cat === 'Escalation' || cat === 'Risk'
          ? 'bg-light-error-container text-light-on-error-container'
          : (cat === 'Assessment' || cat === 'Closure'
            ? 'bg-light-primary-container text-light-on-primary-container'
            : 'bg-light-secondary-container text-light-on-secondary-container');
        return `<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-label-sm font-label whitespace-nowrap ${cls}">${escapeHTML(cat)}</span>`;
      }

      // Render KPIs & Notifications
      function renderKPIs() {
        const today = todayISO(0);
        const total = state.cases.length;
        const closed = state.cases.filter(c => c.status === 'Closed').length;
        const open = total - closed;
        const newlyAssigned = state.cases.filter(c => c.status === 'New' || c.status === 'Assigned').length;
        const underAssess = state.cases.filter(c => c.status === 'Assessment').length;
        const activeInt = state.interventions.filter(i => i.status === 'In Progress' || i.status === 'Assigned').length;
        const followUpsDue = state.followUps.filter(f => f.status !== 'Completed' && f.scheduledDate <= todayISO(3)).length;
        const overdueCases = state.cases.filter(c => c.status !== 'Closed' && c.nextFollowUp && c.nextFollowUp < today).length;

        document.getElementById('kpi-total-cases').textContent = total;
        document.getElementById('kpi-open-cases').textContent = open;
        document.getElementById('kpi-newly-assigned').textContent = newlyAssigned;
        document.getElementById('kpi-under-assessment').textContent = underAssess;
        document.getElementById('kpi-active-interventions').textContent = activeInt;
        document.getElementById('kpi-followups-due').textContent = followUpsDue;
        document.getElementById('kpi-overdue-cases').textContent = overdueCases;
        document.getElementById('kpi-closed-cases').textContent = closed;

        const alerts = [];
        state.cases.filter(c => c.status === 'Escalated').forEach(c => {
          alerts.push(`<div class="p-2 rounded-md bg-light-error-container/60"><p class="font-label text-label-sm">${escapeHTML(c.id)} · Escalated</p><p class="text-label-sm text-light-on-surface-variant">${escapeHTML(c.benName)} (${escapeHTML(c.category)})</p></div>`);
        });
        state.followUps.filter(f => f.status !== 'Completed' && f.scheduledDate < today).forEach(f => {
          alerts.push(`<div class="p-2 rounded-md bg-light-tertiary-container/60"><p class="font-label text-label-sm">${escapeHTML(f.id)} · Overdue Follow-up</p><p class="text-label-sm text-light-on-surface-variant">${escapeHTML(f.caseId)} · ${escapeHTML(f.benName)}</p></div>`);
        });
        document.getElementById('notif-badge').textContent = alerts.length;
        document.getElementById('notif-dropdown-list').innerHTML = alerts.length ? alerts.join('') : '<p class="text-body-sm text-light-on-surface-variant py-2">No overdue follow-ups or escalated alerts.</p>';

        try {
          document.getElementById('draft-indicator-pill').hidden = !localStorage.getItem(DRAFT_KEY);
        } catch (e) { /* ignore */ }
      }

      // Render Case Directory
      function getFilteredCases() {
        const q = (document.getElementById('dir-search-input').value || document.getElementById('header-search-input').value || '').trim().toLowerCase();
        const catF = document.getElementById('dir-category-filter').value;
        const prioF = document.getElementById('dir-priority-filter').value;
        const statusF = document.getElementById('dir-status-filter').value;
        const sortBy = document.getElementById('dir-sort-select').value;

        const prioOrder = { 'Critical': 4, 'High': 3, 'Moderate': 2, 'Low': 1 };
        const list = state.cases.filter(c => {
          if (catF !== 'ALL' && c.category !== catF) return false;
          if (prioF !== 'ALL' && c.priority !== prioF) return false;
          if (statusF !== 'ALL' && c.status !== statusF) return false;
          if (q) {
            const hay = `${c.id} ${c.benName} ${c.benId} ${c.title} ${c.category} ${c.caseworker}`.toLowerCase();
            if (!hay.includes(q)) return false;
          }
          return true;
        });

        list.sort((a, b) => {
          if (sortBy === 'followup-asc') return (a.nextFollowUp || '9999-99-99').localeCompare(b.nextFollowUp || '9999-99-99');
          if (sortBy === 'priority-desc') return (prioOrder[b.priority] || 0) - (prioOrder[a.priority] || 0);
          if (sortBy === 'id-asc') return a.id.localeCompare(b.id);
          return b.dateOpened.localeCompare(a.dateOpened);
        });
        return list;
      }

      function renderDirectory() {
        const list = getFilteredCases();
        const total = list.length;
        const totalPages = Math.max(1, Math.ceil(total / state.pageSize));
        state.currentPage = Math.max(1, Math.min(state.currentPage, totalPages));
        const startIdx = (state.currentPage - 1) * state.pageSize;
        const pageItems = list.slice(startIdx, startIdx + state.pageSize);
        const tbody = document.getElementById('case-directory-tbody');
        const emptyEl = document.getElementById('directory-empty-state');

        if (!total) {
          tbody.innerHTML = '';
          emptyEl.hidden = false;
        } else {
          emptyEl.hidden = true;
          tbody.innerHTML = pageItems.map(c => `
            <tr class="hover:bg-light-surface-container-low/60 transition-colors">
              <td class="py-3 px-3 font-mono text-label-sm text-light-primary font-semibold whitespace-nowrap">${escapeHTML(c.id)}</td>
              <td class="py-3 px-3">
                <p class="font-label text-label-md text-light-on-surface">${escapeHTML(c.benName)}</p>
                <p class="font-mono text-label-sm text-light-on-surface-variant">${escapeHTML(c.benId)} · ${escapeHTML(c.location)}</p>
              </td>
              <td class="py-3 px-3 text-light-on-surface">${escapeHTML(c.category)}</td>
              <td class="py-3 px-3">${statusBadge(c.priority)}</td>
              <td class="py-3 px-3 text-light-on-surface">${escapeHTML(c.caseworker)}</td>
              <td class="py-3 px-3 font-mono text-label-sm tabular-nums whitespace-nowrap">${escapeHTML(c.dateOpened)}</td>
              <td class="py-3 px-3 font-mono text-label-sm tabular-nums whitespace-nowrap">${escapeHTML(c.lastActivity)}</td>
              <td class="py-3 px-3 font-mono text-label-sm tabular-nums whitespace-nowrap">${escapeHTML(c.nextFollowUp || '—')}</td>
              <td class="py-3 px-3">${statusBadge(c.status)}</td>
              <td class="py-3 px-3 text-right whitespace-nowrap">
                <div class="inline-flex items-center gap-1">
                  <button type="button" data-case-action="view" data-id="${escapeHTML(c.id)}" class="px-2.5 py-1 rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-sm hover:opacity-90">View</button>
                  <button type="button" data-case-action="edit" data-id="${escapeHTML(c.id)}" class="px-2 py-1 rounded-md border border-light-outline-variant font-label text-label-sm hover:bg-light-surface-container">Edit</button>
                  <button type="button" data-case-action="assign" data-id="${escapeHTML(c.id)}" class="px-2 py-1 rounded-md border border-light-outline-variant font-label text-label-sm hover:bg-light-surface-container">Assign</button>
                </div>
              </td>
            </tr>
          `).join('');
        }

        const from = total ? startIdx + 1 : 0;
        const to = Math.min(startIdx + state.pageSize, total);
        document.getElementById('dir-pagination-info').textContent = `Showing ${from}–${to} of ${total} cases`;
        document.getElementById('dir-page-label').textContent = `Page ${state.currentPage} of ${totalPages}`;
        document.getElementById('dir-prev-btn').disabled = state.currentPage <= 1;
        document.getElementById('dir-next-btn').disabled = state.currentPage >= totalPages;
      }

      // Render Interventions
      function renderInterventions() {
        const filter = document.getElementById('intervention-status-filter').value;
        const rows = state.interventions.filter(i => filter === 'ALL' || i.status === filter);
        document.getElementById('interventions-list').innerHTML = rows.length ? rows.map(i => `
          <article class="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div class="space-y-1">
              <div class="flex flex-wrap items-center gap-2">
                <span class="font-mono text-label-sm text-light-primary font-semibold">${escapeHTML(i.id)}</span>
                <span class="font-label text-label-md text-light-on-surface">${escapeHTML(i.caseId)} · ${escapeHTML(i.benName)}</span>
                ${statusBadge(i.status)}
              </div>
              <p class="text-body-sm text-light-on-surface">${escapeHTML(i.desc)}</p>
              <p class="text-label-sm text-light-on-surface-variant">${escapeHTML(i.category)} · Staff: ${escapeHTML(i.caseworker)} · Target: <span class="font-mono tabular-nums">${escapeHTML(i.targetDate)}</span></p>
              ${i.outcome ? `<p class="text-label-sm text-light-primary">Outcome: ${escapeHTML(i.outcome)}</p>` : ''}
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
              <select data-int-status="${escapeHTML(i.id)}" aria-label="Update status for ${escapeHTML(i.id)}" class="rounded-md border-light-outline-variant bg-light-surface-container-lowest text-label-sm py-1">
                ${['Planned', 'Assigned', 'In Progress', 'Completed', 'Delayed', 'Cancelled'].map(s => `<option value="${s}" ${i.status === s ? 'selected' : ''}>${s}</option>`).join('')}
              </select>
            </div>
          </article>
        `).join('') : '<p class="text-body-sm text-light-on-surface-variant py-4 text-center">No interventions match this status filter.</p>';
      }

      // Render Follow-ups
      function renderFollowUps() {
        const bucket = document.getElementById('followup-bucket-filter').value;
        const today = todayISO(0);
        const rows = state.followUps.filter(f => {
          if (bucket === 'Today') return f.status !== 'Completed' && f.scheduledDate === today;
          if (bucket === 'Upcoming') return f.status !== 'Completed' && f.scheduledDate > today;
          if (bucket === 'Overdue') return f.status !== 'Completed' && f.scheduledDate < today;
          if (bucket === 'Completed') return f.status === 'Completed';
          return true;
        });

        document.getElementById('followups-list').innerHTML = rows.length ? rows.map(f => {
          const isOverdue = f.status !== 'Completed' && f.scheduledDate < today;
          return `
            <article class="rounded-lg bg-light-surface-container-low border ${isOverdue ? 'border-light-error/50' : 'border-light-outline-variant'} p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div class="space-y-1">
                <div class="flex flex-wrap items-center gap-2">
                  <span class="font-mono text-label-sm text-light-primary font-semibold">${escapeHTML(f.id)}</span>
                  <span class="font-label text-label-md text-light-on-surface">${escapeHTML(f.caseId)} · ${escapeHTML(f.benName)}</span>
                  ${statusBadge(isOverdue ? 'Delayed' : f.status)}
                </div>
                <p class="text-body-sm text-light-on-surface">${escapeHTML(f.purpose)}</p>
                <p class="text-label-sm text-light-on-surface-variant">${escapeHTML(f.method)} · ${escapeHTML(f.caseworker)} · Scheduled: <span class="font-mono tabular-nums">${escapeHTML(f.scheduledDate)}</span></p>
                ${f.outcome ? `<p class="text-label-sm text-light-primary">Outcome: ${escapeHTML(f.outcome)}</p>` : ''}
              </div>
              ${f.status !== 'Completed' ? `<button type="button" data-fup-complete="${escapeHTML(f.id)}" class="px-3 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm shrink-0">Record Outcome</button>` : ''}
            </article>
          `;
        }).join('') : '<p class="text-body-sm text-light-on-surface-variant py-4 text-center">No follow-ups match this filter.</p>';
      }

      // Render Caseworker Workload
      function renderWorkload() {
        const today = todayISO(0);
        document.getElementById('workload-tbody').innerHTML = CASEWORKERS.map(cw => {
          const assigned = state.cases.filter(c => c.caseworker === cw && c.status !== 'Closed');
          const active = assigned.filter(c => c.status === 'Active' || c.status === 'Monitoring' || c.status === 'Escalated').length;
          const pendingAssess = assigned.filter(c => c.status === 'Assessment' || c.status === 'New').length;
          const fupDue = state.followUps.filter(f => f.caseworker === cw && f.status !== 'Completed').length;
          const overdue = assigned.filter(c => c.nextFollowUp && c.nextFollowUp < today).length;
          const loadLabel = assigned.length >= 3 ? 'High' : (assigned.length === 0 ? 'Low' : 'Moderate');
          return `
            <tr class="hover:bg-light-surface-container-low/60">
              <td class="py-2.5 px-3 font-label text-label-md text-light-on-surface">${escapeHTML(cw)}</td>
              <td class="py-2.5 px-3 font-mono tabular-nums">${assigned.length}</td>
              <td class="py-2.5 px-3 font-mono tabular-nums">${active}</td>
              <td class="py-2.5 px-3 font-mono tabular-nums">${pendingAssess}</td>
              <td class="py-2.5 px-3 font-mono tabular-nums">${fupDue}</td>
              <td class="py-2.5 px-3 font-mono tabular-nums ${overdue ? 'text-light-error font-semibold' : ''}">${overdue}</td>
              <td class="py-2.5 px-3">${statusBadge(loadLabel)}</td>
            </tr>
          `;
        }).join('');
      }

      // Render Risk & Escalation
      function renderRisks() {
        const filter = document.getElementById('risk-level-filter').value;
        const safeRisks = (Array.isArray(state.risks) ? state.risks : []).filter(r => r && r.caseId);
        const rows = safeRisks.filter(r => filter === 'ALL' || r.level === filter);
        document.getElementById('risk-list').innerHTML = rows.length ? rows.map(r => {
          const level = r.level || 'Moderate';
          const concern = r.concern || 'No concern summary recorded.';
          const officer = r.officer || 'Unassigned';
          const lastRev = r.lastReviewed || '—';
          const nextRev = r.nextReview || '—';
          const escStatus = r.escalationStatus || 'None';
          return `
          <article class="rounded-lg bg-light-surface-container-low border ${level === 'Critical' ? 'border-light-error/50' : 'border-light-outline-variant'} p-3.5 flex flex-col gap-2">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex items-center gap-2">
                <span class="font-mono text-label-sm text-light-primary font-semibold">${escapeHTML(r.caseId)}</span>
                <span class="font-label text-label-md">${escapeHTML(r.category || 'General')}</span>
                ${statusBadge(level)}
              </div>
              <button type="button" data-risk-update="${escapeHTML(r.caseId)}" class="px-2.5 py-1 rounded-md border border-light-outline-variant font-label text-label-sm hover:bg-light-surface-container">Update Risk</button>
            </div>
            <p class="text-body-sm text-light-on-surface">${escapeHTML(canViewConfidential() ? concern : 'Risk details restricted for current role.')}</p>
            <p class="text-label-sm text-light-on-surface-variant">Officer: ${escapeHTML(officer)} · Last Review: <span class="font-mono tabular-nums">${escapeHTML(lastRev)}</span> · Next: <span class="font-mono tabular-nums">${escapeHTML(nextRev)}</span> · Escalation: <strong>${escapeHTML(escStatus)}</strong></p>
          </article>
        `;
        }).join('') : '<p class="text-body-sm text-light-on-surface-variant py-4 text-center">No risk records match this level.</p>';
      }

      // Render Reports & Analytics
      function renderAnalytics() {
        const daysStr = document.getElementById('analytics-range-filter').value;
        const cutoff = daysStr === 'ALL' ? null : todayISO(-Number(daysStr));
        const today = todayISO(0);

        const list = state.cases.filter(c => !cutoff || (c.dateOpened && c.dateOpened >= cutoff));
        const total = list.length;
        const closedCount = list.filter(c => c.status === 'Closed').length;
        const closureRate = total ? Math.round((closedCount / total) * 100) : 0;

        const filteredInts = state.interventions.filter(i => !cutoff || (i.startDate && i.startDate >= cutoff));
        const totalInts = filteredInts.length;
        const compInts = filteredInts.filter(i => i.status === 'Completed').length;
        const intRate = totalInts ? Math.round((compInts / totalInts) * 100) : 0;

        const filteredFups = state.followUps.filter(f => !cutoff || (f.scheduledDate && f.scheduledDate >= cutoff));
        const totalFups = filteredFups.length;
        const compFups = filteredFups.filter(f => f.status === 'Completed').length;
        const fupRate = totalFups ? Math.round((compFups / totalFups) * 100) : 0;

        const overdueCount = list.filter(c => c.status !== 'Closed' && c.nextFollowUp && c.nextFollowUp < today).length;
        const openDurationDays = list.map(c => {
          const endD = (c.status === 'Closed' && Array.isArray(c.closureHistory) && c.closureHistory[0]?.closedDate) ? c.closureHistory[0].closedDate : today;
          return daysBetween(c.dateOpened, endD);
        });
        const avgDaysOpen = openDurationDays.length ? Math.round(openDurationDays.reduce((a, b) => a + b, 0) / openDurationDays.length) : 0;

        document.getElementById('analytics-kpis-row').innerHTML = `
          <div class="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-4">
            <p class="text-label-sm text-light-on-surface-variant">Case Closure Rate</p>
            <p class="font-headline text-headline-md text-light-primary tabular-nums">${total ? `${closureRate}%` : '—'} <span class="text-label-sm font-body text-light-on-surface-variant">${total ? `(${closedCount}/${total})` : 'No cases in range'}</span></p>
          </div>
          <div class="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-4">
            <p class="text-label-sm text-light-on-surface-variant">Intervention Completion</p>
            <p class="font-headline text-headline-md text-light-primary tabular-nums">${totalInts ? `${intRate}%` : '—'} <span class="text-label-sm font-body text-light-on-surface-variant">${totalInts ? `(${compInts}/${totalInts})` : 'No interventions in range'}</span></p>
          </div>
          <div class="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-4">
            <p class="text-label-sm text-light-on-surface-variant">Follow-up Completion</p>
            <p class="font-headline text-headline-md text-light-primary tabular-nums">${totalFups ? `${fupRate}%` : '—'} <span class="text-label-sm font-body text-light-on-surface-variant">${totalFups ? `(${compFups}/${totalFups})` : 'No follow-ups in range'}</span></p>
          </div>
          <div class="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-4">
            <p class="text-label-sm text-light-on-surface-variant">Overdue Active Cases</p>
            <p class="font-headline text-headline-md text-light-error tabular-nums">${overdueCount} <span class="text-label-sm font-body text-light-on-surface-variant">${total ? `(Avg ${avgDaysOpen} days open)` : '(No data)'}</span></p>
          </div>
        `;

        const countBy = (arr, keyFn) => {
          const map = {};
          arr.forEach(item => {
            const k = keyFn(item);
            map[k] = (map[k] || 0) + 1;
          });
          return Object.entries(map);
        };

        const renderDistCard = (title, entries) => `
          <div class="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-4 flex flex-col gap-2.5">
            <h3 class="font-label text-label-lg text-light-on-surface">${escapeHTML(title)}</h3>
            <div class="space-y-1.5 text-label-sm">
              ${entries.length ? entries.map(([k, v]) => `
                <div class="flex justify-between gap-2"><span class="truncate">${escapeHTML(k)}</span><span class="font-mono tabular-nums text-light-primary font-semibold">${v}</span></div>
              `).join('') : '<p class="text-body-sm text-light-on-surface-variant py-2">No cases in selected timeframe.</p>'}
            </div>
          </div>
        `;

        document.getElementById('analytics-charts-grid').innerHTML =
          renderDistCard('Cases by Status', countBy(list, c => c.status)) +
          renderDistCard('Cases by Category', countBy(list, c => c.category)) +
          renderDistCard('Cases by Priority', countBy(list, c => c.priority)) +
          renderDistCard('Cases by Location', countBy(list, c => c.location));
      }

      // Render Audit Log
      function renderAuditLog() {
        const logs = Array.isArray(state.auditLog) ? state.auditLog : [];
        document.getElementById('audit-count-pill').textContent = `${logs.length} events`;
        document.getElementById('audit-tbody').innerHTML = logs.length ? logs.slice(0, 15).map(a => `
          <tr class="hover:bg-light-surface-container-low/60">
            <td class="py-2.5 px-3 text-light-on-surface">${escapeHTML(a.action)}</td>
            <td class="py-2.5 px-3 font-mono text-label-sm text-light-primary whitespace-nowrap">${escapeHTML(a.ref)}</td>
            <td class="py-2.5 px-3 font-label text-label-md text-light-on-surface">${escapeHTML(a.actor)}</td>
            <td class="py-2.5 px-3 text-light-on-surface-variant">${escapeHTML(a.reason)}</td>
            <td class="py-2.5 px-3 font-mono text-label-sm text-light-on-surface-variant tabular-nums whitespace-nowrap">${escapeHTML(a.timestamp)}</td>
            <td class="py-2.5 px-3">${categoryBadge(a.category)}</td>
          </tr>
        `).join('') : `<tr><td colspan="6" class="py-6 text-center text-body-sm text-light-on-surface-variant">No audit events recorded yet.</td></tr>`;
      }

      function renderRoleUI() {
        document.getElementById('demo-role-select').value = state.role;
        document.getElementById('sidebar-role-label').textContent = `${state.role} · Demo`;
        document.getElementById('hero-role-pill').textContent = `Demo Role: ${state.role}`;
        document.getElementById('hero-confidentiality-pill').textContent = canViewConfidential() ? 'Confidential Access: Full' : 'Confidential Access: Masked';
        document.getElementById('role-notice-banner').hidden = canViewConfidential();
      }

      function renderAll() {
        renderRoleUI();
        renderKPIs();
        renderDirectory();
        renderInterventions();
        renderFollowUps();
        renderWorkload();
        renderRisks();
        renderAnalytics();
        renderAuditLog();
      }

      // ==================== CREATE CASE WIZARD ====================
      let ccStep = 1;
      function setCreateCaseStep(step) {
        ccStep = step;
        const labels = ['', 'Beneficiary Selection', 'Case Information', 'Initial Assessment', 'Assignment', 'Review & Consent'];
        document.getElementById('cc-step-label').textContent = `Step ${step} of 5 · ${labels[step]}`;
        for (let i = 1; i <= 5; i++) {
          document.getElementById(`cc-step-${i}`).hidden = i !== step;
          const ind = document.querySelector(`[data-cc-ind="${i}"]`);
          ind.className = i === step
            ? 'py-1.5 rounded-md bg-light-primary text-light-on-primary font-label'
            : (i < step ? 'py-1.5 rounded-md bg-light-primary-container text-light-on-primary-container font-label' : 'py-1.5 rounded-md bg-light-surface-container text-light-on-surface-variant');
        }
        document.getElementById('cc-prev-btn').hidden = step === 1;
        document.getElementById('cc-next-btn').hidden = step === 5;
        document.getElementById('cc-submit-btn').hidden = step !== 5;
        document.getElementById('cc-error').hidden = true;

        if (step === 5) {
          const ben = BENEFICIARY_DIRECTORY.find(b => b.id === document.getElementById('cc-ben-id').value);
          document.getElementById('cc-review-summary').innerHTML = `
            <p><strong>Beneficiary:</strong> ${escapeHTML(ben ? `${ben.name} (${ben.id})` : '—')}</p>
            <p><strong>Category / Priority:</strong> ${escapeHTML(document.getElementById('cc-category').value)} · ${escapeHTML(document.getElementById('cc-priority').value)}</p>
            <p class="sm:col-span-2"><strong>Case Title:</strong> ${escapeHTML(document.getElementById('cc-title').value)}</p>
            <p><strong>Caseworker:</strong> ${escapeHTML(document.getElementById('cc-caseworker').value)}</p>
            <p><strong>Supervisor:</strong> ${escapeHTML(document.getElementById('cc-supervisor').value)}</p>
            <p><strong>Initial Follow-up:</strong> ${escapeHTML(document.getElementById('cc-followup-date').value)}</p>
            <p><strong>Urgency:</strong> ${escapeHTML(document.getElementById('cc-urgency').value)}</p>
          `;
        }
      }

      function updateBeneficiaryPreview() {
        const benId = document.getElementById('cc-ben-id').value;
        const ben = BENEFICIARY_DIRECTORY.find(b => b.id === benId);
        const preview = document.getElementById('cc-ben-preview');
        const warn = document.getElementById('cc-active-case-warning');
        if (!ben) {
          preview.innerHTML = '<p class="text-light-on-surface-variant">Select a beneficiary to view household context.</p>';
          warn.hidden = true;
          return;
        }
        preview.innerHTML = `
          <p><strong>Beneficiary:</strong> ${escapeHTML(ben.name)} (<span class="font-mono">${escapeHTML(ben.id)}</span>) · ${escapeHTML(ben.ageGroup)}</p>
          <p><strong>Household:</strong> <span class="font-mono">${escapeHTML(ben.householdId)}</span> · Head: ${escapeHTML(ben.head)} (${ben.householdSize} members) · ${escapeHTML(ben.location)}</p>
        `;
        const activeCases = state.cases.filter(c => c.benId === ben.id && c.status !== 'Closed');
        if (activeCases.length) {
          warn.innerHTML = `<strong>Existing Active Case Alert:</strong> ${escapeHTML(ben.name)} already has ${activeCases.length} open case(s): ${activeCases.map(c => `<span class="font-mono">${escapeHTML(c.id)}</span> (${escapeHTML(c.category)})`).join(', ')}.`;
          warn.hidden = false;
        } else {
          warn.hidden = true;
        }
      }

      function populateBeneficiaryOptions(filterText = '') {
        const q = filterText.trim().toLowerCase();
        const filtered = BENEFICIARY_DIRECTORY.filter(b => !q || `${b.id} ${b.name} ${b.location}`.toLowerCase().includes(q));
        document.getElementById('cc-ben-id').innerHTML = filtered.length
          ? filtered.map(b => `<option value="${escapeHTML(b.id)}">${escapeHTML(b.id)} — ${escapeHTML(b.name)} (${escapeHTML(b.location)})</option>`).join('')
          : '<option value="">No matching beneficiaries found</option>';
        updateBeneficiaryPreview();
      }

      function openCreateCaseModal() {
        if (!guardMutation('create new cases')) return;
        populateBeneficiaryOptions('');
        document.getElementById('cc-caseworker').innerHTML = CASEWORKERS.map(cw => `<option value="${escapeHTML(cw)}">${escapeHTML(cw)}</option>`).join('');
        document.getElementById('cc-reported-date').value = todayISO(0);
        document.getElementById('cc-followup-date').value = todayISO(3);
        try {
          const draft = localStorage.getItem(DRAFT_KEY);
          if (draft) {
            const d = JSON.parse(draft);
            if (d.title) document.getElementById('cc-title').value = d.title;
            if (d.category) document.getElementById('cc-category').value = d.category;
            if (d.priority) document.getElementById('cc-priority').value = d.priority;
          }
        } catch (e) { /* ignore */ }
        setCreateCaseStep(1);
        openModal('modal-create-case');
      }

      document.getElementById('cc-ben-search').addEventListener('input', (e) => populateBeneficiaryOptions(e.target.value));
      document.getElementById('cc-ben-id').addEventListener('change', updateBeneficiaryPreview);

      function validateCreateCaseStep(step) {
        if (step === 1) {
          const ben = BENEFICIARY_DIRECTORY.find(b => b.id === document.getElementById('cc-ben-id').value);
          if (!ben || ben.eligible === false) return 'Please select an existing eligible beneficiary.';
        }
        if (step === 2) {
          if (!document.getElementById('cc-title').value.trim() || !document.getElementById('cc-description').value.trim() || !isValidDateISO(document.getElementById('cc-reported-date').value) || !document.getElementById('cc-referral').value.trim()) {
            return 'Please complete case title, description, valid date reported, and referral source.';
          }
        }
        if (step === 3) {
          if (!document.getElementById('cc-observations').value.trim() || !document.getElementById('cc-immediate-needs').value.trim()) {
            return 'Please provide initial observations and immediate support requirements.';
          }
        }
        if (step === 4) {
          if (!document.getElementById('cc-caseworker').value || !isValidDateISO(document.getElementById('cc-followup-date').value)) {
            return 'Please assign a caseworker and valid initial follow-up date.';
          }
        }
        return null;
      }

      document.getElementById('cc-next-btn').addEventListener('click', () => {
        const err = document.getElementById('cc-error');
        err.hidden = true;
        const msg = validateCreateCaseStep(ccStep);
        if (msg) {
          err.textContent = msg;
          err.hidden = false;
          return;
        }
        setCreateCaseStep(Math.min(5, ccStep + 1));
      });

      document.getElementById('cc-prev-btn').addEventListener('click', () => setCreateCaseStep(Math.max(1, ccStep - 1)));

      document.getElementById('cc-save-draft-btn').addEventListener('click', () => {
        const err = document.getElementById('cc-error');
        err.hidden = true;
        try {
          // Only store non-sensitive metadata in browser localStorage; confidential narratives are excluded.
          localStorage.setItem(DRAFT_KEY, JSON.stringify({
            title: document.getElementById('cc-title').value,
            category: document.getElementById('cc-category').value,
            priority: document.getElementById('cc-priority').value
          }));
          renderKPIs();
          showToast('Non-sensitive draft metadata saved (confidential narratives excluded).');
        } catch (e) {
          err.textContent = 'Unable to save case draft: browser storage unavailable.';
          err.hidden = false;
          showToast('Failed to save draft.', 'error');
        }
      });

      document.getElementById('form-create-case').addEventListener('submit', (e) => {
        e.preventDefault();
        if (!guardMutation('create new cases')) return;
        const err = document.getElementById('cc-error');
        err.hidden = true;
        for (let s = 1; s <= 4; s++) {
          const m = validateCreateCaseStep(s);
          if (m) {
            err.textContent = `Step ${s}: ${m}`;
            err.hidden = false;
            return;
          }
        }
        if (!document.getElementById('cc-consent').checked) {
          err.textContent = 'Beneficiary consent acknowledgment is required before creating the case.';
          err.hidden = false;
          return;
        }

        const docRefRaw = document.getElementById('cc-doc-ref').value.trim();
        if (docRefRaw && !/^[a-zA-Z0-9._-]+\.(pdf|jpg|jpeg|png|docx)$/i.test(docRefRaw)) {
          err.textContent = 'Supporting document reference must be a valid filename (.pdf, .jpg, .png, or .docx).';
          err.hidden = false;
          return;
        }

        const ben = BENEFICIARY_DIRECTORY.find(b => b.id === document.getElementById('cc-ben-id').value);
        if (!ben || ben.eligible === false) {
          err.textContent = 'Selected beneficiary is no longer available or eligible.';
          err.hidden = false;
          return;
        }

        const finalizeCreateCase = () => {
          const newCaseId = nextId('CASE', state.cases, 200);
          const fupDate = document.getElementById('cc-followup-date').value;
          const cw = document.getElementById('cc-caseworker').value;
          const cat = document.getElementById('cc-category').value;
          const consentMethod = document.getElementById('cc-consent-method').value;
          const consentTs = nowTimestamp();
          const consentActor = getCurrentActorLabel();

          state.cases.unshift({
            id: newCaseId,
            benId: ben.id,
            benName: ben.name,
            location: ben.location,
            category: cat,
            title: document.getElementById('cc-title').value.trim(),
            priority: document.getElementById('cc-priority').value,
            status: 'Assigned',
            caseworker: cw,
            supervisor: document.getElementById('cc-supervisor').value,
            dateOpened: document.getElementById('cc-reported-date').value,
            lastActivity: todayISO(0),
            nextFollowUp: fupDate,
            referralSource: document.getElementById('cc-referral').value.trim(),
            problemStatement: document.getElementById('cc-description').value.trim(),
            needs: document.getElementById('cc-immediate-needs').value.trim(),
            riskIndicators: document.getElementById('cc-risk-indicators').value.trim() || 'Initial check pending',
            protectiveFactors: document.getElementById('cc-strengths').value.trim() || 'Community support',
            documents: docRefRaw ? [docRefRaw] : [],
            consent: { granted: true, timestamp: consentTs, method: consentMethod, actor: consentActor },
            publicNotes: 'Case opened and assigned for initial follow-up.',
            internalNotes: document.getElementById('cc-observations').value.trim(),
            assessments: [],
            plans: [],
            closureHistory: []
          });

          const fupId = nextId('FUP', state.followUps, 600);
          state.followUps.unshift({
            id: fupId,
            caseId: newCaseId,
            benName: ben.name,
            caseworker: cw,
            scheduledDate: fupDate,
            method: 'In-person visit',
            purpose: 'Initial intake & assessment follow-up',
            status: 'Pending',
            attempts: 0,
            outcome: ''
          });

          try { localStorage.removeItem(DRAFT_KEY); } catch (e2) { /* ignore */ }
          addAudit(`Created new ${cat} case`, newCaseId, 'Casework', `Assigned to ${cw}; Consent: ${consentMethod} (${consentTs})`);
          saveState();
          renderAll();
          closeModal('modal-create-case');
          e.target.reset();
          showToast(`Case ${newCaseId} created.`);
        };

        const existingActive = state.cases.filter(c => c.benId === ben.id && c.status !== 'Closed');
        if (existingActive.length) {
          requestConfirm(
            'Confirm Multiple Active Cases',
            `${ben.name} already has ${existingActive.length} active case(s) (${existingActive.map(x => x.id).join(', ')}). Confirm creating an additional active case?`,
            finalizeCreateCase
          );
          return;
        }
        finalizeCreateCase();
      });

      // ==================== CASE DETAIL WORKSPACE ====================
      function openViewCaseModal(caseId) {
        const c = state.cases.find(x => x.id === caseId);
        if (!c) return;
        const ints = state.interventions.filter(i => i.caseId === c.id);
        const fups = state.followUps.filter(f => f.caseId === c.id);
        const plans = Array.isArray(c.plans) ? c.plans : [];
        const assessments = Array.isArray(c.assessments) ? c.assessments : [];
        const docs = Array.isArray(c.documents) ? c.documents : [];
        const closures = Array.isArray(c.closureHistory) ? c.closureHistory : [];

        document.getElementById('vc-subtitle').textContent = `${c.id} · ${c.benName} (${c.benId}) · ${c.location}`;
        document.getElementById('view-case-body').innerHTML = `
          <div class="grid grid-cols-1 sm:grid-cols-4 gap-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant p-3.5">
            <div><p class="text-label-sm text-light-on-surface-variant">Category</p><p class="font-label text-label-md">${escapeHTML(c.category)}</p></div>
            <div><p class="text-label-sm text-light-on-surface-variant">Priority &amp; Status</p><div class="flex flex-wrap gap-1 mt-0.5">${statusBadge(c.priority)} ${statusBadge(c.status)}</div></div>
            <div><p class="text-label-sm text-light-on-surface-variant">Caseworker</p><p class="font-label text-label-md">${escapeHTML(c.caseworker)}</p></div>
            <div><p class="text-label-sm text-light-on-surface-variant">Supervisor</p><p class="font-label text-label-md">${escapeHTML(c.supervisor)}</p></div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="rounded-lg border border-light-outline-variant p-3.5 space-y-2">
              <h4 class="font-label text-label-lg text-light-on-surface">Case Information</h4>
              <p><strong>Title:</strong> ${escapeHTML(c.title)}</p>
              <p><strong>Problem Statement:</strong> ${escapeHTML(c.problemStatement)}</p>
              <p><strong>Identified Needs:</strong> ${escapeHTML(c.needs)}</p>
              <p><strong>Risk Indicators:</strong> ${escapeHTML(c.riskIndicators)}</p>
              <p><strong>Protective Factors:</strong> ${escapeHTML(c.protectiveFactors)}</p>
              <p><strong>Attached Documents:</strong> ${docs.length ? docs.map(d => `<span class="font-mono text-label-sm">${escapeHTML(d)}</span>`).join(', ') : 'None attached'}</p>
              <p><strong>Beneficiary-Visible Summary:</strong> ${escapeHTML(c.publicNotes)}</p>
              <div class="p-2.5 rounded-md bg-light-tertiary-container/40 border border-light-outline-variant">
                <p class="text-label-sm font-label text-light-on-tertiary-container">Confidential Internal / Safeguarding Notes ${canViewConfidential() ? '' : '(Restricted)'}</p>
                <p class="text-body-sm">${escapeHTML(maskConfidential(c.internalNotes))}</p>
              </div>
            </div>

            <div class="rounded-lg border border-light-outline-variant p-3.5 space-y-2">
              <h4 class="font-label text-label-lg text-light-on-surface">Progress &amp; Plan Tracker</h4>
              <p><strong>Active Interventions:</strong> ${ints.length} (${ints.filter(i => i.status === 'Completed').length} completed)</p>
              <p><strong>Follow-ups Logged:</strong> ${fups.length} (${fups.filter(f => f.status === 'Completed').length} completed)</p>
              <div class="space-y-2 pt-1">
                <p class="font-label text-label-sm text-light-on-surface-variant">Case Plan Objectives (${plans.length})</p>
                ${plans.length ? plans.map(p => `
                  <div class="p-2 rounded-md bg-light-surface-container-low border border-light-outline-variant">
                    <div class="flex justify-between gap-2"><span class="font-label text-label-sm">${escapeHTML(p.objective)}</span>${statusBadge(p.status)}</div>
                    <p class="text-label-sm text-light-on-surface-variant">${escapeHTML(p.intervention)} · Target: ${escapeHTML(p.targetDate)} · ${escapeHTML(p.staff)}</p>
                  </div>
                `).join('') : '<p class="text-label-sm text-light-on-surface-variant">No case plan objectives recorded yet.</p>'}
              </div>
            </div>
          </div>

          <div class="rounded-lg border border-light-outline-variant p-3.5 space-y-2">
            <h4 class="font-label text-label-lg text-light-on-surface">Assessment History (${assessments.length})</h4>
            ${assessments.length ? assessments.map(a => `
              <div class="p-2.5 rounded-md bg-light-surface-container-low border border-light-outline-variant">
                <div class="flex justify-between"><span class="font-label text-label-sm">${escapeHTML(a.date)} · Assessor: ${escapeHTML(a.assessor)}</span>${statusBadge(a.risk)}</div>
                <p class="text-body-sm mt-1">${escapeHTML(a.summary)}</p>
              </div>
            `).join('') : '<p class="text-label-sm text-light-on-surface-variant">No structured assessments recorded yet.</p>'}
          </div>
          ${closures.length ? `
            <div class="rounded-lg border border-light-outline-variant p-3.5 space-y-2">
              <h4 class="font-label text-label-lg text-light-on-surface">Closure History (${closures.length})</h4>
              ${closures.map(cl => `
                <div class="p-2.5 rounded-md bg-light-surface-container-low border border-light-outline-variant text-label-sm">
                  <p><strong>${escapeHTML(cl.closedDate)}</strong> · Closed by ${escapeHTML(cl.closedBy)} · Reason: ${escapeHTML(cl.reason)}</p>
                  <p class="text-light-on-surface-variant">Objectives: ${escapeHTML(cl.objectives)} · Outstanding: ${escapeHTML(cl.outstanding)}</p>
                </div>
              `).join('')}
            </div>
          ` : ''}
        `;

        const isClosed = c.status === 'Closed';
        const isHold = c.status === 'On Hold';
        document.getElementById('view-case-actions').innerHTML = `
          ${!isClosed ? `<button type="button" data-vc-act="edit" data-id="${escapeHTML(c.id)}" class="px-3 py-1.5 rounded-full border border-light-outline-variant font-label text-label-sm">Edit Case</button>` : ''}
          ${!isClosed ? `<button type="button" data-vc-act="assign" data-id="${escapeHTML(c.id)}" class="px-3 py-1.5 rounded-full border border-light-outline-variant font-label text-label-sm">Assign / Reassign</button>` : ''}
          ${!isClosed ? `<button type="button" data-vc-act="assess" data-id="${escapeHTML(c.id)}" class="px-3 py-1.5 rounded-full border border-light-outline-variant font-label text-label-sm">Record Assessment</button>` : ''}
          ${!isClosed ? `<button type="button" data-vc-act="plan" data-id="${escapeHTML(c.id)}" class="px-3 py-1.5 rounded-full border border-light-outline-variant font-label text-label-sm">Add Plan Objective</button>` : ''}
          ${ALLOWED_TRANSITIONS.escalate.has(c.status) ? `<button type="button" data-vc-act="escalate" data-id="${escapeHTML(c.id)}" class="px-3 py-1.5 rounded-full bg-light-error-container text-light-on-error-container font-label text-label-sm">Escalate</button>` : ''}
          ${!isClosed ? `<button type="button" data-vc-act="${isHold ? 'resume' : 'hold'}" data-id="${escapeHTML(c.id)}" class="px-3 py-1.5 rounded-full border border-light-outline-variant font-label text-label-sm">${isHold ? 'Resume Case' : 'Place on Hold'}</button>` : ''}
          ${isClosed
            ? `<button type="button" data-vc-act="reopen" data-id="${escapeHTML(c.id)}" class="px-3.5 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm">Reopen Case</button>`
            : `<button type="button" data-vc-act="close" data-id="${escapeHTML(c.id)}" class="px-3.5 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm">Close Case</button>`}
        `;
        openModal('modal-view-case');
      }

      // Directory & Case Detail Action Routing
      function openAssignModal(preselectCaseId = '') {
        if (!guardMutation('assign or reassign caseworkers', true)) return;
        document.getElementById('ac-case-id').innerHTML = state.cases.map(c => `<option value="${escapeHTML(c.id)}" ${c.id === preselectCaseId ? 'selected' : ''}>${escapeHTML(c.id)} — ${escapeHTML(c.benName)} (${escapeHTML(c.caseworker)})</option>`).join('');
        document.getElementById('ac-caseworker').innerHTML = CASEWORKERS.map(cw => `<option value="${escapeHTML(cw)}">${escapeHTML(cw)}</option>`).join('');
        document.getElementById('ac-reason').value = '';
        openModal('modal-assign-case');
      }

      function openEditCaseModal(caseId) {
        if (!guardMutation('edit case records')) return;
        const c = state.cases.find(x => x.id === caseId);
        if (!c) return;
        if (c.status === 'Closed') {
          showToast('Closed cases cannot be edited directly. Reopen the case via supervised workflow first.', 'error');
          return;
        }
        document.getElementById('ec-id').value = c.id;
        document.getElementById('ec-title').value = c.title;
        document.getElementById('ec-priority').value = c.priority;
        document.getElementById('ec-status').value = c.status;
        document.getElementById('ec-problem').value = c.problemStatement;
        document.getElementById('ec-public-notes').value = c.publicNotes;
        document.getElementById('ec-internal-notes').value = canViewConfidential() ? c.internalNotes : '';
        document.getElementById('ec-internal-notes').disabled = !canViewConfidential();
        openModal('modal-edit-case');
      }

      document.getElementById('case-directory-tbody').addEventListener('click', (e) => {
        const btn = e.target.closest('button[data-case-action]');
        if (!btn) return;
        const act = btn.getAttribute('data-case-action');
        const id = btn.getAttribute('data-id');
        if (act === 'view') openViewCaseModal(id);
        else if (act === 'edit') openEditCaseModal(id);
        else if (act === 'assign') openAssignModal(id);
      });

      document.getElementById('view-case-actions').addEventListener('click', (e) => {
        const btn = e.target.closest('button[data-vc-act]');
        if (!btn) return;
        const act = btn.getAttribute('data-vc-act');
        const id = btn.getAttribute('data-id');
        closeModal('modal-view-case');
        if (act === 'edit') openEditCaseModal(id);
        else if (act === 'assign') openAssignModal(id);
        else if (act === 'assess') {
          if (!guardMutation('record assessments')) return;
          document.getElementById('ra-case-id').value = id;
          openModal('modal-record-assessment');
        } else if (act === 'plan') {
          if (!guardMutation('create case plans')) return;
          document.getElementById('cp-case-id').value = id;
          document.getElementById('cp-staff').innerHTML = CASEWORKERS.map(cw => `<option value="${escapeHTML(cw)}">${escapeHTML(cw)}</option>`).join('');
          document.getElementById('cp-target-date').value = todayISO(14);
          openModal('modal-create-plan');
        } else if (act === 'escalate' || act === 'hold' || act === 'resume' || act === 'reopen') {
          if (!guardMutation(`${act} cases`, act === 'escalate' || act === 'reopen')) return;
          document.getElementById('csa-case-id').value = id;
          document.getElementById('csa-action-type').value = act;
          const titles = { escalate: 'Escalate Case', hold: 'Place Case on Hold', resume: 'Resume Case', reopen: 'Reopen Closed Case' };
          document.getElementById('modal-csa-title').textContent = titles[act];
          document.getElementById('csa-desc').textContent = `Provide a mandatory reason to ${act} case ${id}.`;
          document.getElementById('csa-reason').value = '';
          openModal('modal-case-status-action');
        } else if (act === 'close') {
          if (!guardMutation('close cases', true)) return;
          document.getElementById('cl-case-id').value = id;
          openModal('modal-close-case');
        }
      });

      // Form Submissions
      document.getElementById('form-edit-case').addEventListener('submit', (e) => {
        e.preventDefault();
        if (!guardMutation('edit case records')) return;
        const c = state.cases.find(x => x.id === document.getElementById('ec-id').value);
        if (!c) return;
        if (c.status === 'Closed') {
          showToast('Closed cases cannot be edited directly. Reopen the case via supervised workflow first.', 'error');
          return;
        }
        const title = document.getElementById('ec-title').value.trim();
        const problem = document.getElementById('ec-problem').value.trim();
        if (!title || !problem) {
          showToast('Case title and problem statement are required.', 'error');
          return;
        }
        c.title = title;
        c.priority = document.getElementById('ec-priority').value;
        // Status transitions are strictly handled in dedicated workflows (close, reopen, escalate, hold, resume).
        c.problemStatement = problem;
        c.publicNotes = document.getElementById('ec-public-notes').value.trim();
        if (canViewConfidential()) {
          c.internalNotes = document.getElementById('ec-internal-notes').value.trim();
        }
        c.lastActivity = todayISO(0);
        addAudit('Updated case details & priority', c.id, 'Casework');
        saveState();
        renderAll();
        closeModal('modal-edit-case');
        showToast(`Case ${c.id} updated.`);
      });

      document.getElementById('form-assign-case').addEventListener('submit', (e) => {
        e.preventDefault();
        if (!guardMutation('assign caseworkers', true)) return;
        const c = state.cases.find(x => x.id === document.getElementById('ac-case-id').value);
        const cw = document.getElementById('ac-caseworker').value;
        const reason = document.getElementById('ac-reason').value.trim();
        if (!c || !reason) {
          showToast('Please select a case and provide a mandatory assignment reason.', 'error');
          return;
        }
        c.caseworker = cw;
        if (c.status === 'New') c.status = 'Assigned';
        c.lastActivity = todayISO(0);
        addAudit(`Assigned caseworker ${cw}`, c.id, 'Assignment', reason);
        saveState();
        renderAll();
        closeModal('modal-assign-case');
        showToast(`${c.id} assigned to ${cw}.`);
      });

      document.getElementById('form-record-assessment').addEventListener('submit', (e) => {
        e.preventDefault();
        if (!guardMutation('record assessments')) return;
        const c = state.cases.find(x => x.id === document.getElementById('ra-case-id').value);
        if (!c) return;
        const problem = document.getElementById('ra-problem').value.trim();
        const needs = document.getElementById('ra-needs').value.trim();
        const risk = document.getElementById('ra-risk').value;
        const summary = document.getElementById('ra-summary').value.trim();
        if (!problem || !needs || !['Low', 'Moderate', 'High', 'Critical'].includes(risk) || !summary) {
          showToast('Please complete presenting problem, beneficiary needs, risk level, and assessment summary.', 'error');
          return;
        }
        if (!Array.isArray(c.assessments)) c.assessments = [];
        c.assessments.unshift({
          date: todayISO(0),
          assessor: getCurrentActorLabel(),
          problem,
          needs,
          env: document.getElementById('ra-env').value.trim(),
          resources: document.getElementById('ra-resources').value.trim(),
          risk,
          protective: document.getElementById('ra-protective').value.trim(),
          immediate: document.getElementById('ra-immediate').value.trim(),
          summary
        });
        c.lastActivity = todayISO(0);
        if (c.status === 'New' || c.status === 'Assigned') c.status = 'Assessment';
        addAudit('Recorded structured assessment', c.id, 'Assessment', `Risk: ${risk}`);
        saveState();
        renderAll();
        closeModal('modal-record-assessment');
        e.target.reset();
        showToast(`Assessment recorded for ${c.id}.`);
      });

      document.getElementById('form-create-plan').addEventListener('submit', (e) => {
        e.preventDefault();
        if (!guardMutation('create case plans')) return;
        const c = state.cases.find(x => x.id === document.getElementById('cp-case-id').value);
        if (!c) return;
        const objective = document.getElementById('cp-objective').value.trim();
        const outcome = document.getElementById('cp-outcome').value.trim();
        const intervention = document.getElementById('cp-intervention').value.trim();
        const targetDate = document.getElementById('cp-target-date').value;
        if (!objective || !outcome || !intervention || !isValidDateISO(targetDate)) {
          showToast('Please complete objective, expected outcomes, planned intervention, and valid target date.', 'error');
          return;
        }
        if (!Array.isArray(c.plans)) c.plans = [];
        c.plans.push({
          id: nextId('PLN', c.plans, 10),
          objective,
          outcome,
          intervention,
          resources: document.getElementById('cp-resources').value.trim(),
          staff: document.getElementById('cp-staff').value,
          targetDate,
          status: 'Planned'
        });
        if (c.status === 'Assessment') c.status = 'Planning';
        c.lastActivity = todayISO(0);
        addAudit('Added case plan objective', c.id, 'Case Plan');
        saveState();
        renderAll();
        closeModal('modal-create-plan');
        e.target.reset();
        showToast(`Plan objective added to ${c.id}.`);
      });

      document.getElementById('open-add-intervention-btn').addEventListener('click', () => {
        if (!guardMutation('create interventions')) return;
        document.getElementById('ai-case-id').innerHTML = state.cases.filter(c => c.status !== 'Closed').map(c => `<option value="${escapeHTML(c.id)}">${escapeHTML(c.id)} — ${escapeHTML(c.benName)}</option>`).join('');
        document.getElementById('ai-caseworker').innerHTML = CASEWORKERS.map(cw => `<option value="${escapeHTML(cw)}">${escapeHTML(cw)}</option>`).join('');
        document.getElementById('ai-target-date').value = todayISO(10);
        openModal('modal-add-intervention');
      });

      document.getElementById('form-add-intervention').addEventListener('submit', (e) => {
        e.preventDefault();
        if (!guardMutation('create interventions')) return;
        const c = state.cases.find(x => x.id === document.getElementById('ai-case-id').value);
        if (!c) return;
        const desc = document.getElementById('ai-desc').value.trim();
        const targetDate = document.getElementById('ai-target-date').value;
        if (!desc || !isValidDateISO(targetDate)) {
          showToast('Please enter intervention description and a valid target date.', 'error');
          return;
        }
        const newId = nextId('INT', state.interventions, 400);
        state.interventions.unshift({
          id: newId,
          caseId: c.id,
          benName: c.benName,
          category: document.getElementById('ai-category').value,
          desc,
          caseworker: document.getElementById('ai-caseworker').value,
          startDate: todayISO(0),
          targetDate,
          status: 'Assigned',
          outcome: ''
        });
        c.lastActivity = todayISO(0);
        addAudit(`Created intervention ${newId}`, c.id, 'Intervention');
        saveState();
        renderAll();
        closeModal('modal-add-intervention');
        e.target.reset();
        showToast(`Intervention ${newId} created.`);
      });

      document.getElementById('interventions-list').addEventListener('change', (e) => {
        const sel = e.target.closest('select[data-int-status]');
        if (!sel) return;
        if (!guardMutation('update intervention status')) {
          renderInterventions();
          return;
        }
        const intItem = state.interventions.find(i => i.id === sel.getAttribute('data-int-status'));
        if (!intItem) return;
        intItem.status = sel.value;
        addAudit(`Updated intervention ${intItem.id} to ${sel.value}`, intItem.caseId, 'Intervention');
        saveState();
        renderAll();
        showToast(`${intItem.id} updated to ${sel.value}.`);
      });

      document.getElementById('open-schedule-followup-btn').addEventListener('click', () => {
        if (!guardMutation('schedule follow-ups')) return;
        document.getElementById('sf-case-id').innerHTML = state.cases.filter(c => c.status !== 'Closed').map(c => `<option value="${escapeHTML(c.id)}">${escapeHTML(c.id)} — ${escapeHTML(c.benName)}</option>`).join('');
        document.getElementById('sf-date').value = todayISO(3);
        openModal('modal-schedule-followup');
      });

      document.getElementById('form-schedule-followup').addEventListener('submit', (e) => {
        e.preventDefault();
        if (!guardMutation('schedule follow-ups')) return;
        const c = state.cases.find(x => x.id === document.getElementById('sf-case-id').value);
        if (!c) return;
        const date = document.getElementById('sf-date').value;
        const purpose = document.getElementById('sf-purpose').value.trim();
        if (!isValidDateISO(date) || !purpose) {
          showToast('Please provide a valid scheduled date and follow-up purpose.', 'error');
          return;
        }
        const newId = nextId('FUP', state.followUps, 600);
        state.followUps.unshift({
          id: newId,
          caseId: c.id,
          benName: c.benName,
          caseworker: c.caseworker,
          scheduledDate: date,
          method: document.getElementById('sf-method').value,
          purpose,
          status: 'Pending',
          attempts: 0,
          outcome: ''
        });
        c.nextFollowUp = date;
        c.lastActivity = todayISO(0);
        addAudit(`Scheduled follow-up ${newId}`, c.id, 'Follow-up');
        saveState();
        renderAll();
        closeModal('modal-schedule-followup');
        e.target.reset();
        showToast(`Follow-up ${newId} scheduled.`);
      });

      document.getElementById('followups-list').addEventListener('click', (e) => {
        const btn = e.target.closest('button[data-fup-complete]');
        if (!btn) return;
        if (!guardMutation('record follow-up outcomes')) return;
        const f = state.followUps.find(x => x.id === btn.getAttribute('data-fup-complete'));
        if (!f) return;
        document.getElementById('fo-id').value = f.id;
        document.getElementById('fo-summary').textContent = `${f.id} · ${f.caseId} (${f.benName}) — ${f.purpose}`;
        openModal('modal-followup-outcome');
      });

      document.getElementById('form-followup-outcome').addEventListener('submit', (e) => {
        e.preventDefault();
        if (!guardMutation('record follow-up outcomes')) return;
        const f = state.followUps.find(x => x.id === document.getElementById('fo-id').value);
        if (!f) return;
        const attempts = Number(document.getElementById('fo-attempts').value);
        const outcomeText = document.getElementById('fo-outcome').value.trim();
        const nextSteps = document.getElementById('fo-next-steps').value.trim();
        if (!Number.isInteger(attempts) || attempts < 1) {
          showToast('Contact attempts must be a positive whole number (1 or greater).', 'error');
          return;
        }
        if (!outcomeText || !nextSteps) {
          showToast('Beneficiary feedback/progress and next steps are required.', 'error');
          return;
        }
        f.attempts = attempts;
        f.outcome = `${outcomeText} Next: ${nextSteps}`;
        f.status = 'Completed';
        const c = state.cases.find(x => x.id === f.caseId);
        if (c) c.lastActivity = todayISO(0);
        addAudit(`Completed follow-up ${f.id}`, f.caseId, 'Follow-up');
        saveState();
        renderAll();
        closeModal('modal-followup-outcome');
        e.target.reset();
        showToast(`Follow-up ${f.id} completed.`);
      });

      document.getElementById('risk-list').addEventListener('click', (e) => {
        const btn = e.target.closest('button[data-risk-update]');
        if (!btn) return;
        if (!guardMutation('update risk assessments')) return;
        const r = state.risks.find(x => x.caseId === btn.getAttribute('data-risk-update'));
        if (!r) return;
        document.getElementById('ur-case-id').value = r.caseId;
        document.getElementById('ur-level').value = r.level;
        document.getElementById('ur-concern').value = r.concern;
        document.getElementById('ur-next-review').value = todayISO(7);
        openModal('modal-update-risk');
      });

      document.getElementById('form-update-risk').addEventListener('submit', (e) => {
        e.preventDefault();
        if (!guardMutation('update risk assessments')) return;
        const r = state.risks.find(x => x.caseId === document.getElementById('ur-case-id').value);
        if (!r) return;
        const level = document.getElementById('ur-level').value;
        const concern = document.getElementById('ur-concern').value.trim();
        const nextReview = document.getElementById('ur-next-review').value;
        if (!['Low', 'Moderate', 'High', 'Critical'].includes(level) || !concern || !isValidDateISO(nextReview)) {
          showToast('Please select a valid risk level, enter identified concern, and set a valid next review date.', 'error');
          return;
        }
        r.level = level;
        r.concern = concern;
        r.lastReviewed = todayISO(0);
        r.nextReview = nextReview;
        if (level === 'Critical') {
          r.escalationStatus = 'Escalated to Supervisor';
          const linkedCase = state.cases.find(x => x.id === r.caseId);
          if (linkedCase && linkedCase.status !== 'Closed') {
            linkedCase.status = 'Escalated';
            linkedCase.priority = 'Critical';
            linkedCase.lastActivity = todayISO(0);
          }
          addAudit('Auto-escalated case due to Critical risk', r.caseId, 'Escalation', concern);
        } else {
          addAudit(`Updated risk level to ${r.level}`, r.caseId, 'Risk', concern);
        }
        saveState();
        renderAll();
        closeModal('modal-update-risk');
        showToast(level === 'Critical' ? `Critical risk recorded — ${r.caseId} auto-escalated.` : `Risk updated for ${r.caseId}.`);
      });

      document.getElementById('form-case-status-action').addEventListener('submit', (e) => {
        e.preventDefault();
        const act = document.getElementById('csa-action-type').value;
        if (!guardMutation(`${act} cases`, act === 'escalate' || act === 'reopen')) return;
        const c = state.cases.find(x => x.id === document.getElementById('csa-case-id').value);
        const reason = document.getElementById('csa-reason').value.trim();
        if (!c || !reason) {
          showToast('A mandatory reason is required for status transitions.', 'error');
          return;
        }
        const allowedSet = ALLOWED_TRANSITIONS[act];
        if (!allowedSet || !allowedSet.has(c.status)) {
          showToast(`Invalid transition: cannot ${act} a case currently in ${c.status} status.`, 'error');
          return;
        }
        const statusMap = { escalate: 'Escalated', hold: 'On Hold', resume: 'Active', reopen: 'Active' };
        c.status = statusMap[act];
        c.lastActivity = todayISO(0);
        addAudit(`${act.charAt(0).toUpperCase() + act.slice(1)}d case`, c.id, act === 'escalate' ? 'Escalation' : 'Casework', reason);
        saveState();
        renderAll();
        closeModal('modal-case-status-action');
        showToast(`Case ${c.id} status updated to ${c.status}.`);
      });

      document.getElementById('form-close-case').addEventListener('submit', (e) => {
        e.preventDefault();
        if (!guardMutation('close cases', true)) return;
        const c = state.cases.find(x => x.id === document.getElementById('cl-case-id').value);
        if (!c) return;
        if (!ALLOWED_TRANSITIONS.close.has(c.status)) {
          showToast(`Case ${c.id} is already ${c.status}.`, 'error');
          return;
        }
        const reason = document.getElementById('cl-reason').value.trim();
        const objectives = document.getElementById('cl-objectives').value.trim();
        const assessment = document.getElementById('cl-assessment').value.trim();
        const supervisorOk = document.getElementById('cl-supervisor-ok').checked;
        if (!reason || !objectives || !assessment || !supervisorOk) {
          showToast('Closure reason, objectives achieved, final assessment, and supervisor approval are all required.', 'error');
          return;
        }
        requestConfirm('Confirm Case Closure', `Close case ${c.id} (${c.benName})? Closure history will be preserved.`, () => {
          c.status = 'Closed';
          c.nextFollowUp = '';
          c.lastActivity = todayISO(0);
          if (!Array.isArray(c.closureHistory)) c.closureHistory = [];
          c.closureHistory.unshift({
            closedDate: todayISO(0),
            closedBy: getCurrentActorLabel(),
            reason,
            objectives,
            outstanding: document.getElementById('cl-outstanding').value.trim() || 'None',
            finalAssessment: assessment,
            feedback: document.getElementById('cl-feedback').value.trim(),
            supervisorApproved: true
          });
          addAudit('Closed case with supervisor approval', c.id, 'Closure', reason);
          saveState();
          renderAll();
          closeModal('modal-close-case');
          e.target.reset();
          showToast(`Case ${c.id} closed.`);
        });
      });

      // Export Report
      function openExportModal() {
        if (!guardMutation('export casework reports')) return;
        const headers = ['Case ID', 'Beneficiary ID', 'Beneficiary Name', 'Location', 'Category', 'Priority', 'Caseworker', 'Date Opened', 'Status'];
        const rows = state.cases.map(c => [c.id, c.benId, c.benName, c.location, c.category, c.priority, c.caseworker, c.dateOpened, c.status].map(sanitizeCSVField).join(','));
        document.getElementById('export-csv-textarea').value = [headers.map(sanitizeCSVField).join(','), ...rows].join('\r\n');
        openModal('modal-export-report');
      }

      document.getElementById('copy-csv-btn').addEventListener('click', () => {
        const ta = document.getElementById('export-csv-textarea');
        ta.select();
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          navigator.clipboard.writeText(ta.value).then(() => showToast('CSV copied to clipboard.')).catch(() => showToast('Clipboard denied — copy selected text manually.', 'error'));
        } else {
          try {
            if (document.execCommand('copy')) showToast('CSV copied to clipboard.');
            else showToast('Copy failed — copy selected text manually.', 'error');
          } catch (err) {
            showToast('Copy failed — copy selected text manually.', 'error');
          }
        }
      });

      // Top & Section Buttons
      document.getElementById('open-create-case-btn').addEventListener('click', openCreateCaseModal);
      document.getElementById('dir-create-case-btn').addEventListener('click', openCreateCaseModal);
      document.getElementById('open-assign-case-btn').addEventListener('click', () => openAssignModal(''));
      document.getElementById('header-export-report-btn').addEventListener('click', openExportModal);
      document.getElementById('analytics-export-btn').addEventListener('click', openExportModal);

      // Filters & Pagination
      ['dir-search-input', 'header-search-input', 'dir-category-filter', 'dir-priority-filter', 'dir-status-filter', 'dir-sort-select'].forEach(id => {
        document.getElementById(id).addEventListener('input', () => {
          state.currentPage = 1;
          renderDirectory();
        });
      });

      document.getElementById('dir-prev-btn').addEventListener('click', () => {
        if (state.currentPage > 1) { state.currentPage -= 1; renderDirectory(); }
      });
      document.getElementById('dir-next-btn').addEventListener('click', () => {
        state.currentPage += 1; renderDirectory();
      });

      document.getElementById('intervention-status-filter').addEventListener('change', renderInterventions);
      document.getElementById('followup-bucket-filter').addEventListener('change', renderFollowUps);
      document.getElementById('risk-level-filter').addEventListener('change', renderRisks);
      document.getElementById('analytics-range-filter').addEventListener('change', renderAnalytics);

      document.getElementById('demo-role-select').addEventListener('change', (e) => {
        state.role = e.target.value;
        saveState();
        renderAll();
        showToast(`Active role switched to ${state.role}.`);
      });

      document.getElementById('reset-demo-data-btn').addEventListener('click', () => {
        if (!guardMutation('reset demo data')) return;
        requestConfirm('Reset Demo Data', 'Restore all cases, interventions, follow-ups, risks, and audit logs to default demo data?', () => {
          state = createDefaultState();
          saveState();
          renderAll();
          showToast('Demo casework data restored.');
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

