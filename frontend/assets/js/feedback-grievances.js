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
      let nextCaseSeq = 607;

      function csvCell(val) {
        const s = String(val === null || val === undefined ? '' : val);
        return /[",\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
      }

      // --- Sample Grievance & Feedback Cases ---
      const CASES = [
        {
          id: 'GRV-601', submittedDate: daysOffsetISO(-18), lastUpdated: daysOffsetISO(-6),
          subject: 'Delayed nutrition kit delivery in Ward 4',
          category: 'Resource Distribution',
          description: 'Community members reported a 5-day delay in monthly nutrition ration distribution at Ward 4 depot.',
          channel: 'In Person', submitterType: 'Beneficiary / Community Member', submitterName: 'Savitri P.', contact: '+91-98***412', anonymous: false, restricted: false,
          priority: 'High', caseworker: 'Ananya Deshmukh', status: 'Resolved',
          attachments: ['ward4_dispatch_log_demo.pdf'],
          notes: [{ time: daysOffsetISO(-16) + ' 11:00', author: 'Ananya Deshmukh', text: 'Verified depot transport delay due to road repair.' }],
          comms: [
            { time: daysOffsetISO(-17) + ' 09:30', type: 'Acknowledgement logged', channel: 'Phone', note: 'Confirmed receipt and transport check.' },
            { time: daysOffsetISO(-6) + ' 16:00', type: 'Resolution logged', channel: 'In Person', note: 'Confirmed replacement dispatch delivered.' }
          ],
          escalations: [],
          resolution: { outcome: 'Rations delivered & buffer stock staged', actions: 'Dispatched backup van and added 48h buffer rule.', date: daysOffsetISO(-6), staff: 'Ananya Deshmukh', informed: 'Yes', followUpReq: 'No', followUpDate: '', closureReason: 'Resolved to community satisfaction' },
          previousResolutions: [],
          timeline: [
            { time: daysOffsetISO(-18) + ' 10:15', actor: 'Ananya Deshmukh (Caseworker)', text: 'Case GRV-601 created via In Person intake.' },
            { time: daysOffsetISO(-6) + ' 16:05', actor: 'Ananya Deshmukh (Caseworker)', text: 'Case marked Resolved.' }
          ]
        },
        {
          id: 'GRV-602', submittedDate: daysOffsetISO(-9), lastUpdated: daysOffsetISO(-2),
          subject: 'Clarification on 80G tax receipt spelling',
          category: 'Donation Concerns',
          description: 'Supporter requested correction of donor name spelling on digital receipt REC-2041.',
          channel: 'Email', submitterType: 'Donor / Supporter', submitterName: 'Arjun Kulkarni', contact: 'a***@example.org', anonymous: false, restricted: false,
          priority: 'Medium', caseworker: 'Rohan Mehta', status: 'Awaiting Response',
          attachments: ['receipt_request_demo.txt'],
          notes: [{ time: daysOffsetISO(-5) + ' 14:20', author: 'Rohan Mehta', text: 'Drafted corrected receipt entry in finance log; awaiting supporter confirmation of PAN initials.' }],
          comms: [{ time: daysOffsetISO(-2) + ' 10:10', type: 'Additional information requested (logged)', channel: 'Email', note: 'Requested confirmation of updated spelling.' }],
          escalations: [],
          resolution: null,
          previousResolutions: [],
          timeline: [
            { time: daysOffsetISO(-9) + ' 13:00', actor: 'Rohan Mehta (Admin)', text: 'Case GRV-602 received via Email.' },
            { time: daysOffsetISO(-2) + ' 10:10', actor: 'Rohan Mehta (Admin)', text: 'Status updated to Awaiting Response.' }
          ]
        },
        {
          id: 'GRV-603', submittedDate: daysOffsetISO(-5), lastUpdated: daysOffsetISO(-1),
          subject: 'Wheelchair ramp access at Learning Hub entrance',
          category: 'Accessibility',
          description: 'Evening workshop participant noted steep temporary ramp angle at Shivajinagar Learning Hub.',
          channel: 'Website Form', submitterType: 'Beneficiary / Community Member', submitterName: 'Anonymous', contact: 'Not collected (Anonymous)', anonymous: true, restricted: false,
          priority: 'High', caseworker: 'Meera Nair', status: 'Investigation',
          attachments: [],
          notes: [{ time: daysOffsetISO(-1) + ' 15:00', author: 'Meera Nair', text: 'Inspected entrance slope; requested carpenter quote for 1:12 permanent ramp.' }],
          comms: [],
          escalations: [],
          resolution: null,
          previousResolutions: [],
          timeline: [
            { time: daysOffsetISO(-5) + ' 18:20', actor: 'System Intake', text: 'Anonymous case GRV-603 submitted via Website Form.' },
            { time: daysOffsetISO(-1) + ' 15:00', actor: 'Meera Nair (Caseworker)', text: 'Investigation note added.' }
          ]
        },
        {
          id: 'GRV-604', submittedDate: daysOffsetISO(-3), lastUpdated: TODAY_ISO,
          subject: 'Restricted Safeguarding Concern — Field Visit Protocol',
          category: 'Safeguarding Concern',
          description: 'Restricted allegation regarding unchaperoned youth workshop dismissal. Details restricted to Safeguarding Lead.',
          channel: 'Anonymous Submission', submitterType: 'Volunteer', submitterName: 'Anonymous', contact: 'Not collected (Anonymous)', anonymous: true, restricted: true,
          priority: 'Critical', caseworker: 'Ananya Deshmukh', status: 'Escalated',
          attachments: ['safeguarding_intake_restricted_demo.pdf'],
          notes: [{ time: TODAY_ISO + ' 09:15', author: 'Ananya Deshmukh', text: 'Two-adult dismissal protocol immediately reinforced while inquiry proceeds.' }],
          comms: [],
          escalations: [{ time: daysOffsetISO(-2) + ' 11:30', by: 'Rohan Mehta', authority: 'Designated Safeguarding Lead', reason: 'Mandatory safeguarding escalation protocol triggered.' }],
          resolution: null,
          previousResolutions: [],
          timeline: [
            { time: daysOffsetISO(-3) + ' 19:00', actor: 'System Intake', text: 'Restricted safeguarding case GRV-604 logged.' },
            { time: daysOffsetISO(-2) + ' 11:30', actor: 'Rohan Mehta (Admin)', text: 'Escalated to Designated Safeguarding Lead.' }
          ]
        },
        {
          id: 'GRV-605', submittedDate: daysOffsetISO(-12), lastUpdated: daysOffsetISO(-4),
          subject: 'Positive feedback on Digital Literacy Workshop',
          category: 'Event or Programme Feedback',
          description: 'Parents commended bilingual tablet modules and requested a Saturday afternoon batch.',
          channel: 'Phone', submitterType: 'Beneficiary / Community Member', submitterName: 'Lakshmi M.', contact: '+91-96***771', anonymous: false, restricted: false,
          priority: 'Low', caseworker: 'Meera Nair', status: 'Closed',
          attachments: [],
          notes: [{ time: daysOffsetISO(-8) + ' 12:00', author: 'Meera Nair', text: 'Shared feedback with programme scheduling team.' }],
          comms: [{ time: daysOffsetISO(-4) + ' 11:00', type: 'Resolution logged', channel: 'Phone', note: 'Thanked parent; Saturday batch added to Q1 review.' }],
          escalations: [],
          resolution: { outcome: 'Feedback logged for Q1 schedule', actions: 'Added Saturday batch proposal to Events team agenda.', date: daysOffsetISO(-4), staff: 'Meera Nair', informed: 'Yes', followUpReq: 'No', followUpDate: '', closureReason: 'Feedback acknowledged & closed' },
          previousResolutions: [],
          timeline: [
            { time: daysOffsetISO(-12) + ' 10:00', actor: 'Meera Nair (Caseworker)', text: 'Feedback GRV-605 recorded via Phone.' },
            { time: daysOffsetISO(-4) + ' 11:05', actor: 'Meera Nair (Caseworker)', text: 'Case closed.' }
          ]
        },
        {
          id: 'GRV-606', submittedDate: daysOffsetISO(-1), lastUpdated: TODAY_ISO,
          subject: 'Volunteer shift communication timing concern',
          category: 'Volunteer Conduct',
          description: 'Coordinator reported late notice on shift reassignment during health camp preparation.',
          channel: 'Internal Referral', submitterType: 'NGO Staff', submitterName: 'Vikram Kulkarni', contact: 'v***@vidyasetu.org', anonymous: false, restricted: false,
          priority: 'Medium', caseworker: 'Priya Sharma', status: 'Under Review',
          attachments: [],
          notes: [],
          comms: [{ time: TODAY_ISO + ' 08:45', type: 'Acknowledgement logged', channel: 'Internal Referral', note: 'Acknowledged internal referral.' }],
          escalations: [],
          resolution: null,
          previousResolutions: [],
          timeline: [
            { time: daysOffsetISO(-1) + ' 17:30', actor: 'Vikram Kulkarni (Staff)', text: 'Internal referral GRV-606 created.' },
            { time: TODAY_ISO + ' 08:45', actor: 'Priya Sharma (Caseworker)', text: 'Status moved to Under Review.' }
          ]
        }
      ];

      const GLOBAL_AUDIT = [
        { time: formatStamp(), actor: CURRENT_USER, text: 'Loaded Feedback & Grievance Management workspace (Demo Preview).' },
        { time: daysOffsetISO(-2) + ' 11:30', actor: 'Rohan Mehta (Admin)', text: 'GRV-604 escalated to Designated Safeguarding Lead (Restricted).' },
        { time: daysOffsetISO(-4) + ' 11:05', actor: 'Meera Nair (Caseworker)', text: 'GRV-605 closed (Feedback acknowledged).' },
        { time: daysOffsetISO(-6) + ' 16:05', actor: 'Ananya Deshmukh (Caseworker)', text: 'GRV-601 marked Resolved.' }
      ];

      const state = {
        search: '',
        dateFilter: 'all',
        categoryFilter: 'all',
        statusFilter: 'all',
        priorityFilter: 'all',
        sortBy: 'date-desc',
        pageSize: 5,
        page: 1,
        analyticsScope: 'all'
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
      function logGlobalAudit(text, c, actor) {
        const stamp = formatStamp();
        const who = actor || CURRENT_USER;
        GLOBAL_AUDIT.unshift({ time: stamp, actor: who, text: text });
        if (c) c.timeline.unshift({ time: stamp, actor: who, text: text });
      }
      function daysBetween(isoA, isoB) {
        const a = new Date(isoA + 'T00:00:00');
        const b = new Date(isoB + 'T00:00:00');
        return Math.max(0, Math.round((b - a) / 86400000));
      }

      // --- Filtering ---
      function getFilteredCases() {
        const q = state.search.trim().toLowerCase();
        const d7 = daysOffsetISO(-7);
        const d30 = daysOffsetISO(-30);
        return CASES.filter(c => {
          if (state.categoryFilter !== 'all' && c.category !== state.categoryFilter) return false;
          if (state.statusFilter !== 'all' && c.status !== state.statusFilter) return false;
          if (state.priorityFilter !== 'all' && c.priority !== state.priorityFilter) return false;
          if (state.dateFilter === '7d' && c.submittedDate < d7) return false;
          if (state.dateFilter === '30d' && c.submittedDate < d30) return false;
          if (state.dateFilter === 'older' && c.submittedDate >= d30) return false;
          if (q) {
            const hay = [c.id, c.subject, c.category, c.caseworker, c.status].join(' ').toLowerCase();
            if (!hay.includes(q)) return false;
          }
          return true;
        }).sort((a, b) => {
          const priRank = { Critical: 4, High: 3, Medium: 2, Low: 1 };
          if (state.sortBy === 'date-asc') return a.submittedDate.localeCompare(b.submittedDate);
          if (state.sortBy === 'pri-desc') return (priRank[b.priority] || 0) - (priRank[a.priority] || 0);
          if (state.sortBy === 'upd-desc') return b.lastUpdated.localeCompare(a.lastUpdated);
          return b.submittedDate.localeCompare(a.submittedDate);
        });
      }

      // --- 1. Render 6 KPI Cards ---
      function renderKPIs() {
        const openCount = CASES.filter(c => c.status !== 'Resolved' && c.status !== 'Closed').length;
        const invCount = CASES.filter(c => ['Under Review', 'Investigation', 'Escalated'].includes(c.status)).length;
        const resCases = CASES.filter(c => c.status === 'Resolved' || c.status === 'Closed');
        const highPri = CASES.filter(c => c.priority === 'High' || c.priority === 'Critical').length;
        const avgDays = resCases.length
          ? (resCases.reduce((s, c) => s + daysBetween(c.submittedDate, (c.resolution && c.resolution.date) || c.lastUpdated), 0) / resCases.length).toFixed(1) + 'd'
          : 'N/A';

        const kpis = [
          { label: 'Total Cases Received', value: String(CASES.length), sub: 'All logged cases', icon: 'inbox' },
          { label: 'Open Cases', value: String(openCount), sub: 'Active lifecycle', icon: 'mark_email_unread' },
          { label: 'Under Investigation', value: String(invCount), sub: 'Review, investigation & escalated', icon: 'manage_search' },
          { label: 'Resolved Cases', value: String(resCases.length), sub: 'Resolved & closed', icon: 'task_alt' },
          { label: 'High-Priority Cases', value: String(highPri), sub: 'High & Critical severity', icon: 'priority_high' },
          { label: 'Average Resolution Time', value: avgDays, sub: 'Demo sample average', icon: 'schedule' }
        ];

        const grid = document.getElementById('kpi-grid');
        clearEl(grid);
        kpis.forEach(k => {
          const card = el('div', 'h-full p-gutter-md rounded-xl bg-light-surface-container-lowest border border-light-outline-variant shadow-sm flex flex-col justify-between gap-2');
          const top = el('div', 'flex items-center justify-between gap-2 text-light-on-surface-variant');
          top.appendChild(el('span', 'font-label text-label-md', k.label));
          const ic = el('span', 'material-symbols-outlined text-title-md text-light-primary', k.icon);
          ic.setAttribute('aria-hidden', 'true');
          top.appendChild(ic);
          card.appendChild(top);
          card.appendChild(el('p', 'font-headline text-headline-lg text-light-on-surface tabular-nums', k.value));
          card.appendChild(el('span', 'font-body text-label-sm text-light-on-surface-variant pt-1 border-t border-light-outline-variant/60', k.sub));
          grid.appendChild(card);
        });
      }

      // --- 2. Render Cases Directory ---
      function renderDirectory() {
        const filtered = getFilteredCases();
        const totalPages = Math.max(1, Math.ceil(filtered.length / state.pageSize));
        if (state.page > totalPages) state.page = totalPages;
        const startIdx = (state.page - 1) * state.pageSize;
        const pageRows = filtered.slice(startIdx, startIdx + state.pageSize);

        document.getElementById('dir-pagination-summary').textContent = 'Showing ' + (filtered.length ? (startIdx + 1) + '–' + (startIdx + pageRows.length) : '0') + ' of ' + filtered.length;
        document.getElementById('dir-page-indicator').textContent = 'Page ' + state.page + ' / ' + totalPages;
        document.getElementById('dir-prev-btn').disabled = state.page <= 1;
        document.getElementById('dir-next-btn').disabled = state.page >= totalPages;

        const tbody = document.getElementById('cases-table-body');
        clearEl(tbody);

        if (!pageRows.length) {
          const tr = el('tr');
          const td = el('td', 'py-8 px-4 text-center text-light-on-surface-variant', 'No grievance or feedback cases match the selected filters.');
          td.colSpan = 11;
          tr.appendChild(td);
          tbody.appendChild(tr);
          return;
        }

        pageRows.forEach(c => {
          const tr = el('tr', 'hover:bg-light-surface-container-low/60');
          tr.appendChild(el('td', 'py-3 px-3 font-mono text-label-sm tabular-nums text-light-on-surface', c.id));
          tr.appendChild(el('td', 'py-3 px-3 font-mono text-label-sm tabular-nums text-light-on-surface-variant', c.submittedDate));

          const tdSub = el('td', 'py-3 px-3');
          tdSub.appendChild(el('div', 'font-label text-label-md text-light-on-surface', c.restricted ? 'Restricted Safeguarding Case' : c.subject));
          if (c.restricted) tdSub.appendChild(el('span', 'inline-flex px-2 py-0.5 rounded-full bg-light-error-container text-light-on-error-container font-label text-label-sm mt-0.5', 'Restricted'));
          tr.appendChild(tdSub);

          tr.appendChild(el('td', 'py-3 px-3 text-light-on-surface', c.category));
          tr.appendChild(el('td', 'py-3 px-3 text-light-on-surface-variant', (c.anonymous || c.restricted) ? 'Confidential / Anonymous' : c.submitterType));
          tr.appendChild(el('td', 'py-3 px-3 text-light-on-surface-variant', c.channel));

          const tdPri = el('td', 'py-3 px-3');
          const priCls = c.priority === 'Critical' ? 'bg-light-error-container text-light-on-error-container' : (c.priority === 'High' ? 'bg-light-tertiary-container text-light-on-tertiary-container' : 'bg-light-secondary-container text-light-on-secondary-container');
          tdPri.appendChild(el('span', 'inline-flex px-2 py-0.5 rounded-full font-label text-label-sm ' + priCls, c.priority));
          tr.appendChild(tdPri);

          tr.appendChild(el('td', 'py-3 px-3 text-light-on-surface', c.caseworker));

          const tdSt = el('td', 'py-3 px-3');
          const stCls = (c.status === 'Resolved' || c.status === 'Closed') ? 'bg-light-primary-container text-light-on-primary-container' : (c.status === 'Escalated' ? 'bg-light-error-container text-light-on-error-container' : 'bg-light-secondary-container text-light-on-secondary-container');
          tdSt.appendChild(el('span', 'inline-flex px-2 py-0.5 rounded-full font-label text-label-sm ' + stCls, c.status));
          tr.appendChild(tdSt);

          tr.appendChild(el('td', 'py-3 px-3 font-mono text-label-sm tabular-nums text-light-on-surface-variant', c.lastUpdated));

          const tdAct = el('td', 'py-3 px-3 text-right');
          const btn = el('button', 'px-3 py-1 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm hover:opacity-95', 'Open Case');
          btn.type = 'button';
          btn.addEventListener('click', () => openCaseWorkspace(c));
          tdAct.appendChild(btn);
          tr.appendChild(tdAct);
          tbody.appendChild(tr);
        });
      }

      // --- 3. Render Safeguarding & Escalation Queue ---
      function renderSafeguarding() {
        const grid = document.getElementById('safeguarding-cards');
        clearEl(grid);
        const list = CASES.filter(c => c.restricted || c.category === 'Safeguarding Concern' || c.status === 'Escalated');
        if (!list.length) {
          grid.appendChild(el('p', 'col-span-full text-center py-6 text-light-on-surface-variant', 'No safeguarding or escalated cases currently active.'));
          return;
        }
        list.forEach(c => {
          const card = el('article', 'h-full p-gutter-md rounded-xl bg-light-surface-container-low border border-light-outline-variant flex flex-col justify-between gap-3');
          const top = el('div', 'flex flex-col gap-1.5');
          const head = el('div', 'flex items-center justify-between gap-2');
          head.appendChild(el('span', 'font-mono text-label-sm text-light-error', c.id + ' · Restricted'));
          head.appendChild(el('span', 'px-2 py-0.5 rounded-full bg-light-error-container text-light-on-error-container font-label text-label-sm', c.status));
          top.appendChild(head);
          top.appendChild(el('h3', 'font-headline text-title-lg text-light-on-surface', c.category));
          top.appendChild(el('p', 'font-body text-body-sm text-light-on-surface-variant', 'Details masked in shared overview. Assigned to ' + c.caseworker + '.'));
          const escBtn = el('button', 'self-start px-3 py-1 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm', 'Review Restricted Case');
          escBtn.type = 'button';
          escBtn.addEventListener('click', () => openCaseWorkspace(c));
          card.appendChild(top);
          card.appendChild(escBtn);
          grid.appendChild(card);
        });
      }

      // --- 4. Render Analytics (100% Derived) ---
      function renderAnalytics() {
        const d30 = daysOffsetISO(-30);
        const scoped = CASES.filter(c => {
          if (state.analyticsScope === '30d') return c.submittedDate >= d30;
          if (state.analyticsScope === 'open') return c.status !== 'Resolved' && c.status !== 'Closed';
          return true;
        });

        const grid = document.getElementById('analytics-grid');
        clearEl(grid);

        function countMap(items, fn) {
          const m = {};
          items.forEach(i => { const k = fn(i); m[k] = (m[k] || 0) + 1; });
          return Object.entries(m).sort((a, b) => b[1] - a[1]);
        }
        function chartCard(title, entries, total, barCls) {
          const card = el('article', 'h-full p-gutter-md rounded-xl bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-3');
          card.appendChild(el('h3', 'font-headline text-title-lg text-light-on-surface', title));
          const list = el('div', 'flex flex-col gap-2');
          if (!entries.length) list.appendChild(el('p', 'text-body-sm text-light-on-surface-variant', 'No cases in scope.'));
          entries.slice(0, 5).forEach(([k, v]) => {
            const pct = total ? Math.round((v / total) * 100) : 0;
            const row = el('div', 'flex flex-col gap-1');
            const head = el('div', 'flex justify-between font-label text-label-sm');
            head.appendChild(el('span', 'text-light-on-surface truncate', k));
            head.appendChild(el('span', 'font-mono tabular-nums text-light-on-surface-variant', v + ' (' + pct + '%)'));
            const track = el('div', 'w-full h-2 rounded-full bg-light-surface-container-high overflow-hidden');
            const fill = el('div', 'h-full rounded-full ' + barCls);
            fill.style.width = pct + '%';
            track.appendChild(fill);
            row.appendChild(head);
            row.appendChild(track);
            list.appendChild(row);
          });
          card.appendChild(list);
          return card;
        }

        grid.appendChild(chartCard('Cases by Category', countMap(scoped, c => c.category), scoped.length, 'bg-light-primary'));
        grid.appendChild(chartCard('Cases by Status', countMap(scoped, c => c.status), scoped.length, 'bg-light-secondary'));
        grid.appendChild(chartCard('Priority Distribution', countMap(scoped, c => c.priority), scoped.length, 'bg-accent'));

        const resolved = scoped.filter(c => c.status === 'Resolved' || c.status === 'Closed').length;
        const rate = scoped.length ? Math.round((resolved / scoped.length) * 100) : 0;
        const monthly = countMap(scoped, c => c.submittedDate.slice(0, 7));
        const summaryCard = el('article', 'h-full p-gutter-md rounded-xl bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-2.5');
        summaryCard.appendChild(el('h3', 'font-headline text-title-lg text-light-on-surface', 'Resolution & Monthly'));
        summaryCard.appendChild(el('p', 'font-headline text-headline-lg text-light-primary tabular-nums', rate + '%'));
        summaryCard.appendChild(el('p', 'font-body text-body-sm text-light-on-surface-variant', resolved + ' of ' + scoped.length + ' cases resolved/closed in scope.'));
        monthly.slice(0, 3).forEach(([ym, cnt]) => {
          summaryCard.appendChild(el('div', 'flex justify-between font-mono text-label-sm text-light-on-surface-variant border-t border-light-outline-variant/60 pt-1', ym + ': ' + cnt + ' cases'));
        });
        grid.appendChild(summaryCard);
      }

      // --- 5. Render Global Audit History ---
      function renderAudit() {
        const list = document.getElementById('activity-timeline');
        clearEl(list);
        GLOBAL_AUDIT.slice(0, 12).forEach(a => {
          const row = el('div', 'py-2.5 flex flex-wrap items-center justify-between gap-2');
          const left = el('div', 'flex flex-wrap items-baseline gap-2 min-w-0');
          left.appendChild(el('span', 'px-2 py-0.5 rounded-full bg-light-surface-container text-light-on-surface-variant font-label text-label-sm shrink-0', a.actor || CURRENT_USER));
          left.appendChild(el('span', 'font-body text-body-sm text-light-on-surface', a.text));
          row.appendChild(left);
          row.appendChild(el('span', 'font-mono text-label-sm tabular-nums text-light-on-surface-variant shrink-0', a.time));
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
        const target = document.getElementById(focusId) || getFocusable(m)[0] || m;
        target.focus();
      }
      function closeModal(id) {
        const m = document.getElementById(id);
        if (!m || m.hidden) return;
        m.hidden = true;
        if (activeModal === id) activeModal = null;
        if (!activeModal) document.body.style.overflow = '';
        const restoreEl = lastFocused;
        lastFocused = null;
        if (restoreEl && typeof restoreEl.focus === 'function' && document.contains(restoreEl)) {
          restoreEl.focus();
        }
      }
      document.querySelectorAll('[data-close-modal]').forEach(b => b.addEventListener('click', () => closeModal(b.getAttribute('data-close-modal'))));
      ['create-case-modal', 'case-workspace-modal', 'export-modal'].forEach(id => {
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

      // --- Create Internal Case ---
      const anonCheck = document.getElementById('cc-anon');
      const channelSelect = document.getElementById('cc-channel');
      const identityWrap = document.getElementById('cc-identity-wrap');
      const subNameInput = document.getElementById('cc-sub-name');
      const contactInput = document.getElementById('cc-contact');

      function syncAnonymousFields() {
        const isAnon = anonCheck.checked || channelSelect.value === 'Anonymous Submission';
        if (channelSelect.value === 'Anonymous Submission') {
          anonCheck.checked = true;
          anonCheck.disabled = true;
        } else {
          anonCheck.disabled = false;
        }
        identityWrap.hidden = isAnon;
        subNameInput.disabled = isAnon;
        contactInput.disabled = isAnon;
        if (isAnon) {
          subNameInput.value = '';
          contactInput.value = '';
        }
      }
      anonCheck.addEventListener('change', syncAnonymousFields);
      channelSelect.addEventListener('change', syncAnonymousFields);

      document.getElementById('open-create-case-btn').addEventListener('click', () => {
        document.getElementById('cc-form-error').hidden = true;
        document.getElementById('create-case-form').reset();
        document.getElementById('cc-date').value = TODAY_ISO;
        syncAnonymousFields();
        openModal('create-case-modal', 'create-case-title');
      });

      document.getElementById('create-case-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('cc-form-error');
        const subject = document.getElementById('cc-subject').value.trim();
        const category = document.getElementById('cc-category').value;
        const date = document.getElementById('cc-date').value;
        const desc = document.getElementById('cc-desc').value.trim();
        const channel = channelSelect.value;
        const subType = document.getElementById('cc-sub-type').value;
        const isAnon = anonCheck.checked || channel === 'Anonymous Submission';
        const subName = isAnon ? 'Anonymous' : (subNameInput.value.trim() || 'Confidential');
        const contact = isAnon ? 'Not collected (Anonymous)' : (contactInput.value.trim() || 'Not provided');
        const priority = document.getElementById('cc-priority').value;
        const caseworker = document.getElementById('cc-caseworker').value;
        const att = document.getElementById('cc-attachment').value.trim();
        const consent = document.getElementById('cc-consent').checked;

        if (!subject || !desc || !date) {
          err.textContent = 'Subject, description, and submission date are required.';
          err.hidden = false;
          return;
        }
        if (date > TODAY_ISO) {
          err.textContent = 'Submission date cannot be in the future.';
          err.hidden = false;
          return;
        }
        if (!consent) {
          err.textContent = 'Please acknowledge confidentiality and privacy handling rules.';
          err.hidden = false;
          return;
        }
        err.hidden = true;

        const isRestricted = category === 'Safeguarding Concern';
        const newCase = {
          id: 'GRV-' + (nextCaseSeq++),
          submittedDate: date,
          lastUpdated: TODAY_ISO,
          subject, category, description: desc, channel, submitterType: subType,
          submitterName: subName, contact, anonymous: isAnon, restricted: isRestricted,
          priority, caseworker, status: isRestricted ? 'Escalated' : 'New',
          attachments: att ? [att] : [],
          notes: [], comms: [],
          escalations: isRestricted ? [{ time: formatStamp(), by: CURRENT_USER, authority: 'Designated Safeguarding Lead', reason: 'Auto-flagged safeguarding intake.' }] : [],
          resolution: null,
          previousResolutions: [],
          timeline: []
        };
        CASES.unshift(newCase);
        logGlobalAudit('Case ' + newCase.id + ' created (' + category + ', ' + priority + (isAnon ? ', Anonymous' : '') + ').', newCase);
        closeModal('create-case-modal');
        showBanner('Created case ' + newCase.id + '.');
        refreshAll();
      });

      // --- Case Details & Investigation Workspace ---
      const ALLOWED_TRANSITIONS = {
        'New': ['New', 'Acknowledged', 'Under Review', 'Investigation', 'Escalated'],
        'Acknowledged': ['Acknowledged', 'Under Review', 'Investigation', 'Awaiting Response', 'Escalated'],
        'Under Review': ['Under Review', 'Investigation', 'Awaiting Response', 'Escalated', 'Resolved', 'Closed'],
        'Investigation': ['Investigation', 'Under Review', 'Awaiting Response', 'Escalated', 'Resolved', 'Closed'],
        'Awaiting Response': ['Awaiting Response', 'Under Review', 'Investigation', 'Escalated', 'Resolved', 'Closed'],
        'Escalated': ['Escalated', 'Under Review', 'Investigation', 'Awaiting Response', 'Resolved', 'Closed'],
        'Resolved': ['Resolved', 'Closed', 'Under Review'],
        'Closed': ['Closed', 'Under Review']
      };

      function archiveAndReopenCase(c, reason) {
        c.previousResolutions = c.previousResolutions || [];
        if (c.resolution) {
          c.previousResolutions.unshift({
            ...c.resolution,
            reopenedAt: formatStamp(),
            reopenedBy: CURRENT_USER,
            reopenReason: reason
          });
          c.resolution = null;
        }
        c.status = 'Under Review';
        c.lastUpdated = TODAY_ISO;
        logGlobalAudit('Case ' + c.id + ' reopened (' + reason + '); previous resolution archived.', c);
      }

      function openCaseWorkspace(c) {
        logGlobalAudit('Accessed workspace for case ' + c.id + (c.restricted ? ' (Restricted).' : '.'), c);
        renderAudit();

        let activeTab = 'overview';
        let revealSubmitter = false;

        document.getElementById('ws-title').textContent = c.id + ' — ' + (c.restricted ? 'Restricted Safeguarding Case' : c.subject);
        const badges = document.getElementById('ws-badges');
        clearEl(badges);
        badges.appendChild(el('span', 'px-2.5 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm', c.category));
        badges.appendChild(el('span', 'px-2.5 py-0.5 rounded-full bg-light-tertiary-container text-light-on-tertiary-container font-label text-label-sm', c.priority + ' · ' + c.status));
        if (c.restricted) badges.appendChild(el('span', 'px-2.5 py-0.5 rounded-full bg-light-error-container text-light-on-error-container font-label text-label-sm', 'Restricted Safeguarding'));

        const tabs = [
          { id: 'overview', label: 'Overview' },
          { id: 'investigation', label: 'Investigation' },
          { id: 'communication', label: 'Communication' },
          { id: 'resolution', label: 'Resolution' },
          { id: 'activity', label: 'Activity History' }
        ];

        function renderWorkspace() {
          const tablist = document.getElementById('ws-tablist');
          clearEl(tablist);
          tabs.forEach(t => {
            const b = el('button', 'px-3 py-1.5 rounded-full font-label text-label-sm ' + (activeTab === t.id ? 'bg-light-primary text-light-on-primary' : 'bg-light-surface-container-low text-light-on-surface'), t.label);
            b.type = 'button';
            b.setAttribute('role', 'tab');
            b.setAttribute('aria-selected', String(activeTab === t.id));
            b.addEventListener('click', () => { activeTab = t.id; renderWorkspace(); });
            tablist.appendChild(b);
          });

          const panel = document.getElementById('ws-tabpanel');
          clearEl(panel);

          function kv(k, v) {
            const p = el('p', 'font-body text-body-sm');
            p.appendChild(el('strong', 'text-light-on-surface', k + ': '));
            p.appendChild(el('span', 'text-light-on-surface-variant', v));
            panel.appendChild(p);
          }

          if (activeTab === 'overview') {
            if (c.restricted) {
              panel.appendChild(el('p', 'p-2.5 rounded-lg bg-light-error-container text-light-on-error-container font-body text-body-sm', 'Restricted Safeguarding Access: Frontend masking is a demonstration control only. In production, access to safeguarding details and identities must be enforced by backend role-based permissions.'));
            }
            kv('Description', c.description);
            kv('Submission', c.submittedDate + ' via ' + c.channel + ' (' + c.submitterType + ')');
            kv('Assigned Caseworker', c.caseworker);
            kv('Attachments (Demo)', c.attachments.length ? c.attachments.join(', ') : 'None attached');
            const subBox = el('div', 'p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-wrap items-center justify-between gap-2');
            const subText = (c.anonymous || c.restricted)
              ? 'Confidential / Anonymous — identity and contact details are not collected or exposed.'
              : (revealSubmitter ? c.submitterName + ' · ' + c.contact : 'Submitter identity masked by default.');
            subBox.appendChild(el('span', 'font-body text-body-sm text-light-on-surface', subText));
            if (!c.anonymous && !c.restricted) {
              const rBtn = el('button', 'px-2.5 py-1 rounded-full border border-light-outline-variant font-label text-label-sm bg-light-surface-container-lowest', revealSubmitter ? 'Mask Details' : 'Reveal Submitter');
              rBtn.type = 'button';
              rBtn.addEventListener('click', () => {
                revealSubmitter = !revealSubmitter;
                if (revealSubmitter) logGlobalAudit('Revealed confidential submitter info for ' + c.id + '.', c);
                renderWorkspace();
              });
              subBox.appendChild(rBtn);
            }
            panel.appendChild(subBox);
          } else if (activeTab === 'investigation') {
            const form = el('form', 'p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-2.5');
            const row = el('div', 'grid grid-cols-1 sm:grid-cols-3 gap-2');

            function mkSel(id, lbl, opts, val) {
              const w = el('div');
              const l = el('label', 'block font-label text-label-sm text-light-on-surface-variant mb-1', lbl);
              l.setAttribute('for', id);
              const s = el('select', 'w-full rounded-lg border-light-outline-variant bg-light-surface-container-lowest text-body-sm');
              s.id = id;
              opts.forEach(o => { const op = el('option', '', o); op.value = o; if (o === val) op.selected = true; s.appendChild(op); });
              w.appendChild(l); w.appendChild(s); return { w, s };
            }

            const cw = mkSel('ws-cw', 'Caseworker', ['Ananya Deshmukh', 'Meera Nair', 'Vikram Kulkarni', 'Priya Sharma', 'Rohan Mehta'], c.caseworker);
            const pr = mkSel('ws-pri', 'Priority', ['Low', 'Medium', 'High', 'Critical'], c.priority);
            const st = mkSel('ws-st', 'Status', ['New', 'Acknowledged', 'Under Review', 'Investigation', 'Awaiting Response', 'Escalated', 'Resolved', 'Closed'], c.status);
            row.appendChild(cw.w); row.appendChild(pr.w); row.appendChild(st.w);
            form.appendChild(row);

            const reasonInp = el('input', 'w-full rounded-lg border-light-outline-variant bg-light-surface-container-lowest text-body-sm');
            reasonInp.placeholder = 'Reason (required when reassigning, escalating, or reopening)...';
            form.appendChild(reasonInp);

            const noteInp = el('textarea', 'w-full rounded-lg border-light-outline-variant bg-light-surface-container-lowest text-body-sm');
            noteInp.rows = 2;
            noteInp.placeholder = 'Add internal investigation note or finding (not visible to complainant)...';
            form.appendChild(noteInp);

            const errP = el('p', 'text-light-error font-body text-body-sm');
            errP.hidden = true;
            form.appendChild(errP);

            const saveBtn = el('button', 'self-end px-4 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm', 'Save Investigation Update');
            saveBtn.type = 'submit';
            form.appendChild(saveBtn);

            form.addEventListener('submit', ev => {
              ev.preventDefault();
              const newCw = cw.s.value, newPr = pr.s.value, newSt = st.s.value;
              const reason = reasonInp.value.trim(), note = noteInp.value.trim();
              if (newSt !== c.status) {
                const allowed = ALLOWED_TRANSITIONS[c.status] || [];
                if (!allowed.includes(newSt)) {
                  errP.textContent = 'Invalid status transition from "' + c.status + '" to "' + newSt + '". Follow case review and resolution steps.';
                  errP.hidden = false;
                  return;
                }
                if ((newSt === 'Resolved' || newSt === 'Closed') && !c.resolution) {
                  errP.textContent = 'Record a resolution summary in the Resolution tab before marking Resolved or Closed.';
                  errP.hidden = false;
                  return;
                }
                if ((c.status === 'Resolved' || c.status === 'Closed') && newSt === 'Under Review' && !reason) {
                  errP.textContent = 'A reason is required when reopening a resolved or closed case.';
                  errP.hidden = false;
                  return;
                }
              }
              if ((newCw !== c.caseworker || (newSt === 'Escalated' && c.status !== 'Escalated')) && !reason) {
                errP.textContent = 'A reason is required when reassigning a caseworker or escalating a case.';
                errP.hidden = false;
                return;
              }
              errP.hidden = true;
              if (newCw !== c.caseworker) { logGlobalAudit(c.id + ' reassigned from ' + c.caseworker + ' to ' + newCw + ' (' + reason + ').', c); c.caseworker = newCw; }
              if (newPr !== c.priority) { logGlobalAudit(c.id + ' priority changed from ' + c.priority + ' to ' + newPr + '.', c); c.priority = newPr; }
              if (newSt !== c.status) {
                if ((c.status === 'Resolved' || c.status === 'Closed') && newSt === 'Under Review') {
                  archiveAndReopenCase(c, reason);
                } else {
                  if (newSt === 'Escalated') c.escalations.unshift({ time: formatStamp(), by: CURRENT_USER, authority: 'Senior Authority / Safeguarding Lead', reason });
                  logGlobalAudit(c.id + ' status updated from ' + c.status + ' to ' + newSt + (reason ? ' (' + reason + ')' : '') + '.', c);
                  c.status = newSt;
                }
              }
              if (note) {
                c.notes.unshift({ time: formatStamp(), author: CURRENT_USER, text: note });
                logGlobalAudit('Investigation note added to ' + c.id + '.', c);
              }
              c.lastUpdated = TODAY_ISO;
              refreshAll();
              renderWorkspace();
            });
            panel.appendChild(form);

            panel.appendChild(el('h3', 'font-label text-label-md text-light-on-surface pt-1', 'Internal Investigation Notes (' + c.notes.length + ')'));
            if (!c.notes.length) panel.appendChild(el('p', 'text-body-sm text-light-on-surface-variant', 'No internal notes recorded yet.'));
            c.notes.forEach(n => panel.appendChild(el('div', 'p-2.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-body-sm', n.time + ' · ' + n.author + ': ' + n.text)));
          } else if (activeTab === 'communication') {
            panel.appendChild(el('p', 'p-2 rounded-lg bg-light-tertiary-container text-light-on-tertiary-container font-body text-label-sm', 'Recorded Log Only — No Message Sent: Logging a communication event records external/offline outreach in the audit history. No actual email or SMS is delivered by this interface.'));
            const cForm = el('form', 'grid grid-cols-1 sm:grid-cols-3 gap-2 items-end');
            const cType = el('select', 'rounded-lg border-light-outline-variant bg-light-surface-container-low text-body-sm');
            ['Acknowledgement logged', 'Additional information requested (logged)', 'Response received (logged)', 'Resolution logged', 'Follow-up communication logged'].forEach(t => { const o = el('option', '', t); o.value = t; cType.appendChild(o); });
            const cChan = el('select', 'rounded-lg border-light-outline-variant bg-light-surface-container-low text-body-sm');
            ['Email', 'Phone', 'In Person', 'Website Portal'].forEach(ch => { const o = el('option', '', ch); o.value = ch; cChan.appendChild(o); });
            const cNote = el('input', 'sm:col-span-2 rounded-lg border-light-outline-variant bg-light-surface-container-low text-body-sm');
            cNote.placeholder = 'Summary of communication event (log only)...';
            const cBtn = el('button', 'px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm', 'Record Communication Event');
            cBtn.type = 'submit';
            cForm.appendChild(cType); cForm.appendChild(cChan); cForm.appendChild(cNote); cForm.appendChild(cBtn);
            cForm.addEventListener('submit', ev => {
              ev.preventDefault();
              if (!cNote.value.trim()) return;
              c.comms.unshift({ time: formatStamp(), type: cType.value, channel: cChan.value, note: cNote.value.trim() });
              c.lastUpdated = TODAY_ISO;
              logGlobalAudit('Recorded communication event "' + cType.value + '" via ' + cChan.value + ' (log only, not dispatched) for ' + c.id + '.', c);
              refreshAll();
              renderWorkspace();
            });
            panel.appendChild(cForm);
            c.comms.forEach(cm => panel.appendChild(el('div', 'p-2.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-body-sm', '[Recorded Event — Not Dispatched] ' + cm.time + ' · ' + cm.type + ' (' + cm.channel + ') — ' + cm.note)));
          } else if (activeTab === 'resolution') {
            if (c.status === 'Resolved' || c.status === 'Closed') {
              const r = c.resolution || {};
              kv('Outcome', r.outcome || 'Recorded');
              kv('Actions Taken', r.actions || 'Recorded');
              kv('Resolution Date & Staff', (r.date || c.lastUpdated) + ' · ' + (r.staff || c.caseworker));
              kv('Complainant Informed', r.informed || 'Yes');
              kv('Closure Reason', r.closureReason || 'Resolved');

              const reForm = el('form', 'flex flex-col gap-2 pt-2 border-t border-light-outline-variant');
              const reRow = el('div', 'flex flex-wrap gap-2');
              const reReason = el('input', 'flex-1 min-w-[200px] rounded-lg border-light-outline-variant bg-light-surface-container-low text-body-sm');
              reReason.placeholder = 'Reason for reopening case *';
              const reBtn = el('button', 'px-4 py-1.5 rounded-full bg-light-error-container text-light-on-error-container font-label text-label-sm', 'Reopen Case');
              reBtn.type = 'submit';
              const reErr = el('p', 'text-light-error font-body text-body-sm');
              reErr.hidden = true;
              reRow.appendChild(reReason); reRow.appendChild(reBtn);
              reForm.appendChild(reRow); reForm.appendChild(reErr);
              reForm.addEventListener('submit', ev => {
                ev.preventDefault();
                const reason = reReason.value.trim();
                if (!reason) {
                  reErr.textContent = 'Please provide a reason for reopening this case.';
                  reErr.hidden = false;
                  return;
                }
                archiveAndReopenCase(c, reason);
                refreshAll();
                renderWorkspace();
              });
              panel.appendChild(reForm);
            } else {
              const rForm = el('form', 'flex flex-col gap-2.5');
              const outInp = el('input', 'w-full rounded-lg border-light-outline-variant bg-light-surface-container-low text-body-sm');
              outInp.placeholder = 'Resolution outcome *';
              const actInp = el('textarea', 'w-full rounded-lg border-light-outline-variant bg-light-surface-container-low text-body-sm');
              actInp.rows = 2; actInp.placeholder = 'Actions taken *';
              const clsInp = el('input', 'w-full rounded-lg border-light-outline-variant bg-light-surface-container-low text-body-sm');
              clsInp.placeholder = 'Closure reason *';
              const infSel = el('select', 'rounded-lg border-light-outline-variant bg-light-surface-container-low text-body-sm');
              ['Complainant Informed: Yes', 'Complainant Informed: No'].forEach(x => { const o = el('option', '', x); o.value = x.endsWith('Yes') ? 'Yes' : 'No'; infSel.appendChild(o); });
              const errR = el('p', 'text-light-error font-body text-body-sm'); errR.hidden = true;
              const subR = el('button', 'self-end px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm', 'Mark Case Resolved');
              subR.type = 'submit';
              rForm.appendChild(outInp); rForm.appendChild(actInp); rForm.appendChild(clsInp); rForm.appendChild(infSel); rForm.appendChild(errR); rForm.appendChild(subR);
              rForm.addEventListener('submit', ev => {
                ev.preventDefault();
                if (!outInp.value.trim() || !actInp.value.trim() || !clsInp.value.trim()) {
                  errR.textContent = 'Resolution outcome, actions taken, and closure reason are mandatory.';
                  errR.hidden = false;
                  return;
                }
                c.resolution = { outcome: outInp.value.trim(), actions: actInp.value.trim(), date: TODAY_ISO, staff: CURRENT_USER, informed: infSel.value, followUpReq: 'No', followUpDate: '', closureReason: clsInp.value.trim() };
                c.status = 'Resolved';
                c.lastUpdated = TODAY_ISO;
                logGlobalAudit('Case ' + c.id + ' resolved (' + c.resolution.outcome + ').', c);
                refreshAll();
                renderWorkspace();
              });
              panel.appendChild(rForm);
            }

            if (c.previousResolutions && c.previousResolutions.length) {
              panel.appendChild(el('h3', 'font-label text-label-md text-light-on-surface pt-2 border-t border-light-outline-variant', 'Previous Resolution History (' + c.previousResolutions.length + ')'));
              c.previousResolutions.forEach(pr => {
                panel.appendChild(el('div', 'p-2.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-body-sm',
                  'Prior Resolution (' + (pr.date || 'Recorded') + ' by ' + (pr.staff || 'Staff') + '): ' + pr.outcome + ' — Actions: ' + pr.actions + ' | Reopened ' + pr.reopenedAt + ' by ' + pr.reopenedBy + ' (' + pr.reopenReason + ')'));
              });
            }
          } else {
            c.timeline.forEach(t => panel.appendChild(el('div', 'p-2 rounded-lg bg-light-surface-container-low border border-light-outline-variant font-mono text-label-sm text-light-on-surface-variant', t.time + ' · [' + (t.actor || CURRENT_USER) + '] — ' + t.text)));
          }
        }

        renderWorkspace();
        openModal('case-workspace-modal', 'ws-title');
      }

      // --- Export Summary Preview ---
      document.getElementById('export-summary-btn').addEventListener('click', () => {
        const lines = ['CaseID,SubmittedDate,Category,Priority,Status,Subject,LastUpdated'];
        getFilteredCases().forEach(c => {
          const safeSubject = c.restricted ? 'Restricted Safeguarding Case' : c.subject;
          lines.push([c.id, c.submittedDate, c.category, c.priority, c.status, safeSubject, c.lastUpdated].map(csvCell).join(','));
        });
        document.getElementById('export-preview-text').textContent = lines.join('\n');
        openModal('export-modal', 'export-title');
      });

      // --- Listeners & Refresh ---
      function refreshAll() {
        renderKPIs();
        renderDirectory();
        renderSafeguarding();
        renderAnalytics();
        renderAudit();
      }

      document.getElementById('header-search-input').addEventListener('input', e => {
        state.search = e.target.value; state.page = 1;
        document.getElementById('filter-search').value = state.search;
        renderDirectory();
      });
      document.getElementById('filter-search').addEventListener('input', e => {
        state.search = e.target.value; state.page = 1;
        document.getElementById('header-search-input').value = state.search;
        renderDirectory();
      });
      document.getElementById('filter-date').addEventListener('change', e => { state.dateFilter = e.target.value; state.page = 1; renderDirectory(); });
      document.getElementById('filter-category').addEventListener('change', e => { state.categoryFilter = e.target.value; state.page = 1; renderDirectory(); });
      document.getElementById('filter-status').addEventListener('change', e => { state.statusFilter = e.target.value; state.page = 1; renderDirectory(); });
      document.getElementById('filter-priority').addEventListener('change', e => { state.priorityFilter = e.target.value; state.page = 1; renderDirectory(); });
      document.getElementById('filter-sort').addEventListener('change', e => { state.sortBy = e.target.value; renderDirectory(); });
      document.getElementById('dir-page-size').addEventListener('change', e => { state.pageSize = Number(e.target.value); state.page = 1; renderDirectory(); });
      document.getElementById('dir-prev-btn').addEventListener('click', () => { if (state.page > 1) { state.page--; renderDirectory(); } });
      document.getElementById('dir-next-btn').addEventListener('click', () => { state.page++; renderDirectory(); });
      document.getElementById('analytics-scope').addEventListener('change', e => { state.analyticsScope = e.target.value; renderAnalytics(); });
      document.getElementById('reset-filters-btn').addEventListener('click', () => {
        state.search = ''; state.dateFilter = 'all'; state.categoryFilter = 'all'; state.statusFilter = 'all'; state.priorityFilter = 'all'; state.sortBy = 'date-desc'; state.page = 1;
        document.getElementById('filter-search').value = '';
        document.getElementById('header-search-input').value = '';
        document.getElementById('filter-date').value = 'all';
        document.getElementById('filter-category').value = 'all';
        document.getElementById('filter-status').value = 'all';
        document.getElementById('filter-priority').value = 'all';
        document.getElementById('filter-sort').value = 'date-desc';
        renderDirectory();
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

      refreshAll();
    })();
  