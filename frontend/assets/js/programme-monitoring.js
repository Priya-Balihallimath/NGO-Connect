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

      function csvCell(val) {
        const s = String(val === null || val === undefined ? '' : val);
        return /[",\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
      }

      // --- Sample Data ---
      const PROGRAMMES = [
        {
          id: 'PRG-101', name: 'Digital Learning Initiative', manager: 'Priya Sharma', focusArea: 'Education & Digital Literacy', period: 'Q4 2026',
          objective: 'Equip rural secondary school students with foundational digital literacy and coding fluency.',
          community: 'Government & aided school students (Grades 6–10) in Pune Rural blocks', duration: 'Jan 2026 – Dec 2026',
          achievements: '12 community computer labs operational with 91% student attendance.', challenges: 'Intermittent rural power supply during afternoon batches.'
        },
        {
          id: 'PRG-102', name: 'Rural Health Outreach', manager: 'Dr. Vikram Kulkarni', focusArea: 'Primary Healthcare', period: 'Q4 2026',
          objective: 'Deliver preventive primary health screenings and maternal follow-ups across underserved hamlets.',
          community: 'Women, elders, and children across 18 villages in Mulshi & Velhe', duration: 'Mar 2026 – Feb 2027',
          achievements: 'Mobile diagnostic van completed 42 village camps this quarter.', challenges: 'Monsoon road access delayed 2 scheduled follow-up camps.'
        },
        {
          id: 'PRG-103', name: 'Women Empowerment Programme', manager: 'Meera Nair', focusArea: 'Livelihoods & Skills', period: 'Q4 2026',
          objective: 'Build sustainable self-employment through accredited tailoring, bookkeeping, and micro-enterprise training.',
          community: 'Women self-help group members aged 19–45', duration: 'Feb 2026 – Jan 2027',
          achievements: '68% of graduates linked to local cooperative supply chains.', challenges: 'Childcare availability during morning practical sessions.'
        },
        {
          id: 'PRG-104', name: 'Community Nutrition Support', manager: 'Ananya Deshmukh', focusArea: 'Maternal & Child Nutrition', period: 'Q4 2026',
          objective: 'Reduce acute child undernutrition through fortified monthly ration kits and growth monitoring.',
          community: 'Under-5 children and lactating mothers in Ward 4 & adjacent settlements', duration: 'Apr 2026 – Mar 2027',
          achievements: 'Growth tracking coverage reached 88% in Ward 4 Anganwadis.', challenges: 'Last-mile depot stock buffer depleted during road repairs.'
        },
        {
          id: 'PRG-105', name: 'Clean Water & Sanitation Drive', manager: 'Rohan Mehta', focusArea: 'WASH Infrastructure', period: 'Q3 2026',
          objective: 'Install school handwashing stations and community biosand water filters.',
          community: '14 rural primary schools and 600+ households', duration: 'Jan 2026 – Oct 2026',
          achievements: 'All 14 school WASH blocks handed over to local committees.', challenges: 'Filter media replacement training still pending in 2 villages.'
        },
        {
          id: 'PRG-106', name: 'Youth Career Readiness', manager: 'Priya Sharma', focusArea: 'Youth Employment', period: 'Q3 2026',
          objective: 'Prepare first-generation college youth for entry-level office and customer support roles.',
          community: 'Youth aged 18–24 in peri-urban clusters', duration: 'May 2026 – Nov 2026',
          achievements: '74% interview placement rate across partner employers.', challenges: 'Soft-skills mentoring capacity stretched in Q3.'
        }
      ];

      let nextIndSeq = 209;
      const INDICATORS = [
        {
          id: 'IND-201', name: 'Students completing digital literacy training', programmeId: 'PRG-101',
          description: 'Students completing the 40-hour practical digital literacy curriculum and passing assessment.',
          unit: 'Students', baseline: 120, target: 600, actual: 540, frequency: 'Quarterly',
          responsible: 'Priya Sharma', startDate: '2026-01-15', endDate: '2026-12-20', lastUpdated: daysOffsetISO(-3),
          history: [
            { date: daysOffsetISO(-60), value: 310, by: 'Priya Sharma', note: 'Q3 batch completions verified.' },
            { date: daysOffsetISO(-3), value: 540, by: 'Priya Sharma', note: 'Q4 assessment logs uploaded.' }
          ]
        },
        {
          id: 'IND-202', name: 'School computer labs maintaining 90%+ uptime', programmeId: 'PRG-101',
          description: 'Partner school labs operational without hardware downtime exceeding 48 hours.',
          unit: 'Labs', baseline: 4, target: 12, actual: 12, frequency: 'Monthly',
          responsible: 'Priya Sharma', startDate: '2026-01-15', endDate: '2026-12-20', lastUpdated: daysOffsetISO(-5),
          history: [{ date: daysOffsetISO(-5), value: 12, by: 'Priya Sharma', note: 'All 12 labs passed monthly check.' }]
        },
        {
          id: 'IND-203', name: 'Beneficiaries receiving regular health check-ups', programmeId: 'PRG-102',
          description: 'Registered villagers completing at least two preventive screenings per half-year.',
          unit: 'Beneficiaries', baseline: 450, target: 1500, actual: 1185, frequency: 'Monthly',
          responsible: 'Dr. Vikram Kulkarni', startDate: '2026-03-01', endDate: '2027-02-28', lastUpdated: daysOffsetISO(-2),
          history: [{ date: daysOffsetISO(-2), value: 1185, by: 'Dr. Vikram Kulkarni', note: 'October–November mobile camp logs.' }]
        },
        {
          id: 'IND-204', name: 'Women completing vocational training', programmeId: 'PRG-103',
          description: 'Enrolled women completing full 12-week tailoring and enterprise module.',
          unit: 'Women', baseline: 40, target: 250, actual: 165, frequency: 'Quarterly',
          responsible: 'Meera Nair', startDate: '2026-02-01', endDate: '2027-01-31', lastUpdated: daysOffsetISO(-4),
          history: [{ date: daysOffsetISO(-4), value: 165, by: 'Meera Nair', note: 'Cohort 3 graduation tally.' }]
        },
        {
          id: 'IND-205', name: 'Households receiving improved nutrition support', programmeId: 'PRG-104',
          description: 'Priority households receiving uninterrupted fortified ration kits and counselling.',
          unit: 'Households', baseline: 90, target: 400, actual: 176, frequency: 'Monthly',
          responsible: 'Ananya Deshmukh', startDate: '2026-04-01', endDate: '2027-03-31', lastUpdated: daysOffsetISO(-1),
          history: [{ date: daysOffsetISO(-1), value: 176, by: 'Ananya Deshmukh', note: 'Ward 4 depot delay slowed November reach.' }]
        },
        {
          id: 'IND-206', name: 'Children showing weight-for-age recovery', programmeId: 'PRG-104',
          description: 'Under-5 enrolled children moving out of moderate acute malnutrition band.',
          unit: 'Children', baseline: 18, target: 120, actual: 64, frequency: 'Quarterly',
          responsible: 'Ananya Deshmukh', startDate: '2026-04-01', endDate: '2027-03-31', lastUpdated: daysOffsetISO(-6),
          history: [{ date: daysOffsetISO(-6), value: 64, by: 'Ananya Deshmukh', note: 'Anganwadi growth chart review.' }]
        },
        {
          id: 'IND-207', name: 'Schools with functional WASH stations', programmeId: 'PRG-105',
          description: 'Rural primary schools with soap, running water, and student WASH club.',
          unit: 'Schools', baseline: 2, target: 14, actual: 14, frequency: 'Quarterly',
          responsible: 'Rohan Mehta', startDate: '2026-01-10', endDate: '2026-10-30', lastUpdated: daysOffsetISO(-20),
          history: [{ date: daysOffsetISO(-20), value: 14, by: 'Rohan Mehta', note: 'Final handover signed.' }]
        },
        {
          id: 'IND-208', name: 'Youth placed in verified employment', programmeId: 'PRG-106',
          description: 'Graduates securing documented job offers within 60 days of completion.',
          unit: 'Youth', baseline: 25, target: 180, actual: 138, frequency: 'Quarterly',
          responsible: 'Priya Sharma', startDate: '2026-05-01', endDate: '2026-11-30', lastUpdated: daysOffsetISO(-14),
          history: [{ date: daysOffsetISO(-14), value: 138, by: 'Priya Sharma', note: 'Employer offer letters verified.' }]
        }
      ];

      let nextVisitSeq = 305;
      const VISITS = [
        { id: 'VIS-301', programmeId: 'PRG-101', date: daysOffsetISO(-10), location: 'Shivajinagar Learning Hub', officer: 'Priya Sharma', observations: '28 students engaged in spreadsheet module; 2 laptops on backup inverter.', findings: 'Attendance steady at 92%.', challenges: 'Voltage fluctuations in afternoon.', followUp: 'Install surge-protected UPS on Lab B.', nextDate: daysOffsetISO(18) },
        { id: 'VIS-302', programmeId: 'PRG-104', date: daysOffsetISO(-4), location: 'Ward 4 Distribution Depot', officer: 'Ananya Deshmukh', observations: 'Kit packing queue orderly; stock ledger reconciled.', findings: 'Buffer stock fell below 5-day threshold.', challenges: 'Supplier road detour delayed delivery.', followUp: 'Stage 48-hour emergency buffer stock.', nextDate: daysOffsetISO(10) },
        { id: 'VIS-303', programmeId: 'PRG-102', date: daysOffsetISO(-15), location: 'Velhe Primary Camp', officer: 'Dr. Vikram Kulkarni', observations: '64 screenings completed by 2:00 PM.', findings: 'High anaemia prevalence in adolescent group.', challenges: 'Need additional haemoglobin strips.', followUp: 'Replenish diagnostic kit inventory.', nextDate: daysOffsetISO(14) },
        { id: 'VIS-304', programmeId: 'PRG-103', date: daysOffsetISO(-22), location: 'Kothrud SHG Centre', officer: 'Meera Nair', observations: '18 women practising industrial sewing machines.', findings: 'Quality standards meet cooperative buyer spec.', challenges: '3 trainees missed morning hours due to childcare.', followUp: 'Pilot afternoon batch for mothers.', nextDate: daysOffsetISO(12) }
      ];

      let nextEvalSeq = 405;
      const EVALUATIONS = [
        { id: 'EVL-401', title: 'Digital Learning Q4 Midline Assessment', programmeId: 'PRG-101', type: 'Midline Evaluation', period: 'Q4 2026', evaluator: 'Dr. Kavita Rao (External)', date: daysOffsetISO(-8), objectives: 'Assess digital fluency gains across Grades 6–10.', methodology: 'Pre/post practical test + teacher interviews.', findings: 'Average test score rose from 41% to 78%.', strengths: 'High student engagement & bilingual modules.', challenges: 'Power backup gaps in 2 schools.', recommendations: 'Add solar UPS backup before endline.', reviewStatus: 'Approved', reviewedBy: 'Rohan Mehta (Admin)', reviewedAt: daysOffsetISO(-7) + ' 15:10' },
        { id: 'EVL-402', title: 'Nutrition Support Rapid Internal Review', programmeId: 'PRG-104', type: 'Internal Evaluation', period: 'Q4 2026', evaluator: 'Ananya Deshmukh', date: daysOffsetISO(-3), objectives: 'Identify bottlenecks in Ward 4 ration kit reach.', methodology: 'Depot log audit + 35 household interviews.', findings: '44% target reach due to October transport disruption.', strengths: 'Strong Anganwadi coordination.', challenges: 'Single-vendor dependency.', recommendations: 'Onboard secondary local supplier.', reviewStatus: 'Pending Review', reviewedBy: null, reviewedAt: null },
        { id: 'EVL-403', title: 'WASH Infrastructure Endline Evaluation', programmeId: 'PRG-105', type: 'Endline Evaluation', period: 'Q3 2026', evaluator: 'Suresh Patil (External)', date: daysOffsetISO(-24), objectives: 'Verify sustained handwashing infrastructure usage.', methodology: 'Site inspection across 14 schools.', findings: '100% stations functional; 89% daily student usage.', strengths: 'Active student WASH clubs.', challenges: 'Filter media spares procurement.', recommendations: 'Create school maintenance micro-grant.', reviewStatus: 'Approved', reviewedBy: 'Rohan Mehta (Admin)', reviewedAt: daysOffsetISO(-22) + ' 11:45' },
        { id: 'EVL-404', title: 'Women Empowerment Baseline & Cohort 3 Check', programmeId: 'PRG-103', type: 'Baseline Evaluation', period: 'Q4 2026', evaluator: 'Meera Nair', date: daysOffsetISO(-12), objectives: 'Measure household income baseline and attendance.', methodology: 'Structured intake survey (n=165).', findings: '66% target completion; childcare barrier noted.', strengths: 'Cooperative market linkage.', challenges: 'Morning schedule rigidity.', recommendations: 'Offer afternoon vocational batch.', reviewStatus: 'Under Review', reviewedBy: null, reviewedAt: null }
      ];

      let nextEvidSeq = 505;
      const EVIDENCE = [
        { id: 'EVD-501', title: 'Q4 Digital Literacy Assessment Register', category: 'Attendance Register', programmeId: 'PRG-101', indicatorId: 'IND-201', description: 'Signed batch completion sheet for 540 students.', filename: 'q4_digital_literacy_scores_demo.pdf', date: daysOffsetISO(-3), by: 'Priya Sharma', status: 'Verified' },
        { id: 'EVD-502', title: 'Ward 4 Nutrition Depot Dispatch Log', category: 'Field Assessment Report', programmeId: 'PRG-104', indicatorId: 'IND-205', description: 'Household kit distribution receipts for October–November.', filename: 'ward4_nutrition_dispatch_demo.xlsx', date: daysOffsetISO(-2), by: 'Ananya Deshmukh', status: 'Pending Verification' },
        { id: 'EVD-503', title: 'Velhe Mobile Health Screening Tally', category: 'Health Screening Log', programmeId: 'PRG-102', indicatorId: 'IND-203', description: 'Anonymised screening counts from 42 village camps.', filename: 'velhe_camp_screenings_demo.csv', date: daysOffsetISO(-4), by: 'Dr. Vikram Kulkarni', status: 'Verified' },
        { id: 'EVD-504', title: 'School WASH Handover Certificates', category: 'Evaluation Report', programmeId: 'PRG-105', indicatorId: 'IND-207', description: 'Signed completion certificates from 14 school principals.', filename: 'wash_handover_pack_demo.pdf', date: daysOffsetISO(-20), by: 'Rohan Mehta', status: 'Verified' }
      ];

      const ACTIONS = [
        { id: 'ACT-701', programmeId: 'PRG-104', issue: 'Ward 4 ration kit reach behind schedule (44%)', action: 'Onboard secondary transport vendor and stage 48h buffer stock.', person: 'Ananya Deshmukh', priority: 'High', dueDate: daysOffsetISO(7), status: 'In Progress', notes: 'Secondary vendor quote received; contract under review.' },
        { id: 'ACT-702', programmeId: 'PRG-101', issue: 'Afternoon power cuts interrupting Lab B', action: 'Install surge-protected solar UPS unit.', person: 'Priya Sharma', priority: 'Medium', dueDate: daysOffsetISO(14), status: 'Open', notes: '' },
        { id: 'ACT-703', programmeId: 'PRG-103', issue: 'Morning childcare barrier reducing attendance', action: 'Launch afternoon tailoring batch for mothers.', person: 'Meera Nair', priority: 'Medium', dueDate: daysOffsetISO(12), status: 'Open', notes: '' },
        { id: 'ACT-704', programmeId: 'PRG-105', issue: 'Filter media spares training pending in 2 villages', action: 'Conduct hands-on filter maintenance refresher.', person: 'Rohan Mehta', priority: 'Low', dueDate: daysOffsetISO(-5), status: 'Completed', notes: 'Refresher completed with village water committees on ' + daysOffsetISO(-6) + '.' }
      ];

      const ACTIVITY_LOG = [
        { time: formatStamp(), actor: CURRENT_USER, text: 'Opened Programme Monitoring & Evaluation workspace (Sample Data Preview).' },
        { time: daysOffsetISO(-1) + ' 16:30', actor: 'Ananya Deshmukh', text: 'Updated measurement for IND-205 (Households receiving improved nutrition support) to 176.' },
        { time: daysOffsetISO(-3) + ' 14:15', actor: 'Ananya Deshmukh', text: 'Submitted EVL-402 (Nutrition Support Rapid Internal Review) for review.' },
        { time: daysOffsetISO(-4) + ' 11:20', actor: 'Ananya Deshmukh', text: 'Recorded monitoring visit VIS-302 at Ward 4 Distribution Depot.' }
      ];

      const state = {
        period: 'all',
        programme: 'all',
        search: '',
        progNameFilter: 'all',
        focusFilter: 'all',
        statusFilter: 'all',
        periodFilter: 'all',
        sortBy: 'progress-desc',
        pageSize: 6,
        page: 1,
        indStatusFilter: 'all'
      };

      // --- Safe Helpers ---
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

      function calcAchievement(ind) {
        const t = Number(ind.target);
        const a = Number(ind.actual);
        if (!Number.isFinite(t) || t <= 0 || !Number.isFinite(a) || a < 0) return { pct: 0, valid: false, label: 'Invalid Target' };
        const pct = Math.round((a / t) * 100);
        return { pct: pct, valid: true, label: pct + '%' };
      }

      function getIndicatorStatus(ind) {
        const { pct, valid } = calcAchievement(ind);
        if (!valid) return 'At Risk';
        if (pct >= 100) return 'Target Achieved';
        if (pct >= 75) return 'On Track';
        if (pct >= 50) return 'Needs Attention';
        return 'At Risk';
      }

      function getProgrammeStats(p) {
        const inds = INDICATORS.filter(i => i.programmeId === p.id);
        const evals = EVALUATIONS.filter(e => e.programmeId === p.id).sort((a, b) => b.date.localeCompare(a.date));
        const avgPct = inds.length
          ? Math.round(inds.reduce((s, i) => s + Math.min(100, calcAchievement(i).pct), 0) / inds.length)
          : 0;
        let status = 'At Risk';
        if (!inds.length) status = 'Needs Attention';
        else if (avgPct >= 100) status = 'Target Achieved';
        else if (avgPct >= 75) status = 'On Track';
        else if (avgPct >= 50) status = 'Needs Attention';
        return {
          count: inds.length,
          progress: avgPct,
          status: status,
          lastEval: evals.length ? evals[0].date + ' (' + evals[0].type.replace(' Evaluation', '') + ')' : 'None yet'
        };
      }

      function statusBadgeClass(st) {
        if (st === 'Target Achieved' || st === 'Approved' || st === 'Verified' || st === 'Completed') return 'bg-light-primary-container text-light-on-primary-container';
        if (st === 'On Track' || st === 'In Progress') return 'bg-light-secondary-container text-light-on-secondary-container';
        if (st === 'Needs Attention' || st === 'Pending Review' || st === 'Under Review' || st === 'Pending Verification' || st === 'Open') return 'bg-light-tertiary-container text-light-on-tertiary-container';
        return 'bg-light-error-container text-light-on-error-container';
      }

      function getScopedProgrammes() {
        return PROGRAMMES.filter(p => {
          if (state.programme !== 'all' && p.id !== state.programme) return false;
          if (state.period !== 'all' && p.period !== state.period) return false;
          return true;
        });
      }

      function populateProgrammeSelects() {
        const ids = ['header-programme-select', 'prog-filter-name', 'ind-prog', 'vis-prog', 'ev-prog', 'evid-prog'];
        ids.forEach(id => {
          const sel = document.getElementById(id);
          const prev = sel.value;
          clearEl(sel);
          if (id === 'header-programme-select' || id === 'prog-filter-name') {
            const allOp = el('option', '', 'All Programmes');
            allOp.value = 'all';
            sel.appendChild(allOp);
          }
          PROGRAMMES.forEach(p => {
            const op = el('option', '', p.name);
            op.value = p.id;
            sel.appendChild(op);
          });
          if (prev && Array.from(sel.options).some(o => o.value === prev)) sel.value = prev;
        });
      }

      function syncEvidenceIndicators() {
        const progId = document.getElementById('evid-prog').value;
        const indSel = document.getElementById('evid-ind');
        clearEl(indSel);
        const list = INDICATORS.filter(i => i.programmeId === progId);
        if (!list.length) {
          const op = el('option', '', 'No indicators for this programme');
          op.value = '';
          indSel.appendChild(op);
        } else {
          list.forEach(i => {
            const op = el('option', '', i.name);
            op.value = i.id;
            indSel.appendChild(op);
          });
        }
      }

      // --- SECTION 2: KPIs ---
      function renderKPIs() {
        const progs = getScopedProgrammes();
        const progIds = new Set(progs.map(p => p.id));
        const inds = INDICATORS.filter(i => progIds.has(i.programmeId));
        const evals = EVALUATIONS.filter(e => progIds.has(e.programmeId));

        const onTrack = inds.filter(i => { const s = getIndicatorStatus(i); return s === 'On Track' || s === 'Target Achieved'; }).length;
        const atRisk = inds.filter(i => getIndicatorStatus(i) === 'At Risk').length;
        const completedEvals = evals.filter(e => e.reviewStatus === 'Approved').length;
        const pendingEvals = evals.filter(e => e.reviewStatus !== 'Approved').length;

        const kpis = [
          { label: 'Active Programmes Under Monitoring', value: String(progs.length), sub: 'In selected scope', icon: 'monitoring' },
          { label: 'Total Outcome Indicators', value: String(inds.length), sub: 'Tracked metrics', icon: 'track_changes' },
          { label: 'Indicators On Track', value: String(onTrack), sub: 'On Track & Achieved', icon: 'trending_up' },
          { label: 'Indicators At Risk', value: String(atRisk), sub: 'Below 50% target', icon: 'warning' },
          { label: 'Completed Evaluations', value: String(completedEvals), sub: 'Approved records', icon: 'verified' },
          { label: 'Pending Evaluation Reviews', value: String(pendingEvals), sub: 'Awaiting sign-off', icon: 'pending_actions' }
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

      // --- SECTION 3: Programme Directory ---
      function renderProgrammes() {
        const q = state.search.trim().toLowerCase();
        const rows = getScopedProgrammes().map(p => ({ p, st: getProgrammeStats(p) })).filter(({ p, st }) => {
          if (state.progNameFilter !== 'all' && p.id !== state.progNameFilter) return false;
          if (state.focusFilter !== 'all' && p.focusArea !== state.focusFilter) return false;
          if (state.statusFilter !== 'all' && st.status !== state.statusFilter) return false;
          if (state.periodFilter !== 'all' && p.period !== state.periodFilter) return false;
          if (q && ![p.name, p.manager, p.focusArea, st.status].join(' ').toLowerCase().includes(q)) return false;
          return true;
        }).sort((a, b) => {
          if (state.sortBy === 'progress-asc') return a.st.progress - b.st.progress;
          if (state.sortBy === 'name-asc') return a.p.name.localeCompare(b.p.name);
          if (state.sortBy === 'eval-desc') return b.st.lastEval.localeCompare(a.st.lastEval);
          return b.st.progress - a.st.progress;
        });

        const totalPages = Math.max(1, Math.ceil(rows.length / state.pageSize));
        if (state.page > totalPages) state.page = totalPages;
        const startIdx = (state.page - 1) * state.pageSize;
        const pageRows = rows.slice(startIdx, startIdx + state.pageSize);

        document.getElementById('prog-pagination-summary').textContent = 'Showing ' + (rows.length ? (startIdx + 1) + '–' + (startIdx + pageRows.length) : '0') + ' of ' + rows.length;
        document.getElementById('prog-page-indicator').textContent = 'Page ' + state.page + ' / ' + totalPages;
        document.getElementById('prog-prev-btn').disabled = state.page <= 1;
        document.getElementById('prog-next-btn').disabled = state.page >= totalPages;

        const tbody = document.getElementById('programmes-table-body');
        clearEl(tbody);
        if (!pageRows.length) {
          const tr = el('tr');
          const td = el('td', 'py-8 px-4 text-center text-light-on-surface-variant', 'No programmes match the selected filters.');
          td.colSpan = 9;
          tr.appendChild(td);
          tbody.appendChild(tr);
          return;
        }

        pageRows.forEach(({ p, st }) => {
          const tr = el('tr', 'hover:bg-light-surface-container-low/60');
          tr.appendChild(el('td', 'py-3 px-3 font-label text-label-md text-light-on-surface', p.name));
          tr.appendChild(el('td', 'py-3 px-3 text-light-on-surface', p.manager));
          tr.appendChild(el('td', 'py-3 px-3 text-light-on-surface-variant', p.focusArea));
          tr.appendChild(el('td', 'py-3 px-3 font-mono text-label-sm text-light-on-surface-variant', p.period));
          tr.appendChild(el('td', 'py-3 px-3 font-mono text-label-sm tabular-nums text-light-on-surface', String(st.count)));

          const tdProg = el('td', 'py-3 px-3 min-w-[140px]');
          const wrap = el('div', 'flex items-center gap-2');
          const track = el('div', 'flex-1 h-2 rounded-full bg-light-surface-container-high overflow-hidden');
          const fill = el('div', 'h-full rounded-full bg-light-primary');
          fill.style.width = Math.min(100, st.progress) + '%';
          track.appendChild(fill);
          wrap.appendChild(track);
          wrap.appendChild(el('span', 'font-mono text-label-sm tabular-nums text-light-on-surface', st.progress + '%'));
          tdProg.appendChild(wrap);
          tr.appendChild(tdProg);

          const tdSt = el('td', 'py-3 px-3');
          tdSt.appendChild(el('span', 'inline-flex px-2.5 py-0.5 rounded-full font-label text-label-sm ' + statusBadgeClass(st.status), st.status));
          tr.appendChild(tdSt);

          tr.appendChild(el('td', 'py-3 px-3 font-mono text-label-sm text-light-on-surface-variant', st.lastEval));

          const tdAct = el('td', 'py-3 px-3 text-right');
          const btn = el('button', 'px-3 py-1 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm hover:opacity-95', 'Open Workspace');
          btn.type = 'button';
          btn.addEventListener('click', () => openProgrammeWorkspace(p));
          tdAct.appendChild(btn);
          tr.appendChild(tdAct);
          tbody.appendChild(tr);
        });
      }

      // --- SECTION 4: Outcome Indicators ---
      function renderIndicators() {
        const progIds = new Set(getScopedProgrammes().map(p => p.id));
        const q = state.search.trim().toLowerCase();
        const list = INDICATORS.filter(ind => {
          if (!progIds.has(ind.programmeId)) return false;
          const st = getIndicatorStatus(ind);
          if (state.indStatusFilter !== 'all' && st !== state.indStatusFilter) return false;
          const prog = PROGRAMMES.find(p => p.id === ind.programmeId);
          if (q && ![ind.name, prog ? prog.name : '', ind.responsible].join(' ').toLowerCase().includes(q)) return false;
          return true;
        });

        const tbody = document.getElementById('indicators-table-body');
        clearEl(tbody);
        if (!list.length) {
          const tr = el('tr');
          const td = el('td', 'py-8 px-4 text-center text-light-on-surface-variant', 'No outcome indicators match the selected scope.');
          td.colSpan = 12;
          tr.appendChild(td);
          tbody.appendChild(tr);
          return;
        }

        list.forEach(ind => {
          const prog = PROGRAMMES.find(p => p.id === ind.programmeId);
          const ach = calcAchievement(ind);
          const st = getIndicatorStatus(ind);
          const tr = el('tr', 'hover:bg-light-surface-container-low/60');
          tr.appendChild(el('td', 'py-3 px-3 font-label text-label-md text-light-on-surface', ind.name));
          tr.appendChild(el('td', 'py-3 px-3 text-light-on-surface-variant', prog ? prog.name : ind.programmeId));
          tr.appendChild(el('td', 'py-3 px-3 text-light-on-surface-variant', ind.unit));
          tr.appendChild(el('td', 'py-3 px-3 text-right font-mono tabular-nums', String(ind.baseline)));
          tr.appendChild(el('td', 'py-3 px-3 text-right font-mono tabular-nums', String(ind.target)));
          tr.appendChild(el('td', 'py-3 px-3 text-right font-mono tabular-nums text-light-primary font-label', String(ind.actual)));
          tr.appendChild(el('td', 'py-3 px-3 font-mono tabular-nums', ach.label));
          tr.appendChild(el('td', 'py-3 px-3 text-light-on-surface-variant', ind.frequency));
          tr.appendChild(el('td', 'py-3 px-3 text-light-on-surface', ind.responsible));
          tr.appendChild(el('td', 'py-3 px-3 font-mono text-label-sm tabular-nums text-light-on-surface-variant', ind.lastUpdated));

          const tdSt = el('td', 'py-3 px-3');
          tdSt.appendChild(el('span', 'inline-flex px-2 py-0.5 rounded-full font-label text-label-sm ' + statusBadgeClass(st), st));
          tr.appendChild(tdSt);

          const tdAct = el('td', 'py-3 px-3 text-right whitespace-nowrap');
          const actWrap = el('div', 'inline-flex items-center gap-1.5');
          const editBtn = el('button', 'px-2.5 py-1 rounded-full border border-light-outline-variant font-label text-label-sm hover:bg-light-surface-container', 'Edit');
          editBtn.type = 'button';
          editBtn.addEventListener('click', () => openIndicatorModal(ind));
          const updBtn = el('button', 'px-2.5 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm', 'Update');
          updBtn.type = 'button';
          updBtn.addEventListener('click', () => openMeasurementModal(ind));
          const histBtn = el('button', 'px-2.5 py-1 rounded-full border border-light-outline-variant font-label text-label-sm hover:bg-light-surface-container', 'History');
          histBtn.type = 'button';
          histBtn.addEventListener('click', () => openHistoryModal(ind));
          actWrap.appendChild(editBtn); actWrap.appendChild(updBtn); actWrap.appendChild(histBtn);
          tdAct.appendChild(actWrap);
          tr.appendChild(tdAct);
          tbody.appendChild(tr);
        });
      }

      // --- SECTION 8 & 9: Evaluations & Evidence ---
      function renderEvaluations() {
        const progIds = new Set(getScopedProgrammes().map(p => p.id));
        const list = EVALUATIONS.filter(e => progIds.has(e.programmeId));
        const wrap = document.getElementById('evaluations-list');
        clearEl(wrap);
        if (!list.length) {
          wrap.appendChild(el('p', 'py-6 text-center text-body-sm text-light-on-surface-variant', 'No evaluations recorded in this scope.'));
          return;
        }
        list.forEach(ev => {
          const prog = PROGRAMMES.find(p => p.id === ev.programmeId);
          const card = el('article', 'p-3.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-2');
          const top = el('div', 'flex flex-wrap items-center justify-between gap-2');
          top.appendChild(el('span', 'font-mono text-label-sm text-light-on-surface-variant', ev.id + ' · ' + ev.type + ' · ' + ev.date));
          top.appendChild(el('span', 'px-2.5 py-0.5 rounded-full font-label text-label-sm ' + statusBadgeClass(ev.reviewStatus), ev.reviewStatus));
          card.appendChild(top);
          card.appendChild(el('h3', 'font-headline text-title-md text-light-on-surface', ev.title));
          card.appendChild(el('p', 'font-body text-body-sm text-light-on-surface-variant', (prog ? prog.name : '') + ' · Evaluator: ' + ev.evaluator));
          card.appendChild(el('p', 'font-body text-body-sm text-light-on-surface', 'Findings: ' + ev.findings));
          card.appendChild(el('p', 'font-body text-label-sm text-light-on-surface-variant', 'Recommendations: ' + ev.recommendations));
          if (ev.reviewedBy) {
            card.appendChild(el('p', 'font-mono text-label-sm text-light-primary', 'Reviewed by: ' + ev.reviewedBy + ' · ' + ev.reviewedAt));
          }

          if (ev.reviewStatus !== 'Approved') {
            const btns = el('div', 'flex flex-wrap gap-2 pt-1');
            const appBtn = el('button', 'px-3 py-1 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm', 'Approve Evaluation');
            appBtn.type = 'button';
            appBtn.addEventListener('click', () => {
              ev.reviewStatus = 'Approved';
              ev.reviewedBy = CURRENT_USER;
              ev.reviewedAt = formatStamp();
              logActivity('Approved evaluation ' + ev.id + ' (' + ev.title + ').');
              showBanner('Evaluation ' + ev.id + ' approved (reviewer identity recorded for demo).');
              refreshAll();
            });
            const revBtn = el('button', 'px-3 py-1 rounded-full border border-light-outline-variant font-label text-label-sm bg-light-surface-container-lowest', 'Request Revision');
            revBtn.type = 'button';
            revBtn.addEventListener('click', () => {
              ev.reviewStatus = 'Revision Requested';
              ev.reviewedBy = CURRENT_USER;
              ev.reviewedAt = formatStamp();
              logActivity('Requested revision for evaluation ' + ev.id + '.');
              showBanner('Revision requested for ' + ev.id + ' (reviewer identity recorded for demo).');
              refreshAll();
            });
            btns.appendChild(appBtn); btns.appendChild(revBtn);
            card.appendChild(btns);
          }
          wrap.appendChild(card);
        });
      }

      function renderEvidence() {
        const progIds = new Set(getScopedProgrammes().map(p => p.id));
        const list = EVIDENCE.filter(ev => progIds.has(ev.programmeId));
        const wrap = document.getElementById('evidence-list');
        clearEl(wrap);
        if (!list.length) {
          wrap.appendChild(el('p', 'py-6 text-center text-body-sm text-light-on-surface-variant', 'No evidence records in this scope.'));
          return;
        }
        list.forEach(item => {
          const prog = PROGRAMMES.find(p => p.id === item.programmeId);
          const ind = INDICATORS.find(i => i.id === item.indicatorId);
          const card = el('article', 'p-3.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-1.5');
          const top = el('div', 'flex flex-wrap items-center justify-between gap-2');
          top.appendChild(el('span', 'font-mono text-label-sm text-light-on-surface-variant', item.id + ' · ' + item.category + ' · ' + item.date));
          top.appendChild(el('span', 'px-2.5 py-0.5 rounded-full font-label text-label-sm ' + statusBadgeClass(item.status), item.status));
          card.appendChild(top);
          card.appendChild(el('h3', 'font-headline text-title-md text-light-on-surface', item.title));
          card.appendChild(el('p', 'font-body text-body-sm text-light-on-surface-variant', (prog ? prog.name : '') + ' · ' + (ind ? ind.name : 'General')));
          card.appendChild(el('p', 'font-mono text-label-sm text-light-primary', 'Filename (Demo): ' + item.filename + ' · By ' + item.by));
          if (item.status === 'Pending Verification') {
            const btns = el('div', 'flex gap-2 pt-1');
            const vBtn = el('button', 'px-3 py-1 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm', 'Verify Evidence');
            vBtn.type = 'button';
            vBtn.addEventListener('click', () => {
              item.status = 'Verified';
              logActivity('Verified evidence ' + item.id + ' (' + item.filename + ').');
              showBanner('Verified evidence ' + item.id + '.');
              refreshAll();
            });
            btns.appendChild(vBtn);
            card.appendChild(btns);
          }
          wrap.appendChild(card);
        });
      }

      // --- SECTION 10: Performance Analysis (100% Derived) ---
      function renderAnalysis() {
        const progs = getScopedProgrammes();
        const progIds = new Set(progs.map(p => p.id));
        const inds = INDICATORS.filter(i => progIds.has(i.programmeId));
        const visits = VISITS.filter(v => progIds.has(v.programmeId));
        const evals = EVALUATIONS.filter(e => progIds.has(e.programmeId));

        const grid = document.getElementById('analysis-grid');
        clearEl(grid);

        function barCard(title, rows, barCls) {
          const card = el('article', 'h-full p-gutter-md rounded-xl bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-2.5');
          card.appendChild(el('h3', 'font-headline text-title-lg text-light-on-surface', title));
          if (!rows.length) card.appendChild(el('p', 'text-body-sm text-light-on-surface-variant', 'No records in scope.'));
          rows.slice(0, 5).forEach(r => {
            const row = el('div', 'flex flex-col gap-1');
            const head = el('div', 'flex justify-between gap-2 font-label text-label-sm');
            head.appendChild(el('span', 'text-light-on-surface truncate', r.label));
            head.appendChild(el('span', 'font-mono tabular-nums text-light-on-surface-variant shrink-0', r.text));
            const track = el('div', 'w-full h-2 rounded-full bg-light-surface-container-high overflow-hidden');
            const fill = el('div', 'h-full rounded-full ' + barCls);
            fill.style.width = Math.min(100, Math.max(0, r.pct)) + '%';
            track.appendChild(fill);
            row.appendChild(head); row.appendChild(track);
            card.appendChild(row);
          });
          return card;
        }

        // 1. Target vs Actual Outcomes
        grid.appendChild(barCard('Target vs Actual Outcomes', inds.map(i => {
          const a = calcAchievement(i);
          return { label: i.name, pct: a.pct, text: i.actual + ' / ' + i.target + ' (' + a.label + ')' };
        }), 'bg-light-primary'));

        // 2. Indicator Achievement Distribution
        const buckets = [
          { label: '100%+ (Target Achieved)', fn: p => p >= 100 },
          { label: '75–99% (On Track)', fn: p => p >= 75 && p < 100 },
          { label: '50–74% (Needs Attention)', fn: p => p >= 50 && p < 75 },
          { label: 'Under 50% (At Risk)', fn: p => p < 50 }
        ].map(b => {
          const c = inds.filter(i => b.fn(calcAchievement(i).pct)).length;
          return { label: b.label, pct: inds.length ? Math.round((c / inds.length) * 100) : 0, text: c + ' indicators' };
        });
        grid.appendChild(barCard('Indicator Achievement Distribution', buckets, 'bg-light-secondary'));

        // 3. Programme Progress Comparison
        grid.appendChild(barCard('Programme Progress Comparison', progs.map(p => {
          const st = getProgrammeStats(p);
          return { label: p.name, pct: st.progress, text: st.progress + '%' };
        }), 'bg-accent'));

        // 4. Monitoring Visit Trends
        const visitRows = progs.map(p => {
          const cnt = visits.filter(v => v.programmeId === p.id).length;
          return { label: p.name, pct: visits.length ? Math.round((cnt / visits.length) * 100) : 0, text: cnt + ' visits' };
        });
        grid.appendChild(barCard('Monitoring Visit Trends', visitRows, 'bg-light-primary'));

        // 5. Evaluation Status Distribution
        const evalStatuses = ['Approved', 'Under Review', 'Pending Review', 'Revision Requested'].map(st => {
          const c = evals.filter(e => e.reviewStatus === st).length;
          return { label: st, pct: evals.length ? Math.round((c / evals.length) * 100) : 0, text: c + ' evaluations' };
        });
        grid.appendChild(barCard('Evaluation Status Distribution', evalStatuses, 'bg-light-secondary'));

        // 6. Performance Status Summary
        const summaryCard = el('article', 'h-full p-gutter-md rounded-xl bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-2.5');
        summaryCard.appendChild(el('h3', 'font-headline text-title-lg text-light-on-surface', 'Performance Status Summary'));
        ['Target Achieved', 'On Track', 'Needs Attention', 'At Risk'].forEach(st => {
          const cnt = inds.filter(i => getIndicatorStatus(i) === st).length;
          const row = el('div', 'flex items-center justify-between py-1.5 border-b border-light-outline-variant/60 last:border-b-0');
          row.appendChild(el('span', 'px-2.5 py-0.5 rounded-full font-label text-label-sm ' + statusBadgeClass(st), st));
          row.appendChild(el('span', 'font-mono text-label-md tabular-nums text-light-on-surface', cnt + ' indicators'));
          summaryCard.appendChild(row);
        });
        grid.appendChild(summaryCard);
      }

      // --- SECTION 11: Improvement Action Tracker ---
      function renderActions() {
        const progIds = new Set(getScopedProgrammes().map(p => p.id));
        const list = ACTIONS.filter(a => progIds.has(a.programmeId));
        const tbody = document.getElementById('actions-table-body');
        clearEl(tbody);
        if (!list.length) {
          const tr = el('tr');
          const td = el('td', 'py-8 px-4 text-center text-light-on-surface-variant', 'No improvement actions in selected scope.');
          td.colSpan = 9;
          tr.appendChild(td);
          tbody.appendChild(tr);
          return;
        }
        list.forEach(a => {
          const prog = PROGRAMMES.find(p => p.id === a.programmeId);
          const tr = el('tr', 'hover:bg-light-surface-container-low/60');
          tr.appendChild(el('td', 'py-3 px-3 font-mono text-label-sm text-light-on-surface', a.id));
          tr.appendChild(el('td', 'py-3 px-3 text-light-on-surface', prog ? prog.name : a.programmeId));
          tr.appendChild(el('td', 'py-3 px-3 text-light-on-surface', a.issue));
          tr.appendChild(el('td', 'py-3 px-3 text-light-on-surface-variant', a.action));
          tr.appendChild(el('td', 'py-3 px-3 text-light-on-surface', a.person));
          tr.appendChild(el('td', 'py-3 px-3 font-label text-label-sm', a.priority));
          tr.appendChild(el('td', 'py-3 px-3 font-mono text-label-sm tabular-nums text-light-on-surface-variant', a.dueDate));
          const tdSt = el('td', 'py-3 px-3');
          tdSt.appendChild(el('span', 'inline-flex px-2.5 py-0.5 rounded-full font-label text-label-sm ' + statusBadgeClass(a.status), a.status));
          tr.appendChild(tdSt);
          const tdBtn = el('td', 'py-3 px-3 text-right');
          const btn = el('button', 'px-3 py-1 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm', 'Update Action');
          btn.type = 'button';
          btn.addEventListener('click', () => openActionModal(a));
          tdBtn.appendChild(btn);
          tr.appendChild(tdBtn);
          tbody.appendChild(tr);
        });
      }

      // --- SECTION 12: Monitoring Activity History ---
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
      ['programme-workspace-modal', 'indicator-modal', 'measurement-modal', 'indicator-history-modal', 'visit-modal', 'evaluation-modal', 'evidence-modal', 'action-modal', 'export-modal'].forEach(id => {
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

      // --- SECTION 5: Programme Workspace ---
      function openProgrammeWorkspace(p) {
        let activeTab = 'overview';
        const st = getProgrammeStats(p);
        document.getElementById('ws-title').textContent = p.name;
        const badges = document.getElementById('ws-badges');
        clearEl(badges);
        badges.appendChild(el('span', 'px-2.5 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm', p.focusArea));
        badges.appendChild(el('span', 'px-2.5 py-0.5 rounded-full font-label text-label-sm ' + statusBadgeClass(st.status), st.status + ' · ' + st.progress + '%'));

        const tabs = [
          { id: 'overview', label: 'Overview' },
          { id: 'indicators', label: 'Outcome Indicators' },
          { id: 'visits', label: 'Monitoring Visits' },
          { id: 'evaluations', label: 'Evaluation Records' },
          { id: 'evidence', label: 'Evidence & Documentation' },
          { id: 'actions', label: 'Improvement Actions' }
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
                const nextBtn = document.getElementById('ws-tab-' + activeTab);
                if (nextBtn) nextBtn.focus();
              }
            });
            tablist.appendChild(b);
          });

          panel.setAttribute('aria-labelledby', 'ws-tab-' + activeTab);
          clearEl(panel);
          function kv(k, v) {
            const row = el('p', 'font-body text-body-sm');
            row.appendChild(el('strong', 'text-light-on-surface', k + ': '));
            row.appendChild(el('span', 'text-light-on-surface-variant', v));
            panel.appendChild(row);
          }

          if (activeTab === 'overview') {
            kv('Programme Objective', p.objective);
            kv('Target Community', p.community);
            kv('Programme Duration', p.duration + ' (' + p.period + ')');
            kv('Responsible Manager', p.manager);
            kv('Current Performance Summary', st.progress + '% average indicator achievement (' + st.status + ')');
            kv('Key Achievements', p.achievements);
            kv('Major Challenges', p.challenges);
          } else if (activeTab === 'indicators') {
            const pInds = INDICATORS.filter(i => i.programmeId === p.id);
            if (!pInds.length) panel.appendChild(el('p', 'text-body-sm text-light-on-surface-variant', 'No indicators assigned yet.'));
            pInds.forEach(i => {
              const ach = calcAchievement(i);
              const card = el('div', 'p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-1.5');
              const head = el('div', 'flex justify-between gap-2');
              head.appendChild(el('span', 'font-label text-label-md text-light-on-surface', i.name));
              head.appendChild(el('span', 'px-2 py-0.5 rounded-full font-label text-label-sm ' + statusBadgeClass(getIndicatorStatus(i)), getIndicatorStatus(i)));
              card.appendChild(head);
              card.appendChild(el('p', 'font-mono text-label-sm text-light-on-surface-variant', 'Baseline: ' + i.baseline + ' | Target: ' + i.target + ' | Actual: ' + i.actual + ' ' + i.unit + ' (' + ach.label + ')'));
              const track = el('div', 'w-full h-2 rounded-full bg-light-surface-container-high overflow-hidden');
              const fill = el('div', 'h-full rounded-full bg-light-primary');
              fill.style.width = Math.min(100, ach.pct) + '%';
              track.appendChild(fill);
              card.appendChild(track);
              panel.appendChild(card);
            });
          } else if (activeTab === 'visits') {
            const pVis = VISITS.filter(v => v.programmeId === p.id);
            if (!pVis.length) panel.appendChild(el('p', 'text-body-sm text-light-on-surface-variant', 'No monitoring visits recorded yet.'));
            pVis.forEach(v => {
              const card = el('div', 'p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-1 text-body-sm');
              card.appendChild(el('p', 'font-label text-label-md text-light-on-surface', v.date + ' · ' + v.location + ' (Officer: ' + v.officer + ')'));
              card.appendChild(el('p', 'text-light-on-surface-variant', 'Observations: ' + v.observations));
              card.appendChild(el('p', 'text-light-on-surface', 'Findings: ' + v.findings));
              card.appendChild(el('p', 'text-light-on-surface-variant', 'Follow-up: ' + v.followUp + (v.nextDate ? ' · Next Visit: ' + v.nextDate : '')));
              panel.appendChild(card);
            });
          } else if (activeTab === 'evaluations') {
            const pEv = EVALUATIONS.filter(e => e.programmeId === p.id);
            if (!pEv.length) panel.appendChild(el('p', 'text-body-sm text-light-on-surface-variant', 'No evaluations recorded yet.'));
            pEv.forEach(e => {
              const card = el('div', 'p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-1 text-body-sm');
              card.appendChild(el('p', 'font-label text-label-md text-light-on-surface', e.title + ' (' + e.type + ' · ' + e.reviewStatus + ')'));
              card.appendChild(el('p', 'text-light-on-surface-variant', 'Evaluator: ' + e.evaluator + ' · Period: ' + e.period + (e.reviewedBy ? ' · Reviewed by ' + e.reviewedBy : '')));
              card.appendChild(el('p', 'text-light-on-surface', 'Findings: ' + e.findings));
              card.appendChild(el('p', 'text-light-on-surface-variant', 'Strengths: ' + e.strengths + ' | Challenges: ' + e.challenges));
              card.appendChild(el('p', 'text-light-on-surface-variant', 'Recommendations: ' + e.recommendations));
              panel.appendChild(card);
            });
          } else if (activeTab === 'evidence') {
            const pEvid = EVIDENCE.filter(ev => ev.programmeId === p.id);
            if (!pEvid.length) panel.appendChild(el('p', 'text-body-sm text-light-on-surface-variant', 'No evidence submitted yet.'));
            pEvid.forEach(ev => {
              panel.appendChild(el('div', 'p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-body-sm',
                ev.title + ' (' + ev.category + ') — Filename Only (Demo): ' + ev.filename + ' · ' + ev.date + ' by ' + ev.by + ' [' + ev.status + ']'));
            });
          } else {
            const pAct = ACTIONS.filter(a => a.programmeId === p.id);
            if (!pAct.length) panel.appendChild(el('p', 'text-body-sm text-light-on-surface-variant', 'No improvement actions logged.'));
            pAct.forEach(a => {
              panel.appendChild(el('div', 'p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-body-sm',
                a.id + ' [' + a.priority + ' · ' + a.status + ']: ' + a.issue + ' → ' + a.action + ' (Due: ' + a.dueDate + ', Assigned: ' + a.person + ')' + (a.notes ? ' — Notes: ' + a.notes : '')));
            });
          }
        }
        renderWs();
        openModal('programme-workspace-modal', 'ws-title');
      }

      // --- SECTION 6: Add / Edit Indicator & Measurement & History ---
      function openIndicatorModal(ind) {
        document.getElementById('ind-form-error').hidden = true;
        document.getElementById('indicator-form').reset();
        if (ind) {
          document.getElementById('ind-modal-title').textContent = 'Edit Outcome Indicator';
          document.getElementById('ind-edit-id').value = ind.id;
          document.getElementById('ind-name').value = ind.name;
          document.getElementById('ind-prog').value = ind.programmeId;
          document.getElementById('ind-unit').value = ind.unit;
          document.getElementById('ind-desc').value = ind.description;
          document.getElementById('ind-baseline').value = String(ind.baseline);
          document.getElementById('ind-target').value = String(ind.target);
          document.getElementById('ind-actual').value = String(ind.actual);
          document.getElementById('ind-freq').value = ind.frequency;
          document.getElementById('ind-resp').value = ind.responsible;
          document.getElementById('ind-start').value = ind.startDate;
          document.getElementById('ind-end').value = ind.endDate;
        } else {
          document.getElementById('ind-modal-title').textContent = 'Add Outcome Indicator';
          document.getElementById('ind-edit-id').value = '';
          document.getElementById('ind-start').value = TODAY_ISO;
          document.getElementById('ind-end').value = daysOffsetISO(90);
        }
        openModal('indicator-modal', 'ind-modal-title');
      }

      document.getElementById('open-add-indicator-btn').addEventListener('click', () => openIndicatorModal(null));
      document.getElementById('ind-add-btn').addEventListener('click', () => openIndicatorModal(null));

      document.getElementById('indicator-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('ind-form-error');
        const editId = document.getElementById('ind-edit-id').value;
        const name = document.getElementById('ind-name').value.trim();
        const programmeId = document.getElementById('ind-prog').value;
        const unit = document.getElementById('ind-unit').value.trim();
        const description = document.getElementById('ind-desc').value.trim();
        const baseline = Number(document.getElementById('ind-baseline').value);
        const target = Number(document.getElementById('ind-target').value);
        const actual = Number(document.getElementById('ind-actual').value);
        const frequency = document.getElementById('ind-freq').value;
        const responsible = document.getElementById('ind-resp').value.trim();
        const startDate = document.getElementById('ind-start').value;
        const endDate = document.getElementById('ind-end').value;

        if (!name || !unit || !description || !responsible || !startDate || !endDate) {
          err.textContent = 'All required indicator fields must be completed.';
          err.hidden = false;
          return;
        }
        if (!Number.isFinite(baseline) || baseline < 0 || !Number.isFinite(target) || target <= 0 || !Number.isFinite(actual) || actual < 0) {
          err.textContent = 'Baseline and actual values must be 0 or greater, and target value must be greater than zero.';
          err.hidden = false;
          return;
        }
        if (endDate < startDate) {
          err.textContent = 'Expected completion date cannot precede measurement start date.';
          err.hidden = false;
          return;
        }
        const dup = INDICATORS.find(i => i.programmeId === programmeId && i.name.toLowerCase() === name.toLowerCase() && i.id !== editId);
        if (dup) {
          err.textContent = 'An indicator with this name already exists in the selected programme.';
          err.hidden = false;
          return;
        }
        err.hidden = true;

        if (editId) {
          const existing = INDICATORS.find(i => i.id === editId);
          if (existing) {
            if (existing.actual !== actual) {
              existing.history.unshift({ date: TODAY_ISO, value: actual, by: CURRENT_USER, note: 'Updated via indicator edit.' });
            }
            Object.assign(existing, { name, programmeId, unit, description, baseline, target, actual, frequency, responsible, startDate, endDate, lastUpdated: TODAY_ISO });
            logActivity('Updated indicator ' + existing.id + ' (' + name + ').');
            showBanner('Updated indicator ' + existing.id + '.');
          }
        } else {
          const newInd = {
            id: 'IND-' + (nextIndSeq++),
            name, programmeId, description, unit, baseline, target, actual, frequency, responsible, startDate, endDate,
            lastUpdated: TODAY_ISO,
            history: [{ date: TODAY_ISO, value: actual, by: CURRENT_USER, note: 'Initial baseline/actual measurement recorded.' }]
          };
          INDICATORS.unshift(newInd);
          logActivity('Created indicator ' + newInd.id + ' (' + name + ').');
          showBanner('Added indicator ' + newInd.id + '.');
        }
        closeModal('indicator-modal');
        refreshAll();
      });

      function openMeasurementModal(ind) {
        document.getElementById('meas-error').hidden = true;
        document.getElementById('meas-ind-id').value = ind.id;
        document.getElementById('meas-ind-label').textContent = ind.name + ' (Current: ' + ind.actual + ' / Target: ' + ind.target + ' ' + ind.unit + ')';
        document.getElementById('meas-value').value = String(ind.actual);
        document.getElementById('meas-note').value = '';
        openModal('measurement-modal', 'meas-title');
      }

      document.getElementById('measurement-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('meas-error');
        const id = document.getElementById('meas-ind-id').value;
        const val = Number(document.getElementById('meas-value').value);
        const note = document.getElementById('meas-note').value.trim();
        if (!Number.isFinite(val) || val < 0 || !note) {
          err.textContent = 'Enter a valid non-negative measurement value and a verification note.';
          err.hidden = false;
          return;
        }
        const ind = INDICATORS.find(i => i.id === id);
        if (ind) {
          ind.actual = val;
          ind.lastUpdated = TODAY_ISO;
          ind.history.unshift({ date: TODAY_ISO, value: val, by: CURRENT_USER, note: note });
          logActivity('Recorded measurement ' + val + ' ' + ind.unit + ' for ' + ind.id + '.');
          showBanner('Measurement recorded for ' + ind.id + '.');
        }
        closeModal('measurement-modal');
        refreshAll();
      });

      function openHistoryModal(ind) {
        document.getElementById('hist-subtitle').textContent = ind.name + ' (' + ind.unit + ')';
        const list = document.getElementById('hist-list');
        clearEl(list);
        ind.history.forEach(h => {
          list.appendChild(el('div', 'p-2.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-body-sm',
            h.date + ' · Value: ' + h.value + ' ' + ind.unit + ' · By ' + h.by + ' — ' + h.note));
        });
        openModal('indicator-history-modal', 'hist-title');
      }

      // --- SECTION 7: Record Monitoring Visit ---
      document.getElementById('open-visit-btn').addEventListener('click', () => {
        document.getElementById('vis-error').hidden = true;
        document.getElementById('visit-form').reset();
        document.getElementById('vis-date').value = TODAY_ISO;
        openModal('visit-modal', 'visit-title');
      });

      document.getElementById('visit-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('vis-error');
        const programmeId = document.getElementById('vis-prog').value;
        const date = document.getElementById('vis-date').value;
        const location = document.getElementById('vis-loc').value.trim();
        const officer = document.getElementById('vis-officer').value.trim();
        const observations = document.getElementById('vis-obs').value.trim();
        const findings = document.getElementById('vis-find').value.trim();
        const challenges = document.getElementById('vis-chal').value.trim() || 'None reported';
        const nextDate = document.getElementById('vis-next').value;
        const followUp = document.getElementById('vis-follow').value.trim();

        if (!PROGRAMMES.some(p => p.id === programmeId)) {
          err.textContent = 'Please select a valid programme.';
          err.hidden = false;
          return;
        }
        if (!date || !location || !officer || !observations || !findings || !followUp) {
          err.textContent = 'Visit date, location, officer, observations, findings, and follow-up actions are required.';
          err.hidden = false;
          return;
        }
        if (nextDate && nextDate < date) {
          err.textContent = 'Next monitoring date cannot precede the visit date.';
          err.hidden = false;
          return;
        }
        const vis = { id: 'VIS-' + (nextVisitSeq++), programmeId, date, location, officer, observations, findings, challenges, followUp, nextDate };
        VISITS.unshift(vis);
        logActivity('Recorded monitoring visit ' + vis.id + ' at ' + location + '.');
        closeModal('visit-modal');
        showBanner('Monitoring visit ' + vis.id + ' recorded.');
        refreshAll();
      });

      // --- SECTION 8: Record Evaluation ---
      function openEvalModal() {
        document.getElementById('ev-error').hidden = true;
        document.getElementById('evaluation-form').reset();
        document.getElementById('ev-date').value = TODAY_ISO;
        openModal('evaluation-modal', 'eval-modal-title');
      }
      document.getElementById('open-eval-btn').addEventListener('click', openEvalModal);
      document.getElementById('eval-section-add-btn').addEventListener('click', openEvalModal);

      document.getElementById('evaluation-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('ev-error');
        const title = document.getElementById('ev-title').value.trim();
        const programmeId = document.getElementById('ev-prog').value;
        const type = document.getElementById('ev-type').value;
        const evaluator = document.getElementById('ev-evaluator').value.trim();
        const date = document.getElementById('ev-date').value;
        const objectives = document.getElementById('ev-obj').value.trim();
        const methodology = document.getElementById('ev-method').value.trim();
        const findings = document.getElementById('ev-findings').value.trim();
        const strengths = document.getElementById('ev-strengths').value.trim();
        const challenges = document.getElementById('ev-challenges').value.trim();
        const recommendations = document.getElementById('ev-recs').value.trim();

        const prog = PROGRAMMES.find(p => p.id === programmeId);
        if (!prog) {
          err.textContent = 'Please select a valid programme.';
          err.hidden = false;
          return;
        }
        if (!title || !evaluator || !date || !objectives || !methodology || !findings || !strengths || !challenges || !recommendations) {
          err.textContent = 'All evaluation fields are required before submitting for review.';
          err.hidden = false;
          return;
        }
        const ev = {
          id: 'EVL-' + (nextEvalSeq++), title, programmeId, type, period: prog.period,
          evaluator, date, objectives, methodology, findings, strengths, challenges, recommendations,
          reviewStatus: 'Pending Review', reviewedBy: null, reviewedAt: null
        };
        EVALUATIONS.unshift(ev);
        logActivity('Submitted evaluation ' + ev.id + ' (' + type + ') as Pending Review.');
        closeModal('evaluation-modal');
        showBanner('Evaluation ' + ev.id + ' submitted for independent review.');
        refreshAll();
      });

      // --- SECTION 9: Submit Evidence ---
      document.getElementById('evid-prog').addEventListener('change', syncEvidenceIndicators);
      document.getElementById('evid-file').addEventListener('change', e => {
        const file = e.target.files && e.target.files[0];
        document.getElementById('evid-filename-preview').textContent = file ? 'Selected filename (demo only): ' + file.name : 'No file selected yet.';
      });
      document.getElementById('open-evidence-btn').addEventListener('click', () => {
        document.getElementById('evid-error').hidden = true;
        document.getElementById('evidence-form').reset();
        document.getElementById('evid-filename-preview').textContent = 'No file selected yet.';
        syncEvidenceIndicators();
        openModal('evidence-modal', 'evid-modal-title');
      });

      document.getElementById('evidence-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('evid-error');
        const title = document.getElementById('evid-title').value.trim();
        const category = document.getElementById('evid-cat').value;
        const programmeId = document.getElementById('evid-prog').value;
        const indicatorId = document.getElementById('evid-ind').value;
        const description = document.getElementById('evid-desc').value.trim();
        const fileInput = document.getElementById('evid-file');
        const filename = (fileInput.files && fileInput.files[0]) ? fileInput.files[0].name : '';

        if (!PROGRAMMES.some(p => p.id === programmeId)) {
          err.textContent = 'Please select a valid programme.';
          err.hidden = false;
          return;
        }
        if (!indicatorId || !INDICATORS.some(i => i.id === indicatorId && i.programmeId === programmeId)) {
          err.textContent = 'Please select a valid indicator belonging to the chosen programme.';
          err.hidden = false;
          return;
        }
        if (!title || !description || !filename) {
          err.textContent = 'Evidence title, description, and a selected file are required.';
          err.hidden = false;
          return;
        }
        const ev = { id: 'EVD-' + (nextEvidSeq++), title, category, programmeId, indicatorId, description, filename, date: TODAY_ISO, by: CURRENT_USER, status: 'Pending Verification' };
        EVIDENCE.unshift(ev);
        logActivity('Recorded evidence ' + ev.id + ' (' + filename + ', demo filename only) awaiting verification.');
        closeModal('evidence-modal');
        showBanner('Evidence ' + ev.id + ' recorded (filename only in demo).');
        refreshAll();
      });

      // --- SECTION 11: Update Improvement Action ---
      function openActionModal(act) {
        document.getElementById('act-error').hidden = true;
        document.getElementById('act-edit-id').value = act.id;
        document.getElementById('act-summary').textContent = act.id + ': ' + act.action;
        document.getElementById('act-status').value = act.status;
        document.getElementById('act-notes').value = act.notes || '';
        openModal('action-modal', 'act-modal-title');
      }

      document.getElementById('action-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('act-error');
        const id = document.getElementById('act-edit-id').value;
        const status = document.getElementById('act-status').value;
        const notes = document.getElementById('act-notes').value.trim();
        if (status === 'Completed' && !notes) {
          err.textContent = 'Completion notes are required before marking an improvement action as Completed.';
          err.hidden = false;
          return;
        }
        const act = ACTIONS.find(a => a.id === id);
        if (act) {
          act.status = status;
          act.notes = notes;
          logActivity('Updated improvement action ' + act.id + ' to ' + status + '.');
          showBanner('Updated action ' + act.id + '.');
        }
        closeModal('action-modal');
        refreshAll();
      });

      // --- Export Summary ---
      document.getElementById('export-summary-btn').addEventListener('click', () => {
        const lines = ['Programme,Manager,FocusArea,Period,Indicators,OverallProgress,Status,LastEvaluation'];
        getScopedProgrammes().forEach(p => {
          const st = getProgrammeStats(p);
          lines.push([p.name, p.manager, p.focusArea, p.period, st.count, st.progress + '%', st.status, st.lastEval].map(csvCell).join(','));
        });
        document.getElementById('export-preview-text').textContent = lines.join('\n');
        openModal('export-modal', 'export-title');
      });

      // --- Refresh & Event Wiring ---
      function refreshAll() {
        renderKPIs();
        renderProgrammes();
        renderIndicators();
        renderEvaluations();
        renderEvidence();
        renderAnalysis();
        renderActions();
        renderActivity();
      }

      document.getElementById('header-period-select').addEventListener('change', e => { state.period = e.target.value; state.page = 1; refreshAll(); });
      document.getElementById('header-programme-select').addEventListener('change', e => { state.programme = e.target.value; state.page = 1; refreshAll(); });
      document.getElementById('header-search-input').addEventListener('input', e => {
        state.search = e.target.value; state.page = 1;
        document.getElementById('prog-filter-search').value = state.search;
        renderProgrammes(); renderIndicators();
      });
      document.getElementById('prog-filter-search').addEventListener('input', e => {
        state.search = e.target.value; state.page = 1;
        document.getElementById('header-search-input').value = state.search;
        renderProgrammes(); renderIndicators();
      });
      document.getElementById('prog-filter-name').addEventListener('change', e => { state.progNameFilter = e.target.value; state.page = 1; renderProgrammes(); });
      document.getElementById('prog-filter-focus').addEventListener('change', e => { state.focusFilter = e.target.value; state.page = 1; renderProgrammes(); });
      document.getElementById('prog-filter-status').addEventListener('change', e => { state.statusFilter = e.target.value; state.page = 1; renderProgrammes(); });
      document.getElementById('prog-filter-period').addEventListener('change', e => { state.periodFilter = e.target.value; state.page = 1; renderProgrammes(); });
      document.getElementById('prog-filter-sort').addEventListener('change', e => { state.sortBy = e.target.value; renderProgrammes(); });
      document.getElementById('prog-page-size').addEventListener('change', e => { state.pageSize = Number(e.target.value); state.page = 1; renderProgrammes(); });
      document.getElementById('prog-prev-btn').addEventListener('click', () => { if (state.page > 1) { state.page--; renderProgrammes(); } });
      document.getElementById('prog-next-btn').addEventListener('click', () => { state.page++; renderProgrammes(); });
      document.getElementById('ind-status-filter').addEventListener('change', e => { state.indStatusFilter = e.target.value; renderIndicators(); });
      document.getElementById('reset-prog-filters-btn').addEventListener('click', () => {
        state.search = ''; state.progNameFilter = 'all'; state.focusFilter = 'all'; state.statusFilter = 'all'; state.periodFilter = 'all'; state.sortBy = 'progress-desc'; state.page = 1;
        document.getElementById('prog-filter-search').value = '';
        document.getElementById('header-search-input').value = '';
        document.getElementById('prog-filter-name').value = 'all';
        document.getElementById('prog-filter-focus').value = 'all';
        document.getElementById('prog-filter-status').value = 'all';
        document.getElementById('prog-filter-period').value = 'all';
        document.getElementById('prog-filter-sort').value = 'progress-desc';
        renderProgrammes(); renderIndicators();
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

      populateProgrammeSelects();
      syncEvidenceIndicators();
      refreshAll();
    })();
  