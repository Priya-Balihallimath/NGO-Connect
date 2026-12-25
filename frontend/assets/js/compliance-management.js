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
      const TODAY_ISO = toISODate(now);
      const CURRENT_USER = 'Rohan Mehta (Admin)';
      const VALID_MEMBERS = ['Rohan Mehta', 'Priya Sharma', 'Ananya Deshmukh', 'Meera Nair', 'Vikram Kulkarni'];
      const VALID_CATEGORIES = ['Registration and Renewal', 'Financial and Tax Compliance', 'Annual Reporting', 'Employment and Labour Compliance', 'Governance and Documentation', 'Other Regulatory Requirements'];
      const VALID_PERIODS = ['FY 2026–27', 'Q4 2026', 'Q3 2026'];
      const VALID_PRIORITIES = ['High', 'Medium', 'Low'];
      const VALID_STATUSES = ['Compliant', 'Action Required', 'Pending Review', 'Upcoming', 'Overdue', 'Not Applicable'];

      function isValidISODate(str) {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(str)) return false;
        const [y, m, d] = str.split('-').map(Number);
        const dt = new Date(y, m - 1, d);
        return dt.getFullYear() === y && dt.getMonth() === m - 1 && dt.getDate() === d;
      }

      document.getElementById('header-last-updated').textContent = 'Last Updated: ' + formatStamp();

      function csvCell(val) {
        const s = String(val === null || val === undefined ? '' : val);
        return /[",\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
      }

      // --- Sample Data ---
      let nextReqSeq = 107;
      const REQUIREMENTS = [
        {
          id: 'CMP-101', name: '12A Tax Exemption Annual Renewal', category: 'Financial and Tax Compliance',
          period: 'FY 2026–27', dueDate: daysOffsetISO(-18), responsible: 'Rohan Mehta', priority: 'High',
          status: 'Compliant', lastUpdated: daysOffsetISO(-20), applicability: 'Mandatory (Income Tax Act)',
          description: 'Maintain valid 12A charitable tax exemption registration and upload renewal acknowledgement.',
          evidenceReq: 'Form 10AC Renewal Certificate', completionNotes: 'Renewal certificate verified and archived for FY 2026–27.',
          history: [
            { time: daysOffsetISO(-25) + ' 10:00', actor: 'Rohan Mehta', text: 'Uploaded Form 10AC renewal acknowledgement.' },
            { time: daysOffsetISO(-20) + ' 15:30', actor: 'Rohan Mehta', statusTo: 'Compliant', text: 'Status updated to Compliant.' }
          ]
        },
        {
          id: 'CMP-102', name: '80G Donor Deduction Certificate Renewal', category: 'Registration and Renewal',
          period: 'Q4 2026', dueDate: daysOffsetISO(12), responsible: 'Ananya Deshmukh', priority: 'High',
          status: 'Pending Review', lastUpdated: daysOffsetISO(-2), applicability: 'Mandatory (Donor Tax Receipts)',
          description: 'Renew 80G approval so individual and corporate donors continue receiving tax deduction receipts.',
          evidenceReq: 'Updated 80G Certificate & Filing Receipt', completionNotes: 'Draft renewal packet submitted for internal sign-off.',
          history: [
            { time: daysOffsetISO(-2) + ' 11:15', actor: 'Ananya Deshmukh', statusTo: 'Pending Review', text: 'Submitted renewal packet for compliance review.' }
          ]
        },
        {
          id: 'CMP-103', name: 'Annual Statutory Financial Audit Filing', category: 'Annual Reporting',
          period: 'FY 2026–27', dueDate: daysOffsetISO(24), responsible: 'Priya Sharma', priority: 'High',
          status: 'Action Required', lastUpdated: daysOffsetISO(-4), applicability: 'Mandatory (Charity Commissioner)',
          description: 'Complete independent CA audit of annual receipts, programme expenditure, and balance sheet.',
          evidenceReq: 'Signed Balance Sheet, Income & Expenditure Statement', completionNotes: 'Awaiting final signature from external auditor.',
          history: [
            { time: daysOffsetISO(-4) + ' 14:20', actor: 'Priya Sharma', statusTo: 'Action Required', text: 'Updated status to Action Required pending CA sign-off.' }
          ]
        },
        {
          id: 'CMP-104', name: 'FCRA Quarterly Foreign Contribution Return', category: 'Financial and Tax Compliance',
          period: 'Q4 2026', dueDate: daysOffsetISO(-5), responsible: 'Priya Sharma', priority: 'High',
          status: 'Overdue', lastUpdated: daysOffsetISO(-6), applicability: 'Mandatory (FCRA Registered NGOs)',
          description: 'Declare quarterly foreign grant receipts and bank account balances on statutory portal.',
          evidenceReq: 'Quarterly Bank Statement & FCRA Return PDF', completionNotes: 'Bank reconciliation delayed by 4 days; filing in progress.',
          history: [
            { time: daysOffsetISO(-6) + ' 17:00', actor: 'Priya Sharma', statusTo: 'Overdue', text: 'Flagged as Overdue; reconciliation underway.' }
          ]
        },
        {
          id: 'CMP-105', name: 'EPF & Labour Welfare Monthly Remittance', category: 'Employment and Labour Compliance',
          period: 'Q4 2026', dueDate: daysOffsetISO(8), responsible: 'Meera Nair', priority: 'Medium',
          status: 'Upcoming', lastUpdated: daysOffsetISO(-10), applicability: 'Mandatory (Staff > 20)',
          description: 'Remit monthly employee provident fund contributions and file electronic challan.',
          evidenceReq: 'EPFO Payment Challan & Payroll Summary', completionNotes: 'Payroll register finalised.',
          history: [
            { time: daysOffsetISO(-10) + ' 09:45', actor: 'Meera Nair', statusTo: 'Upcoming', text: 'Scheduled monthly remittance.' }
          ]
        },
        {
          id: 'CMP-106', name: 'Annual Board Governance & Conflict Disclosure', category: 'Governance and Documentation',
          period: 'Q3 2026', dueDate: daysOffsetISO(-35), responsible: 'Vikram Kulkarni', priority: 'Medium',
          status: 'Compliant', lastUpdated: daysOffsetISO(-36), applicability: 'Mandatory (Board Charter)',
          description: 'Collect signed annual conflict-of-interest declarations from all trustees and senior officers.',
          evidenceReq: 'Signed Trustee Declarations & Minutes', completionNotes: 'All 7 board members signed declarations.',
          history: [
            { time: daysOffsetISO(-36) + ' 16:10', actor: 'Vikram Kulkarni', statusTo: 'Compliant', text: 'All trustee declarations verified; marked Compliant.' }
          ]
        }
      ];

      let nextDocSeq = 205;
      const DOCUMENTS = [
        { id: 'DOC-201', name: 'Form 10AC 12A Certificate', reqId: 'CMP-101', category: 'Registration Certificate', uploadDate: daysOffsetISO(-25), expiryDate: daysOffsetISO(340), status: 'Verified', by: 'Rohan Mehta', filename: 'form10ac_12a_demo.pdf', versions: [{ v: 'v1.0', date: daysOffsetISO(-25), by: 'Rohan Mehta', file: 'form10ac_12a_demo.pdf' }] },
        { id: 'DOC-202', name: '80G Renewal Application Pack', reqId: 'CMP-102', category: 'Tax Filing Receipt', uploadDate: daysOffsetISO(-2), expiryDate: daysOffsetISO(15), status: 'Pending Review', by: 'Ananya Deshmukh', filename: '80g_renewal_pack_demo.pdf', versions: [{ v: 'v1.0', date: daysOffsetISO(-2), by: 'Ananya Deshmukh', file: '80g_renewal_pack_demo.pdf' }] },
        { id: 'DOC-203', name: 'Draft Audited Financials FY26', reqId: 'CMP-103', category: 'Audit Report', uploadDate: daysOffsetISO(-5), expiryDate: '', status: 'Draft', by: 'Priya Sharma', filename: 'draft_audit_fy26_demo.pdf', versions: [{ v: 'v1.0', date: daysOffsetISO(-5), by: 'Priya Sharma', file: 'draft_audit_fy26_demo.pdf' }] },
        { id: 'DOC-204', name: 'Trustee Conflict Declarations', reqId: 'CMP-106', category: 'Board Resolution', uploadDate: daysOffsetISO(-36), expiryDate: daysOffsetISO(329), status: 'Verified', by: 'Vikram Kulkarni', filename: 'board_declarations_demo.pdf', versions: [{ v: 'v1.0', date: daysOffsetISO(-36), by: 'Vikram Kulkarni', file: 'board_declarations_demo.pdf' }] }
      ];

      let nextTaskSeq = 305;
      const TASKS = [
        { id: 'TSK-301', title: 'Reconcile foreign grant bank ledger & file return', reqId: 'CMP-104', assignee: 'Priya Sharma', priority: 'High', dueDate: daysOffsetISO(-2), status: 'Overdue', pct: 70 },
        { id: 'TSK-302', title: 'Obtain external CA signature on audit report', reqId: 'CMP-103', assignee: 'Priya Sharma', priority: 'High', dueDate: daysOffsetISO(10), status: 'In Progress', pct: 60 },
        { id: 'TSK-303', title: 'Complete internal review of 80G renewal packet', reqId: 'CMP-102', assignee: 'Rohan Mehta', priority: 'High', dueDate: daysOffsetISO(5), status: 'Awaiting Review', pct: 90 },
        { id: 'TSK-304', title: 'Generate EPF electronic challan for November', reqId: 'CMP-105', assignee: 'Meera Nair', priority: 'Medium', dueDate: daysOffsetISO(6), status: 'Not Started', pct: 0 }
      ];

      const REVIEWS = [
        {
          id: 'REV-401', reqId: 'CMP-102', submittedBy: 'Ananya Deshmukh', date: daysOffsetISO(-2),
          reviewer: 'Rohan Mehta', status: 'Pending Review', comments: 'Awaiting verification of donor receipt annexure.',
          decisions: []
        },
        {
          id: 'REV-402', reqId: 'CMP-101', submittedBy: 'Rohan Mehta', date: daysOffsetISO(-21),
          reviewer: 'Vikram Kulkarni', status: 'Approved', comments: 'Certificate matches Income Tax portal record.',
          decisions: [
            { reviewer: 'Vikram Kulkarni', decision: 'Approved', comments: 'Certificate matches Income Tax portal record.', timestamp: daysOffsetISO(-21) + ' 15:00' }
          ]
        },
        {
          id: 'REV-403', reqId: 'CMP-106', submittedBy: 'Vikram Kulkarni', date: daysOffsetISO(-36),
          reviewer: 'Rohan Mehta', status: 'Approved', comments: 'All 7 trustee signatures confirmed.',
          decisions: [
            { reviewer: 'Rohan Mehta', decision: 'Approved', comments: 'All 7 trustee signatures confirmed.', timestamp: daysOffsetISO(-36) + ' 16:05' }
          ]
        }
      ];

      const REMINDER_PREFS = {
        leadDays: 14,
        overdue: true,
        expiry: true,
        reviews: true,
        tasks: true
      };

      const ACTIVITY_LOG = [
        { time: formatStamp(), actor: CURRENT_USER, text: 'Opened Compliance & Regulatory Management workspace (Demo Preview).' },
        { time: daysOffsetISO(-2) + ' 11:15', actor: 'Ananya Deshmukh', text: 'Submitted CMP-102 (80G Renewal) for compliance review.' },
        { time: daysOffsetISO(-6) + ' 17:00', actor: 'Priya Sharma', text: 'Marked CMP-104 (FCRA Quarterly Return) as Overdue.' },
        { time: daysOffsetISO(-20) + ' 15:30', actor: 'Rohan Mehta', text: 'Marked CMP-101 (12A Renewal) as Compliant.' }
      ];

      const state = {
        period: 'all',
        search: '',
        category: 'all',
        status: 'all',
        due: 'all',
        sortBy: 'due-asc',
        pageSize: 5,
        page: 1,
        calView: 'month',
        calMonthOffset: 0,
        calWeekOffset: 0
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
      function badgeCls(st) {
        if (st === 'Compliant' || st === 'Verified' || st === 'Approved' || st === 'Completed') return 'bg-light-primary-container text-light-on-primary-container';
        if (st === 'Upcoming' || st === 'In Progress') return 'bg-light-secondary-container text-light-on-secondary-container';
        if (st === 'Pending Review' || st === 'Action Required' || st === 'Awaiting Review' || st === 'Draft' || st === 'Not Started' || st === 'Changes Requested') return 'bg-light-tertiary-container text-light-on-tertiary-container';
        if (st === 'Not Applicable') return 'bg-light-surface-container text-light-on-surface-variant';
        return 'bg-light-error-container text-light-on-error-container';
      }

      function getScopedRequirements() {
        return REQUIREMENTS.filter(r => state.period === 'all' || r.period === state.period);
      }

      function populateReqSelects() {
        ['doc-req', 'task-req'].forEach(id => {
          const sel = document.getElementById(id);
          const prev = sel.value;
          clearEl(sel);
          REQUIREMENTS.forEach(r => {
            const o = el('option', '', r.id + ' — ' + r.name);
            o.value = r.id;
            sel.appendChild(o);
          });
          if (prev && Array.from(sel.options).some(o => o.value === prev)) sel.value = prev;
        });
      }

      // --- 3. KPI Overview ---
      function renderKPIs() {
        const list = getScopedRequirements();
        const compliant = list.filter(r => r.status === 'Compliant').length;
        const pending = list.filter(r => r.status === 'Action Required' || r.status === 'Pending Review').length;
        const d30 = daysOffsetISO(30);
        const upcoming = list.filter(r => r.status !== 'Compliant' && r.status !== 'Overdue' && r.dueDate >= TODAY_ISO && r.dueDate <= d30).length;
        const overdue = list.filter(r => r.status === 'Overdue' || (r.status !== 'Compliant' && r.status !== 'Not Applicable' && r.dueDate < TODAY_ISO)).length;

        const badge = document.getElementById('overall-compliance-badge');
        badge.textContent = overdue > 0 ? 'Action Required · ' + overdue + ' Overdue' : (pending > 0 ? 'Pending Actions · ' + pending : 'All Scoped Obligations Compliant');

        const kpis = [
          { label: 'Total Compliance Requirements', value: String(list.length), sub: 'Active obligations in scope', icon: 'assignment' },
          { label: 'Compliant Requirements', value: String(compliant), sub: 'Verified & filed', icon: 'verified_user' },
          { label: 'Pending Actions', value: String(pending), sub: 'Action required or in review', icon: 'pending_actions' },
          { label: 'Upcoming Deadlines', value: String(upcoming), sub: 'Due within 30 days', icon: 'event' },
          { label: 'Overdue Requirements', value: String(overdue), sub: 'Immediate attention needed', icon: 'warning' }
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

      // --- 4. Compliance Status Distribution (4 Derived Cards) ---
      function renderCharts() {
        const list = getScopedRequirements();
        const grid = document.getElementById('charts-grid');
        clearEl(grid);

        // Card 1: Status Donut
        const donutCard = el('article', 'h-full p-gutter-md rounded-xl bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-3');
        donutCard.appendChild(el('h3', 'font-headline text-title-lg text-light-on-surface', 'Compliance Status Donut'));
        const statuses = ['Compliant', 'Action Required', 'Pending Review', 'Upcoming', 'Overdue', 'Not Applicable'];
        const colors = ['#1B4332', '#D6A337', '#3F665C', '#717973', '#BA1A1A', '#A1A8A3'];
        const counts = statuses.map(s => list.filter(r => r.status === s).length);
        const total = counts.reduce((a, b) => a + b, 0) || 1;
        const svgNS = 'http://www.w3.org/2000/svg';
        const svg = document.createElementNS(svgNS, 'svg');
        svg.setAttribute('viewBox', '0 0 42 42');
        svg.setAttribute('class', 'w-28 h-28 mx-auto');
        svg.setAttribute('aria-label', 'Compliance status distribution donut chart');
        let offset = 25;
        counts.forEach((cnt, idx) => {
          if (!cnt) return;
          const pct = (cnt / total) * 100;
          const c = document.createElementNS(svgNS, 'circle');
          c.setAttribute('cx', '21'); c.setAttribute('cy', '21'); c.setAttribute('r', '15.915');
          c.setAttribute('fill', 'transparent');
          c.setAttribute('stroke', colors[idx]);
          c.setAttribute('stroke-width', '5');
          c.setAttribute('stroke-dasharray', pct + ' ' + (100 - pct));
          c.setAttribute('stroke-dashoffset', String(offset));
          offset -= pct;
          svg.appendChild(c);
        });
        donutCard.appendChild(svg);
        const leg = el('div', 'flex flex-col gap-1');
        statuses.forEach((s, i) => {
          if (s === 'Not Applicable' && counts[i] === 0) return;
          const row = el('div', 'flex justify-between font-label text-label-sm');
          row.appendChild(el('span', 'text-light-on-surface', s));
          row.appendChild(el('span', 'font-mono tabular-nums text-light-on-surface-variant', String(counts[i])));
          leg.appendChild(row);
        });
        donutCard.appendChild(leg);
        grid.appendChild(donutCard);

        function barCard(title, rows, barCls) {
          const card = el('article', 'h-full p-gutter-md rounded-xl bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-2.5');
          card.appendChild(el('h3', 'font-headline text-title-lg text-light-on-surface', title));
          if (!rows.length) card.appendChild(el('p', 'text-body-sm text-light-on-surface-variant', 'No records in scope.'));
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

        // Card 2: Category Breakdown
        const catMap = {};
        list.forEach(r => { catMap[r.category] = (catMap[r.category] || 0) + 1; });
        const catRows = Object.entries(catMap).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([k, v]) => ({
          label: k, pct: list.length ? Math.round((v / list.length) * 100) : 0, text: String(v)
        }));
        grid.appendChild(barCard('Compliance Category Breakdown', catRows, 'bg-light-primary'));

        // Card 3: Upcoming vs Overdue
        const overdueCnt = list.filter(r => r.status === 'Overdue' || (r.status !== 'Compliant' && r.status !== 'Not Applicable' && r.dueDate < TODAY_ISO)).length;
        const upcomingCnt = list.filter(r => r.status !== 'Compliant' && r.status !== 'Overdue' && r.status !== 'Not Applicable' && r.dueDate >= TODAY_ISO).length;
        const compCnt = list.filter(r => r.status === 'Compliant').length;
        grid.appendChild(barCard('Upcoming vs Overdue', [
          { label: 'Compliant', pct: list.length ? Math.round((compCnt / list.length) * 100) : 0, text: compCnt + ' items' },
          { label: 'Upcoming / Active', pct: list.length ? Math.round((upcomingCnt / list.length) * 100) : 0, text: upcomingCnt + ' items' },
          { label: 'Overdue', pct: list.length ? Math.round((overdueCnt / list.length) * 100) : 0, text: overdueCnt + ' items' }
        ], 'bg-accent'));

        // Card 4: Monthly Completion Trend (derived from timestamped status-history events)
        const mMap = {};
        let totalCompletionEvents = 0;
        list.forEach(r => {
          const completionEvent = r.history.find(h => h.statusTo === 'Compliant');
          if (completionEvent && r.status === 'Compliant') {
            const ym = completionEvent.time.slice(0, 7);
            mMap[ym] = (mMap[ym] || 0) + 1;
            totalCompletionEvents++;
          }
        });
        const mRows = Object.entries(mMap).sort().map(([ym, cnt]) => ({
          label: ym, pct: totalCompletionEvents ? Math.round((cnt / totalCompletionEvents) * 100) : 0, text: cnt + ' completed'
        }));
        grid.appendChild(barCard('Monthly Completion Trend', mRows, 'bg-light-secondary'));
      }

      // --- 5. Compliance Requirements Register ---
      function renderRegister() {
        const q = state.search.trim().toLowerCase();
        const d30 = daysOffsetISO(30);
        const rows = getScopedRequirements().filter(r => {
          if (state.category !== 'all' && r.category !== state.category) return false;
          if (state.status !== 'all' && r.status !== state.status) return false;
          if (state.due === 'overdue' && !(r.status === 'Overdue' || (r.status !== 'Compliant' && r.dueDate < TODAY_ISO))) return false;
          if (state.due === '30d' && !(r.dueDate >= TODAY_ISO && r.dueDate <= d30)) return false;
          if (state.due === 'later' && r.dueDate <= d30) return false;
          if (q && ![r.id, r.name, r.category, r.responsible].join(' ').toLowerCase().includes(q)) return false;
          return true;
        }).sort((a, b) => {
          const pri = { High: 3, Medium: 2, Low: 1 };
          if (state.sortBy === 'due-desc') return b.dueDate.localeCompare(a.dueDate);
          if (state.sortBy === 'pri-desc') return (pri[b.priority] || 0) - (pri[a.priority] || 0);
          if (state.sortBy === 'status-asc') return a.status.localeCompare(b.status);
          return a.dueDate.localeCompare(b.dueDate);
        });

        const totalPages = Math.max(1, Math.ceil(rows.length / state.pageSize));
        if (state.page > totalPages) state.page = totalPages;
        const startIdx = (state.page - 1) * state.pageSize;
        const pageRows = rows.slice(startIdx, startIdx + state.pageSize);

        document.getElementById('reg-pagination-summary').textContent = 'Showing ' + (rows.length ? (startIdx + 1) + '–' + (startIdx + pageRows.length) : '0') + ' of ' + rows.length;
        document.getElementById('reg-page-indicator').textContent = 'Page ' + state.page + ' / ' + totalPages;
        document.getElementById('reg-prev-btn').disabled = state.page <= 1;
        document.getElementById('reg-next-btn').disabled = state.page >= totalPages;

        const tbody = document.getElementById('requirements-table-body');
        clearEl(tbody);
        if (!pageRows.length) {
          const tr = el('tr');
          const td = el('td', 'py-8 px-4 text-center text-light-on-surface-variant', 'No compliance requirements match the selected filters.');
          td.colSpan = 9;
          tr.appendChild(td);
          tbody.appendChild(tr);
          return;
        }
        pageRows.forEach(r => {
          const tr = el('tr', 'hover:bg-light-surface-container-low/60');
          tr.appendChild(el('td', 'py-2.5 px-2.5 font-mono text-label-sm text-light-on-surface whitespace-nowrap', r.id));
          tr.appendChild(el('td', 'py-2.5 px-2.5 font-label text-label-md text-light-on-surface', r.name));
          tr.appendChild(el('td', 'py-2.5 px-2.5 text-light-on-surface-variant', r.category));
          tr.appendChild(el('td', 'py-2.5 px-2.5 font-mono text-label-sm text-light-on-surface-variant hidden xl:table-cell whitespace-nowrap', r.period));
          tr.appendChild(el('td', 'py-2.5 px-2.5 font-mono text-label-sm tabular-nums text-light-on-surface whitespace-nowrap', r.dueDate));
          tr.appendChild(el('td', 'py-2.5 px-2.5 text-light-on-surface', r.responsible));
          const tdSt = el('td', 'py-2.5 px-2.5');
          tdSt.appendChild(el('span', 'inline-flex px-2.5 py-0.5 rounded-full font-label text-label-sm whitespace-nowrap ' + badgeCls(r.status), r.status));
          tr.appendChild(tdSt);
          tr.appendChild(el('td', 'py-2.5 px-2.5 font-mono text-label-sm tabular-nums text-light-on-surface-variant hidden xl:table-cell whitespace-nowrap', r.lastUpdated));
          const tdAct = el('td', 'py-2.5 px-2.5 text-right whitespace-nowrap');
          const btn = el('button', 'px-3 py-1 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm hover:opacity-95 whitespace-nowrap', 'View Workspace');
          btn.type = 'button';
          btn.addEventListener('click', () => openRequirementWorkspace(r));
          tdAct.appendChild(btn);
          tr.appendChild(tdAct);
          tbody.appendChild(tr);
        });
      }

      // --- 7. Compliance Calendar (Month / Week / List) ---
      function renderCalendar() {
        const container = document.getElementById('calendar-container');
        clearEl(container);
        const scopedReqs = getScopedRequirements();
        const scopedIds = new Set(scopedReqs.map(r => r.id));

        const prevBtn = document.getElementById('cal-prev-btn');
        const nextBtn = document.getElementById('cal-next-btn');
        const todayBtn = document.getElementById('cal-today-btn');
        if (state.calView === 'list') {
          prevBtn.disabled = true; nextBtn.disabled = true; todayBtn.disabled = true;
          prevBtn.classList.add('opacity-40'); nextBtn.classList.add('opacity-40'); todayBtn.classList.add('opacity-40');
        } else {
          prevBtn.disabled = false; nextBtn.disabled = false; todayBtn.disabled = false;
          prevBtn.classList.remove('opacity-40'); nextBtn.classList.remove('opacity-40'); todayBtn.classList.remove('opacity-40');
          prevBtn.setAttribute('aria-label', state.calView === 'week' ? 'Previous week' : 'Previous month');
          nextBtn.setAttribute('aria-label', state.calView === 'week' ? 'Next week' : 'Next month');
        }

        const events = [];
        scopedReqs.forEach(r => events.push({ date: r.dueDate, title: r.id + ': ' + r.name, status: r.status, type: 'Filing Deadline', req: r }));
        DOCUMENTS.forEach(d => {
          if (d.expiryDate && scopedIds.has(d.reqId)) {
            const req = REQUIREMENTS.find(r => r.id === d.reqId);
            if (req) events.push({ date: d.expiryDate, title: d.id + ': ' + d.name + ' Expiry', status: 'Upcoming', type: 'Document Renewal', req });
          }
        });
        events.sort((a, b) => a.date.localeCompare(b.date));

        if (state.calView === 'list') {
          if (!events.length) {
            container.appendChild(el('p', 'p-4 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-body-sm text-light-on-surface-variant', 'No scheduled compliance deadlines or document renewals in the selected reporting period.'));
            return;
          }
          const list = el('div', 'flex flex-col divide-y divide-light-outline-variant');
          events.forEach(ev => {
            const btn = el('button', 'py-2.5 px-2 flex flex-wrap items-center justify-between gap-2 text-left hover:bg-light-surface-container-low rounded-lg');
            btn.type = 'button';
            btn.setAttribute('aria-label', ev.date + ' — ' + ev.title + ' (' + ev.type + ', ' + ev.status + ')');
            btn.addEventListener('click', () => openRequirementWorkspace(ev.req));
            const left = el('div', 'flex flex-wrap items-center gap-2');
            left.appendChild(el('span', 'font-mono text-label-sm tabular-nums text-light-primary', ev.date));
            left.appendChild(el('span', 'font-label text-label-md text-light-on-surface', ev.title));
            left.appendChild(el('span', 'font-body text-label-sm text-light-on-surface-variant', '(' + ev.type + ')'));
            btn.appendChild(left);
            btn.appendChild(el('span', 'px-2.5 py-0.5 rounded-full font-label text-label-sm ' + badgeCls(ev.status), ev.status));
            list.appendChild(btn);
          });
          container.appendChild(list);
        } else if (state.calView === 'week') {
          // Actual 7-day Week view (Sunday to Saturday)
          const weekStart = new Date(now.getFullYear(), now.getMonth(), now.getDate() - now.getDay() + (state.calWeekOffset * 7));
          const weekEnd = new Date(weekStart.getFullYear(), weekStart.getMonth(), weekStart.getDate() + 6);
          const rangeLabel = weekStart.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) + ' – ' + weekEnd.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
          container.appendChild(el('h3', 'font-headline text-title-lg text-light-on-surface mb-2', 'Week of ' + rangeLabel));

          const grid = el('div', 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-2');
          let weekHasEvents = false;
          for (let i = 0; i < 7; i++) {
            const d = new Date(weekStart.getFullYear(), weekStart.getMonth(), weekStart.getDate() + i);
            const iso = toISODate(d);
            const dayName = d.toLocaleDateString('en-US', { weekday: 'short' });
            const dayNum = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
            const col = el('div', 'min-h-[120px] p-2.5 rounded-lg border border-light-outline-variant bg-light-surface-container-low flex flex-col gap-1.5');
            const head = el('div', 'flex items-center justify-between pb-1 border-b border-light-outline-variant/60');
            head.appendChild(el('span', 'font-label text-label-sm text-light-on-surface-variant', dayName));
            head.appendChild(el('span', 'font-mono text-label-sm ' + (iso === TODAY_ISO ? 'text-light-primary font-bold' : 'text-light-on-surface'), dayNum));
            col.appendChild(head);

            const dayEvents = events.filter(ev => ev.date === iso);
            if (dayEvents.length) weekHasEvents = true;
            dayEvents.forEach(ev => {
              const card = el('button', 'p-1.5 rounded border border-light-outline-variant/70 bg-light-surface-container-lowest text-left hover:border-light-primary flex flex-col gap-1');
              card.type = 'button';
              card.setAttribute('aria-label', ev.date + ' — ' + ev.title + ' (' + ev.status + ')');
              card.addEventListener('click', () => openRequirementWorkspace(ev.req));
              card.appendChild(el('span', 'font-mono text-label-sm text-light-primary', ev.req.id));
              card.appendChild(el('span', 'font-label text-label-sm text-light-on-surface line-clamp-2', ev.req.name));
              card.appendChild(el('span', 'self-start px-1.5 py-0.5 rounded-full font-label text-label-sm ' + badgeCls(ev.status), ev.status));
              col.appendChild(card);
            });
            grid.appendChild(col);
          }
          container.appendChild(grid);
          if (!weekHasEvents) {
            container.appendChild(el('p', 'mt-3 p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-body-sm text-light-on-surface-variant', 'No compliance deadlines or document renewals scheduled during this 7-day week.'));
          }
        } else {
          // Month Grid with previous/next month navigation
          const targetMonthDate = new Date(now.getFullYear(), now.getMonth() + state.calMonthOffset, 1);
          const year = targetMonthDate.getFullYear(), month = targetMonthDate.getMonth();
          const firstDay = new Date(year, month, 1).getDay();
          const daysInMonth = new Date(year, month + 1, 0).getDate();
          const monthLabel = targetMonthDate.toLocaleString('en-US', { month: 'long', year: 'numeric' });
          container.appendChild(el('h3', 'font-headline text-title-lg text-light-on-surface mb-2', monthLabel));
          const grid = el('div', 'grid grid-cols-7 gap-1.5');
          ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].forEach(d => grid.appendChild(el('div', 'font-label text-label-sm text-light-on-surface-variant text-center py-1', d)));
          for (let i = 0; i < firstDay; i++) grid.appendChild(el('div', 'min-h-[72px] rounded-lg bg-light-surface-container-low/40'));
          let monthHasEvents = false;
          for (let day = 1; day <= daysInMonth; day++) {
            const iso = year + '-' + String(month + 1).padStart(2, '0') + '-' + String(day).padStart(2, '0');
            const cell = el('div', 'min-h-[72px] p-1.5 rounded-lg border border-light-outline-variant bg-light-surface-container-low flex flex-col gap-1');
            cell.appendChild(el('span', 'font-mono text-label-sm ' + (iso === TODAY_ISO ? 'text-light-primary font-bold' : 'text-light-on-surface-variant'), String(day)));
            const dayEvents = events.filter(e => e.date === iso);
            if (dayEvents.length) monthHasEvents = true;
            dayEvents.forEach(ev => {
              const pill = el('button', 'px-1.5 py-0.5 rounded flex items-center justify-center sm:justify-start font-label text-label-sm ' + badgeCls(ev.status));
              pill.type = 'button';
              pill.title = ev.title;
              pill.setAttribute('aria-label', ev.date + ' — ' + ev.title + ' (' + ev.status + ')');
              const dot = el('span', 'sm:hidden inline-block w-2 h-2 rounded-full bg-current');
              dot.setAttribute('aria-hidden', 'true');
              const lbl = el('span', 'hidden sm:inline truncate', ev.req.id);
              pill.appendChild(dot);
              pill.appendChild(lbl);
              pill.addEventListener('click', () => openRequirementWorkspace(ev.req));
              cell.appendChild(pill);
            });
            grid.appendChild(cell);
          }
          container.appendChild(grid);
          if (!monthHasEvents) {
            container.appendChild(el('p', 'mt-3 p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-body-sm text-light-on-surface-variant', 'No scheduled compliance deadlines or document renewals in ' + monthLabel + ' for the selected reporting period.'));
          }
        }
      }

      // --- 8. Document & Evidence Tracking ---
      function renderDocuments() {
        const scopedIds = new Set(getScopedRequirements().map(r => r.id));
        const scopedDocs = DOCUMENTS.filter(d => scopedIds.has(d.reqId));
        const wrap = document.getElementById('documents-list');
        clearEl(wrap);
        if (!scopedDocs.length) {
          wrap.appendChild(el('p', 'p-4 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-body-sm text-light-on-surface-variant', 'No supporting documents recorded for the selected reporting period.'));
          return;
        }
        scopedDocs.forEach(d => {
          const card = el('article', 'p-3.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-1.5');
          const top = el('div', 'flex flex-wrap items-center justify-between gap-2');
          top.appendChild(el('span', 'font-mono text-label-sm text-light-on-surface-variant', d.id + ' · ' + d.reqId + ' · ' + d.category));
          top.appendChild(el('span', 'px-2 py-0.5 rounded-full font-label text-label-sm ' + badgeCls(d.status), d.status));
          card.appendChild(top);
          card.appendChild(el('h3', 'font-headline text-title-md text-light-on-surface', d.name));
          card.appendChild(el('p', 'font-mono text-label-sm text-light-primary', 'Filename (Demo): ' + d.filename + ' · Uploaded ' + d.uploadDate + ' by ' + d.by + (d.expiryDate ? ' · Expires ' + d.expiryDate : '')));
          const btns = el('div', 'flex flex-wrap gap-1.5 pt-1');
          const prevBtn = el('button', 'px-2.5 py-1 rounded-full border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-sm', 'Preview');
          prevBtn.type = 'button';
          prevBtn.addEventListener('click', () => openDocInfo(d, 'preview'));
          const dlBtn = el('button', 'px-2.5 py-1 rounded-full border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-sm', 'Download (Demo)');
          dlBtn.type = 'button';
          dlBtn.addEventListener('click', () => showBanner('Simulated download for "' + d.filename + '" — real file downloads require backend storage.'));
          const repBtn = el('button', 'px-2.5 py-1 rounded-full border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-sm', 'Replace');
          repBtn.type = 'button';
          repBtn.addEventListener('click', () => openDocModal(d));
          const verBtn = el('button', 'px-2.5 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm', 'Version History (' + d.versions.length + ')');
          verBtn.type = 'button';
          verBtn.addEventListener('click', () => openDocInfo(d, 'versions'));
          btns.appendChild(prevBtn); btns.appendChild(dlBtn); btns.appendChild(repBtn); btns.appendChild(verBtn);
          card.appendChild(btns);
          wrap.appendChild(card);
        });
      }

      // --- 9. Compliance Task Management ---
      function renderTasks() {
        const scopedIds = new Set(getScopedRequirements().map(r => r.id));
        const scopedTasks = TASKS.filter(t => scopedIds.has(t.reqId));
        const wrap = document.getElementById('tasks-list');
        clearEl(wrap);
        if (!scopedTasks.length) {
          wrap.appendChild(el('p', 'p-4 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-body-sm text-light-on-surface-variant', 'No compliance tasks assigned for the selected reporting period.'));
          return;
        }
        scopedTasks.forEach(t => {
          const card = el('article', 'p-3.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-1.5');
          const top = el('div', 'flex flex-wrap items-center justify-between gap-2');
          top.appendChild(el('span', 'font-mono text-label-sm text-light-on-surface-variant', t.id + ' · ' + t.reqId + ' · Due ' + t.dueDate));
          top.appendChild(el('span', 'px-2 py-0.5 rounded-full font-label text-label-sm ' + badgeCls(t.status), t.status));
          card.appendChild(top);
          card.appendChild(el('h3', 'font-headline text-title-md text-light-on-surface', t.title));
          card.appendChild(el('p', 'font-body text-body-sm text-light-on-surface-variant', 'Assigned to ' + t.assignee + ' · Priority: ' + t.priority + ' · ' + t.pct + '% complete'));
          const track = el('div', 'w-full h-1.5 rounded-full bg-light-surface-container-high overflow-hidden');
          const fill = el('div', 'h-full rounded-full bg-light-primary');
          fill.style.width = Math.min(100, t.pct) + '%';
          track.appendChild(fill);
          card.appendChild(track);
          const btns = el('div', 'flex gap-2 pt-1');
          const editBtn = el('button', 'px-3 py-1 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm', 'Edit / Update Task');
          editBtn.type = 'button';
          editBtn.addEventListener('click', () => openTaskModal(t));
          btns.appendChild(editBtn);
          card.appendChild(btns);
          wrap.appendChild(card);
        });
      }

      // --- 10. Compliance Review & Approval ---
      function renderReviews() {
        const scopedIds = new Set(getScopedRequirements().map(r => r.id));
        const scopedReviews = REVIEWS.filter(rv => scopedIds.has(rv.reqId));
        const wrap = document.getElementById('reviews-list');
        clearEl(wrap);
        if (!scopedReviews.length) {
          wrap.appendChild(el('p', 'p-4 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-body-sm text-light-on-surface-variant', 'No compliance review submissions in the selected reporting period.'));
          return;
        }
        scopedReviews.forEach(rv => {
          const req = REQUIREMENTS.find(r => r.id === rv.reqId);
          const card = el('article', 'p-3.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-1.5');
          const top = el('div', 'flex flex-wrap items-center justify-between gap-2');
          top.appendChild(el('span', 'font-mono text-label-sm text-light-on-surface-variant', rv.id + ' · ' + rv.reqId + ' · ' + rv.date));
          top.appendChild(el('span', 'px-2 py-0.5 rounded-full font-label text-label-sm ' + badgeCls(rv.status), rv.status));
          card.appendChild(top);
          card.appendChild(el('h3', 'font-headline text-title-md text-light-on-surface', req ? req.name : rv.reqId));
          card.appendChild(el('p', 'font-body text-body-sm text-light-on-surface-variant', 'Submitted by ' + rv.submittedBy + ' · Assigned Reviewer: ' + rv.reviewer));
          card.appendChild(el('p', 'font-body text-body-sm text-light-on-surface', 'Latest Comments: ' + rv.comments + (rv.decisions.length ? ' (' + rv.decisions.length + ' recorded decision' + (rv.decisions.length > 1 ? 's' : '') + ')' : '')));
          const btns = el('div', 'flex flex-wrap gap-2 pt-1');
          const viewBtn = el('button', 'px-3 py-1 rounded-full border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-sm', 'View Submission');
          viewBtn.type = 'button';
          viewBtn.addEventListener('click', () => { if (req) openRequirementWorkspace(req); });
          btns.appendChild(viewBtn);
          if (rv.status !== 'Approved') {
            const revBtn = el('button', 'px-3 py-1 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm', 'Review & Decide');
            revBtn.type = 'button';
            revBtn.addEventListener('click', () => openReviewModal(rv));
            btns.appendChild(revBtn);
          }
          card.appendChild(btns);
          wrap.appendChild(card);
        });
      }

      // --- 11. Notifications & Reminders ---
      function renderReminders() {
        document.getElementById('reminders-config-summary').textContent =
          'Active Preferences (Session): Lead time ' + REMINDER_PREFS.leadDays + 'd · Overdue: ' + (REMINDER_PREFS.overdue ? 'On' : 'Off') +
          ' · Expiry: ' + (REMINDER_PREFS.expiry ? 'On' : 'Off') + ' · Reviews: ' + (REMINDER_PREFS.reviews ? 'On' : 'Off') + ' · Tasks: ' + (REMINDER_PREFS.tasks ? 'On' : 'Off');

        const scopedReqs = getScopedRequirements();
        const scopedIds = new Set(scopedReqs.map(r => r.id));
        const alerts = [];
        const leadDate = daysOffsetISO(REMINDER_PREFS.leadDays);
        if (REMINDER_PREFS.overdue) {
          scopedReqs.filter(r => r.status === 'Overdue' || (r.status !== 'Compliant' && r.status !== 'Not Applicable' && r.dueDate < TODAY_ISO)).forEach(r => alerts.push({ cls: 'bg-light-error-container text-light-on-error-container', text: 'Overdue Alert: ' + r.id + ' (' + r.name + ') — due ' + r.dueDate }));
        }
        scopedReqs.filter(r => r.status !== 'Compliant' && r.status !== 'Overdue' && r.status !== 'Not Applicable' && r.dueDate >= TODAY_ISO && r.dueDate <= leadDate).forEach(r => {
          alerts.push({ cls: 'bg-light-tertiary-container text-light-on-tertiary-container', text: 'Upcoming Deadline (' + REMINDER_PREFS.leadDays + 'd window): ' + r.id + ' (' + r.name + ') due ' + r.dueDate });
        });
        if (REMINDER_PREFS.expiry) {
          DOCUMENTS.filter(d => scopedIds.has(d.reqId) && d.expiryDate && d.expiryDate <= daysOffsetISO(30)).forEach(d => alerts.push({ cls: 'bg-light-tertiary-container text-light-on-tertiary-container', text: 'Document Expiry Alert: ' + d.name + ' expires ' + d.expiryDate }));
        }
        if (REMINDER_PREFS.reviews) {
          REVIEWS.filter(rv => scopedIds.has(rv.reqId) && rv.status === 'Pending Review').forEach(rv => alerts.push({ cls: 'bg-light-secondary-container text-light-on-secondary-container', text: 'Pending Review: ' + rv.reqId + ' assigned to ' + rv.reviewer }));
        }
        if (REMINDER_PREFS.tasks) {
          TASKS.filter(t => scopedIds.has(t.reqId) && t.status !== 'Completed').slice(0, 2).forEach(t => alerts.push({ cls: 'bg-light-surface-container-low text-light-on-surface border border-light-outline-variant', text: 'Task Reminder: ' + t.title + ' (' + t.assignee + ')' }));
        }
        const wrap = document.getElementById('reminders-list');
        clearEl(wrap);
        if (!alerts.length) wrap.appendChild(el('p', 'text-body-sm text-light-on-surface-variant', 'No active simulated alerts under current preferences and reporting period.'));
        alerts.forEach(a => wrap.appendChild(el('div', 'p-2.5 rounded-lg font-body text-body-sm ' + a.cls, a.text)));
      }

      // --- 12. Activity History ---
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

      // --- Accessible Modals & Focus Trap ---
      let lastFocused = null;
      let activeModal = null;
      function getFocusable(c) {
        return Array.from(c.querySelectorAll('a[href], button:not([disabled]), select:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'))
          .filter(x => !x.hasAttribute('hidden') && !x.closest('[hidden]') && x.getClientRects().length > 0);
      }
      function openModal(id, focusId) {
        if (!activeModal) lastFocused = document.activeElement;
        if (activeModal && activeModal !== id) {
          const prev = document.getElementById(activeModal);
          if (prev) prev.hidden = true;
        }
        activeModal = id;
        const m = document.getElementById(id);
        m.hidden = false;
        document.body.style.overflow = 'hidden';
        (document.getElementById(focusId) || getFocusable(m)[0] || m).focus();
      }
      function closeModal(id) {
        const m = document.getElementById(id);
        if (!m || m.hidden) return;
        m.hidden = true;
        if (activeModal === id) activeModal = null;
        if (!activeModal) document.body.style.overflow = '';
        const r = lastFocused;
        lastFocused = null;
        if (r && typeof r.focus === 'function' && document.contains(r)) r.focus();
      }
      document.querySelectorAll('[data-close-modal]').forEach(b => b.addEventListener('click', () => closeModal(b.getAttribute('data-close-modal'))));
      ['req-workspace-modal', 'req-modal', 'assign-modal', 'status-modal', 'doc-modal', 'doc-info-modal', 'task-modal', 'review-modal', 'reminders-modal', 'export-modal'].forEach(id => {
        const m = document.getElementById(id);
        m.addEventListener('click', e => { if (e.target === m) closeModal(id); });
      });
      document.addEventListener('keydown', e => {
        if (e.key === 'Escape') {
          if (activeModal) closeModal(activeModal);
          closeAllDropdowns();
          return;
        }
        if (e.key === 'Tab' && activeModal) {
          const modal = document.getElementById(activeModal);
          const f = getFocusable(modal);
          if (!f.length) { e.preventDefault(); return; }
          if (e.shiftKey && (document.activeElement === f[0] || !modal.contains(document.activeElement))) { e.preventDefault(); f[f.length - 1].focus(); }
          else if (!e.shiftKey && (document.activeElement === f[f.length - 1] || !modal.contains(document.activeElement))) { e.preventDefault(); f[0].focus(); }
        }
      });

      // --- 6. Requirement Details Workspace ---
      function openRequirementWorkspace(r) {
        let activeTab = 'overview';
        document.getElementById('ws-title').textContent = r.id + ' — ' + r.name;
        const badges = document.getElementById('ws-badges');
        clearEl(badges);
        badges.appendChild(el('span', 'px-2.5 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm', r.category));
        badges.appendChild(el('span', 'px-2.5 py-0.5 rounded-full font-label text-label-sm ' + badgeCls(r.status), r.status));

        const bar = document.getElementById('ws-actions-bar');
        clearEl(bar);
        [
          { label: 'Edit Requirement', fn: () => openReqModal(r) },
          { label: 'Update Status', fn: () => openStatusModal(r) },
          { label: 'Assign Responsible Person', fn: () => openAssignModal(r) }
        ].forEach(act => {
          const b = el('button', 'px-3 py-1.5 rounded-full border border-light-outline-variant bg-light-surface-container-low font-label text-label-sm hover:bg-light-surface-container', act.label);
          b.type = 'button';
          b.addEventListener('click', act.fn);
          bar.appendChild(b);
        });

        const tabs = [
          { id: 'overview', label: 'Details & Notes' },
          { id: 'evidence', label: 'Related Documents' },
          { id: 'history', label: 'Activity & Status History' }
        ];

        function renderWs() {
          const tablist = document.getElementById('ws-tablist');
          const panel = document.getElementById('ws-tabpanel');
          clearEl(tablist);
          tabs.forEach((t, idx) => {
            const isSel = activeTab === t.id;
            const b = el('button', 'px-3 py-1.5 rounded-full font-label text-label-sm ' + (isSel ? 'bg-light-primary text-light-on-primary' : 'bg-light-surface-container-low text-light-on-surface'), t.label);
            b.type = 'button';
            b.id = 'ws-tab-' + t.id;
            b.setAttribute('role', 'tab');
            b.setAttribute('aria-selected', String(isSel));
            b.setAttribute('aria-controls', 'ws-tabpanel');
            b.setAttribute('tabindex', isSel ? '0' : '-1');
            b.addEventListener('click', () => { activeTab = t.id; renderWs(); });
            b.addEventListener('keydown', e => {
              let nextIdx = null;
              if (e.key === 'ArrowRight') nextIdx = (idx + 1) % tabs.length;
              else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + tabs.length) % tabs.length;
              else if (e.key === 'Home') nextIdx = 0;
              else if (e.key === 'End') nextIdx = tabs.length - 1;
              if (nextIdx !== null) {
                e.preventDefault();
                activeTab = tabs[nextIdx].id;
                renderWs();
                const nb = document.getElementById('ws-tab-' + activeTab);
                if (nb) nb.focus();
              }
            });
            tablist.appendChild(b);
          });

          panel.setAttribute('aria-labelledby', 'ws-tab-' + activeTab);
          clearEl(panel);
          function kv(k, v) {
            const p = el('p', 'font-body text-body-sm');
            p.appendChild(el('strong', 'text-light-on-surface', k + ': '));
            p.appendChild(el('span', 'text-light-on-surface-variant', v));
            panel.appendChild(p);
          }

          if (activeTab === 'overview') {
            kv('Description', r.description);
            kv('Applicability', r.applicability);
            kv('Reporting Period & Due Date', r.period + ' · Due ' + r.dueDate);
            kv('Responsible Member', r.responsible);
            kv('Required Supporting Evidence', r.evidenceReq);
            kv('Completion Notes', r.completionNotes || 'None recorded yet.');
          } else if (activeTab === 'evidence') {
            const docs = DOCUMENTS.filter(d => d.reqId === r.id);
            if (!docs.length) panel.appendChild(el('p', 'text-body-sm text-light-on-surface-variant', 'No documents linked to this requirement yet.'));
            docs.forEach(d => panel.appendChild(el('div', 'p-2.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-body-sm', d.id + ' · ' + d.name + ' (' + d.filename + ') [' + d.status + ']')));
          } else {
            const reqReviews = REVIEWS.filter(rv => rv.reqId === r.id);
            const allDecisions = reqReviews.flatMap(rv => (rv.decisions || []).map(dec => ({ revId: rv.id, ...dec })));
            if (allDecisions.length) {
              panel.appendChild(el('h3', 'font-headline text-title-md text-light-on-surface mt-1', 'Review Decision History'));
              allDecisions.forEach(dec => {
                const box = el('div', 'p-2.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-1');
                const top = el('div', 'flex flex-wrap items-center justify-between gap-2');
                top.appendChild(el('span', 'font-mono text-label-sm text-light-on-surface-variant', dec.revId + ' · ' + dec.timestamp + ' · ' + dec.reviewer));
                top.appendChild(el('span', 'px-2 py-0.5 rounded-full font-label text-label-sm ' + badgeCls(dec.decision), dec.decision));
                box.appendChild(top);
                box.appendChild(el('p', 'font-body text-body-sm text-light-on-surface', dec.comments));
                panel.appendChild(box);
              });
            }
            panel.appendChild(el('h3', 'font-headline text-title-md text-light-on-surface mt-1', 'Status & Activity History'));
            r.history.forEach(h => panel.appendChild(el('div', 'p-2.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant font-mono text-label-sm text-light-on-surface-variant', h.time + ' · [' + h.actor + '] — ' + h.text)));
          }
        }
        renderWs();
        openModal('req-workspace-modal', 'ws-title');
      }

      // --- Modals Handlers ---
      function openReqModal(r) {
        document.getElementById('req-form-error').hidden = true;
        document.getElementById('req-form').reset();
        if (r) {
          document.getElementById('req-modal-title').textContent = 'Edit Compliance Requirement';
          document.getElementById('req-edit-id').value = r.id;
          document.getElementById('req-name').value = r.name;
          document.getElementById('req-cat').value = r.category;
          document.getElementById('req-period').value = r.period;
          document.getElementById('req-due-date').value = r.dueDate;
          document.getElementById('req-resp').value = r.responsible;
          document.getElementById('req-priority').value = r.priority;
          document.getElementById('req-status-inp').value = r.status;
          document.getElementById('req-desc').value = r.description;
          document.getElementById('req-evidence').value = r.evidenceReq;
        } else {
          document.getElementById('req-modal-title').textContent = 'Add Compliance Requirement';
          document.getElementById('req-edit-id').value = '';
          document.getElementById('req-due-date').value = daysOffsetISO(30);
        }
        openModal('req-modal', 'req-modal-title');
      }
      document.getElementById('open-add-req-btn').addEventListener('click', () => openReqModal(null));
      document.getElementById('req-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('req-form-error');
        const editId = document.getElementById('req-edit-id').value;
        const name = document.getElementById('req-name').value.trim();
        const category = document.getElementById('req-cat').value;
        const period = document.getElementById('req-period').value;
        const dueDate = document.getElementById('req-due-date').value;
        const responsible = document.getElementById('req-resp').value;
        const priority = document.getElementById('req-priority').value;
        const status = document.getElementById('req-status-inp').value;
        const description = document.getElementById('req-desc').value.trim();
        const evidenceReq = document.getElementById('req-evidence').value.trim();

        if (!name || !dueDate || !description || !evidenceReq) {
          err.textContent = 'Requirement name, due date, description, and required evidence are mandatory.';
          err.hidden = false;
          return;
        }
        if (!isValidISODate(dueDate)) {
          err.textContent = 'Please enter a valid due date (YYYY-MM-DD).';
          err.hidden = false;
          return;
        }
        if (!VALID_CATEGORIES.includes(category) || !VALID_PERIODS.includes(period) || !VALID_PRIORITIES.includes(priority) || !VALID_STATUSES.includes(status)) {
          err.textContent = 'Please select valid category, period, priority, and status values.';
          err.hidden = false;
          return;
        }
        if (!VALID_MEMBERS.includes(responsible)) {
          err.textContent = 'Please select a valid responsible team member.';
          err.hidden = false;
          return;
        }
        const duplicate = REQUIREMENTS.some(x => x.id !== editId && x.name.trim().toLowerCase() === name.toLowerCase() && x.period === period);
        if (duplicate) {
          err.textContent = 'A compliance requirement with this name already exists for ' + period + '.';
          err.hidden = false;
          return;
        }
        err.hidden = true;
        if (editId) {
          const ex = REQUIREMENTS.find(x => x.id === editId);
          if (!ex) { err.textContent = 'Referenced requirement could not be found.'; err.hidden = false; return; }
          const prevStatus = ex.status;
          Object.assign(ex, { name, category, period, dueDate, responsible, priority, status, description, evidenceReq, lastUpdated: TODAY_ISO });
          const histEntry = { time: formatStamp(), actor: CURRENT_USER, text: prevStatus !== status ? 'Requirement updated; status changed to ' + status + '.' : 'Requirement details updated.' };
          if (prevStatus !== status) histEntry.statusTo = status;
          ex.history.unshift(histEntry);
          logActivity('Updated requirement ' + ex.id + ' (' + name + ').');
          showBanner('Updated ' + ex.id + '.');
        } else {
          const nr = {
            id: 'CMP-' + (nextReqSeq++), name, category, period, dueDate, responsible, priority, status,
            lastUpdated: TODAY_ISO, applicability: 'Mandatory', description, evidenceReq, completionNotes: '',
            history: [{ time: formatStamp(), actor: CURRENT_USER, statusTo: status, text: 'Requirement created with status ' + status + '.' }]
          };
          REQUIREMENTS.unshift(nr);
          populateReqSelects();
          logActivity('Created compliance requirement ' + nr.id + ' (' + name + ').');
          showBanner('Added requirement ' + nr.id + '.');
        }
        closeModal('req-modal');
        refreshAll();
      });

      function openAssignModal(r) {
        document.getElementById('assign-error').hidden = true;
        document.getElementById('assign-req-id').value = r.id;
        document.getElementById('assign-req-label').textContent = r.id + ' — ' + r.name;
        document.getElementById('assign-person').value = r.responsible;
        document.getElementById('assign-reason').value = '';
        openModal('assign-modal', 'assign-title');
      }
      document.getElementById('assign-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('assign-error');
        const id = document.getElementById('assign-req-id').value;
        const person = document.getElementById('assign-person').value;
        const reason = document.getElementById('assign-reason').value.trim();
        const r = REQUIREMENTS.find(x => x.id === id);
        if (!r) { err.textContent = 'Referenced requirement could not be found.'; err.hidden = false; return; }
        if (!VALID_MEMBERS.includes(person)) { err.textContent = 'Select a valid team member.'; err.hidden = false; return; }
        if (!reason) { err.textContent = 'Please provide an assignment note.'; err.hidden = false; return; }
        r.responsible = person;
        r.lastUpdated = TODAY_ISO;
        r.history.unshift({ time: formatStamp(), actor: CURRENT_USER, text: 'Reassigned to ' + person + ' (' + reason + ').' });
        logActivity('Assigned ' + r.id + ' to ' + person + '.');
        showBanner('Assigned ' + r.id + ' to ' + person + '.');
        closeModal('assign-modal');
        refreshAll();
      });

      function openStatusModal(r) {
        document.getElementById('st-error').hidden = true;
        document.getElementById('st-req-id').value = r.id;
        document.getElementById('st-req-label').textContent = r.id + ' — ' + r.name;
        document.getElementById('st-new-status').value = r.status;
        document.getElementById('st-note').value = r.completionNotes || '';
        openModal('status-modal', 'status-modal-title');
      }
      document.getElementById('status-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('st-error');
        const id = document.getElementById('st-req-id').value;
        const st = document.getElementById('st-new-status').value;
        const note = document.getElementById('st-note').value.trim();
        const r = REQUIREMENTS.find(x => x.id === id);
        if (!r) { err.textContent = 'Referenced requirement could not be found.'; err.hidden = false; return; }
        if (!VALID_STATUSES.includes(st)) { err.textContent = 'Select a valid compliance status.'; err.hidden = false; return; }
        if (!note) { err.textContent = 'Status/completion notes are required.'; err.hidden = false; return; }
        r.status = st;
        r.completionNotes = note;
        r.lastUpdated = TODAY_ISO;
        r.history.unshift({ time: formatStamp(), actor: CURRENT_USER, statusTo: st, text: 'Status updated to ' + st + ' — ' + note });
        logActivity('Updated ' + r.id + ' status to ' + st + '.');
        showBanner('Updated ' + r.id + ' status to ' + st + '.');
        closeModal('status-modal');
        refreshAll();
      });

      function openDocModal(docToReplace) {
        document.getElementById('doc-error').hidden = true;
        document.getElementById('doc-form').reset();
        document.getElementById('doc-file-preview').textContent = 'No file selected yet.';
        if (docToReplace) {
          document.getElementById('doc-modal-title').textContent = 'Replace Document (' + docToReplace.id + ')';
          document.getElementById('doc-replace-id').value = docToReplace.id;
          document.getElementById('doc-name').value = docToReplace.name;
          document.getElementById('doc-req').value = docToReplace.reqId;
          document.getElementById('doc-cat').value = docToReplace.category;
          document.getElementById('doc-expiry').value = docToReplace.expiryDate || '';
        } else {
          document.getElementById('doc-modal-title').textContent = 'Add Supporting Document';
          document.getElementById('doc-replace-id').value = '';
        }
        openModal('doc-modal', 'doc-modal-title');
      }
      document.getElementById('open-add-doc-btn').addEventListener('click', () => openDocModal(null));
      document.getElementById('doc-file').addEventListener('change', e => {
        const f = e.target.files && e.target.files[0];
        document.getElementById('doc-file-preview').textContent = f ? 'Selected filename (demo only): ' + f.name : 'No file selected yet.';
      });
      document.getElementById('doc-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('doc-error');
        const repId = document.getElementById('doc-replace-id').value;
        const name = document.getElementById('doc-name').value.trim();
        const reqId = document.getElementById('doc-req').value;
        const category = document.getElementById('doc-cat').value;
        const expiryDate = document.getElementById('doc-expiry').value;
        const fileInp = document.getElementById('doc-file');
        const filename = (fileInp.files && fileInp.files[0]) ? fileInp.files[0].name : '';
        if (!REQUIREMENTS.some(r => r.id === reqId)) { err.textContent = 'Select a valid linked requirement ID.'; err.hidden = false; return; }
        if (!name || !filename) { err.textContent = 'Document name and a selected file are required.'; err.hidden = false; return; }
        if (expiryDate) {
          if (!isValidISODate(expiryDate)) { err.textContent = 'Please enter a valid expiry date (YYYY-MM-DD).'; err.hidden = false; return; }
          if (expiryDate < TODAY_ISO) { err.textContent = 'Expiry date cannot be earlier than the recorded upload date (' + TODAY_ISO + ').'; err.hidden = false; return; }
        }
        err.hidden = true;
        if (repId) {
          const ex = DOCUMENTS.find(d => d.id === repId);
          if (!ex) { err.textContent = 'Referenced document could not be found.'; err.hidden = false; return; }
          const preservedVersions = Array.isArray(ex.versions) ? ex.versions.slice() : [];
          preservedVersions.unshift({ v: 'v' + (preservedVersions.length + 1) + '.0', date: TODAY_ISO, by: CURRENT_USER, file: filename });
          ex.name = name; ex.reqId = reqId; ex.category = category; ex.expiryDate = expiryDate;
          ex.uploadDate = TODAY_ISO; ex.filename = filename; ex.by = CURRENT_USER; ex.status = 'Pending Review';
          ex.versions = preservedVersions;
          logActivity('Replaced document ' + ex.id + ' (' + filename + ', demo filename only).');
          showBanner('Recorded replacement for ' + ex.id + ' (version history preserved).');
        } else {
          const nd = { id: 'DOC-' + (nextDocSeq++), name, reqId, category, uploadDate: TODAY_ISO, expiryDate, status: 'Pending Review', by: CURRENT_USER, filename, versions: [{ v: 'v1.0', date: TODAY_ISO, by: CURRENT_USER, file: filename }] };
          DOCUMENTS.unshift(nd);
          logActivity('Added supporting document ' + nd.id + ' (' + filename + ', demo filename only).');
          showBanner('Recorded document ' + nd.id + '.');
        }
        closeModal('doc-modal');
        refreshAll();
      });

      function openDocInfo(d, mode) {
        document.getElementById('doc-info-title').textContent = mode === 'versions' ? d.id + ' — Version History' : d.id + ' — Document Preview (Demo)';
        const body = document.getElementById('doc-info-body');
        clearEl(body);
        if (mode === 'versions') {
          d.versions.forEach(v => body.appendChild(el('div', 'p-2.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant font-mono text-label-sm', v.v + ' · ' + v.date + ' · ' + v.file + ' (by ' + v.by + ')')));
        } else {
          body.appendChild(el('p', 'font-body text-body-sm text-light-on-surface', 'Document: ' + d.name + ' (' + d.category + ')'));
          body.appendChild(el('p', 'font-mono text-label-sm text-light-primary', 'Selected Filename: ' + d.filename));
          body.appendChild(el('p', 'p-2.5 rounded-lg bg-light-tertiary-container text-light-on-tertiary-container font-body text-label-sm', 'Demo Notice: Actual file content preview and download require backend file storage.'));
        }
        openModal('doc-info-modal', 'doc-info-title');
      }

      function openTaskModal(t) {
        document.getElementById('task-error').hidden = true;
        document.getElementById('task-form').reset();
        if (t) {
          document.getElementById('task-modal-title').textContent = 'Update Compliance Task (' + t.id + ')';
          document.getElementById('task-edit-id').value = t.id;
          document.getElementById('task-title').value = t.title;
          document.getElementById('task-req').value = t.reqId;
          document.getElementById('task-assignee').value = t.assignee;
          document.getElementById('task-pri').value = t.priority;
          document.getElementById('task-due').value = t.dueDate;
          document.getElementById('task-status-inp').value = t.status;
          document.getElementById('task-pct').value = String(t.pct);
        } else {
          document.getElementById('task-modal-title').textContent = 'Add Compliance Task';
          document.getElementById('task-edit-id').value = '';
          document.getElementById('task-due').value = daysOffsetISO(7);
        }
        openModal('task-modal', 'task-modal-title');
      }
      document.getElementById('open-add-task-btn').addEventListener('click', () => openTaskModal(null));
      document.getElementById('task-status-inp').addEventListener('change', e => {
        const pctEl = document.getElementById('task-pct');
        if (e.target.value === 'Completed') pctEl.value = '100';
        else if (e.target.value === 'Not Started') pctEl.value = '0';
      });
      document.getElementById('task-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('task-error');
        const editId = document.getElementById('task-edit-id').value;
        const title = document.getElementById('task-title').value.trim();
        const reqId = document.getElementById('task-req').value;
        const assignee = document.getElementById('task-assignee').value;
        const priority = document.getElementById('task-pri').value;
        const dueDate = document.getElementById('task-due').value;
        const status = document.getElementById('task-status-inp').value;
        const pct = Number(document.getElementById('task-pct').value);
        if (!REQUIREMENTS.some(r => r.id === reqId)) {
          err.textContent = 'Select a valid linked compliance requirement.';
          err.hidden = false;
          return;
        }
        if (!VALID_MEMBERS.includes(assignee)) {
          err.textContent = 'Select a valid assigned team member.';
          err.hidden = false;
          return;
        }
        if (!title || !isValidISODate(dueDate) || !Number.isFinite(pct) || pct < 0 || pct > 100) {
          err.textContent = 'Enter a valid task title, due date (YYYY-MM-DD), and completion percentage (0–100).';
          err.hidden = false;
          return;
        }
        if (status === 'Not Started' && pct !== 0) {
          err.textContent = 'Tasks with status "Not Started" must have 0% completion.';
          err.hidden = false;
          return;
        }
        if ((status === 'In Progress' || status === 'Awaiting Review' || status === 'Overdue') && pct === 100) {
          err.textContent = 'Set task status to "Completed" when completion is 100%.';
          err.hidden = false;
          return;
        }
        const finalPct = status === 'Completed' ? 100 : pct;
        err.hidden = true;
        if (editId) {
          const ex = TASKS.find(t => t.id === editId);
          if (!ex) { err.textContent = 'Referenced task could not be found.'; err.hidden = false; return; }
          Object.assign(ex, { title, reqId, assignee, priority, dueDate, status, pct: finalPct });
          logActivity('Updated task ' + ex.id + ' (' + status + ', ' + finalPct + '%).');
          showBanner('Updated task ' + ex.id + '.');
        } else {
          const nt = { id: 'TSK-' + (nextTaskSeq++), title, reqId, assignee, priority, dueDate, status, pct: finalPct };
          TASKS.unshift(nt);
          logActivity('Created compliance task ' + nt.id + ' (' + title + ').');
          showBanner('Added task ' + nt.id + '.');
        }
        closeModal('task-modal');
        refreshAll();
      });

      function openReviewModal(rv) {
        document.getElementById('rev-error').hidden = true;
        document.getElementById('rev-edit-id').value = rv.id;
        document.getElementById('rev-summary').textContent = rv.id + ' (' + rv.reqId + ') submitted by ' + rv.submittedBy;
        document.getElementById('rev-comments').value = '';
        openModal('review-modal', 'rev-modal-title');
      }
      document.getElementById('review-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('rev-error');
        const id = document.getElementById('rev-edit-id').value;
        const decision = document.getElementById('rev-decision').value;
        const comments = document.getElementById('rev-comments').value.trim();
        if (!comments) { err.textContent = 'Review comments are required.'; err.hidden = false; return; }
        const rv = REVIEWS.find(x => x.id === id);
        if (!rv) { err.textContent = 'Referenced review record could not be found.'; err.hidden = false; return; }
        const req = REQUIREMENTS.find(r => r.id === rv.reqId);
        if (!req) { err.textContent = 'Referenced requirement could not be found.'; err.hidden = false; return; }
        err.hidden = true;
        const stamp = formatStamp();
        if (!Array.isArray(rv.decisions)) rv.decisions = [];
        rv.decisions.unshift({ reviewer: CURRENT_USER, decision, comments, timestamp: stamp });
        rv.status = decision;
        rv.reviewer = CURRENT_USER;
        rv.comments = comments;
        const nextReqStatus = decision === 'Approved' ? 'Compliant' : 'Action Required';
        req.status = nextReqStatus;
        req.lastUpdated = TODAY_ISO;
        req.history.unshift({ time: stamp, actor: CURRENT_USER, statusTo: nextReqStatus, text: 'Review decision: ' + decision + ' — ' + comments });
        logActivity('Recorded review decision "' + decision + '" for ' + rv.reqId + '.');
        showBanner('Review decision (' + decision + ') recorded for ' + rv.reqId + '.');
        closeModal('review-modal');
        refreshAll();
      });

      document.getElementById('open-reminders-btn').addEventListener('click', () => {
        document.getElementById('rem-lead-days').value = String(REMINDER_PREFS.leadDays);
        document.getElementById('rem-overdue').checked = REMINDER_PREFS.overdue;
        document.getElementById('rem-expiry').checked = REMINDER_PREFS.expiry;
        document.getElementById('rem-reviews').checked = REMINDER_PREFS.reviews;
        document.getElementById('rem-tasks').checked = REMINDER_PREFS.tasks;
        openModal('reminders-modal', 'rem-modal-title');
      });
      document.getElementById('reminders-form').addEventListener('submit', e => {
        e.preventDefault();
        REMINDER_PREFS.leadDays = Number(document.getElementById('rem-lead-days').value);
        REMINDER_PREFS.overdue = document.getElementById('rem-overdue').checked;
        REMINDER_PREFS.expiry = document.getElementById('rem-expiry').checked;
        REMINDER_PREFS.reviews = document.getElementById('rem-reviews').checked;
        REMINDER_PREFS.tasks = document.getElementById('rem-tasks').checked;
        logActivity('Updated simulated reminder preferences (' + REMINDER_PREFS.leadDays + 'd lead time).');
        closeModal('reminders-modal');
        showBanner('Reminder preferences updated for this session.');
        renderReminders(); renderActivity();
      });

      document.getElementById('export-summary-btn').addEventListener('click', () => {
        const lines = ['RequirementID,Name,Category,Period,DueDate,Responsible,Status,LastUpdated'];
        getScopedRequirements().forEach(r => {
          lines.push([r.id, r.name, r.category, r.period, r.dueDate, r.responsible, r.status, r.lastUpdated].map(csvCell).join(','));
        });
        document.getElementById('export-preview-text').textContent = lines.join('\n');
        openModal('export-modal', 'export-title');
      });

      // --- Refresh & Wiring ---
      function refreshAll() {
        renderKPIs();
        renderCharts();
        renderRegister();
        renderCalendar();
        renderDocuments();
        renderTasks();
        renderReviews();
        renderReminders();
        renderActivity();
      }

      document.getElementById('header-period-select').addEventListener('change', e => { state.period = e.target.value; state.page = 1; refreshAll(); });
      document.getElementById('header-search-input').addEventListener('input', e => { state.search = e.target.value; state.page = 1; document.getElementById('reg-search').value = state.search; renderRegister(); });
      document.getElementById('reg-search').addEventListener('input', e => { state.search = e.target.value; state.page = 1; document.getElementById('header-search-input').value = state.search; renderRegister(); });
      document.getElementById('reg-category').addEventListener('change', e => { state.category = e.target.value; state.page = 1; renderRegister(); });
      document.getElementById('reg-status').addEventListener('change', e => { state.status = e.target.value; state.page = 1; renderRegister(); });
      document.getElementById('reg-due').addEventListener('change', e => { state.due = e.target.value; state.page = 1; renderRegister(); });
      document.getElementById('reg-sort').addEventListener('change', e => { state.sortBy = e.target.value; renderRegister(); });
      document.getElementById('reg-page-size').addEventListener('change', e => { state.pageSize = Number(e.target.value); state.page = 1; renderRegister(); });
      document.getElementById('reg-prev-btn').addEventListener('click', () => { if (state.page > 1) { state.page--; renderRegister(); } });
      document.getElementById('reg-next-btn').addEventListener('click', () => { state.page++; renderRegister(); });
      document.getElementById('reset-filters-btn').addEventListener('click', () => {
        state.search = ''; state.category = 'all'; state.status = 'all'; state.due = 'all'; state.sortBy = 'due-asc'; state.page = 1;
        document.getElementById('reg-search').value = '';
        document.getElementById('header-search-input').value = '';
        document.getElementById('reg-category').value = 'all';
        document.getElementById('reg-status').value = 'all';
        document.getElementById('reg-due').value = 'all';
        document.getElementById('reg-sort').value = 'due-asc';
        renderRegister();
      });

      document.getElementById('cal-prev-btn').addEventListener('click', () => {
        if (state.calView === 'month') state.calMonthOffset--;
        else if (state.calView === 'week') state.calWeekOffset--;
        renderCalendar();
      });
      document.getElementById('cal-next-btn').addEventListener('click', () => {
        if (state.calView === 'month') state.calMonthOffset++;
        else if (state.calView === 'week') state.calWeekOffset++;
        renderCalendar();
      });
      document.getElementById('cal-today-btn').addEventListener('click', () => {
        state.calMonthOffset = 0;
        state.calWeekOffset = 0;
        renderCalendar();
      });
      document.querySelectorAll('[data-cal-view]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.calView = btn.getAttribute('data-cal-view');
          document.querySelectorAll('[data-cal-view]').forEach(b => {
            const active = b.getAttribute('data-cal-view') === state.calView;
            b.setAttribute('aria-pressed', String(active));
            b.className = 'px-3 py-1 rounded-full font-label text-label-sm ' + (active ? 'bg-light-primary text-light-on-primary' : 'text-light-on-surface');
          });
          renderCalendar();
        });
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

      populateReqSelects();
      refreshAll();
    })();
