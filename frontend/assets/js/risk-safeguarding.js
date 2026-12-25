    (function () {
      'use strict';

      const now = new Date();
      document.getElementById('footer-year').textContent = String(now.getFullYear());
      function toISODate(d) {
        return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
      }
      function daysOffsetISO(n) {
        const d = new Date(now.getTime());
        d.setDate(d.getDate() + n);
        return toISODate(d);
      }
      function formatStamp() {
        const c = new Date();
        return toISODate(c) + ' ' + String(c.getHours()).padStart(2, '0') + ':' + String(c.getMinutes()).padStart(2, '0');
      }
      function isValidISODate(str) {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(str)) return false;
        const [y, m, d] = str.split('-').map(Number);
        const dt = new Date(y, m - 1, d);
        return dt.getFullYear() === y && dt.getMonth() === m - 1 && dt.getDate() === d;
      }
      function csvCell(val) {
        const s = String(val === null || val === undefined ? '' : val);
        return /[",\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
      }

      const TODAY_ISO = toISODate(now);
      const CURRENT_USER = 'Rohan Mehta (Admin)';
      const VALID_MEMBERS = ['Rohan Mehta', 'Priya Sharma', 'Ananya Deshmukh', 'Meera Nair', 'Vikram Kulkarni'];
      document.getElementById('header-last-updated').textContent = 'Last Updated: ' + formatStamp();

      function computeSeverity(l, i) {
        const score = Number(l) * Number(i);
        if (score >= 15) return 'Critical';
        if (score >= 10) return 'High';
        if (score >= 5) return 'Medium';
        return 'Low';
      }

      // --- Sample Data ---
      let nextRiskSeq = 107;
      const RISKS = [
        {
          id: 'RSK-101', title: 'Monsoon Flooding Disruption to Relief Supply Chain', category: 'Operational',
          dept: 'Disaster Relief Logistics', likelihood: 4, impact: 5, severity: 'Critical',
          owner: 'Priya Sharma', reviewDate: daysOffsetISO(7), status: 'Awaiting Management Review',
          description: 'Seasonal flooding may cut off rural warehouse routes, delaying food and medical kits.',
          consequences: 'Delayed emergency distribution to 1,200+ households and spoilage of perishable stock.',
          controls: 'Pre-positioned regional buffer stock at two elevated hubs.',
          strategy: 'Activate secondary local transport vendors and weekly route checks.',
          targetDate: daysOffsetISO(20),
          reviews: [{ reviewer: 'Rohan Mehta (Admin)', decision: 'Escalated', comments: 'Escalated to management for backup vendor budget approval.', timestamp: daysOffsetISO(-3) + ' 11:20' }],
          history: [{ time: daysOffsetISO(-3) + ' 11:20', actor: 'Rohan Mehta (Admin)', text: 'Escalated RSK-101 for management review.' }]
        },
        {
          id: 'RSK-102', title: 'Unencrypted Field Tablet Sync Exposure', category: 'Data & Privacy',
          dept: 'Monitoring & Evaluation', likelihood: 3, impact: 5, severity: 'Critical',
          owner: 'Rohan Mehta', reviewDate: daysOffsetISO(10), status: 'Active',
          description: 'Offline survey tablets could expose beneficiary household data if lost before syncing.',
          consequences: 'Breach of beneficiary privacy and statutory data-protection obligations.',
          controls: 'PIN lock enforced on field devices; encrypted local SQLite store pending.',
          strategy: 'Deploy MDM remote-wipe and full-disk encryption across all 24 tablets.',
          targetDate: daysOffsetISO(14),
          reviews: [],
          history: [{ time: daysOffsetISO(-8) + ' 15:00', actor: 'Rohan Mehta (Admin)', text: 'Logged data privacy risk following field audit.' }]
        },
        {
          id: 'RSK-103', title: 'Single-Donor Concentration in Rural Literacy Grant', category: 'Financial',
          dept: 'Fundraising & Finance', likelihood: 4, impact: 3, severity: 'High',
          owner: 'Vikram Kulkarni', reviewDate: daysOffsetISO(18), status: 'Active',
          description: 'Over 55% of annual literacy centre funding depends on one institutional renewal.',
          consequences: 'Potential staffing shortfall across 6 community learning centres.',
          controls: 'Three-month operating reserve maintained.',
          strategy: 'Diversify CSR partnerships and submit 4 multi-year foundation proposals.',
          targetDate: daysOffsetISO(45),
          reviews: [],
          history: [{ time: daysOffsetISO(-12) + ' 10:15', actor: 'Vikram Kulkarni', text: 'Assessed likelihood 4, impact 3 (High).' }]
        },
        {
          id: 'RSK-104', title: 'Volunteer Background Check Renewal Lag', category: 'Beneficiary Protection',
          dept: 'Volunteer Coordination', likelihood: 3, impact: 4, severity: 'High',
          owner: 'Ananya Deshmukh', reviewDate: daysOffsetISO(-2), status: 'Needs Reassessment',
          description: 'Annual police verification renewals for 5 weekend youth mentors are approaching expiry.',
          consequences: 'Non-compliance with child safeguarding policy.',
          controls: 'Supervisors paired with unrenewed volunteers during sessions.',
          strategy: 'Suspend unsupervised placement until renewal certificate is verified.',
          targetDate: daysOffsetISO(5),
          reviews: [{ reviewer: 'Ananya Deshmukh', decision: 'Reassessment Requested', comments: 'Flagged for immediate reassessment due to overdue review date.', timestamp: daysOffsetISO(-2) + ' 09:30' }],
          history: [{ time: daysOffsetISO(-2) + ' 09:30', actor: 'Ananya Deshmukh', text: 'Marked Needs Reassessment.' }]
        },
        {
          id: 'RSK-105', title: 'Two-Wheeler Travel Safety During Evening Outreach', category: 'Staff & Volunteer Safety',
          dept: 'Community Health Outreach', likelihood: 2, impact: 4, severity: 'Medium',
          owner: 'Meera Nair', reviewDate: daysOffsetISO(25), status: 'Active',
          description: 'Field health workers travelling between peri-urban clinics after dusk face road hazards.',
          consequences: 'Staff injury or delayed clinic outreach.',
          controls: 'Reflective vests and helmet policy.',
          strategy: 'Shift evening visits to daytime slots and provide shared cab stipend.',
          targetDate: daysOffsetISO(30),
          reviews: [],
          history: [{ time: daysOffsetISO(-15) + ' 14:00', actor: 'Meera Nair', text: 'Created safety risk record.' }]
        },
        {
          id: 'RSK-106', title: 'Delayed Vendor Invoice Archival for Audit', category: 'Legal & Regulatory',
          dept: 'Finance & Compliance', likelihood: 2, impact: 2, severity: 'Low',
          owner: 'Vikram Kulkarni', reviewDate: daysOffsetISO(40), status: 'Mitigated',
          description: 'Paper receipts from remote workshops occasionally arrived after monthly close.',
          consequences: 'Minor audit query risk during quarterly reconciliation.',
          controls: 'Mandatory digital scan upload within 48 hours of disbursement.',
          strategy: 'Automated monthly checklist completed.',
          targetDate: daysOffsetISO(-5),
          reviews: [{ reviewer: 'Rohan Mehta (Admin)', decision: 'Approved', comments: 'Controls verified across last two monthly closes.', timestamp: daysOffsetISO(-5) + ' 16:40' }],
          history: [{ time: daysOffsetISO(-5) + ' 16:40', actor: 'Rohan Mehta (Admin)', text: 'Marked RSK-106 as Mitigated.' }]
        }
      ];

      let nextIncSeq = 204;
      const INCIDENTS = [
        {
          id: 'INC-201', category: 'Child Protection', dateReported: daysOffsetISO(-4),
          programme: 'Youth Learning Centres (Zone B)', officer: 'Ananya Deshmukh',
          priority: 'Critical', investigationStatus: 'Under Investigation', resolutionStatus: 'Open',
          summary: 'Unauthorised visitor entered after-school study room during transition hour; no physical harm reported.',
          confidentialDetails: 'Restricted log: Visitor badge protocol was bypassed at side gate. Gate volunteer interviewed; CCTV retention requested.',
          immediateMeasures: 'Side gate locked during sessions; two-adult presence enforced immediately.',
          steps: ['Gate access log secured', 'Facility coordinator interviewed', 'Updated entry sign-in protocol drafted'],
          evidenceRefs: ['EVD-901: Gate Sign-In Ledger Scan (Restricted)', 'EVD-902: Safeguarding Officer Intake Note'],
          actionsTaken: 'Issued temporary gate access restriction and briefed centre staff.',
          reviews: [{ reviewer: 'Rohan Mehta (Admin)', decision: 'Escalated', comments: 'Awaiting safeguarding committee review of revised gate controls.', timestamp: daysOffsetISO(-2) + ' 14:15' }],
          closureNotes: ''
        },
        {
          id: 'INC-202', category: 'Data Privacy Incident', dateReported: daysOffsetISO(-9),
          programme: 'Mobile Health Camp', officer: 'Rohan Mehta',
          priority: 'High', investigationStatus: 'Awaiting Authorised Review', resolutionStatus: 'Open',
          summary: 'Attendance sheet containing clinic visit dates was briefly left in an unlocked vehicle.',
          confidentialDetails: 'Restricted log: Sheet recovered within 20 minutes by driver; no external exposure confirmed.',
          immediateMeasures: 'Switched to sealed lockbox transport for all paper intake forms.',
          steps: ['Recovery timeline verified', 'Staff data-handling refresher completed'],
          evidenceRefs: ['EVD-904: Vehicle Recovery Confirmation'],
          actionsTaken: 'Issued lockbox protocol to all mobile camp teams.',
          reviews: [],
          closureNotes: ''
        },
        {
          id: 'INC-203', category: 'Volunteer Safety', dateReported: daysOffsetISO(-22),
          programme: 'Urban Agroecology Drive', officer: 'Meera Nair',
          priority: 'Medium', investigationStatus: 'Review Complete', resolutionStatus: 'Resolved',
          summary: 'Minor heat exhaustion reported by volunteer during midday planting shift.',
          confidentialDetails: 'Restricted log: First aid provided on site; volunteer rested and recovered fully same day.',
          immediateMeasures: 'Shifted outdoor planting hours to 7:00–10:30 AM and added hydration stations.',
          steps: ['On-site first aid logged', 'Shift schedule updated'],
          evidenceRefs: ['EVD-889: First Aid Kit Usage Log'],
          actionsTaken: 'Updated summer outdoor safety checklist.',
          reviews: [{ reviewer: 'Rohan Mehta (Admin)', decision: 'Approved', comments: 'Schedule adjustment verified; closed with preventative measures.', timestamp: daysOffsetISO(-18) + ' 17:00' }],
          closureNotes: 'Closed after confirming updated shift timings and hydration protocol.'
        }
      ];

      let nextActSeq = 305;
      const MITIGATION_ACTIONS = [
        {
          id: 'ACT-301', refId: 'RSK-102', title: 'Roll out MDM full-disk encryption on 24 field tablets', owner: 'Rohan Mehta', priority: 'Critical', dueDate: daysOffsetISO(5), pct: 65, status: 'In Progress',
          history: [{ time: daysOffsetISO(-2) + ' 10:15', actor: 'Rohan Mehta', status: 'In Progress', pct: 65, note: '16 of 24 field tablets enrolled in MDM encryption.' }]
        },
        {
          id: 'ACT-302', refId: 'RSK-104', title: 'Complete police verification renewals for 5 weekend mentors', owner: 'Ananya Deshmukh', priority: 'High', dueDate: daysOffsetISO(-1), pct: 40, status: 'Overdue',
          history: [{ time: daysOffsetISO(-3) + ' 15:00', actor: 'Ananya Deshmukh', status: 'Overdue', pct: 40, note: '2 of 5 mentor renewals cleared; 3 awaiting police dispatch.' }]
        },
        {
          id: 'ACT-303', refId: 'INC-201', title: 'Install keypad lock & dual-sign-in at Zone B side gate', owner: 'Priya Sharma', priority: 'Critical', dueDate: daysOffsetISO(3), pct: 80, status: 'Under Review',
          history: [{ time: daysOffsetISO(-1) + ' 12:30', actor: 'Priya Sharma', status: 'Under Review', pct: 80, note: 'Keypad hardware installed; awaiting safeguarding sign-off.' }]
        },
        {
          id: 'ACT-304', refId: 'RSK-106', title: 'Implement 48-hour digital receipt upload checklist', owner: 'Vikram Kulkarni', priority: 'Low', dueDate: daysOffsetISO(-6), pct: 100, status: 'Completed',
          history: [{ time: daysOffsetISO(-6) + ' 16:00', actor: 'Vikram Kulkarni', status: 'Completed', pct: 100, note: 'Digital upload checklist live across all regional offices.' }]
        }
      ];

      const ACTIVITY_LOG = [
        { time: formatStamp(), actor: CURRENT_USER, text: 'Opened Risk, Safeguarding & Incident Management workspace (Demo Preview).' },
        { time: daysOffsetISO(-2) + ' 14:15', actor: 'Rohan Mehta (Admin)', text: 'Recorded restricted safeguarding escalation (authorisation required to view details).' },
        { time: daysOffsetISO(-3) + ' 11:20', actor: 'Rohan Mehta (Admin)', text: 'Escalated RSK-101 (Critical) for management review.' },
        { time: daysOffsetISO(-5) + ' 16:40', actor: 'Rohan Mehta (Admin)', text: 'Marked RSK-106 as Mitigated.' }
      ];

      const state = {
        role: 'safeguarding_lead',
        search: '',
        category: 'all',
        severity: 'all',
        sortBy: 'sev-desc',
        matrixCell: null, // { l, i }
        pageSize: 5,
        page: 1
      };

      // --- Safe DOM Helpers ---
      function el(tag, cls, text) {
        const n = document.createElement(tag);
        if (cls) n.className = cls;
        if (text !== undefined && text !== null) n.textContent = String(text);
        return n;
      }
      function clearEl(n) { while (n.firstChild) n.removeChild(n.firstChild); }
      function showBanner(msg) {
        document.getElementById('status-banner-msg').textContent = msg;
        document.getElementById('status-banner').hidden = false;
      }
      function logActivity(text) {
        ACTIVITY_LOG.unshift({ time: formatStamp(), actor: CURRENT_USER, text: text });
      }
      function badgeCls(val) {
        if (val === 'Critical' || val === 'Overdue' || val === 'Escalated') return 'bg-light-error-container text-light-on-error-container';
        if (val === 'High' || val === 'Needs Reassessment' || val === 'Awaiting Management Review' || val === 'Awaiting Authorised Review' || val === 'Under Review' || val === 'Reassessment Requested' || val === 'Authorised Review Recorded') return 'bg-light-tertiary-container text-light-on-tertiary-container';
        if (val === 'Mitigated' || val === 'Resolved' || val === 'Completed' || val === 'Approved' || val === 'Review Approved' || val === 'Review Complete' || val === 'Closed' || val === 'Low') return 'bg-light-primary-container text-light-on-primary-container';
        return 'bg-light-secondary-container text-light-on-secondary-container';
      }

      function populateActionRefs() {
        const sel = document.getElementById('act-ref');
        const prev = sel.value;
        clearEl(sel);
        const isAuth = state.role === 'safeguarding_lead';
        RISKS.forEach(r => {
          const o = el('option', '', r.id + ' — ' + r.title);
          o.value = r.id;
          sel.appendChild(o);
        });
        INCIDENTS.forEach(inc => {
          const o = el('option', '', isAuth ? (inc.id + ' — ' + inc.category + ' (' + inc.programme + ')') : (inc.id + ' — Restricted Safeguarding Case'));
          o.value = inc.id;
          sel.appendChild(o);
        });
        if (prev && Array.from(sel.options).some(o => o.value === prev)) sel.value = prev;
      }

      // --- 1. KPIs ---
      function renderKPIs() {
        const total = RISKS.length;
        const critHigh = RISKS.filter(r => r.severity === 'Critical' || r.severity === 'High').length;
        const openInc = INCIDENTS.filter(i => i.resolutionStatus !== 'Resolved' && i.resolutionStatus !== 'Closed').length;
        const pendingAct = MITIGATION_ACTIONS.filter(a => a.status !== 'Completed').length;
        const mitigatedOnly = RISKS.filter(r => r.status === 'Mitigated').length;
        const closedOnly = RISKS.filter(r => r.status === 'Closed').length;
        const resolvedRisks = mitigatedOnly + closedOnly;
        const mitigatedPct = total ? Math.round((resolvedRisks / total) * 100) : 0;
        const critPct = total ? Math.round((critHigh / total) * 100) : 0;

        document.getElementById('header-posture-badge').textContent = critHigh > 0 ? critHigh + ' Critical/High Risks' : 'Posture Stable';

        const kpis = [
          { label: 'Total Identified Risks', value: String(total), sub: 'Active organisational register', icon: 'shield' },
          { label: 'Critical / High Risks', value: String(critHigh), sub: critPct + '% of identified risks', icon: 'warning' },
          { label: 'Open Safeguarding Incidents', value: String(openInc), sub: 'Restricted case tracking', icon: 'lock' },
          { label: 'Mitigation Actions Pending', value: String(pendingAct), sub: 'In progress or overdue', icon: 'pending_actions' },
          { label: 'Risks Successfully Mitigated', value: String(resolvedRisks), sub: mitigatedOnly + ' mitigated · ' + closedOnly + ' closed (' + mitigatedPct + '%)', icon: 'verified_user' }
        ];
        const grid = document.getElementById('kpi-grid');
        clearEl(grid);
        kpis.forEach(k => {
          const card = el('div', 'h-full p-gutter-md rounded-xl bg-light-surface-container-lowest border border-light-outline-variant shadow-sm flex flex-col justify-between gap-2');
          const top = el('div', 'flex items-center justify-between gap-2 text-light-on-surface-variant');
          top.appendChild(el('span', 'font-label text-label-md', k.label));
          const ic = el('span', 'material-symbols-outlined text-title-md text-light-primary shrink-0', k.icon);
          ic.setAttribute('aria-hidden', 'true');
          top.appendChild(ic);
          card.appendChild(top);
          card.appendChild(el('p', 'font-headline text-headline-lg text-light-on-surface tabular-nums', k.value));
          card.appendChild(el('span', 'font-body text-label-sm text-light-on-surface-variant pt-1 border-t border-light-outline-variant/60', k.sub));
          grid.appendChild(card);
        });
      }

      // --- 7. Risk Matrix & Analytics ---
      function renderAnalytics() {
        // 5x5 Matrix
        const mGrid = document.getElementById('risk-matrix-grid');
        clearEl(mGrid);
        document.getElementById('matrix-clear-btn').hidden = !state.matrixCell;
        mGrid.appendChild(el('div', 'font-mono text-label-sm text-light-on-surface-variant flex items-center justify-center', 'L\\I'));
        for (let imp = 1; imp <= 5; imp++) mGrid.appendChild(el('div', 'font-mono text-label-sm text-light-on-surface-variant py-1', 'I' + imp));

        for (let like = 5; like >= 1; like--) {
          mGrid.appendChild(el('div', 'font-mono text-label-sm text-light-on-surface-variant flex items-center justify-center', 'L' + like));
          for (let imp = 1; imp <= 5; imp++) {
            const sev = computeSeverity(like, imp);
            const cnt = RISKS.filter(r => r.likelihood === like && r.impact === imp).length;
            const isSel = state.matrixCell && state.matrixCell.l === like && state.matrixCell.i === imp;
            let cellBg = 'bg-light-primary-container text-light-on-primary-container';
            if (sev === 'Critical') cellBg = 'bg-light-error-container text-light-on-error-container';
            else if (sev === 'High') cellBg = 'bg-light-tertiary-container text-light-on-tertiary-container';
            else if (sev === 'Medium') cellBg = 'bg-light-secondary-container text-light-on-secondary-container';

            const btn = el('button', 'h-9 rounded font-mono text-label-sm tabular-nums flex items-center justify-center transition-opacity ' + cellBg + (isSel ? ' ring-2 ring-light-primary' : ''), cnt ? String(cnt) : '·');
            btn.type = 'button';
            btn.setAttribute('aria-label', 'Likelihood ' + like + ', Impact ' + imp + ' (' + sev + '): ' + cnt + ' risks');
            btn.addEventListener('click', () => {
              state.matrixCell = isSel ? null : { l: like, i: imp };
              state.page = 1;
              renderAnalytics();
              renderRiskRegister();
            });
            mGrid.appendChild(btn);
          }
        }

        const cardsGrid = document.getElementById('analytics-cards-grid');
        clearEl(cardsGrid);
        function barCard(title, rows, barCls, emptyMsg) {
          const card = el('article', 'h-full p-gutter-md rounded-xl bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-2');
          card.appendChild(el('h3', 'font-headline text-title-lg text-light-on-surface', title));
          if (!rows.length) {
            card.appendChild(el('p', 'font-body text-body-sm text-light-on-surface-variant py-2', emptyMsg || 'No records available for this breakdown.'));
            return card;
          }
          rows.forEach(r => {
            const row = el('div', 'flex flex-col gap-1');
            const head = el('div', 'flex justify-between gap-2 font-label text-label-sm');
            head.appendChild(el('span', 'text-light-on-surface truncate', r.label));
            head.appendChild(el('span', 'font-mono tabular-nums text-light-on-surface-variant shrink-0', r.text));
            const track = el('div', 'w-full h-2 rounded-full bg-light-surface-container-high overflow-hidden');
            const fill = el('div', 'h-full rounded-full ' + barCls);
            fill.style.width = Math.min(100, r.pct) + '%';
            track.appendChild(fill);
            row.appendChild(head); row.appendChild(track);
            card.appendChild(row);
          });
          return card;
        }

        // Complete Risk Distribution by Category
        const catMap = {};
        RISKS.forEach(r => { catMap[r.category] = (catMap[r.category] || 0) + 1; });
        const catRows = Object.entries(catMap).sort((a, b) => b[1] - a[1]).map(([k, v]) => ({
          label: k, pct: RISKS.length ? Math.round((v / RISKS.length) * 100) : 0, text: String(v)
        }));
        cardsGrid.appendChild(barCard('Risk Distribution by Category', catRows, 'bg-light-primary', 'No risk categories recorded.'));

        // Risk Severity Distribution
        const sevs = ['Critical', 'High', 'Medium', 'Low'];
        const sevRows = RISKS.length ? sevs.map(s => {
          const cnt = RISKS.filter(r => r.severity === s).length;
          return { label: s, pct: Math.round((cnt / RISKS.length) * 100), text: String(cnt) };
        }) : [];
        cardsGrid.appendChild(barCard('Risk Severity Distribution', sevRows, 'bg-accent', 'No severity records available.'));

        // Active vs Mitigated vs Closed Risks & Mitigation Completion
        const activeRisks = RISKS.filter(r => r.status !== 'Mitigated' && r.status !== 'Closed').length;
        const mitigatedRisks = RISKS.filter(r => r.status === 'Mitigated').length;
        const closedRisks = RISKS.filter(r => r.status === 'Closed').length;
        const avgMitPct = MITIGATION_ACTIONS.length ? Math.round(MITIGATION_ACTIONS.reduce((s, a) => s + a.pct, 0) / MITIGATION_ACTIONS.length) : 0;
        const statusRows = (RISKS.length || MITIGATION_ACTIONS.length) ? [
          { label: 'Active / In Review Risks', pct: RISKS.length ? Math.round((activeRisks / RISKS.length) * 100) : 0, text: String(activeRisks) },
          { label: 'Mitigated Risks', pct: RISKS.length ? Math.round((mitigatedRisks / RISKS.length) * 100) : 0, text: String(mitigatedRisks) },
          { label: 'Closed Risks', pct: RISKS.length ? Math.round((closedRisks / RISKS.length) * 100) : 0, text: String(closedRisks) },
          { label: 'Avg Mitigation Completion', pct: avgMitPct, text: avgMitPct + '%' }
        ] : [];
        cardsGrid.appendChild(barCard('Risk Lifecycle & Action Progress', statusRows, 'bg-light-secondary', 'No risk lifecycle or mitigation data recorded.'));

        // Safeguarding Incident Status Overview
        const incOpen = INCIDENTS.filter(i => i.resolutionStatus === 'Open').length;
        const incRes = INCIDENTS.filter(i => i.resolutionStatus === 'Resolved' || i.resolutionStatus === 'Closed').length;
        const incRev = INCIDENTS.filter(i => i.investigationStatus === 'Awaiting Authorised Review').length;
        const incRows = INCIDENTS.length ? [
          { label: 'Open Cases', pct: Math.round((incOpen / INCIDENTS.length) * 100), text: String(incOpen) },
          { label: 'Awaiting Authorised Review', pct: Math.round((incRev / INCIDENTS.length) * 100), text: String(incRev) },
          { label: 'Resolved / Closed', pct: Math.round((incRes / INCIDENTS.length) * 100), text: String(incRes) }
        ] : [];
        cardsGrid.appendChild(barCard('Safeguarding Incident Overview', incRows, 'bg-light-primary', 'No safeguarding incident records.'));
      }

      // --- 2. Risk Register ---
      function renderRiskRegister() {
        const q = state.search.trim().toLowerCase();
        const sevRank = { Critical: 4, High: 3, Medium: 2, Low: 1 };
        const rows = RISKS.filter(r => {
          if (state.category !== 'all' && r.category !== state.category) return false;
          if (state.severity !== 'all' && r.severity !== state.severity) return false;
          if (state.matrixCell && (r.likelihood !== state.matrixCell.l || r.impact !== state.matrixCell.i)) return false;
          if (q && ![r.id, r.title, r.category, r.dept, r.owner].join(' ').toLowerCase().includes(q)) return false;
          return true;
        }).sort((a, b) => {
          if (state.sortBy === 'rev-asc') return a.reviewDate.localeCompare(b.reviewDate);
          if (state.sortBy === 'id-asc') return a.id.localeCompare(b.id);
          return (sevRank[b.severity] || 0) - (sevRank[a.severity] || 0);
        });

        const totalPages = Math.max(1, Math.ceil(rows.length / state.pageSize));
        if (state.page > totalPages) state.page = totalPages;
        const startIdx = (state.page - 1) * state.pageSize;
        const pageRows = rows.slice(startIdx, startIdx + state.pageSize);

        document.getElementById('reg-pagination-summary').textContent = 'Showing ' + (rows.length ? (startIdx + 1) + '–' + (startIdx + pageRows.length) : '0') + ' of ' + rows.length;
        document.getElementById('reg-page-indicator').textContent = 'Page ' + state.page + ' / ' + totalPages;
        document.getElementById('reg-prev-btn').disabled = state.page <= 1;
        document.getElementById('reg-next-btn').disabled = state.page >= totalPages;

        const tbody = document.getElementById('risk-table-body');
        clearEl(tbody);
        if (!pageRows.length) {
          const tr = el('tr');
          const td = el('td', 'py-8 px-4 text-center text-light-on-surface-variant', 'No organisational risks match the current filters.');
          td.colSpan = 10;
          tr.appendChild(td);
          tbody.appendChild(tr);
          return;
        }
        pageRows.forEach(r => {
          const tr = el('tr', 'hover:bg-light-surface-container-low/60');
          tr.appendChild(el('td', 'py-2.5 px-2.5 font-mono text-label-sm whitespace-nowrap', r.id));
          tr.appendChild(el('td', 'py-2.5 px-2.5 font-label text-label-md text-light-on-surface', r.title));
          tr.appendChild(el('td', 'py-2.5 px-2.5 text-light-on-surface-variant', r.category));
          tr.appendChild(el('td', 'py-2.5 px-2.5 text-light-on-surface-variant hidden xl:table-cell', r.dept));
          tr.appendChild(el('td', 'py-2.5 px-2.5 font-mono text-label-sm tabular-nums whitespace-nowrap', r.likelihood + ' × ' + r.impact));
          const tdSev = el('td', 'py-2.5 px-2.5');
          tdSev.appendChild(el('span', 'inline-flex px-2 py-0.5 rounded-full font-label text-label-sm whitespace-nowrap ' + badgeCls(r.severity), r.severity));
          tr.appendChild(tdSev);
          tr.appendChild(el('td', 'py-2.5 px-2.5 text-light-on-surface', r.owner));
          tr.appendChild(el('td', 'py-2.5 px-2.5 font-mono text-label-sm tabular-nums text-light-on-surface-variant hidden xl:table-cell whitespace-nowrap', r.reviewDate));
          const tdSt = el('td', 'py-2.5 px-2.5');
          tdSt.appendChild(el('span', 'inline-flex px-2 py-0.5 rounded-full font-label text-label-sm whitespace-nowrap ' + badgeCls(r.status), r.status));
          tr.appendChild(tdSt);
          const tdAct = el('td', 'py-2.5 px-2.5 text-right whitespace-nowrap');
          const btn = el('button', 'px-3 py-1 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm hover:opacity-95 whitespace-nowrap', 'Open Workspace');
          btn.type = 'button';
          btn.addEventListener('click', () => openRiskWorkspace(r));
          tdAct.appendChild(btn);
          tr.appendChild(tdAct);
          tbody.appendChild(tr);
        });
      }

      // --- 4. Safeguarding Incident Register ---
      function renderIncidents() {
        const isAuth = state.role === 'safeguarding_lead';
        document.getElementById('sg-access-banner').textContent = isAuth
          ? 'Authorised View (Designated Safeguarding Lead — Demo): Confidential incident workspaces may be opened. Real access control must be enforced server-side.'
          : 'Restricted View (General Programme Admin — Demo): Confidential incident details are locked. Switch to an authorised safeguarding role to inspect case workspaces.';

        const tbody = document.getElementById('incident-table-body');
        clearEl(tbody);
        if (!INCIDENTS.length) {
          const tr = el('tr');
          const td = el('td', 'py-8 px-4 text-center text-light-on-surface-variant', 'No safeguarding incidents recorded.');
          td.colSpan = 9;
          tr.appendChild(td);
          tbody.appendChild(tr);
          return;
        }
        INCIDENTS.forEach(inc => {
          const tr = el('tr', 'hover:bg-light-surface-container-low/60');
          tr.appendChild(el('td', 'py-2.5 px-2.5 font-mono text-label-sm whitespace-nowrap', inc.id));
          tr.appendChild(el('td', 'py-2.5 px-2.5 font-label text-label-md text-light-on-surface', inc.category));
          tr.appendChild(el('td', 'py-2.5 px-2.5 font-mono text-label-sm tabular-nums whitespace-nowrap', inc.dateReported));
          tr.appendChild(el('td', 'py-2.5 px-2.5 text-light-on-surface-variant', inc.programme));
          tr.appendChild(el('td', 'py-2.5 px-2.5 text-light-on-surface', inc.officer));
          const tdPri = el('td', 'py-2.5 px-2.5');
          tdPri.appendChild(el('span', 'inline-flex px-2 py-0.5 rounded-full font-label text-label-sm whitespace-nowrap ' + badgeCls(inc.priority), inc.priority));
          tr.appendChild(tdPri);
          const tdInv = el('td', 'py-2.5 px-2.5');
          tdInv.appendChild(el('span', 'inline-flex px-2 py-0.5 rounded-full font-label text-label-sm whitespace-nowrap ' + badgeCls(inc.investigationStatus), inc.investigationStatus));
          tr.appendChild(tdInv);
          const tdRes = el('td', 'py-2.5 px-2.5');
          tdRes.appendChild(el('span', 'inline-flex px-2 py-0.5 rounded-full font-label text-label-sm whitespace-nowrap ' + badgeCls(inc.resolutionStatus), inc.resolutionStatus));
          tr.appendChild(tdRes);
          const tdAct = el('td', 'py-2.5 px-2.5 text-right whitespace-nowrap');
          const btn = el('button', 'px-3 py-1 rounded-full font-label text-label-sm whitespace-nowrap ' + (isAuth ? 'bg-light-primary text-light-on-primary' : 'border border-light-outline-variant bg-light-surface-container-low text-light-on-surface-variant'), isAuth ? 'View Incident Details' : 'Restricted');
          btn.type = 'button';
          btn.addEventListener('click', () => {
            if (!isAuth) {
              showBanner('Access restricted: Only Designated Safeguarding Leads can open confidential incident workspaces.');
              return;
            }
            openIncidentWorkspace(inc);
          });
          tdAct.appendChild(btn);
          tr.appendChild(tdAct);
          tbody.appendChild(tr);
        });
      }

      // --- 6. Mitigation Actions ---
      function renderActions() {
        const wrap = document.getElementById('actions-list');
        clearEl(wrap);
        if (!MITIGATION_ACTIONS.length) {
          wrap.appendChild(el('p', 'p-4 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-body-sm text-light-on-surface-variant', 'No mitigation or corrective actions recorded.'));
          return;
        }
        const isAuth = state.role === 'safeguarding_lead';
        MITIGATION_ACTIONS.forEach(a => {
          const card = el('article', 'p-3.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-1.5');
          const top = el('div', 'flex flex-wrap items-center justify-between gap-2');
          const refDisplay = (!isAuth && a.refId.startsWith('INC-')) ? 'Restricted Case' : a.refId;
          top.appendChild(el('span', 'font-mono text-label-sm text-light-on-surface-variant', a.id + ' · Related: ' + refDisplay + ' · Due ' + a.dueDate));
          top.appendChild(el('span', 'px-2 py-0.5 rounded-full font-label text-label-sm ' + badgeCls(a.status), a.status));
          card.appendChild(top);
          card.appendChild(el('h3', 'font-headline text-title-md text-light-on-surface', a.title));
          card.appendChild(el('p', 'font-body text-body-sm text-light-on-surface-variant', 'Responsible: ' + a.owner + ' · Priority: ' + a.priority + ' · ' + a.pct + '% complete'));
          const track = el('div', 'w-full h-1.5 rounded-full bg-light-surface-container-high overflow-hidden');
          const fill = el('div', 'h-full rounded-full bg-light-primary');
          fill.style.width = Math.min(100, a.pct) + '%';
          track.appendChild(fill);
          card.appendChild(track);
          if (Array.isArray(a.history) && a.history.length) {
            const latest = a.history[0];
            card.appendChild(el('p', 'font-mono text-label-sm text-light-on-surface-variant', 'Latest (' + latest.time + ' · ' + a.history.length + ' updates): ' + latest.note));
          }
          const btns = el('div', 'flex gap-2 pt-1');
          const updBtn = el('button', 'px-3 py-1 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm', 'Update Progress');
          updBtn.type = 'button';
          updBtn.addEventListener('click', () => openProgressModal(a));
          btns.appendChild(updBtn);
          card.appendChild(btns);
          wrap.appendChild(card);
        });
      }

      // --- 8. Review & Escalation Queue ---
      function renderQueue() {
        const wrap = document.getElementById('escalation-queue-list');
        clearEl(wrap);
        const isAuth = state.role === 'safeguarding_lead';
        const items = [];
        RISKS.filter(r => r.severity === 'Critical' || r.status === 'Needs Reassessment' || r.status === 'Awaiting Management Review').forEach(r => {
          items.push({ type: 'risk', id: r.id, title: r.id + ': ' + r.title, reason: r.status + ' (' + r.severity + ')', owner: r.owner, badge: r.severity });
        });
        MITIGATION_ACTIONS.filter(a => a.status === 'Overdue' || a.status === 'Under Review').forEach(a => {
          items.push({ type: 'action', id: a.id, title: a.id + ': ' + a.title, reason: 'Mitigation Action ' + a.status + ' (Due ' + a.dueDate + ')', owner: a.owner, badge: a.status });
        });
        INCIDENTS.filter(i => i.investigationStatus === 'Awaiting Authorised Review' || (i.priority === 'Critical' && i.resolutionStatus === 'Open')).forEach(i => {
          items.push({
            type: 'incident',
            id: i.id,
            title: isAuth ? (i.id + ': ' + i.category + ' (' + i.programme + ')') : ('Restricted Safeguarding Case (' + i.id + ')'),
            reason: isAuth ? i.investigationStatus : 'Restricted — Authorised Safeguarding Review Required',
            owner: isAuth ? i.officer : 'Restricted Officer',
            badge: i.priority
          });
        });

        if (!items.length) {
          wrap.appendChild(el('p', 'p-4 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-body-sm text-light-on-surface-variant', 'No items currently awaiting review or escalation.'));
          return;
        }
        items.forEach(item => {
          const card = el('article', 'p-3.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-1.5');
          const top = el('div', 'flex flex-wrap items-center justify-between gap-2');
          top.appendChild(el('span', 'font-mono text-label-sm text-light-on-surface-variant', item.id + ' · ' + item.owner));
          top.appendChild(el('span', 'px-2 py-0.5 rounded-full font-label text-label-sm ' + badgeCls(item.badge), item.badge));
          card.appendChild(top);
          card.appendChild(el('h3', 'font-headline text-title-md text-light-on-surface', item.title));
          card.appendChild(el('p', 'font-body text-body-sm text-light-on-surface-variant', item.reason));
          const btns = el('div', 'flex flex-wrap gap-2 pt-1');
          const revBtn = el('button', 'px-3 py-1 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm', 'Review & Escalate');
          revBtn.type = 'button';
          revBtn.addEventListener('click', () => {
            if (item.type === 'incident' && state.role !== 'safeguarding_lead') {
              showBanner('Access restricted: Authorised safeguarding role required to review restricted incidents.');
              return;
            }
            openReviewModal(item.type, item.id, item.title);
          });
          btns.appendChild(revBtn);
          if (item.type === 'risk') {
            const rObj = RISKS.find(r => r.id === item.id);
            const asnBtn = el('button', 'px-3 py-1 rounded-full border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-sm', 'Assign Owner');
            asnBtn.type = 'button';
            asnBtn.addEventListener('click', () => { if (rObj) openAssignModal(rObj); });
            btns.appendChild(asnBtn);
          }
          card.appendChild(btns);
          wrap.appendChild(card);
        });
      }

      // --- 9. Activity & Audit History ---
      function renderActivity() {
        const list = document.getElementById('activity-timeline');
        clearEl(list);
        ACTIVITY_LOG.slice(0, 12).forEach(a => {
          const row = el('div', 'py-2.5 flex flex-wrap items-center justify-between gap-2');
          const left = el('div', 'flex flex-wrap items-baseline gap-2');
          left.appendChild(el('span', 'px-2 py-0.5 rounded-full bg-light-surface-container text-light-on-surface-variant font-label text-label-sm', a.actor));
          left.appendChild(el('span', 'font-body text-body-sm text-light-on-surface', a.text));
          row.appendChild(left);
          row.appendChild(el('span', 'font-mono text-label-sm tabular-nums text-light-on-surface-variant', a.time));
          list.appendChild(row);
        });
      }

      // --- Accessible Nested Modals & Focus Trap ---
      const modalStack = [];
      let activeModalEntry = null;
      function getFocusable(c) {
        return Array.from(c.querySelectorAll('a[href], button:not([disabled]), select:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'))
          .filter(x => !x.hasAttribute('hidden') && !x.closest('[hidden]') && x.getClientRects().length > 0);
      }
      function openModal(id, focusId, opts) {
        const returnFocusEl = document.activeElement;
        if (activeModalEntry && activeModalEntry.id !== id) {
          activeModalEntry.returnFocusEl = returnFocusEl;
          modalStack.push(activeModalEntry);
          const prevEl = document.getElementById(activeModalEntry.id);
          if (prevEl) prevEl.hidden = true;
        }
        activeModalEntry = {
          id,
          focusId,
          returnFocusEl: activeModalEntry && activeModalEntry.id === id ? activeModalEntry.returnFocusEl : returnFocusEl,
          refreshFn: opts && typeof opts.refreshFn === 'function' ? opts.refreshFn : null
        };
        const m = document.getElementById(id);
        m.hidden = false;
        document.body.style.overflow = 'hidden';
        const target = document.getElementById(focusId) || getFocusable(m)[0] || m;
        if (target && typeof target.focus === 'function') target.focus();
      }
      function closeModal(id) {
        const m = document.getElementById(id);
        if (!m || m.hidden) return;
        m.hidden = true;
        if (activeModalEntry && activeModalEntry.id === id) {
          const closedEntry = activeModalEntry;
          if (modalStack.length) {
            activeModalEntry = modalStack.pop();
            const parentEl = document.getElementById(activeModalEntry.id);
            if (parentEl) parentEl.hidden = false;
            if (typeof activeModalEntry.refreshFn === 'function') activeModalEntry.refreshFn();
            document.body.style.overflow = 'hidden';
            const restoreEl = (closedEntry.returnFocusEl && document.contains(closedEntry.returnFocusEl))
              ? closedEntry.returnFocusEl
              : (document.getElementById(activeModalEntry.focusId) || (parentEl ? getFocusable(parentEl)[0] : null));
            if (restoreEl && typeof restoreEl.focus === 'function') restoreEl.focus();
          } else {
            activeModalEntry = null;
            document.body.style.overflow = '';
            const r = closedEntry.returnFocusEl;
            if (r && typeof r.focus === 'function' && document.contains(r)) r.focus();
          }
        } else {
          const idx = modalStack.findIndex(entry => entry.id === id);
          if (idx !== -1) modalStack.splice(idx, 1);
          if (!activeModalEntry) document.body.style.overflow = '';
        }
      }
      document.querySelectorAll('[data-close-modal]').forEach(b => b.addEventListener('click', () => closeModal(b.getAttribute('data-close-modal'))));
      ['risk-workspace-modal', 'inc-workspace-modal', 'risk-modal', 'assess-modal', 'assign-modal', 'report-inc-modal', 'action-modal', 'action-progress-modal', 'review-modal', 'close-modal', 'export-modal'].forEach(id => {
        const m = document.getElementById(id);
        m.addEventListener('click', e => { if (e.target === m) closeModal(id); });
      });
      document.addEventListener('keydown', e => {
        if (e.key === 'Escape') {
          if (activeModalEntry) closeModal(activeModalEntry.id);
          closeAllDropdowns();
          return;
        }
        if (e.key === 'Tab' && activeModalEntry) {
          const modal = document.getElementById(activeModalEntry.id);
          const f = getFocusable(modal);
          if (!f.length) { e.preventDefault(); return; }
          if (e.shiftKey && (document.activeElement === f[0] || !modal.contains(document.activeElement))) { e.preventDefault(); f[f.length - 1].focus(); }
          else if (!e.shiftKey && (document.activeElement === f[f.length - 1] || !modal.contains(document.activeElement))) { e.preventDefault(); f[0].focus(); }
        }
      });

      // --- 3. Risk Assessment Workspace ---
      function openRiskWorkspace(r) {
        let activeTab = 'overview';
        function renderRwsChrome() {
          document.getElementById('rws-title').textContent = r.id + ' — ' + r.title;
          const badges = document.getElementById('rws-badges');
          clearEl(badges);
          badges.appendChild(el('span', 'px-2.5 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm', r.category));
          badges.appendChild(el('span', 'px-2.5 py-0.5 rounded-full font-label text-label-sm ' + badgeCls(r.severity), r.severity));
          badges.appendChild(el('span', 'px-2.5 py-0.5 rounded-full font-label text-label-sm ' + badgeCls(r.status), r.status));

          const bar = document.getElementById('rws-actions-bar');
          clearEl(bar);
          [
            { label: 'Edit Risk', fn: () => openRiskModal(r) },
            { label: 'Assess Risk', fn: () => openAssessModal(r) },
            { label: 'Assign Risk Owner', fn: () => openAssignModal(r) },
            { label: 'Review & Escalate', fn: () => openReviewModal('risk', r.id, r.id + ': ' + r.title) }
          ].forEach(act => {
            const b = el('button', 'px-3 py-1.5 rounded-full border border-light-outline-variant bg-light-surface-container-low font-label text-label-sm hover:bg-light-surface-container', act.label);
            b.type = 'button';
            b.addEventListener('click', act.fn);
            bar.appendChild(b);
          });
          if (r.status !== 'Mitigated' && r.status !== 'Closed') {
            const mitBtn = el('button', 'px-3 py-1.5 rounded-full border border-light-primary text-light-primary bg-light-primary-container/40 font-label text-label-sm hover:bg-light-primary-container', 'Mark Mitigated');
            mitBtn.type = 'button';
            mitBtn.addEventListener('click', () => {
              r.status = 'Mitigated';
              r.history.unshift({ time: formatStamp(), actor: CURRENT_USER, text: 'Mitigation controls verified — marked Mitigated.' });
              logActivity('Marked ' + r.id + ' as Mitigated.');
              showBanner('Marked ' + r.id + ' as Mitigated.');
              refreshAll();
              renderRwsChrome();
              renderRws();
            });
            bar.appendChild(mitBtn);
          }
          if (r.status !== 'Closed') {
            const clBtn = el('button', 'px-3 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm', 'Close Risk');
            clBtn.type = 'button';
            clBtn.addEventListener('click', () => openCloseModal('risk', r.id, r.id + ' — ' + r.title));
            bar.appendChild(clBtn);
          }
        }

        const tabs = [
          { id: 'overview', label: 'Assessment & Overview' },
          { id: 'controls', label: 'Controls & Mitigation Actions' },
          { id: 'history', label: 'Review & Audit History' }
        ];
        function renderRws() {
          const tablist = document.getElementById('rws-tablist');
          const panel = document.getElementById('rws-tabpanel');
          clearEl(tablist);
          tabs.forEach((t, idx) => {
            const isSel = activeTab === t.id;
            const b = el('button', 'px-3 py-1.5 rounded-full font-label text-label-sm ' + (isSel ? 'bg-light-primary text-light-on-primary' : 'bg-light-surface-container-low text-light-on-surface'), t.label);
            b.type = 'button';
            b.id = 'rws-tab-' + t.id;
            b.setAttribute('role', 'tab');
            b.setAttribute('aria-selected', String(isSel));
            b.setAttribute('aria-controls', 'rws-tabpanel');
            b.setAttribute('tabindex', isSel ? '0' : '-1');
            b.addEventListener('click', () => { activeTab = t.id; renderRws(); });
            b.addEventListener('keydown', e => {
              let nextIdx = null;
              if (e.key === 'ArrowRight') nextIdx = (idx + 1) % tabs.length;
              else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + tabs.length) % tabs.length;
              if (nextIdx !== null) {
                e.preventDefault();
                activeTab = tabs[nextIdx].id;
                renderRws();
                document.getElementById('rws-tab-' + activeTab).focus();
              }
            });
            tablist.appendChild(b);
          });
          panel.setAttribute('aria-labelledby', 'rws-tab-' + activeTab);
          clearEl(panel);
          function kv(k, v) {
            const p = el('p', 'font-body text-body-sm');
            p.appendChild(el('strong', 'text-light-on-surface', k + ': '));
            p.appendChild(el('span', 'text-light-on-surface-variant', v));
            panel.appendChild(p);
          }
          if (activeTab === 'overview') {
            kv('Description', r.description);
            kv('Potential Consequences', r.consequences);
            kv('Likelihood & Impact', 'Likelihood ' + r.likelihood + '/5 × Impact ' + r.impact + '/5 → ' + r.severity + ' Severity');
            kv('Assigned Owner', r.owner + ' · Review Date: ' + r.reviewDate + ' · Target Resolution: ' + r.targetDate);
          } else if (activeTab === 'controls') {
            kv('Existing Controls', r.controls);
            kv('Mitigation Strategy', r.strategy);
            const relActs = MITIGATION_ACTIONS.filter(a => a.refId === r.id);
            panel.appendChild(el('h3', 'font-headline text-title-md text-light-on-surface mt-1', 'Related Mitigation Actions'));
            if (!relActs.length) panel.appendChild(el('p', 'text-body-sm text-light-on-surface-variant', 'No mitigation actions linked yet.'));
            relActs.forEach(a => panel.appendChild(el('div', 'p-2.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-body-sm', a.id + ' · ' + a.title + ' (' + a.status + ' · ' + a.pct + '%)')));
          } else {
            if (r.reviews.length) {
              panel.appendChild(el('h3', 'font-headline text-title-md text-light-on-surface', 'Preserved Review Decisions'));
              r.reviews.forEach(rv => panel.appendChild(el('div', 'p-2.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-body-sm', rv.timestamp + ' · ' + rv.reviewer + ' [' + rv.decision + '] — ' + rv.comments)));
            }
            panel.appendChild(el('h3', 'font-headline text-title-md text-light-on-surface mt-1', 'Audit Trail'));
            r.history.forEach(h => panel.appendChild(el('div', 'p-2.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant font-mono text-label-sm', h.time + ' · [' + h.actor + '] — ' + h.text)));
          }
        }
        function refreshRiskWorkspace() {
          renderRwsChrome();
          renderRws();
        }
        refreshRiskWorkspace();
        openModal('risk-workspace-modal', 'rws-title', { refreshFn: refreshRiskWorkspace });
      }

      // --- 5. Incident Detail Workspace (Restricted) ---
      function openIncidentWorkspace(inc) {
        if (state.role !== 'safeguarding_lead') {
          showBanner('Access restricted: Only Designated Safeguarding Leads can open confidential incident workspaces.');
          return;
        }
        function refreshIncidentWorkspace() {
          document.getElementById('iws-title').textContent = inc.id + ' — ' + inc.category;
          const badges = document.getElementById('iws-badges');
          clearEl(badges);
          badges.appendChild(el('span', 'px-2.5 py-0.5 rounded-full font-label text-label-sm ' + badgeCls(inc.priority), inc.priority));
          badges.appendChild(el('span', 'px-2.5 py-0.5 rounded-full font-label text-label-sm ' + badgeCls(inc.investigationStatus), inc.investigationStatus));
          badges.appendChild(el('span', 'px-2.5 py-0.5 rounded-full font-label text-label-sm ' + badgeCls(inc.resolutionStatus), inc.resolutionStatus));

          const bar = document.getElementById('iws-actions-bar');
          clearEl(bar);
          const revBtn = el('button', 'px-3 py-1.5 rounded-full border border-light-outline-variant bg-light-surface-container-low font-label text-label-sm', 'Review & Escalate');
          revBtn.type = 'button';
          revBtn.addEventListener('click', () => openReviewModal('incident', inc.id, inc.id + ': ' + inc.category));
          bar.appendChild(revBtn);
          if (inc.resolutionStatus !== 'Resolved' && inc.resolutionStatus !== 'Closed') {
            const clBtn = el('button', 'px-3 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm', 'Close Incident');
            clBtn.type = 'button';
            clBtn.addEventListener('click', () => openCloseModal('incident', inc.id, inc.id + ' — ' + inc.category));
            bar.appendChild(clBtn);
          }

          const body = document.getElementById('iws-body');
          clearEl(body);
          function kv(k, v) {
            const p = el('p', 'font-body text-body-sm');
            p.appendChild(el('strong', 'text-light-on-surface', k + ': '));
            p.appendChild(el('span', 'text-light-on-surface-variant', v));
            body.appendChild(p);
          }
          kv('Incident Summary', inc.summary);
          kv('Confidential Report Details', inc.confidentialDetails);
          kv('Immediate Safety Measures', inc.immediateMeasures);
          kv('Assigned Safeguarding Officer', inc.officer + ' · Date Reported: ' + inc.dateReported);
          kv('Investigation Steps', inc.steps.join(' · '));
          kv('Evidence Reference Records', inc.evidenceRefs.join(' · '));
          kv('Actions Taken', inc.actionsTaken);
          if (inc.closureNotes) kv('Resolution & Closure Notes', inc.closureNotes);
          body.appendChild(el('h3', 'font-headline text-title-md text-light-on-surface mt-1', 'Review & Approval History'));
          if (!inc.reviews.length) body.appendChild(el('p', 'text-body-sm text-light-on-surface-variant', 'No review decisions recorded yet.'));
          inc.reviews.forEach(rv => body.appendChild(el('div', 'p-2.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-body-sm', rv.timestamp + ' · ' + rv.reviewer + ' [' + rv.decision + '] — ' + rv.comments)));
        }
        refreshIncidentWorkspace();
        openModal('inc-workspace-modal', 'iws-title', { refreshFn: refreshIncidentWorkspace });
      }

      // --- Modal Handlers ---
      function openRiskModal(r) {
        document.getElementById('risk-form-error').hidden = true;
        document.getElementById('risk-form').reset();
        if (r) {
          document.getElementById('risk-modal-title').textContent = 'Edit Risk (' + r.id + ')';
          document.getElementById('risk-edit-id').value = r.id;
          document.getElementById('rk-title').value = r.title;
          document.getElementById('rk-cat').value = r.category;
          document.getElementById('rk-dept').value = r.dept;
          document.getElementById('rk-like').value = String(r.likelihood);
          document.getElementById('rk-imp').value = String(r.impact);
          document.getElementById('rk-owner').value = r.owner;
          document.getElementById('rk-rev-date').value = r.reviewDate;
          document.getElementById('rk-desc').value = r.description;
          document.getElementById('rk-strategy').value = r.strategy;
        } else {
          document.getElementById('risk-modal-title').textContent = 'Add New Risk';
          document.getElementById('risk-edit-id').value = '';
          document.getElementById('rk-rev-date').value = daysOffsetISO(14);
        }
        openModal('risk-modal', 'risk-modal-title');
      }
      document.getElementById('open-add-risk-btn').addEventListener('click', () => openRiskModal(null));
      document.getElementById('risk-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('risk-form-error');
        const editId = document.getElementById('risk-edit-id').value;
        const title = document.getElementById('rk-title').value.trim();
        const category = document.getElementById('rk-cat').value;
        const dept = document.getElementById('rk-dept').value.trim();
        const likelihood = Number(document.getElementById('rk-like').value);
        const impact = Number(document.getElementById('rk-imp').value);
        const owner = document.getElementById('rk-owner').value;
        const reviewDate = document.getElementById('rk-rev-date').value;
        const description = document.getElementById('rk-desc').value.trim();
        const strategy = document.getElementById('rk-strategy').value.trim();
        if (!title || !dept || !isValidISODate(reviewDate) || !description || !strategy || !VALID_MEMBERS.includes(owner) || !Number.isInteger(likelihood) || likelihood < 1 || likelihood > 5 || !Number.isInteger(impact) || impact < 1 || impact > 5) {
          err.textContent = 'Please complete all required risk fields with valid 1–5 ratings, review date, and owner.';
          err.hidden = false;
          return;
        }
        if (RISKS.some(x => x.id !== editId && x.title.toLowerCase() === title.toLowerCase() && x.dept.toLowerCase() === dept.toLowerCase())) {
          err.textContent = 'A risk with this title already exists in ' + dept + '.';
          err.hidden = false;
          return;
        }
        const severity = computeSeverity(likelihood, impact);
        err.hidden = true;
        if (editId) {
          const ex = RISKS.find(x => x.id === editId);
          if (!ex) {
            err.textContent = 'Selected risk record could not be found.';
            err.hidden = false;
            return;
          }
          Object.assign(ex, { title, category, dept, likelihood, impact, severity, owner, reviewDate, description, strategy });
          ex.history.unshift({ time: formatStamp(), actor: CURRENT_USER, text: 'Risk details updated (' + severity + ').' });
          logActivity('Updated risk ' + ex.id + ' (' + severity + ').');
          showBanner('Updated ' + ex.id + '.');
        } else {
          const nr = {
            id: 'RSK-' + (nextRiskSeq++), title, category, dept, likelihood, impact, severity, owner, reviewDate,
            status: severity === 'Critical' ? 'Awaiting Management Review' : 'Active',
            description, consequences: 'Organisational or programme delivery impact if unmitigated.',
            controls: 'Initial controls documented.', strategy, targetDate: daysOffsetISO(30),
            reviews: [], history: [{ time: formatStamp(), actor: CURRENT_USER, text: 'Risk created (' + severity + ').' }]
          };
          RISKS.unshift(nr);
          populateActionRefs();
          logActivity('Created risk ' + nr.id + ' (' + title + ').');
          showBanner('Added risk ' + nr.id + '.');
        }
        closeModal('risk-modal');
        refreshAll();
      });

      function openAssessModal(r) {
        document.getElementById('as-error').hidden = true;
        document.getElementById('as-risk-id').value = r.id;
        document.getElementById('as-risk-label').textContent = r.id + ' — ' + r.title;
        document.getElementById('as-like').value = String(r.likelihood);
        document.getElementById('as-imp').value = String(r.impact);
        document.getElementById('as-controls').value = r.controls;
        document.getElementById('as-note').value = '';
        updateAssessPreview();
        openModal('assess-modal', 'assess-title');
      }
      function updateAssessPreview() {
        const l = Number(document.getElementById('as-like').value);
        const i = Number(document.getElementById('as-imp').value);
        document.getElementById('as-computed-sev').textContent = 'Calculated Severity: ' + computeSeverity(l, i) + ' (Score ' + (l * i) + '/25)';
      }
      document.getElementById('as-like').addEventListener('change', updateAssessPreview);
      document.getElementById('as-imp').addEventListener('change', updateAssessPreview);
      document.getElementById('assess-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('as-error');
        const id = document.getElementById('as-risk-id').value;
        const l = Number(document.getElementById('as-like').value);
        const i = Number(document.getElementById('as-imp').value);
        const controls = document.getElementById('as-controls').value.trim();
        const note = document.getElementById('as-note').value.trim();
        const r = RISKS.find(x => x.id === id);
        if (!r) {
          err.textContent = 'Selected risk record could not be found.';
          err.hidden = false;
          return;
        }
        if (!Number.isInteger(l) || l < 1 || l > 5 || !Number.isInteger(i) || i < 1 || i > 5) {
          err.textContent = 'Likelihood and impact must be whole numbers between 1 and 5.';
          err.hidden = false;
          return;
        }
        if (!controls || !note) {
          err.textContent = 'Updated controls and assessment rationale are required.';
          err.hidden = false;
          return;
        }
        const prevLike = r.likelihood;
        const prevImp = r.impact;
        const prevSev = r.severity;
        const prevControls = r.controls;
        r.likelihood = l;
        r.impact = i;
        r.severity = computeSeverity(l, i);
        r.controls = controls;
        if (r.status === 'Needs Reassessment') r.status = 'Active';
        r.history.unshift({
          time: formatStamp(),
          actor: CURRENT_USER,
          text: 'Reassessed: L' + prevLike + '×I' + prevImp + ' (' + prevSev + ') → L' + l + '×I' + i + ' (' + r.severity + '). Prev controls: "' + prevControls + '". Rationale: ' + note
        });
        logActivity('Assessed ' + r.id + ' (' + prevSev + ' → ' + r.severity + ').');
        showBanner('Assessment saved for ' + r.id + '.');
        closeModal('assess-modal');
        refreshAll();
      });

      function openAssignModal(r) {
        document.getElementById('assign-error').hidden = true;
        document.getElementById('assign-risk-id').value = r.id;
        document.getElementById('assign-risk-label').textContent = r.id + ' — ' + r.title;
        document.getElementById('assign-person').value = r.owner;
        document.getElementById('assign-reason').value = '';
        openModal('assign-modal', 'assign-title');
      }
      document.getElementById('assign-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('assign-error');
        const id = document.getElementById('assign-risk-id').value;
        const person = document.getElementById('assign-person').value;
        const reason = document.getElementById('assign-reason').value.trim();
        const r = RISKS.find(x => x.id === id);
        if (!r) { err.textContent = 'Selected risk record could not be found.'; err.hidden = false; return; }
        if (!VALID_MEMBERS.includes(person) || !reason) { err.textContent = 'Select a valid owner and enter an assignment note.'; err.hidden = false; return; }
        r.owner = person;
        r.history.unshift({ time: formatStamp(), actor: CURRENT_USER, text: 'Assigned owner to ' + person + ' (' + reason + ').' });
        logActivity('Assigned ' + r.id + ' to ' + person + '.');
        showBanner('Assigned ' + r.id + ' to ' + person + '.');
        closeModal('assign-modal');
        refreshAll();
      });

      function openReportIncModal() {
        document.getElementById('inc-error').hidden = true;
        document.getElementById('inc-form').reset();
        document.getElementById('inc-date').value = TODAY_ISO;
        openModal('report-inc-modal', 'inc-modal-title');
      }
      document.getElementById('open-report-inc-btn').addEventListener('click', openReportIncModal);
      document.getElementById('sg-report-btn-2').addEventListener('click', openReportIncModal);
      document.getElementById('inc-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('inc-error');
        const category = document.getElementById('inc-cat').value;
        const dateReported = document.getElementById('inc-date').value;
        const programme = document.getElementById('inc-prog').value.trim();
        const officer = document.getElementById('inc-officer').value;
        const priority = document.getElementById('inc-pri').value;
        const summary = document.getElementById('inc-summary').value.trim();
        const immediateMeasures = document.getElementById('inc-measures').value.trim();
        if (!isValidISODate(dateReported) || !programme || !summary || !immediateMeasures || !VALID_MEMBERS.includes(officer)) {
          err.textContent = 'All incident fields, assigned officer, and immediate safety measures are required.';
          err.hidden = false;
          return;
        }
        const ni = {
          id: 'INC-' + (nextIncSeq++), category, dateReported, programme, officer, priority,
          investigationStatus: 'Under Investigation', resolutionStatus: 'Open',
          summary, confidentialDetails: 'Restricted intake logged in demo session.',
          immediateMeasures, steps: ['Initial safeguarding intake recorded'], evidenceRefs: ['Pending attachment'],
          actionsTaken: immediateMeasures, reviews: [], closureNotes: ''
        };
        INCIDENTS.unshift(ni);
        populateActionRefs();
        logActivity('Logged a restricted safeguarding intake record (details protected).');
        showBanner('Logged restricted safeguarding intake ' + ni.id + ' (details protected).');
        closeModal('report-inc-modal');
        refreshAll();
      });

      document.getElementById('open-add-action-btn').addEventListener('click', () => {
        document.getElementById('act-error').hidden = true;
        document.getElementById('action-form').reset();
        document.getElementById('act-due').value = daysOffsetISO(7);
        openModal('action-modal', 'act-modal-title');
      });
      document.getElementById('action-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('act-error');
        const refId = document.getElementById('act-ref').value;
        const title = document.getElementById('act-title').value.trim();
        const owner = document.getElementById('act-owner').value;
        const priority = document.getElementById('act-pri').value;
        const dueDate = document.getElementById('act-due').value;
        const status = document.getElementById('act-status').value;
        const refExists = RISKS.some(r => r.id === refId) || INCIDENTS.some(inc => inc.id === refId);
        if (!refExists) {
          err.textContent = 'Selected linked risk or incident record does not exist.';
          err.hidden = false;
          return;
        }
        if (!title || !VALID_MEMBERS.includes(owner) || !isValidISODate(dueDate)) {
          err.textContent = 'Enter a valid action title, owner, and due date.';
          err.hidden = false;
          return;
        }
        const initPct = status === 'Not Started' ? 0 : (status === 'Completed' ? 100 : 25);
        const na = {
          id: 'ACT-' + (nextActSeq++), refId, title, owner, priority, dueDate, pct: initPct, status,
          history: [{ time: formatStamp(), actor: CURRENT_USER, status, pct: initPct, note: 'Action created.' }]
        };
        MITIGATION_ACTIONS.unshift(na);
        const refAuditLabel = refId.startsWith('INC-') ? 'a restricted safeguarding case' : refId;
        logActivity('Created mitigation action ' + na.id + ' for ' + refAuditLabel + '.');
        showBanner('Created mitigation action ' + na.id + '.');
        closeModal('action-modal');
        refreshAll();
      });

      function openProgressModal(a) {
        document.getElementById('prog-error').hidden = true;
        document.getElementById('prog-act-id').value = a.id;
        const refDisplay = (state.role !== 'safeguarding_lead' && a.refId.startsWith('INC-')) ? 'Restricted Case' : a.refId;
        document.getElementById('prog-act-label').textContent = a.id + ' (' + refDisplay + ') — ' + a.title;
        document.getElementById('prog-status').value = a.status;
        document.getElementById('prog-pct').value = String(a.pct);
        document.getElementById('prog-note').value = '';
        openModal('action-progress-modal', 'prog-modal-title');
      }
      document.getElementById('prog-status').addEventListener('change', e => {
        if (e.target.value === 'Completed') document.getElementById('prog-pct').value = '100';
        else if (e.target.value === 'Not Started') document.getElementById('prog-pct').value = '0';
      });
      document.getElementById('prog-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('prog-error');
        const id = document.getElementById('prog-act-id').value;
        const status = document.getElementById('prog-status').value;
        const pct = Number(document.getElementById('prog-pct').value);
        const note = document.getElementById('prog-note').value.trim();
        const a = MITIGATION_ACTIONS.find(x => x.id === id);
        if (!a) {
          err.textContent = 'Selected mitigation action could not be found.';
          err.hidden = false;
          return;
        }
        if (!note || !Number.isFinite(pct) || pct < 0 || pct > 100) {
          err.textContent = 'Enter a valid completion % (0–100) and progress note.';
          err.hidden = false;
          return;
        }
        if (status === 'Not Started' && pct !== 0) {
          err.textContent = 'Not Started actions must have 0% completion.';
          err.hidden = false;
          return;
        }
        if (status === 'In Progress' && (pct <= 0 || pct >= 100)) {
          err.textContent = 'In Progress actions must have completion strictly between 1% and 99%.';
          err.hidden = false;
          return;
        }
        if (status === 'Completed' && pct !== 100) {
          err.textContent = 'Completed actions must have 100% completion.';
          err.hidden = false;
          return;
        }
        a.status = status;
        a.pct = pct;
        if (!Array.isArray(a.history)) a.history = [];
        a.history.unshift({ time: formatStamp(), actor: CURRENT_USER, status, pct, note });
        logActivity('Updated ' + a.id + ' progress to ' + status + ' (' + pct + '%): ' + note);
        showBanner('Updated ' + a.id + ' (' + pct + '%). Linked risks and incidents remain open until formally reviewed.');
        closeModal('action-progress-modal');
        refreshAll();
      });

      const PERMITTED_REVIEW_DECISIONS = ['Approved', 'Escalated', 'Reassessment Requested'];
      function openReviewModal(type, id, summary) {
        if (type === 'incident' && state.role !== 'safeguarding_lead') {
          showBanner('Access restricted: Only Designated Safeguarding Leads can review restricted incidents.');
          return;
        }
        document.getElementById('rev-error').hidden = true;
        document.getElementById('rev-target-type').value = type;
        document.getElementById('rev-target-id').value = id;
        document.getElementById('rev-summary').textContent = summary;
        document.getElementById('rev-comments').value = '';
        openModal('review-modal', 'rev-modal-title');
      }
      document.getElementById('review-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('rev-error');
        const type = document.getElementById('rev-target-type').value;
        const id = document.getElementById('rev-target-id').value;
        const decision = document.getElementById('rev-decision').value;
        const comments = document.getElementById('rev-comments').value.trim();
        if (!PERMITTED_REVIEW_DECISIONS.includes(decision)) {
          err.textContent = 'Select a permitted review decision.';
          err.hidden = false;
          return;
        }
        if (!comments) { err.textContent = 'Review rationale is required.'; err.hidden = false; return; }
        const stamp = formatStamp();
        if (type === 'risk') {
          const r = RISKS.find(x => x.id === id);
          if (!r) { err.textContent = 'Target risk record could not be found.'; err.hidden = false; return; }
          r.reviews.unshift({ reviewer: CURRENT_USER, decision, comments, timestamp: stamp });
          r.status = decision === 'Approved' ? 'Review Approved' : (decision === 'Escalated' ? 'Awaiting Management Review' : 'Needs Reassessment');
          r.history.unshift({ time: stamp, actor: CURRENT_USER, text: 'Review decision: ' + decision + ' — ' + comments });
          logActivity('Recorded review decision "' + decision + '" for ' + id + '.');
        } else if (type === 'incident') {
          if (state.role !== 'safeguarding_lead') {
            err.textContent = 'Access restricted: Authorised safeguarding role required to review restricted incidents.';
            err.hidden = false;
            return;
          }
          const inc = INCIDENTS.find(x => x.id === id);
          if (!inc) { err.textContent = 'Target safeguarding incident could not be found.'; err.hidden = false; return; }
          inc.reviews.unshift({ reviewer: CURRENT_USER, decision, comments, timestamp: stamp });
          const hasOpenActions = MITIGATION_ACTIONS.some(a => a.refId === inc.id && a.status !== 'Completed');
          const readyForComplete = Array.isArray(inc.steps) && inc.steps.length > 0 && Boolean(inc.immediateMeasures && inc.immediateMeasures.trim()) && !hasOpenActions;
          if (decision === 'Approved') {
            inc.investigationStatus = readyForComplete ? 'Review Complete' : 'Authorised Review Recorded';
          } else {
            inc.investigationStatus = 'Awaiting Authorised Review';
          }
          logActivity('Recorded authorised review decision for a restricted safeguarding case.');
        } else if (type === 'action') {
          const a = MITIGATION_ACTIONS.find(x => x.id === id);
          if (!a) { err.textContent = 'Target mitigation action could not be found.'; err.hidden = false; return; }
          if (decision === 'Approved') { a.status = 'Completed'; a.pct = 100; }
          else a.status = 'In Progress';
          if (!Array.isArray(a.history)) a.history = [];
          a.history.unshift({ time: stamp, actor: CURRENT_USER, status: a.status, pct: a.pct, note: 'Review (' + decision + '): ' + comments });
          logActivity('Recorded review decision "' + decision + '" for ' + id + '.');
        } else {
          err.textContent = 'Invalid review target type.';
          err.hidden = false;
          return;
        }
        showBanner('Review decision (' + decision + ') preserved for ' + (type === 'incident' ? 'restricted safeguarding case' : id) + '.');
        closeModal('review-modal');
        refreshAll();
      });

      function openCloseModal(type, id, summary) {
        if (type === 'incident' && state.role !== 'safeguarding_lead') {
          showBanner('Access restricted: Only Designated Safeguarding Leads can close restricted incidents.');
          return;
        }
        if (type === 'risk') {
          const r = RISKS.find(x => x.id === id);
          if (!r || r.status === 'Closed') {
            showBanner(!r ? 'Target risk record not found.' : (r.id + ' is already closed.'));
            return;
          }
        } else if (type === 'incident') {
          const inc = INCIDENTS.find(x => x.id === id);
          if (!inc || inc.resolutionStatus === 'Closed' || inc.resolutionStatus === 'Resolved') {
            showBanner(!inc ? 'Target incident record not found.' : (inc.id + ' is already closed or resolved.'));
            return;
          }
        }
        document.getElementById('cl-error').hidden = true;
        document.getElementById('cl-type').value = type;
        document.getElementById('cl-id').value = id;
        document.getElementById('cl-summary').textContent = summary;
        document.getElementById('cl-notes').value = '';
        document.getElementById('cl-confirm').checked = false;
        openModal('close-modal', 'close-modal-title');
      }
      document.getElementById('close-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('cl-error');
        const type = document.getElementById('cl-type').value;
        const id = document.getElementById('cl-id').value;
        const notes = document.getElementById('cl-notes').value.trim();
        const ok = document.getElementById('cl-confirm').checked;
        if (!notes || !ok) { err.textContent = 'Closure notes and confirmation are required.'; err.hidden = false; return; }
        const stamp = formatStamp();
        if (type === 'risk') {
          const r = RISKS.find(x => x.id === id);
          if (!r) { err.textContent = 'Target risk record could not be found.'; err.hidden = false; return; }
          if (r.status === 'Closed') { err.textContent = 'This risk is already closed.'; err.hidden = false; return; }
          r.status = 'Closed';
          r.history.unshift({ time: stamp, actor: CURRENT_USER, text: 'Risk closed — ' + notes });
          logActivity('Closed ' + id + ' — ' + notes);
          showBanner('Closed ' + id + '.');
        } else if (type === 'incident') {
          if (state.role !== 'safeguarding_lead') {
            err.textContent = 'Access restricted: Authorised safeguarding role required to close restricted incidents.';
            err.hidden = false;
            return;
          }
          const inc = INCIDENTS.find(x => x.id === id);
          if (!inc) { err.textContent = 'Target safeguarding incident could not be found.'; err.hidden = false; return; }
          if (inc.resolutionStatus === 'Closed' || inc.resolutionStatus === 'Resolved') {
            err.textContent = 'This safeguarding incident is already closed or resolved.';
            err.hidden = false;
            return;
          }
          inc.resolutionStatus = 'Closed';
          inc.investigationStatus = 'Review Complete';
          inc.closureNotes = inc.closureNotes ? (inc.closureNotes + ' | ' + notes) : notes;
          inc.reviews.unshift({ reviewer: CURRENT_USER, decision: 'Closed', comments: notes, timestamp: stamp });
          logActivity('Closed a restricted safeguarding case (closure notes protected).');
          showBanner('Closed restricted safeguarding case.');
        } else {
          err.textContent = 'Invalid closure target type.';
          err.hidden = false;
          return;
        }
        closeModal('close-modal');
        refreshAll();
      });

      document.getElementById('export-risk-btn').addEventListener('click', () => {
        const lines = ['RiskID,Title,Category,Department,Likelihood,Impact,Severity,Owner,ReviewDate,Status'];
        RISKS.forEach(r => {
          lines.push([r.id, r.title, r.category, r.dept, r.likelihood, r.impact, r.severity, r.owner, r.reviewDate, r.status].map(csvCell).join(','));
        });
        document.getElementById('export-preview-text').textContent = lines.join('\n');
        openModal('export-modal', 'export-title');
      });

      // --- Refresh & Wiring ---
      function refreshAll() {
        renderKPIs();
        renderAnalytics();
        renderRiskRegister();
        renderIncidents();
        renderActions();
        renderQueue();
        renderActivity();
      }

      document.getElementById('role-view-select').addEventListener('change', e => {
        state.role = e.target.value;
        populateActionRefs();
        renderIncidents();
        renderActions();
        renderQueue();
      });
      document.getElementById('matrix-clear-btn').addEventListener('click', () => { state.matrixCell = null; renderAnalytics(); renderRiskRegister(); });
      document.getElementById('header-search-input').addEventListener('input', e => { state.search = e.target.value; state.page = 1; document.getElementById('reg-search').value = state.search; renderRiskRegister(); });
      document.getElementById('reg-search').addEventListener('input', e => { state.search = e.target.value; state.page = 1; document.getElementById('header-search-input').value = state.search; renderRiskRegister(); });
      document.getElementById('reg-category').addEventListener('change', e => { state.category = e.target.value; state.page = 1; renderRiskRegister(); });
      document.getElementById('reg-severity').addEventListener('change', e => { state.severity = e.target.value; state.page = 1; renderRiskRegister(); });
      document.getElementById('reg-sort').addEventListener('change', e => { state.sortBy = e.target.value; renderRiskRegister(); });
      document.getElementById('reg-page-size').addEventListener('change', e => { state.pageSize = Number(e.target.value); state.page = 1; renderRiskRegister(); });
      document.getElementById('reg-prev-btn').addEventListener('click', () => { if (state.page > 1) { state.page--; renderRiskRegister(); } });
      document.getElementById('reg-next-btn').addEventListener('click', () => { state.page++; renderRiskRegister(); });
      document.getElementById('reset-filters-btn').addEventListener('click', () => {
        state.search = ''; state.category = 'all'; state.severity = 'all'; state.sortBy = 'sev-desc'; state.matrixCell = null; state.page = 1;
        document.getElementById('reg-search').value = '';
        document.getElementById('header-search-input').value = '';
        document.getElementById('reg-category').value = 'all';
        document.getElementById('reg-severity').value = 'all';
        document.getElementById('reg-sort').value = 'sev-desc';
        renderAnalytics();
        renderRiskRegister();
      });
      document.getElementById('close-status-banner').addEventListener('click', () => { document.getElementById('status-banner').hidden = true; });

      // Sidebar & Header Dropdowns
      const sidebar = document.getElementById('admin-sidebar');
      const backdrop = document.getElementById('sidebar-backdrop');
      const openSidebarBtn = document.getElementById('open-sidebar-btn');
      const collapseSidebarBtn = document.getElementById('collapse-sidebar-btn');
      openSidebarBtn.addEventListener('click', () => { sidebar.classList.remove('-translate-x-full'); backdrop.hidden = false; openSidebarBtn.setAttribute('aria-expanded', 'true'); });
      function closeSidebar() { sidebar.classList.add('-translate-x-full'); backdrop.hidden = true; openSidebarBtn.setAttribute('aria-expanded', 'false'); }
      document.getElementById('close-sidebar-btn').addEventListener('click', closeSidebar);
      backdrop.addEventListener('click', closeSidebar);
      collapseSidebarBtn.addEventListener('click', () => { const isHidden = sidebar.classList.toggle('lg:hidden'); collapseSidebarBtn.setAttribute('aria-expanded', String(!isHidden)); });

      const notifBtn = document.getElementById('notif-menu-btn');
      const notifDrop = document.getElementById('notif-dropdown');
      const accBtn = document.getElementById('account-menu-btn');
      const accDrop = document.getElementById('account-dropdown');
      function closeAllDropdowns() {
        notifDrop.hidden = true; accDrop.hidden = true;
        notifBtn.setAttribute('aria-expanded', 'false'); accBtn.setAttribute('aria-expanded', 'false');
      }
      notifBtn.addEventListener('click', e => { e.stopPropagation(); const n = notifDrop.hidden; closeAllDropdowns(); notifDrop.hidden = !n; notifBtn.setAttribute('aria-expanded', String(n)); });
      accBtn.addEventListener('click', e => { e.stopPropagation(); const n = accDrop.hidden; closeAllDropdowns(); accDrop.hidden = !n; accBtn.setAttribute('aria-expanded', String(n)); });
      document.addEventListener('click', e => {
        if (!notifDrop.hidden && !notifDrop.contains(e.target) && e.target !== notifBtn) closeAllDropdowns();
        if (!accDrop.hidden && !accDrop.contains(e.target) && e.target !== accBtn) closeAllDropdowns();
      });

      populateActionRefs();
      refreshAll();
    })();
