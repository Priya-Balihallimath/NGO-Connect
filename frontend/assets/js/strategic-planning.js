    (() => {
      // --- Timezone-Safe Local Date Helpers ---
      function formatLocalISO(dt) {
        const y = dt.getFullYear();
        const m = String(dt.getMonth() + 1).padStart(2, '0');
        const d = String(dt.getDate()).padStart(2, '0');
        return y + '-' + m + '-' + d;
      }
      function parseLocalDate(iso) {
        const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || '').trim());
        if (!m) return null;
        const y = Number(m[1]), mo = Number(m[2]), d = Number(m[3]);
        const dt = new Date(y, mo - 1, d);
        if (dt.getFullYear() !== y || dt.getMonth() !== mo - 1 || dt.getDate() !== d) return null;
        return dt;
      }
      function isValidISODate(v) { return parseLocalDate(v) !== null; }
      function daysOffsetISO(days) {
        const dt = new Date();
        dt.setHours(0, 0, 0, 0);
        dt.setDate(dt.getDate() + days);
        return formatLocalISO(dt);
      }
      function daysUntil(iso) {
        const d1 = parseLocalDate(iso);
        const d0 = parseLocalDate(TODAY_ISO);
        if (!d1 || !d0) return 0;
        return Math.round((d1.getTime() - d0.getTime()) / 86400000);
      }
      function formatStamp() {
        const now = new Date();
        return formatLocalISO(now) + ' ' + String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
      }

      const TODAY_ISO = formatLocalISO(new Date());
      let currentUser = 'Ananya Sharma';
      let currentRole = 'Executive Director';

      // --- Demo Data Store ---
      const PLANS = [
        {
          id: 'STP-2026-01', title: 'Vidya Setu 2026–2029 Impact & Resilience Strategy', period: '2026–2029',
          version: 'v2.1', leader: 'Ananya Sharma', status: 'Active', startDate: '2026-01-01', endDate: '2029-12-31',
          lastReviewed: daysOffsetISO(-14), summary: 'Four-year institutional roadmap scaling rural learning centres, primary healthcare outreach, and diversified endowment sustainability.',
          revisions: [{ version: 'v2.0', time: daysOffsetISO(-45) + ' 11:00', actor: 'Ananya Sharma', status: 'Approved', note: 'Board-approved 2026–2029 baseline.' }]
        },
        {
          id: 'STP-2025-02', title: 'Rural Digital & Volunteer Capacity Acceleration Plan', period: '2025–2028',
          version: 'v1.4', leader: 'Rohan Mehta', status: 'Active', startDate: '2025-04-01', endDate: '2028-03-31',
          lastReviewed: daysOffsetISO(-28), summary: 'Cross-departmental digital infrastructure and structured volunteer engagement strategy across 6 districts.',
          revisions: [{ version: 'v1.0', time: '2025-03-18 15:30', actor: 'Ananya Sharma', status: 'Approved', note: 'Initial approval.' }]
        },
        {
          id: 'STP-2027-03', title: 'Climate-Resilient Livelihoods & Water Security Framework', period: '2026–2029',
          version: 'v0.9', leader: 'Vikram Kulkarni', status: 'Under Review', startDate: '2027-01-01', endDate: '2029-12-31',
          lastReviewed: daysOffsetISO(-6), summary: 'Upcoming multi-year watershed and smallholder resilience expansion awaiting Executive Director sign-off.',
          revisions: [{ version: 'v0.8', time: daysOffsetISO(-18) + ' 10:15', actor: 'Vikram Kulkarni', status: 'Draft', note: 'Submitted for executive review.' }]
        },
        {
          id: 'STP-2022-00', title: 'Post-Pandemic Recovery & Community Continuity Plan', period: '2022–2025',
          version: 'v3.0', leader: 'Ananya Sharma', status: 'Completed', startDate: '2022-01-01', endDate: '2025-12-31',
          lastReviewed: '2025-12-15', summary: 'Completed 4-year recovery strategy that stabilised 42 community learning hubs and achieved 94% of targets.',
          revisions: [{ version: 'v3.0', time: '2025-12-15 17:00', actor: 'Ananya Sharma', status: 'Completed', note: 'Final closeout review completed.' }]
        }
      ];

      const MISSION_HISTORY = [
        {
          version: 3, time: daysOffsetISO(-40) + ' 14:20', actor: 'Ananya Sharma', reason: 'Aligned long-term direction with 2026–2029 climate resilience & digital equity mandate.',
          mission: 'Empower underserved rural and peri-urban communities with equitable education, preventive healthcare, and transparent civic stewardship.',
          vision: 'Self-reliant communities where every child learns with dignity, families access timely care, and social investment is fully accountable.',
          values: 'Accountability, Community Ownership, Equity, Transparency, Rigorous Stewardship',
          direction: 'Deepen district-level institutional partnerships while building a 40% unrestricted sustainability reserve by 2029.',
          communities: 'Rural Youth, Women Self-Help Groups, Marginalised Smallholders',
          impactAreas: 'Foundational Education, Primary Healthcare, Climate & Water Resilience'
        },
        {
          version: 2, time: '2024-06-12 10:00', actor: 'Ananya Sharma', reason: 'Expanded primary impact areas to include preventive community health.',
          mission: 'Deliver accessible community education and grassroots capacity building with transparent donor accountability.',
          vision: 'Empowered rural communities thriving through inclusive education and local leadership.',
          values: 'Accountability, Equity, Transparency',
          direction: 'Scale from 4 to 8 operational districts by 2026.',
          communities: 'Rural Youth, Women Self-Help Groups',
          impactAreas: 'Foundational Education, Community Health'
        }
      ];

      const GOALS = [
        { id: 'GOL-101', planId: 'STP-2026-01', title: 'Expand Rural Education Access to 120 Learning Hubs', desc: 'Scale community-led digital and foundational literacy hubs across underserved blocks.', priority: 'Critical', dept: 'Education & Outreach', owner: 'Meera Nair', startDate: '2026-01-15', targetDate: daysOffsetISO(180), criteria: '120 active hubs with >=85% attendance', progress: 68, status: 'In Progress', completionAuthorised: false },
        { id: 'GOL-102', planId: 'STP-2026-01', title: 'Improve Mobile Healthcare Outreach Coverage', desc: 'Increase preventive maternal and child health camp coverage across 60 villages.', priority: 'High', dept: 'Community Health', owner: 'Dr. Kavita Rao', startDate: '2026-02-01', targetDate: daysOffsetISO(22), criteria: '60 villages covered quarterly', progress: 45, status: 'At Risk', completionAuthorised: false },
        { id: 'GOL-103', planId: 'STP-2026-01', title: 'Strengthen Multi-Year Financial Sustainability', desc: 'Diversify institutional grants, CSR endowments, and recurring donor reserves.', priority: 'Critical', dept: 'Finance & Partnerships', owner: 'Rohan Mehta', startDate: '2026-01-10', targetDate: daysOffsetISO(320), criteria: '35% multi-year committed funding mix', progress: 59, status: 'In Progress', completionAuthorised: false },
        { id: 'GOL-104', planId: 'STP-2025-02', title: 'Strengthen Digital Infrastructure & Data Governance', desc: 'Unify field reporting, impact dashboards, and role-based data security.', priority: 'High', dept: 'Systems & Operations', owner: 'Vikram Kulkarni', startDate: '2025-04-15', targetDate: daysOffsetISO(12), criteria: '100% programmes on unified portal', progress: 100, status: 'In Progress', completionAuthorised: false },
        { id: 'GOL-105', planId: 'STP-2022-00', title: 'Stabilise 42 Post-Pandemic Community Centres', desc: 'Restore full staffing, safety compliance, and local committee governance.', priority: 'High', dept: 'Operations', owner: 'Ananya Sharma', startDate: '2022-02-01', targetDate: '2025-11-30', criteria: '42 centres independently audited', progress: 100, status: 'Achieved', completionAuthorised: true }
      ];

      const INITIATIVES = [
        { id: 'INI-201', goalId: 'GOL-101', name: 'Expand Rural Education Access', desc: 'Establish 35 solar-powered community learning centres with local facilitator fellowships.', team: 'Education Delivery', owner: 'Meera Nair', timeline: 'Q1 2026 – Q4 2027', milestones: [{ title: '20 hubs equipped', date: daysOffsetISO(-30), done: true }, { title: 'Phase 2 teacher cohort', date: daysOffsetISO(25), done: false }], resources: 'INR 1.4 Cr + 24 facilitators', dependencyId: '', risks: 'Monsoon supply delays in remote blocks', progress: 68, status: 'In Progress' },
        { id: 'INI-202', goalId: 'GOL-102', name: 'Improve Healthcare Outreach', desc: 'Deploy 4 mobile diagnostic & maternal wellness units with tele-consultation links.', team: 'Community Health', owner: 'Dr. Kavita Rao', timeline: 'Q2 2026 – Q2 2027', milestones: [{ title: 'Unit 1–2 commissioned', date: daysOffsetISO(-20), done: true }], resources: 'INR 95 Lakhs + 8 clinicians', dependencyId: '', risks: 'Clinical staffing retention in remote blocks', progress: 45, status: 'Delayed' },
        { id: 'INI-203', goalId: 'GOL-103', name: 'Strengthen Financial Sustainability', desc: 'Launch 3-year CSR endowment partnerships and recurring donor stewardship.', team: 'Partnerships & Finance', owner: 'Rohan Mehta', timeline: 'Q1 2026 – Q4 2028', milestones: [{ title: 'Reserve policy ratified', date: daysOffsetISO(-60), done: true }], resources: 'INR 25 Lakhs stewardship budget', dependencyId: '', risks: 'CSR cycle shifts', progress: 62, status: 'In Progress' },
        { id: 'INI-204', goalId: 'GOL-103', name: 'Build Community Partnerships', desc: 'Co-design district-level governance compacts with panchayats and local NGOs.', team: 'Stakeholder Relations', owner: 'Rohan Mehta', timeline: 'Q2 2026 – Q3 2027', milestones: [{ title: '8 MoUs drafted', date: daysOffsetISO(40), done: false }], resources: 'INR 18 Lakhs', dependencyId: 'INI-203', risks: 'Local administrative turnover', progress: 55, status: 'In Progress' },
        { id: 'INI-205', goalId: 'GOL-104', name: 'Improve Volunteer Engagement', desc: 'Roll out structured skills-matching, onboarding, and annual retention tracks.', team: 'Volunteer & People Ops', owner: 'Meera Nair', timeline: 'Q3 2025 – Q1 2027', milestones: [{ title: 'Skills matrix live', date: daysOffsetISO(-15), done: true }], resources: 'INR 12 Lakhs', dependencyId: 'INI-206', risks: 'Seasonal volunteer drop-off', progress: 100, status: 'Completed' },
        { id: 'INI-206', goalId: 'GOL-104', name: 'Strengthen Digital Infrastructure', desc: 'Deploy unified NGO Connect data layer, offline field sync, and privacy controls.', team: 'Technology & M&E', owner: 'Vikram Kulkarni', timeline: 'Q2 2025 – Q4 2026', milestones: [{ title: 'Security audit passed', date: daysOffsetISO(-10), done: true }], resources: 'INR 48 Lakhs', dependencyId: '', risks: 'Low rural bandwidth', progress: 100, status: 'Completed' }
      ];

      const SWOT_ENTRIES = [
        { id: 'SW-301', planId: 'STP-2026-01', quadrant: 'Strengths', desc: 'Strong 92% community trust score and long-tenured district field coordinators.', category: 'People & Culture', priority: 'High', reviewer: 'Ananya Sharma', dateAdded: daysOffsetISO(-45), status: 'Verified', archived: false, history: ['Verified in Q4 leadership review.'] },
        { id: 'SW-302', planId: 'STP-2026-01', quadrant: 'Strengths', desc: 'Transparent fund-tracking and timely statutory compliance across 12A/80G/FCRA.', category: 'Governance', priority: 'High', reviewer: 'Rohan Mehta', dateAdded: daysOffsetISO(-32), status: 'Verified', archived: false, history: ['Verified by Governance Committee.'] },
        { id: 'SW-303', planId: 'STP-2026-01', quadrant: 'Weaknesses', desc: 'High reliance on single-year project grants (62% of annual operating budget).', category: 'Financial', priority: 'High', reviewer: 'Rohan Mehta', dateAdded: daysOffsetISO(-30), status: 'Actioned', archived: false, history: ['Linked to INI-203 Financial Sustainability.'] },
        { id: 'SW-304', planId: 'STP-2025-02', quadrant: 'Opportunities', desc: 'Growing corporate CSR appetite for multi-year rural digital & climate partnerships.', category: 'Partnerships', priority: 'High', reviewer: 'Ananya Sharma', dateAdded: daysOffsetISO(-20), status: 'Verified', archived: false, history: ['Captured in 2026–2029 Strategy.'] },
        { id: 'SW-305', planId: 'STP-2027-03', quadrant: 'Threats', desc: 'Extreme weather disruptions delaying rural infrastructure and health camp schedules.', category: 'Climate & Ops', priority: 'Medium', reviewer: 'Vikram Kulkarni', dateAdded: daysOffsetISO(-15), status: 'Pending Review', archived: false, history: ['Flagged for Q1 contingency review.'] }
      ];

      const INDICATORS = [
        {
          id: 'IND-401', goalId: 'GOL-101', name: 'Districts with Active Community Learning Networks',
          baseline: 4, target: 12, unit: 'Districts', frequency: 'Quarterly', owner: 'Meera Nair',
          lastUpdated: daysOffsetISO(-12),
          history: [
            { date: '2026-03-31', value: 5, note: 'Q1 baseline expansion' },
            { date: '2026-06-30', value: 7, note: 'Added 2 eastern blocks' },
            { date: '2026-09-30', value: 9, note: 'Q3 cohort onboarded' }
          ]
        },
        {
          id: 'IND-402', goalId: 'GOL-103', name: 'Multi-Year Unrestricted & Endowment Funding Share',
          baseline: 18, target: 40, unit: '%', frequency: 'Quarterly', owner: 'Rohan Mehta',
          lastUpdated: daysOffsetISO(-95),
          history: [
            { date: '2026-03-31', value: 21, note: 'Q1 CSR renewal' },
            { date: '2026-06-30', value: 24, note: 'Mid-year foundation commitment' },
            { date: '2026-09-10', value: 28, note: 'Q3 endowment tranche' }
          ]
        },
        {
          id: 'IND-403', goalId: 'GOL-104', name: 'Organisational Digital Workflow Adoption Rate',
          baseline: 45, target: 95, unit: '%', frequency: 'Semi-Annual', owner: 'Vikram Kulkarni',
          lastUpdated: daysOffsetISO(-10),
          history: [
            { date: '2025-12-31', value: 58, note: 'Pilot teams migrated' },
            { date: '2026-06-30', value: 79, note: 'Field apps deployed' },
            { date: '2026-12-08', value: 91, note: 'All 6 districts live' }
          ]
        }
      ];

      const RESOURCES = [
        { id: 'RES-501', planId: 'STP-2026-01', dept: 'Education & Learning Hubs', estimated: 140, approved: 125, allocated: 112, spent: 84, priority: 'Tier 1 — Core Scale' },
        { id: 'RES-502', planId: 'STP-2026-01', dept: 'Community Health Outreach', estimated: 95, approved: 82, allocated: 76, spent: 54, priority: 'Tier 1 — Critical Gap' },
        { id: 'RES-503', planId: 'STP-2025-02', dept: 'Digital Infrastructure & M&E', estimated: 48, approved: 48, allocated: 45, spent: 39, priority: 'Tier 2 — Enabler' },
        { id: 'RES-504', planId: 'STP-2025-02', dept: 'Organisational & Staff Capacity', estimated: 38, approved: 30, allocated: 26, spent: 18, priority: 'Tier 2 — Retention' }
      ];

      const REVIEWS = [
        {
          id: 'REV-601', planId: 'STP-2026-01', date: daysOffsetISO(-14), status: 'Completed',
          participants: 'Ananya Sharma, Rohan Mehta, Meera Nair, Vikram Kulkarni',
          assessment: 'Education and digital goals are on track (72% and 100% progress); mobile healthcare outreach needs clinical recruitment acceleration.',
          challenges: 'Delayed clinical staffing in 2 remote blocks.',
          recommendations: 'Approve regional medical partner stipend & fast-track GOL-104 completion sign-off.',
          decisions: 'Approved Tier-1 reallocation of INR 8L toward mobile health recruitment.',
          nextDate: daysOffsetISO(14)
        },
        {
          id: 'REV-602', planId: 'STP-2027-03', date: daysOffsetISO(10), status: 'Scheduled',
          participants: 'Ananya Sharma, Vikram Kulkarni, Board Strategy Sub-Committee',
          assessment: 'Scheduled pre-approval readiness review for Climate-Resilient Livelihoods framework.',
          challenges: 'Pending baseline hydrology dataset.',
          recommendations: 'Confirm 3-year funding envelope before approval.',
          decisions: 'Pending review session.',
          nextDate: daysOffsetISO(90)
        }
      ];

      const CORRECTIVE_ACTIONS = [
        { id: 'CA-701', linkId: 'REV-601', action: 'Partner with district nursing college to fill 4 mobile health clinician roles.', owner: 'Dr. Kavita Rao', dueDate: daysOffsetISO(-3), status: 'Open' },
        { id: 'CA-702', linkId: 'GOL-104', action: 'Conduct final Executive Director completion audit for Digital Infrastructure goal.', owner: 'Vikram Kulkarni', dueDate: daysOffsetISO(7), status: 'Open' }
      ];

      const OD_PRIORITIES = [
        { id: 'OD-1', name: 'Leadership Development', linkedGoal: 'GOL-101', linkedInit: 'INI-201', progress: 74, status: 'On Track' },
        { id: 'OD-2', name: 'Governance Improvement', linkedGoal: 'GOL-103', linkedInit: 'INI-203', progress: 86, status: 'On Track' },
        { id: 'OD-3', name: 'Staff Capacity', linkedGoal: 'GOL-102', linkedInit: 'INI-202', progress: 55, status: 'Needs Attention' },
        { id: 'OD-4', name: 'Volunteer Development', linkedGoal: 'GOL-104', linkedInit: 'INI-205', progress: 78, status: 'On Track' },
        { id: 'OD-5', name: 'Digital Transformation', linkedGoal: 'GOL-104', linkedInit: 'INI-206', progress: 92, status: 'On Track' },
        { id: 'OD-6', name: 'Operational Efficiency', linkedGoal: 'GOL-104', linkedInit: 'INI-206', progress: 81, status: 'On Track' },
        { id: 'OD-7', name: 'Financial Sustainability', linkedGoal: 'GOL-103', linkedInit: 'INI-203', progress: 64, status: 'In Progress' },
        { id: 'OD-8', name: 'Partnership Development', linkedGoal: 'GOL-103', linkedInit: 'INI-204', progress: 58, status: 'In Progress' }
      ];

      const AUDIT_LOG = [
        { time: formatStamp(), actor: 'Ananya Sharma', action: 'Opened Workspace', record: 'SYSTEM', detail: 'Accessed Strategic Planning & Organisational Development (Demo Data).' },
        { time: daysOffsetISO(-6) + ' 16:10', actor: 'Vikram Kulkarni', action: 'Submitted for Review', record: 'STP-2027-03', detail: 'Submitted Climate-Resilient Livelihoods framework for Executive Director review.' },
        { time: daysOffsetISO(-14) + ' 15:00', actor: 'Ananya Sharma', action: 'Recorded Review', record: 'REV-601', detail: 'Completed Q4 Strategic Review for STP-2026-01.' }
      ];

      let nextPlanSeq = 4;
      let nextGoalSeq = 106;
      let nextInitSeq = 207;
      let nextSwotSeq = 306;
      let nextIndSeq = 404;
      let nextResSeq = 505;
      let nextRevSeq = 603;
      let nextCaSeq = 703;

      const state = {
        planSearch: '', planStatus: 'all', planPeriod: 'all', planSort: 'reviewed-desc',
        goalPlan: 'all', goalStatus: 'all',
        analyticsPlan: 'all',
        calView: 'month', calDate: parseLocalDate(TODAY_ISO),
        activePlanId: null, activeWsTab: 'overview'
      };

      // --- Safe DOM Helpers ---
      function el(tag, cls, text) {
        const node = document.createElement(tag);
        if (cls) node.className = cls;
        if (text !== undefined && text !== null) node.textContent = text;
        return node;
      }
      function clearEl(node) { while (node.firstChild) node.removeChild(node.firstChild); }
      function createEmptyState(message, btnLabel, onClick) {
        const box = el('div', 'rounded-lg border border-dashed border-light-outline-variant bg-light-surface-container-low p-6 text-center space-y-2');
        box.appendChild(el('p', 'text-body-sm text-light-on-surface-variant', message));
        if (btnLabel && onClick) {
          const b = el('button', 'px-3.5 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm', btnLabel);
          b.type = 'button';
          b.addEventListener('click', onClick);
          box.appendChild(b);
        }
        return box;
      }
      function badgeClass(val) {
        if (['Active', 'Approved', 'Achieved', 'Completed', 'Verified', 'On Track'].includes(val)) return 'bg-light-primary-container text-light-on-primary-container';
        if (['Under Review', 'In Progress', 'Scheduled', 'Pending Review', 'Actioned', 'Needs Attention'].includes(val)) return 'bg-light-tertiary-container text-light-on-tertiary-container';
        if (['At Risk', 'Delayed', 'Cancelled', 'Archived'].includes(val)) return 'bg-light-error-container text-light-on-error-container';
        return 'bg-light-secondary-container text-light-on-secondary-container';
      }
      function showBanner(msg) {
        document.getElementById('status-banner-text').textContent = msg;
        document.getElementById('status-banner').hidden = false;
      }
      function logAudit(action, record, detail) {
        AUDIT_LOG.unshift({ time: formatStamp(), actor: currentUser + ' (' + currentRole + ')', action, record, detail });
      }
      function getPlan(id) { return PLANS.find(p => p.id === id); }
      function getGoal(id) { return GOALS.find(g => g.id === id); }
      function getPlanProgress(planId) {
        const gs = GOALS.filter(g => g.planId === planId && g.status !== 'Cancelled');
        if (!gs.length) return 0;
        return Math.round(gs.reduce((s, g) => s + g.progress, 0) / gs.length);
      }
      function generateNextPlanId(startDate) {
        const yr = isValidISODate(startDate) ? startDate.slice(0, 4) : TODAY_ISO.slice(0, 4);
        let seq = nextPlanSeq;
        let candidate = 'STP-' + yr + '-' + String(seq).padStart(2, '0');
        while (PLANS.some(p => p.id === candidate)) {
          seq++;
          candidate = 'STP-' + yr + '-' + String(seq).padStart(2, '0');
        }
        nextPlanSeq = seq + 1;
        return candidate;
      }
      function hasCircularInitiativeDependency(sourceId, depId) {
        if (!depId) return false;
        const visited = new Set(sourceId ? [sourceId] : []);
        let cur = depId;
        while (cur) {
          if (visited.has(cur)) return true;
          visited.add(cur);
          const node = INITIATIVES.find(i => i.id === cur);
          cur = node ? node.dependencyId : '';
        }
        return false;
      }
      function recalcGoalProgress(goalId) {
        const g = getGoal(goalId);
        if (!g || g.status === 'Cancelled') return;
        const linked = INITIATIVES.filter(i => i.goalId === goalId && i.status !== 'Cancelled');
        if (!linked.length) return;
        const avg = Math.round(linked.reduce((s, i) => s + i.progress, 0) / linked.length);
        g.progress = avg;
        if (g.status === 'Not Started' && avg > 0) g.status = 'In Progress';
        if (g.status === 'Achieved' && avg < 100) g.status = 'In Progress';
      }
      function getIndicatorLatest(ind) {
        if (!ind.history.length) return ind.baseline;
        return ind.history[ind.history.length - 1].value;
      }
      function getIndicatorStatus(ind) {
        const cur = getIndicatorLatest(ind);
        const span = ind.target - ind.baseline;
        if (span === 0) return 'On Track';
        const pct = ((cur - ind.baseline) / span) * 100;
        if (pct >= 75) return 'On Track';
        if (pct >= 45) return 'In Progress';
        return 'Needs Attention';
      }

      // --- Render Sections ---
      function renderKPIs() {
        const activePlans = PLANS.filter(p => p.status === 'Active').length;
        const totalGoals = GOALS.length;
        const activeInits = INITIATIVES.filter(i => i.status !== 'Completed' && i.status !== 'Cancelled').length;
        const achievedGoals = GOALS.filter(g => g.status === 'Achieved').length;
        const upcomingReviews = REVIEWS.filter(r => r.status === 'Scheduled' || daysUntil(r.nextDate) >= 0).length;
        const activeGoals = GOALS.filter(g => g.status !== 'Cancelled');
        const overallPct = activeGoals.length ? Math.round(activeGoals.reduce((s, g) => s + g.progress, 0) / activeGoals.length) : 0;

        document.getElementById('hero-active-plans-pill').textContent = activePlans + ' Active Plans';

        const cards = [
          { label: 'Active Strategic Plans', val: activePlans, sub: PLANS.length + ' total plans', icon: 'architecture' },
          { label: 'Organisational Goals', val: totalGoals, sub: GOALS.filter(g => g.status === 'At Risk').length + ' at risk', icon: 'flag' },
          { label: 'Active Initiatives', val: activeInits, sub: INITIATIVES.filter(i => i.status === 'Delayed').length + ' delayed', icon: 'rocket_launch' },
          { label: 'Goals Achieved', val: achievedGoals, sub: 'Authorised sign-off', icon: 'workspace_premium' },
          { label: 'Upcoming Reviews', val: upcomingReviews, sub: 'Scheduled & next cycle', icon: 'event_upcoming' },
          { label: 'Overall Strategy Progress', val: overallPct + '%', sub: 'Across active goals', icon: 'monitoring' }
        ];
        const grid = document.getElementById('kpi-grid');
        clearEl(grid);
        cards.forEach(c => {
          const card = el('div', 'rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-4 flex flex-col justify-between gap-2 h-full');
          const top = el('div', 'flex items-center justify-between gap-2');
          top.appendChild(el('span', 'font-label text-label-sm text-light-on-surface-variant', c.label));
          const ic = el('span', 'material-symbols-outlined text-title-md text-light-primary', c.icon);
          ic.setAttribute('aria-hidden', 'true');
          top.appendChild(ic);
          card.appendChild(top);
          card.appendChild(el('div', 'font-headline text-display-sm text-light-on-surface tabular-nums', String(c.val)));
          card.appendChild(el('div', 'font-body text-label-sm text-light-on-surface-variant', c.sub));
          grid.appendChild(card);
        });
      }

      function renderPlansDirectory() {
        const q = state.planSearch.trim().toLowerCase();
        let list = PLANS.filter(p => {
          if (state.planStatus !== 'all' && p.status !== state.planStatus) return false;
          if (state.planPeriod !== 'all' && p.period !== state.planPeriod) return false;
          if (q && !(p.title.toLowerCase().includes(q) || p.id.toLowerCase().includes(q) || p.leader.toLowerCase().includes(q))) return false;
          return true;
        });
        list.sort((a, b) => {
          if (state.planSort === 'title-asc') return a.title.localeCompare(b.title);
          if (state.planSort === 'progress-desc') return getPlanProgress(b.id) - getPlanProgress(a.id);
          return b.lastReviewed.localeCompare(a.lastReviewed);
        });

        const tbody = document.getElementById('plans-tbody');
        const empty = document.getElementById('plans-empty');
        clearEl(tbody);
        clearEl(empty);
        if (!list.length) {
          empty.hidden = false;
          empty.appendChild(createEmptyState('No strategic plans match your current filters.', 'Create Strategic Plan', openCreatePlanModal));
          return;
        }
        empty.hidden = true;
        list.forEach(p => {
          const tr = el('tr', 'hover:bg-light-surface-container-low/60');
          const td1 = el('td', 'py-3 pr-3');
          td1.appendChild(el('div', 'font-label text-label-md text-light-on-surface', p.title));
          td1.appendChild(el('div', 'font-mono text-label-sm text-light-on-surface-variant', p.id + ' · ' + p.version));
          tr.appendChild(td1);
          tr.appendChild(el('td', 'py-3 px-3 font-mono text-label-sm', p.period));
          tr.appendChild(el('td', 'py-3 px-3', p.leader));
          const tdSt = el('td', 'py-3 px-3');
          tdSt.appendChild(el('span', 'px-2.5 py-0.5 rounded-full font-label text-label-sm ' + badgeClass(p.status), p.status));
          tr.appendChild(tdSt);
          const goalCount = GOALS.filter(g => g.planId === p.id).length;
          tr.appendChild(el('td', 'py-3 px-3 tabular-nums', String(goalCount)));
          const prog = getPlanProgress(p.id);
          tr.appendChild(el('td', 'py-3 px-3 font-mono tabular-nums', prog + '%'));
          tr.appendChild(el('td', 'py-3 px-3 font-mono text-label-sm', p.lastReviewed));

          const tdAct = el('td', 'py-3 pl-3 text-right');
          const wrap = el('div', 'inline-flex flex-wrap justify-end gap-1.5');
          const bWs = el('button', 'px-2.5 py-1 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm', 'Open Workspace');
          bWs.type = 'button';
          bWs.addEventListener('click', () => openPlanWorkspace(p.id));
          const bEd = el('button', 'px-2.5 py-1 rounded-full border border-light-outline-variant font-label text-label-sm hover:bg-light-surface-container', 'Edit');
          bEd.type = 'button';
          bEd.addEventListener('click', () => openEditPlanModal(p));
          wrap.appendChild(bWs);
          wrap.appendChild(bEd);
          if (p.status !== 'Archived') {
            const bAr = el('button', 'px-2.5 py-1 rounded-full border border-light-error text-light-error font-label text-label-sm hover:bg-light-error-container', 'Archive');
            bAr.type = 'button';
            bAr.addEventListener('click', () => archivePlanWithConfirm(p));
            wrap.appendChild(bAr);
          }
          tdAct.appendChild(wrap);
          tr.appendChild(tdAct);
          tbody.appendChild(tr);
        });
      }

      function renderMissionVision() {
        const cur = MISSION_HISTORY[0];
        document.getElementById('mv-version-badge').textContent = 'v' + cur.version;
        const grid = document.getElementById('mv-current-grid');
        clearEl(grid);
        const items = [
          ['Mission Statement', cur.mission],
          ['Vision Statement', cur.vision],
          ['Core Values', cur.values],
          ['Long-Term Direction', cur.direction],
          ['Target Communities', cur.communities],
          ['Primary Impact Areas', cur.impactAreas]
        ];
        items.forEach(([k, v]) => {
          const card = el('div', 'rounded-lg bg-light-surface-container-low border border-light-outline-variant p-4 space-y-1');
          card.appendChild(el('div', 'font-label text-label-sm text-light-primary', k));
          card.appendChild(el('p', 'text-body-sm text-light-on-surface', v));
          grid.appendChild(card);
        });

        const hp = document.getElementById('mv-history-panel');
        clearEl(hp);
        hp.appendChild(el('h3', 'font-label text-label-md text-light-on-surface', 'Preserved Charter Version History'));
        MISSION_HISTORY.forEach(v => {
          const row = el('div', 'p-3 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant text-body-sm space-y-0.5');
          row.appendChild(el('div', 'font-mono text-label-sm text-light-primary', 'v' + v.version + ' · ' + v.time + ' · ' + v.actor));
          row.appendChild(el('div', 'font-label text-label-sm', 'Rationale: ' + v.reason));
          row.appendChild(el('div', 'text-light-on-surface-variant', 'Mission: ' + v.mission));
          hp.appendChild(row);
        });
      }

      function renderGoals() {
        const sel = document.getElementById('goal-plan-filter');
        const prev = state.goalPlan;
        clearEl(sel);
        const allOpt = el('option', '', 'All Strategic Plans');
        allOpt.value = 'all';
        sel.appendChild(allOpt);
        PLANS.forEach(p => {
          const o = el('option', '', p.id + ' · ' + p.title.slice(0, 28));
          o.value = p.id;
          sel.appendChild(o);
        });
        sel.value = PLANS.some(p => p.id === prev) ? prev : 'all';

        const list = GOALS.filter(g => {
          if (state.goalPlan !== 'all' && g.planId !== state.goalPlan) return false;
          if (state.goalStatus !== 'all' && g.status !== state.goalStatus) return false;
          return true;
        });

        const grid = document.getElementById('goals-grid');
        clearEl(grid);
        if (!list.length) {
          grid.appendChild(createEmptyState('No strategic goals match the selected filters.', 'Create Goal', () => openGoalModal(null)));
          return;
        }
        list.forEach(g => {
          const card = el('div', 'rounded-xl bg-light-surface-container-low border border-light-outline-variant p-4 flex flex-col justify-between gap-3 h-full');
          const top = el('div', 'space-y-1.5');
          const badges = el('div', 'flex flex-wrap items-center justify-between gap-2');
          badges.appendChild(el('span', 'font-mono text-label-sm text-light-on-surface-variant', g.id + ' · ' + g.planId + ' · ' + g.priority));
          badges.appendChild(el('span', 'px-2.5 py-0.5 rounded-full font-label text-label-sm ' + badgeClass(g.status), g.status));
          top.appendChild(badges);
          top.appendChild(el('h3', 'font-label text-label-lg text-light-on-surface', g.title));
          top.appendChild(el('p', 'text-body-sm text-light-on-surface-variant', g.desc));
          top.appendChild(el('div', 'text-label-sm text-light-on-surface-variant', 'Owner: ' + g.owner + ' (' + g.dept + ') · Target: ' + g.targetDate));
          top.appendChild(el('div', 'text-label-sm text-light-on-surface-variant', 'Success Criteria: ' + g.criteria));
          card.appendChild(top);

          const bot = el('div', 'space-y-2 pt-2 border-t border-light-outline-variant');
          const barRow = el('div', 'flex items-center justify-between text-label-sm font-mono');
          barRow.appendChild(el('span', '', 'Progress: ' + g.progress + '%'));
          if (g.progress === 100 && g.status !== 'Achieved') {
            barRow.appendChild(el('span', 'text-light-tertiary font-label', 'Awaiting completion review'));
          }
          bot.appendChild(barRow);
          const track = el('div', 'w-full h-2 rounded-full bg-light-surface-container overflow-hidden');
          const fill = el('div', 'h-full bg-light-primary rounded-full');
          fill.style.width = g.progress + '%';
          track.appendChild(fill);
          bot.appendChild(track);

          const btnRow = el('div', 'flex flex-wrap gap-2 pt-1');
          const bEdit = el('button', 'px-3 py-1 rounded-full border border-light-primary text-light-primary font-label text-label-sm', 'Edit / Review');
          bEdit.type = 'button';
          bEdit.addEventListener('click', () => openGoalModal(g));
          btnRow.appendChild(bEdit);
          bot.appendChild(btnRow);
          card.appendChild(bot);
          grid.appendChild(card);
        });
      }

      function renderInitiatives() {
        const grid = document.getElementById('initiatives-grid');
        clearEl(grid);
        if (!INITIATIVES.length) {
          grid.appendChild(createEmptyState('No strategic initiatives created yet.', 'Create Initiative', openCreateInitiativeModal));
          return;
        }
        INITIATIVES.forEach(i => {
          const g = getGoal(i.goalId);
          const card = el('div', 'rounded-xl bg-light-surface-container-low border border-light-outline-variant p-4 flex flex-col justify-between gap-3 h-full');
          const top = el('div', 'space-y-1.5');
          const head = el('div', 'flex items-center justify-between gap-2');
          head.appendChild(el('span', 'font-mono text-label-sm text-light-on-surface-variant', i.id + ' · ' + i.goalId));
          head.appendChild(el('span', 'px-2.5 py-0.5 rounded-full font-label text-label-sm ' + badgeClass(i.status), i.status));
          top.appendChild(head);
          top.appendChild(el('h3', 'font-label text-label-lg text-light-on-surface', i.name));
          top.appendChild(el('p', 'text-body-sm text-light-on-surface-variant', i.desc));
          top.appendChild(el('div', 'text-label-sm text-light-on-surface-variant', 'Goal: ' + (g ? g.title : i.goalId)));
          top.appendChild(el('div', 'text-label-sm text-light-on-surface-variant', 'Owner: ' + i.owner + ' (' + i.team + ') · ' + i.timeline));
          top.appendChild(el('div', 'text-label-sm text-light-on-surface-variant', 'Resources: ' + i.resources + (i.dependencyId ? ' · Depends on ' + i.dependencyId : '')));
          top.appendChild(el('div', 'text-label-sm text-light-on-surface-variant', 'Risks: ' + i.risks));
          card.appendChild(top);

          const bot = el('div', 'space-y-2 pt-2 border-t border-light-outline-variant');
          bot.appendChild(el('div', 'flex justify-between font-mono text-label-sm', 'Progress: ' + i.progress + '% · ' + i.milestones.length + ' milestone(s)'));
          const track = el('div', 'w-full h-2 rounded-full bg-light-surface-container overflow-hidden');
          const fill = el('div', 'h-full bg-light-secondary rounded-full');
          fill.style.width = i.progress + '%';
          track.appendChild(fill);
          bot.appendChild(track);
          const bMs = el('button', 'px-3 py-1 rounded-full border border-light-outline-variant font-label text-label-sm hover:bg-light-surface-container', 'Add Milestone');
          bMs.type = 'button';
          bMs.addEventListener('click', () => openMilestoneModal(i));
          bot.appendChild(bMs);
          card.appendChild(bot);
          grid.appendChild(card);
        });
      }

      function renderSwot() {
        const showArchived = document.getElementById('swot-show-archived').checked;
        const matrix = document.getElementById('swot-matrix');
        clearEl(matrix);
        const quadrants = [
          ['Strengths', 'bg-light-primary-container/40 border-light-primary/30'],
          ['Weaknesses', 'bg-light-tertiary-container/40 border-light-tertiary/30'],
          ['Opportunities', 'bg-light-secondary-container/60 border-light-secondary/30'],
          ['Threats', 'bg-light-error-container/35 border-light-error/30']
        ];
        quadrants.forEach(([q, tone]) => {
          const box = el('div', 'rounded-xl border p-4 space-y-2.5 h-full ' + tone);
          const entries = SWOT_ENTRIES.filter(s => s.quadrant === q && (showArchived || !s.archived));
          const hdr = el('div', 'flex items-center justify-between');
          hdr.appendChild(el('h3', 'font-headline text-headline-sm text-light-on-surface', q));
          hdr.appendChild(el('span', 'font-mono text-label-sm text-light-on-surface-variant', entries.length + ' entries'));
          box.appendChild(hdr);
          if (!entries.length) {
            box.appendChild(createEmptyState('No ' + q.toLowerCase() + ' entries.', 'Add Entry', () => openSwotModal(null, q)));
          } else {
            entries.forEach(s => {
              const row = el('div', 'p-3 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant space-y-1.5');
              const meta = el('div', 'flex flex-wrap items-center justify-between gap-1');
              meta.appendChild(el('span', 'font-mono text-label-sm text-light-on-surface-variant', s.id + ' · ' + s.category + ' · ' + s.priority));
              meta.appendChild(el('span', 'px-2 py-0.5 rounded-full font-label text-label-sm ' + badgeClass(s.archived ? 'Archived' : s.status), s.archived ? 'Archived' : s.status));
              row.appendChild(meta);
              row.appendChild(el('p', 'text-body-sm text-light-on-surface', s.desc));
              row.appendChild(el('div', 'text-label-sm text-light-on-surface-variant', 'Reviewer: ' + s.reviewer + ' · Added ' + s.dateAdded));
              const btns = el('div', 'flex gap-1.5');
              const bEd = el('button', 'px-2.5 py-1 rounded-full border border-light-outline-variant font-label text-label-sm', 'Edit / Review');
              bEd.type = 'button';
              bEd.addEventListener('click', () => openSwotModal(s));
              btns.appendChild(bEd);
              if (!s.archived) {
                const bAr = el('button', 'px-2.5 py-1 rounded-full border border-light-error text-light-error font-label text-label-sm', 'Archive');
                bAr.type = 'button';
                bAr.addEventListener('click', () => archiveSwotWithConfirm(s));
                btns.appendChild(bAr);
              }
              row.appendChild(btns);
              box.appendChild(row);
            });
          }
          matrix.appendChild(box);
        });
      }

      function renderIndicators() {
        const grid = document.getElementById('indicators-grid');
        clearEl(grid);
        if (!INDICATORS.length) {
          grid.appendChild(createEmptyState('No strategic indicators configured.', 'Create Indicator', openCreateIndicatorModal));
          return;
        }
        INDICATORS.forEach(ind => {
          const cur = getIndicatorLatest(ind);
          const st = getIndicatorStatus(ind);
          const pct = ind.target === ind.baseline ? 100 : Math.max(0, Math.min(100, Math.round(((cur - ind.baseline) / (ind.target - ind.baseline)) * 100)));
          const card = el('div', 'rounded-xl bg-light-surface-container-low border border-light-outline-variant p-4 space-y-3 h-full');
          const top = el('div', 'flex items-start justify-between gap-2');
          const titleWrap = el('div', '');
          titleWrap.appendChild(el('div', 'font-mono text-label-sm text-light-on-surface-variant', ind.id + ' · ' + ind.goalId + ' · ' + ind.frequency));
          titleWrap.appendChild(el('h3', 'font-label text-label-lg text-light-on-surface text-balance', ind.name));
          top.appendChild(titleWrap);
          top.appendChild(el('span', 'px-2.5 py-0.5 rounded-full font-label text-label-sm ' + badgeClass(st), st));
          card.appendChild(top);

          const nums = el('div', 'grid grid-cols-3 gap-2 p-2.5 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant text-center font-mono text-label-sm');
          nums.appendChild(el('div', '', 'Baseline: ' + ind.baseline + ' ' + ind.unit));
          nums.appendChild(el('div', 'text-light-primary font-bold', 'Current: ' + cur + ' ' + ind.unit));
          nums.appendChild(el('div', '', 'Target: ' + ind.target + ' ' + ind.unit));
          card.appendChild(nums);

          const track = el('div', 'w-full h-2 rounded-full bg-light-surface-container overflow-hidden');
          const fill = el('div', 'h-full bg-light-primary rounded-full');
          fill.style.width = pct + '%';
          track.appendChild(fill);
          card.appendChild(track);

          const hist = el('div', 'space-y-1');
          hist.appendChild(el('div', 'font-label text-label-sm text-light-on-surface-variant', 'Historical Trend (' + ind.history.length + ' readings · Owner: ' + ind.owner + ' · Updated ' + ind.lastUpdated + ')'));
          const bars = el('div', 'flex items-end gap-2 h-14 pt-1');
          ind.history.forEach(h => {
            const col = el('div', 'flex-1 flex flex-col items-center gap-0.5');
            const barH = ind.target ? Math.max(15, Math.min(100, Math.round((h.value / ind.target) * 100))) : 50;
            const bar = el('div', 'w-full rounded-t bg-light-secondary');
            bar.style.height = barH + '%';
            bar.title = h.date + ': ' + h.value + ' ' + ind.unit + ' (' + h.note + ')';
            col.appendChild(bar);
            col.appendChild(el('span', 'font-mono text-label-sm text-light-on-surface-variant', String(h.value)));
            bars.appendChild(col);
          });
          hist.appendChild(bars);
          card.appendChild(hist);
          grid.appendChild(card);
        });
      }

      function renderResourcesAndOD() {
        const totEst = RESOURCES.reduce((s, r) => s + r.estimated, 0);
        const totApp = RESOURCES.reduce((s, r) => s + r.approved, 0);
        const totAlloc = RESOURCES.reduce((s, r) => s + r.allocated, 0);
        const totSpent = RESOURCES.reduce((s, r) => s + r.spent, 0);
        const gap = Math.max(0, totEst - totApp);

        const sumGrid = document.getElementById('resource-summary-grid');
        clearEl(sumGrid);
        [
          ['Estimated Req.', 'INR ' + totEst + 'L'],
          ['Approved Budget', 'INR ' + totApp + 'L'],
          ['Allocated', 'INR ' + totAlloc + 'L'],
          ['Actual Spent', 'INR ' + totSpent + 'L'],
          ['Funding Gap', 'INR ' + gap + 'L']
        ].forEach(([k, v]) => {
          const b = el('div', 'p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant');
          b.appendChild(el('div', 'font-label text-label-sm text-light-on-surface-variant', k));
          b.appendChild(el('div', 'font-mono text-title-md text-light-on-surface tabular-nums', v));
          sumGrid.appendChild(b);
        });

        const list = document.getElementById('resource-dept-list');
        clearEl(list);
        RESOURCES.forEach(r => {
          const row = el('div', 'p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant space-y-1');
          const top = el('div', 'flex justify-between gap-2 font-label text-label-md');
          top.appendChild(el('span', '', r.dept));
          top.appendChild(el('span', 'font-mono text-label-sm text-light-primary', r.priority));
          row.appendChild(top);
          row.appendChild(el('div', 'font-mono text-label-sm text-light-on-surface-variant', 'Est: ' + r.estimated + 'L · Approved: ' + r.approved + 'L · Alloc: ' + r.allocated + 'L · Spent: ' + r.spent + 'L'));
          list.appendChild(row);
        });

        const odGrid = document.getElementById('od-grid');
        clearEl(odGrid);
        OD_PRIORITIES.forEach(od => {
          const card = el('div', 'p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant space-y-1.5');
          const top = el('div', 'flex items-center justify-between gap-1');
          top.appendChild(el('span', 'font-label text-label-md text-light-on-surface', od.name));
          top.appendChild(el('span', 'px-2 py-0.5 rounded-full font-label text-label-sm ' + badgeClass(od.status), od.status));
          card.appendChild(top);
          card.appendChild(el('div', 'font-mono text-label-sm text-light-on-surface-variant', 'Linked: ' + od.linkedGoal + ' · ' + od.linkedInit + ' · ' + od.progress + '%'));
          odGrid.appendChild(card);
        });
      }

      function renderReviewsAndCorrective() {
        const rList = document.getElementById('reviews-list');
        clearEl(rList);
        if (!REVIEWS.length) {
          rList.appendChild(createEmptyState('No strategic reviews recorded yet.', 'Submit Strategic Review', openSubmitReviewModal));
        } else {
          REVIEWS.forEach(r => {
            const p = getPlan(r.planId);
            const card = el('div', 'p-4 rounded-xl bg-light-surface-container-low border border-light-outline-variant space-y-1.5');
            const head = el('div', 'flex flex-wrap items-center justify-between gap-2');
            head.appendChild(el('span', 'font-mono text-label-sm text-light-primary', r.id + ' · ' + (p ? p.title : r.planId) + ' · ' + r.date));
            head.appendChild(el('span', 'px-2.5 py-0.5 rounded-full font-label text-label-sm ' + badgeClass(r.status), r.status));
            card.appendChild(head);
            card.appendChild(el('div', 'text-label-sm text-light-on-surface-variant', 'Participants: ' + r.participants));
            card.appendChild(el('p', 'text-body-sm text-light-on-surface', r.assessment));
            card.appendChild(el('div', 'text-body-sm text-light-on-surface-variant', 'Decisions: ' + r.decisions + ' · Next Review: ' + r.nextDate));
            rList.appendChild(card);
          });
        }

        const cList = document.getElementById('corrective-list');
        clearEl(cList);
        if (!CORRECTIVE_ACTIONS.length) {
          cList.appendChild(createEmptyState('No corrective actions open.', 'Create Corrective Action', openCorrectiveModal));
        } else {
          CORRECTIVE_ACTIONS.forEach(ca => {
            const overdue = ca.status === 'Open' && daysUntil(ca.dueDate) < 0;
            const row = el('div', 'p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant space-y-1');
            const top = el('div', 'flex items-center justify-between gap-2');
            top.appendChild(el('span', 'font-mono text-label-sm text-light-on-surface-variant', ca.id + ' → ' + ca.linkId));
            top.appendChild(el('span', 'px-2 py-0.5 rounded-full font-label text-label-sm ' + badgeClass(overdue ? 'At Risk' : ca.status), overdue ? 'Overdue' : ca.status));
            row.appendChild(top);
            row.appendChild(el('p', 'text-body-sm text-light-on-surface', ca.action));
            row.appendChild(el('div', 'font-mono text-label-sm text-light-on-surface-variant', ca.owner + ' · Due ' + ca.dueDate));
            cList.appendChild(row);
          });
        }
      }

      function getCalendarEvents() {
        const evts = [];
        REVIEWS.forEach(r => evts.push({ date: r.date, title: r.id + ' Strategic Review (' + r.status + ')', kind: 'Review' }));
        GOALS.forEach(g => evts.push({ date: g.targetDate, title: g.id + ' Goal Deadline: ' + g.title, kind: 'Goal' }));
        INITIATIVES.forEach(i => i.milestones.forEach(m => evts.push({ date: m.date, title: i.id + ' Milestone: ' + m.title, kind: 'Milestone' })));
        PLANS.forEach(p => evts.push({ date: p.lastReviewed, title: p.id + ' Plan Review/Approval', kind: 'Approval' }));
        return evts.sort((a, b) => a.date.localeCompare(b.date));
      }

      function renderCalendar() {
        const cont = document.getElementById('calendar-container');
        clearEl(cont);
        const evts = getCalendarEvents();
        const ref = state.calDate;
        const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
        document.getElementById('cal-period-label').textContent = monthNames[ref.getMonth()] + ' ' + ref.getFullYear();

        document.querySelectorAll('.cal-view-btn').forEach(b => {
          const active = b.getAttribute('data-cal-view') === state.calView;
          b.className = 'cal-view-btn px-3 py-1 rounded-full font-label text-label-sm ' + (active ? 'bg-light-primary text-light-on-primary' : 'text-light-on-surface-variant');
        });

        if (state.calView === 'agenda') {
          if (!evts.length) { cont.appendChild(createEmptyState('No strategic calendar events scheduled.')); return; }
          const ul = el('div', 'space-y-2');
          evts.forEach(e => {
            const row = el('div', 'p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-wrap items-center justify-between gap-2');
            row.appendChild(el('span', 'font-mono text-label-sm text-light-primary', e.date + ' · ' + e.kind));
            row.appendChild(el('span', 'text-body-sm text-light-on-surface', e.title));
            ul.appendChild(row);
          });
          cont.appendChild(ul);
          return;
        }

        if (state.calView === 'week') {
          const start = new Date(ref);
          start.setDate(ref.getDate() - ref.getDay());
          const grid = el('div', 'grid grid-cols-1 sm:grid-cols-7 gap-2');
          for (let d = 0; d < 7; d++) {
            const cur = new Date(start);
            cur.setDate(start.getDate() + d);
            const iso = formatLocalISO(cur);
            const dayEvts = evts.filter(e => e.date === iso);
            const cell = el('div', 'p-2.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant min-h-28 space-y-1');
            cell.appendChild(el('div', 'font-mono text-label-sm text-light-primary', iso));
            if (!dayEvts.length) cell.appendChild(el('div', 'text-label-sm text-light-on-surface-variant', 'No events'));
            dayEvts.forEach(e => cell.appendChild(el('div', 'p-1.5 rounded bg-light-primary-container text-light-on-primary-container text-label-sm', e.title)));
            grid.appendChild(cell);
          }
          cont.appendChild(grid);
          return;
        }

        // Month view
        const y = ref.getFullYear(), m = ref.getMonth();
        const firstDay = new Date(y, m, 1).getDay();
        const daysInMonth = new Date(y, m + 1, 0).getDate();
        const grid = el('div', 'grid grid-cols-7 gap-1.5');
        ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].forEach(d => grid.appendChild(el('div', 'text-center font-label text-label-sm text-light-on-surface-variant py-1', d)));
        for (let i = 0; i < firstDay; i++) grid.appendChild(el('div', 'p-2 rounded bg-light-surface-container-low/40 min-h-20'));
        for (let d = 1; d <= daysInMonth; d++) {
          const iso = y + '-' + String(m + 1).padStart(2, '0') + '-' + String(d).padStart(2, '0');
          const dayEvts = evts.filter(e => e.date === iso);
          const cell = el('div', 'p-1.5 rounded border border-light-outline-variant bg-light-surface-container-low min-h-20 space-y-1');
          cell.appendChild(el('div', 'font-mono text-label-sm ' + (iso === TODAY_ISO ? 'text-light-primary font-bold' : 'text-light-on-surface-variant'), String(d)));
          dayEvts.slice(0, 2).forEach(e => cell.appendChild(el('div', 'px-1.5 py-0.5 rounded bg-light-primary-container text-light-on-primary-container text-label-sm leading-tight', e.kind + ': ' + e.title.slice(0, 22))));
          if (dayEvts.length > 2) cell.appendChild(el('div', 'font-mono text-label-sm text-light-primary', '+' + (dayEvts.length - 2) + ' more'));
          grid.appendChild(cell);
        }
        cont.appendChild(grid);
      }

      function renderAnalytics() {
        const sel = document.getElementById('analytics-plan-filter');
        const prev = state.analyticsPlan;
        clearEl(sel);
        const allOpt = el('option', '', 'All Strategic Plans');
        allOpt.value = 'all';
        sel.appendChild(allOpt);
        PLANS.forEach(p => {
          const o = el('option', '', p.id + ' · ' + p.period);
          o.value = p.id;
          sel.appendChild(o);
        });
        sel.value = PLANS.some(p => p.id === prev) ? prev : 'all';

        const scopedGoals = state.analyticsPlan === 'all' ? GOALS : GOALS.filter(g => g.planId === state.analyticsPlan);
        const scopedGoalIds = scopedGoals.map(g => g.id);
        const scopedInits = INITIATIVES.filter(i => scopedGoalIds.includes(i.goalId));

        const grid = document.getElementById('analytics-grid');
        clearEl(grid);

        function addBarCard(title, rows) {
          const card = el('div', 'p-4 rounded-xl bg-light-surface-container-low border border-light-outline-variant space-y-2.5');
          card.appendChild(el('h3', 'font-label text-label-lg text-light-on-surface', title));
          if (!rows.length) { card.appendChild(createEmptyState('No records in selected scope.')); grid.appendChild(card); return; }
          const max = Math.max(1, ...rows.map(r => r[1]));
          rows.forEach(([label, val, suffix]) => {
            const wrap = el('div', 'space-y-1');
            const top = el('div', 'flex justify-between text-label-sm');
            top.appendChild(el('span', 'text-light-on-surface', label));
            top.appendChild(el('span', 'font-mono tabular-nums text-light-primary', String(val) + (suffix || '')));
            wrap.appendChild(top);
            const tr = el('div', 'w-full h-2 rounded-full bg-light-surface-container overflow-hidden');
            const fl = el('div', 'h-full bg-light-primary rounded-full');
            fl.style.width = Math.round((val / max) * 100) + '%';
            tr.appendChild(fl);
            wrap.appendChild(tr);
            card.appendChild(wrap);
          });
          grid.appendChild(card);
        }

        const goalStatuses = ['Achieved', 'In Progress', 'At Risk', 'Not Started'].map(st => [st, scopedGoals.filter(g => g.status === st).length, '']);
        addBarCard('Goal Status Distribution', goalStatuses);
        addBarCard('Initiative Progress', scopedInits.map(i => [i.name, i.progress, '%']));
        addBarCard('SWOT Quadrant Distribution', ['Strengths', 'Weaknesses', 'Opportunities', 'Threats'].map(q => [q, SWOT_ENTRIES.filter(s => s.quadrant === q && !s.archived).length, '']));
        addBarCard('Indicator Performance', INDICATORS.map(ind => [ind.name.slice(0, 28), getIndicatorLatest(ind), ' ' + ind.unit]));
        addBarCard('Plan Progress Comparison', PLANS.map(p => [p.id + ' (' + p.period + ')', getPlanProgress(p.id), '%']));
        addBarCard('Org Development Progress', OD_PRIORITIES.slice(0, 5).map(o => [o.name, o.progress, '%']));
      }

      function renderRemindersAndAudit() {
        const alerts = [];
        REVIEWS.forEach(r => {
          if (r.status === 'Scheduled') {
            const d = daysUntil(r.date);
            if (d < 0) alerts.push({ tone: 'Overdue Review', text: r.id + ' (' + r.planId + ') was scheduled for ' + r.date });
            else if (d <= 21) alerts.push({ tone: 'Upcoming Review', text: r.id + ' (' + r.planId + ') on ' + r.date });
          } else if (r.status === 'Completed' && isValidISODate(r.nextDate)) {
            const superseded = REVIEWS.some(o => o.id !== r.id && o.planId === r.planId && o.date >= r.nextDate);
            if (!superseded) {
              const nd = daysUntil(r.nextDate);
              if (nd < 0) alerts.push({ tone: 'Overdue Next Review', text: r.id + ' (' + r.planId + ') follow-up was due ' + r.nextDate });
              else if (nd <= 21) alerts.push({ tone: 'Upcoming Review', text: r.id + ' (' + r.planId + ') next review due ' + r.nextDate });
            }
          }
        });
        GOALS.filter(g => g.status !== 'Achieved' && g.status !== 'Cancelled').forEach(g => {
          const d = daysUntil(g.targetDate);
          if (d < 0) alerts.push({ tone: 'Overdue Goal', text: g.id + ' (' + g.title + ') was due ' + g.targetDate });
          else if (d <= 30) alerts.push({ tone: 'Upcoming Goal Deadline', text: g.id + ' (' + g.title + ') due ' + g.targetDate });
        });
        INITIATIVES.filter(i => i.status === 'Delayed').forEach(i => alerts.push({ tone: 'Delayed Initiative', text: i.id + ' (' + i.name + ') requires attention' }));
        INDICATORS.filter(ind => daysUntil(ind.lastUpdated) < -60).forEach(ind => alerts.push({ tone: 'Indicator Update Due', text: ind.id + ' (' + ind.name + ') last updated ' + ind.lastUpdated }));
        PLANS.filter(p => p.status === 'Under Review').forEach(p => alerts.push({ tone: 'Pending Approval', text: p.id + ' (' + p.title + ') awaiting approval' }));
        CORRECTIVE_ACTIONS.filter(ca => ca.status === 'Open' && daysUntil(ca.dueDate) < 0).forEach(ca => alerts.push({ tone: 'Overdue Action', text: ca.id + ' (' + ca.action + ') was due ' + ca.dueDate }));

        document.getElementById('notif-badge').textContent = String(alerts.length);
        const rList = document.getElementById('reminders-list');
        const dropList = document.getElementById('notif-dropdown-list');
        clearEl(rList);
        clearEl(dropList);
        alerts.forEach((a, idx) => {
          const item = el('div', 'p-2.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-body-sm');
          item.appendChild(el('span', 'font-label text-label-sm text-light-primary block', a.tone));
          item.appendChild(el('span', 'text-light-on-surface', a.text));
          rList.appendChild(item);
          if (idx < 4) dropList.appendChild(item.cloneNode(true));
        });

        const aList = document.getElementById('audit-list');
        clearEl(aList);
        AUDIT_LOG.slice(0, 10).forEach(a => {
          const row = el('div', 'p-2.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-body-sm');
          row.appendChild(el('div', 'font-mono text-label-sm text-light-primary', a.time + ' · ' + a.actor + ' · ' + a.action + ' (' + a.record + ')'));
          row.appendChild(el('div', 'text-light-on-surface', a.detail));
          aList.appendChild(row);
        });
      }

      // --- 9-Tab Strategic Plan Workspace ---
      const WS_TABS = [
        ['overview', 'Overview'],
        ['mission', 'Mission & Vision'],
        ['goals', 'Strategic Goals'],
        ['initiatives', 'Strategic Initiatives'],
        ['swot', 'SWOT Analysis'],
        ['indicators', 'Performance Indicators'],
        ['resources', 'Resources & Budget'],
        ['reviews', 'Reviews & Revisions'],
        ['history', 'Activity History']
      ];

      function renderPlanWorkspaceContent(planId, tabKey, focusTab) {
        const p = getPlan(planId);
        if (!p) return;
        state.activePlanId = planId;
        state.activeWsTab = tabKey || 'overview';
        document.getElementById('ws-subtitle').textContent = p.id + ' · ' + p.period + ' · ' + p.version + ' · ' + p.status;
        document.getElementById('ws-title').textContent = p.title;

        const actions = document.getElementById('ws-actions');
        clearEl(actions);
        const bEdit = el('button', 'px-3 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm', 'Edit / Review Plan');
        bEdit.type = 'button';
        bEdit.addEventListener('click', () => openEditPlanModal(p));
        const bGoal = el('button', 'px-3 py-1.5 rounded-full border border-light-primary text-light-primary font-label text-label-sm', 'Add Strategic Goal');
        bGoal.type = 'button';
        bGoal.addEventListener('click', () => openGoalModal(null, p.id));
        const bRev = el('button', 'px-3 py-1.5 rounded-full border border-light-outline-variant font-label text-label-sm', 'Submit Review');
        bRev.type = 'button';
        bRev.addEventListener('click', () => openSubmitReviewModal(p.id));
        actions.appendChild(bEdit);
        actions.appendChild(bGoal);
        actions.appendChild(bRev);

        const tablist = document.getElementById('ws-tablist');
        clearEl(tablist);
        WS_TABS.forEach(([k, label]) => {
          const active = state.activeWsTab === k;
          const b = el('button', 'px-3 py-1.5 rounded-full font-label text-label-sm ' + (active ? 'bg-light-primary text-light-on-primary' : 'bg-light-surface-container-low text-light-on-surface-variant hover:bg-light-surface-container'), label);
          b.type = 'button';
          b.id = 'ws-tab-' + k;
          b.setAttribute('role', 'tab');
          b.setAttribute('aria-selected', String(active));
          b.setAttribute('aria-controls', 'ws-tabpanel');
          b.setAttribute('tabindex', active ? '0' : '-1');
          b.addEventListener('click', () => renderPlanWorkspaceContent(planId, k, true));
          tablist.appendChild(b);
        });
        tablist.onkeydown = e => {
          if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
          e.preventDefault();
          const idx = WS_TABS.findIndex(([k]) => k === state.activeWsTab);
          let next = idx;
          if (e.key === 'ArrowRight') next = (idx + 1) % WS_TABS.length;
          else if (e.key === 'ArrowLeft') next = (idx - 1 + WS_TABS.length) % WS_TABS.length;
          else if (e.key === 'Home') next = 0;
          else if (e.key === 'End') next = WS_TABS.length - 1;
          renderPlanWorkspaceContent(planId, WS_TABS[next][0], true);
        };

        const panel = document.getElementById('ws-tabpanel');
        panel.setAttribute('aria-labelledby', 'ws-tab-' + state.activeWsTab);
        clearEl(panel);
        const planGoals = GOALS.filter(g => g.planId === p.id);
        const planGoalIds = planGoals.map(g => g.id);

        if (state.activeWsTab === 'overview') {
          panel.appendChild(el('p', 'text-body-md text-light-on-surface', p.summary));
          const info = el('div', 'grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-body-sm');
          info.appendChild(el('div', '', 'Leader: ' + p.leader));
          info.appendChild(el('div', '', 'Status: ' + p.status + ' (' + p.version + ')'));
          info.appendChild(el('div', '', 'Window: ' + p.startDate + ' → ' + p.endDate));
          info.appendChild(el('div', '', 'Goals: ' + planGoals.length + ' · Progress: ' + getPlanProgress(p.id) + '%'));
          panel.appendChild(info);
        } else if (state.activeWsTab === 'mission') {
          const mv = MISSION_HISTORY[0];
          panel.appendChild(el('div', 'p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-body-sm', 'Mission (v' + mv.version + '): ' + mv.mission));
          panel.appendChild(el('div', 'p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-body-sm', 'Vision: ' + mv.vision));
        } else if (state.activeWsTab === 'goals') {
          if (!planGoals.length) panel.appendChild(createEmptyState('No goals linked to this plan yet.', 'Add Strategic Goal', () => openGoalModal(null, p.id)));
          planGoals.forEach(g => panel.appendChild(el('div', 'p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-body-sm', g.id + ' · ' + g.title + ' [' + g.status + ' · ' + g.progress + '%]')));
        } else if (state.activeWsTab === 'initiatives') {
          const inits = INITIATIVES.filter(i => planGoalIds.includes(i.goalId));
          if (!inits.length) panel.appendChild(createEmptyState('No initiatives linked to this plan\'s goals yet.', 'Create Initiative', openCreateInitiativeModal));
          inits.forEach(i => panel.appendChild(el('div', 'p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-body-sm', i.id + ' · ' + i.name + ' [' + i.status + ' · ' + i.progress + '%]')));
        } else if (state.activeWsTab === 'swot') {
          const swots = SWOT_ENTRIES.filter(s => !s.archived && s.planId === p.id);
          if (!swots.length) panel.appendChild(createEmptyState('No SWOT entries linked to this plan yet.', 'Add SWOT Entry', () => openSwotModal(null, null, p.id)));
          swots.forEach(s => panel.appendChild(el('div', 'p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-body-sm', s.quadrant + ' · ' + s.desc + ' [' + s.status + ']')));
        } else if (state.activeWsTab === 'indicators') {
          const inds = INDICATORS.filter(ind => planGoalIds.includes(ind.goalId));
          if (!inds.length) panel.appendChild(createEmptyState('No performance indicators linked to this plan yet.', 'Create Indicator', openCreateIndicatorModal));
          inds.forEach(ind => panel.appendChild(el('div', 'p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-body-sm', ind.id + ' · ' + ind.name + ': ' + getIndicatorLatest(ind) + '/' + ind.target + ' ' + ind.unit)));
        } else if (state.activeWsTab === 'resources') {
          const resList = RESOURCES.filter(r => r.planId === p.id);
          if (!resList.length) panel.appendChild(createEmptyState('No resource records linked to this plan yet.', 'Plan Resources', () => openResourceModal(p.id)));
          resList.forEach(r => panel.appendChild(el('div', 'p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-body-sm', r.dept + ' — Est: ' + r.estimated + 'L | Approved: ' + r.approved + 'L | Spent: ' + r.spent + 'L')));
        } else if (state.activeWsTab === 'reviews') {
          const revs = REVIEWS.filter(r => r.planId === p.id);
          if (!revs.length) panel.appendChild(createEmptyState('No strategic reviews recorded for this plan yet.', 'Submit Review', () => openSubmitReviewModal(p.id)));
          revs.forEach(r => panel.appendChild(el('div', 'p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-body-sm', r.id + ' (' + r.date + ') — ' + r.decisions)));
          (p.revisions || []).forEach(rv => panel.appendChild(el('div', 'p-3 rounded-lg bg-light-surface-container border border-light-outline-variant text-body-sm', 'Revision ' + rv.version + ' (' + rv.time + ' by ' + rv.actor + '): ' + rv.note)));
        } else if (state.activeWsTab === 'history') {
          const logs = AUDIT_LOG.filter(a => a.record === p.id || a.detail.includes(p.id));
          if (!logs.length) panel.appendChild(createEmptyState('No plan-specific audit entries yet.'));
          logs.forEach(l => panel.appendChild(el('div', 'p-2.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-body-sm', l.time + ' · ' + l.actor + ' — ' + l.detail)));
        }

        if (focusTab) {
          const activeBtn = document.getElementById('ws-tab-' + state.activeWsTab);
          if (activeBtn) activeBtn.focus();
        }
      }

      function openPlanWorkspace(planId, tabKey) {
        renderPlanWorkspaceContent(planId, tabKey, false);
        if (document.getElementById('plan-workspace-modal').hidden) {
          openModal('plan-workspace-modal', 'ws-title');
        }
      }

      // --- Accessible Modal Stack, Focus Trap, Escape & Backdrop ---
      const modalStack = [];
      let activeModalEntry = null;
      const ALL_MODAL_IDS = [
        'plan-workspace-modal', 'create-plan-modal', 'edit-plan-modal', 'mission-modal',
        'goal-modal', 'initiative-modal', 'milestone-modal', 'swot-modal',
        'indicator-modal', 'indicator-update-modal', 'resource-modal', 'schedule-review-modal',
        'submit-review-modal', 'corrective-action-modal', 'compare-plans-modal', 'history-modal', 'confirm-modal'
      ];
      function getFocusable(root) {
        return Array.from(root.querySelectorAll('a[href],button:not([disabled]),input:not([type="hidden"]):not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])')).filter(el => !el.hidden && el.offsetParent !== null);
      }
      function openModal(id, focusId) {
        const m = document.getElementById(id);
        const returnFocusEl = document.activeElement;
        const idx = modalStack.findIndex(e => e.id === id);
        if (idx !== -1) modalStack.splice(idx, 1);
        const entry = { id, focusId, returnFocusEl };
        modalStack.push(entry);
        activeModalEntry = entry;
        m.hidden = false;
        document.body.style.overflow = 'hidden';
        const target = document.getElementById(focusId) || getFocusable(m)[0];
        if (target && typeof target.focus === 'function') target.focus();
      }
      function closeModal(id) {
        const m = document.getElementById(id);
        if (!m || m.hidden) return;
        m.hidden = true;
        const idx = modalStack.findIndex(e => e.id === id);
        const closed = idx !== -1 ? modalStack.splice(idx, 1)[0] : { returnFocusEl: null };
        if (modalStack.length) {
          activeModalEntry = modalStack[modalStack.length - 1];
          document.body.style.overflow = 'hidden';
          const restore = (closed.returnFocusEl && document.contains(closed.returnFocusEl) && !closed.returnFocusEl.hidden) ? closed.returnFocusEl : document.getElementById(activeModalEntry.focusId);
          if (restore && typeof restore.focus === 'function') restore.focus();
        } else {
          activeModalEntry = null;
          document.body.style.overflow = '';
          if (closed.returnFocusEl && document.contains(closed.returnFocusEl)) closed.returnFocusEl.focus();
        }
      }
      document.querySelectorAll('[data-close-modal]').forEach(b => b.addEventListener('click', () => closeModal(b.getAttribute('data-close-modal'))));
      ALL_MODAL_IDS.forEach(id => {
        const m = document.getElementById(id);
        if (m) m.addEventListener('click', e => { if (e.target === m) closeModal(id); });
      });
      document.addEventListener('keydown', e => {
        if (!activeModalEntry) return;
        if (e.key === 'Escape') { e.preventDefault(); closeModal(activeModalEntry.id); return; }
        if (e.key === 'Tab') {
          const m = document.getElementById(activeModalEntry.id);
          const focusables = getFocusable(m);
          if (!focusables.length) return;
          const first = focusables[0], last = focusables[focusables.length - 1];
          if (e.shiftKey) {
            if (document.activeElement === first || !m.contains(document.activeElement)) { e.preventDefault(); last.focus(); }
          } else if (document.activeElement === last || !m.contains(document.activeElement)) {
            e.preventDefault(); first.focus();
          }
        }
      });

      function openConfirmDialog(message, onConfirm) {
        document.getElementById('cfm-message').textContent = message;
        const btn = document.getElementById('cfm-confirm-btn');
        btn.onclick = () => { closeModal('confirm-modal'); onConfirm(); };
        openModal('confirm-modal', 'cfm-title');
      }

      // --- Destructive & Role-Gated Actions ---
      function archivePlanWithConfirm(p) {
        if (currentRole !== 'Executive Director') {
          showBanner('Permission denied: Only an Executive Director can archive strategic plans.');
          return;
        }
        openConfirmDialog('Archive strategic plan "' + p.title + '" (' + p.id + ')? Its records and revision history will remain preserved.', () => {
          p.revisions = p.revisions || [];
          p.revisions.unshift({ version: p.version, time: formatStamp(), actor: currentUser, status: p.status, note: 'Archived by Executive Director.' });
          p.status = 'Archived';
          logAudit('Archived Plan', p.id, 'Archived strategic plan ' + p.title);
          showBanner('Archived strategic plan ' + p.id + '.');
          refreshAll();
        });
      }
      function archiveSwotWithConfirm(s) {
        openConfirmDialog('Archive SWOT entry "' + s.id + '"? Review history will remain preserved.', () => {
          s.archived = true;
          s.history.unshift('Archived on ' + formatStamp() + ' by ' + currentUser + '.');
          logAudit('Archived SWOT', s.id, 'Archived SWOT entry ' + s.id);
          showBanner('Archived SWOT entry ' + s.id + '.');
          refreshAll();
        });
      }

      // --- Populate Selects Helper ---
      function populatePlanSelect(selId, preId) {
        const sel = document.getElementById(selId);
        clearEl(sel);
        PLANS.forEach(p => {
          const o = el('option', '', p.id + ' — ' + p.title);
          o.value = p.id;
          sel.appendChild(o);
        });
        if (preId && PLANS.some(p => p.id === preId)) sel.value = preId;
      }
      function populateGoalSelect(selId, preId) {
        const sel = document.getElementById(selId);
        clearEl(sel);
        GOALS.forEach(g => {
          const o = el('option', '', g.id + ' — ' + g.title);
          o.value = g.id;
          sel.appendChild(o);
        });
        if (preId && GOALS.some(g => g.id === preId)) sel.value = preId;
      }

      // --- Modal Openers & Submit Handlers ---
      function openCreatePlanModal() {
        document.getElementById('cp-error').hidden = true;
        document.getElementById('create-plan-form').reset();
        document.getElementById('cp-start').value = TODAY_ISO;
        document.getElementById('cp-end').value = daysOffsetISO(1095);
        openModal('create-plan-modal', 'cp-title');
      }
      document.getElementById('open-create-plan-btn').addEventListener('click', openCreatePlanModal);
      document.getElementById('create-plan-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('cp-error');
        const title = document.getElementById('cp-name').value.trim();
        const period = document.getElementById('cp-period').value.trim();
        const leader = document.getElementById('cp-leader').value.trim();
        const startDate = document.getElementById('cp-start').value;
        const endDate = document.getElementById('cp-end').value;
        const summary = document.getElementById('cp-summary').value.trim();
        if (!title || !period || !leader || !isValidISODate(startDate) || !isValidISODate(endDate) || endDate < startDate || !summary) {
          err.textContent = 'Provide all fields and valid calendar dates (End Date >= Start Date).';
          err.hidden = false; return;
        }
        const dup = PLANS.some(p => p.title.trim().toLowerCase() === title.toLowerCase() && p.period.trim().toLowerCase() === period.toLowerCase());
        if (dup) {
          err.textContent = 'A strategic plan with this title already exists for the "' + period + '" planning period.';
          err.hidden = false; return;
        }
        const np = {
          id: generateNextPlanId(startDate), title, period, version: 'v1.0', leader, status: 'Draft',
          startDate, endDate, lastReviewed: TODAY_ISO, summary,
          revisions: [{ version: 'v1.0', time: formatStamp(), actor: currentUser, status: 'Draft', note: 'Initial draft created.' }]
        };
        PLANS.unshift(np);
        logAudit('Created Plan', np.id, 'Created strategic plan ' + np.title + ' (' + period + ').');
        showBanner('Created strategic plan ' + np.id + '.');
        closeModal('create-plan-modal');
        refreshAll();
      });

      function openEditPlanModal(p) {
        document.getElementById('ep-error').hidden = true;
        document.getElementById('edit-plan-form').reset();
        document.getElementById('ep-id').value = p.id;
        document.getElementById('ep-name').value = p.title;
        document.getElementById('ep-period').value = p.period;
        document.getElementById('ep-leader').value = p.leader;
        document.getElementById('ep-status').value = p.status;
        openModal('edit-plan-modal', 'ep-title');
      }
      document.getElementById('edit-plan-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('ep-error');
        const id = document.getElementById('ep-id').value;
        const p = getPlan(id);
        const title = document.getElementById('ep-name').value.trim();
        const period = document.getElementById('ep-period').value.trim();
        const leader = document.getElementById('ep-leader').value.trim();
        const status = document.getElementById('ep-status').value;
        const note = document.getElementById('ep-note').value.trim();
        if (!p || !title || !period || !leader || !note) {
          err.textContent = 'All fields and a revision/review note are required.'; err.hidden = false; return;
        }
        const dup = PLANS.some(x => x.id !== p.id && x.title.trim().toLowerCase() === title.toLowerCase() && x.period.trim().toLowerCase() === period.toLowerCase());
        if (dup) {
          err.textContent = 'Another strategic plan with this title already exists for "' + period + '".'; err.hidden = false; return;
        }
        if ((p.status === 'Archived' && status !== 'Archived') && currentRole !== 'Executive Director') {
          err.textContent = 'Only an Executive Director can reactivate an archived strategic plan.'; err.hidden = false; return;
        }
        if ((status === 'Approved' || status === 'Active' || status === 'Completed' || status === 'Archived') && status !== p.status && currentRole !== 'Executive Director') {
          err.textContent = 'Only an Executive Director can approve, activate, or archive strategic plans.'; err.hidden = false; return;
        }
        p.revisions = p.revisions || [];
        p.revisions.unshift({ version: p.version, time: formatStamp(), actor: currentUser, status: p.status, note: 'Archived prior state before update: ' + note });
        const num = parseFloat(p.version.replace('v', '')) || 1;
        p.version = 'v' + (num + 0.1).toFixed(1);
        Object.assign(p, { title, period, leader, status, lastReviewed: TODAY_ISO });
        logAudit('Revised Plan', p.id, 'Updated ' + p.id + ' to ' + p.version + ' [' + status + ']: ' + note);
        showBanner('Saved revision ' + p.version + ' for ' + p.id + '.');
        closeModal('edit-plan-modal');
        refreshAll();
      });

      function openMissionModal() {
        document.getElementById('mv-error').hidden = true;
        const cur = MISSION_HISTORY[0];
        document.getElementById('mv-mission').value = cur.mission;
        document.getElementById('mv-vision').value = cur.vision;
        document.getElementById('mv-values').value = cur.values;
        document.getElementById('mv-direction').value = cur.direction;
        document.getElementById('mv-communities').value = cur.communities;
        document.getElementById('mv-impact').value = cur.impactAreas;
        document.getElementById('mv-reason').value = '';
        openModal('mission-modal', 'mv-modal-title');
      }
      document.getElementById('open-mission-btn').addEventListener('click', openMissionModal);
      document.getElementById('open-mission-btn-2').addEventListener('click', openMissionModal);
      document.getElementById('mission-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('mv-error');
        const mission = document.getElementById('mv-mission').value.trim();
        const vision = document.getElementById('mv-vision').value.trim();
        const values = document.getElementById('mv-values').value.trim();
        const direction = document.getElementById('mv-direction').value.trim();
        const communities = document.getElementById('mv-communities').value.trim();
        const impactAreas = document.getElementById('mv-impact').value.trim();
        const reason = document.getElementById('mv-reason').value.trim();
        if (!mission || !vision || !values || !direction || !communities || !impactAreas || !reason) {
          err.textContent = 'All charter fields and revision rationale are required.'; err.hidden = false; return;
        }
        const nextVer = MISSION_HISTORY[0].version + 1;
        MISSION_HISTORY.unshift({ version: nextVer, time: formatStamp(), actor: currentUser, reason, mission, vision, values, direction, communities, impactAreas });
        logAudit('Updated Mission & Vision', 'CHARTER-v' + nextVer, 'Saved Mission & Vision v' + nextVer + ': ' + reason);
        showBanner('Saved Mission & Vision v' + nextVer + ' (previous versions preserved).');
        closeModal('mission-modal');
        refreshAll();
      });

      function openGoalModal(g, prePlanId) {
        document.getElementById('gf-error').hidden = true;
        document.getElementById('goal-form').reset();
        populatePlanSelect('gf-plan', g ? g.planId : prePlanId);
        if (g) {
          document.getElementById('gm-title').textContent = 'Edit Strategic Goal (' + g.id + ')';
          document.getElementById('gf-id').value = g.id;
          document.getElementById('gf-title').value = g.title;
          document.getElementById('gf-desc').value = g.desc;
          document.getElementById('gf-priority').value = g.priority;
          document.getElementById('gf-dept').value = g.dept;
          document.getElementById('gf-owner').value = g.owner;
          document.getElementById('gf-start').value = g.startDate;
          document.getElementById('gf-end').value = g.targetDate;
          document.getElementById('gf-progress').value = g.progress;
          document.getElementById('gf-status').value = g.status;
          document.getElementById('gf-criteria').value = g.criteria;
          document.getElementById('gf-completion-auth').checked = !!g.completionAuthorised;
        } else {
          document.getElementById('gm-title').textContent = 'Create Strategic Goal';
          document.getElementById('gf-id').value = '';
          document.getElementById('gf-start').value = TODAY_ISO;
          document.getElementById('gf-end').value = daysOffsetISO(180);
          document.getElementById('gf-progress').value = 0;
        }
        openModal('goal-modal', 'gm-title');
      }
      document.getElementById('open-create-goal-btn').addEventListener('click', () => openGoalModal(null));
      document.getElementById('goal-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('gf-error');
        const id = document.getElementById('gf-id').value;
        const planId = document.getElementById('gf-plan').value;
        const title = document.getElementById('gf-title').value.trim();
        const desc = document.getElementById('gf-desc').value.trim();
        const priority = document.getElementById('gf-priority').value;
        const dept = document.getElementById('gf-dept').value.trim();
        const owner = document.getElementById('gf-owner').value.trim();
        const startDate = document.getElementById('gf-start').value;
        const targetDate = document.getElementById('gf-end').value;
        const progress = Number(document.getElementById('gf-progress').value);
        const status = document.getElementById('gf-status').value;
        const criteria = document.getElementById('gf-criteria').value.trim();
        const completionAuthorised = document.getElementById('gf-completion-auth').checked;
        if (!getPlan(planId) || !title || !desc || !dept || !owner || !isValidISODate(startDate) || !isValidISODate(targetDate) || targetDate < startDate || !Number.isFinite(progress) || progress < 0 || progress > 100 || !criteria) {
          err.textContent = 'Provide valid plan, dates (Target >= Start), and progress between 0 and 100.'; err.hidden = false; return;
        }
        if (status === 'Achieved' && (!completionAuthorised || progress < 100 || currentRole !== 'Executive Director')) {
          err.textContent = 'Marking a goal Achieved requires 100% progress, Authorised Completion Review checked, and Executive Director role.'; err.hidden = false; return;
        }
        if (status === 'Not Started' && progress > 0) {
          err.textContent = 'A goal marked Not Started must have 0% progress.'; err.hidden = false; return;
        }
        if (id) {
          const ex = getGoal(id);
          if (!ex) {
            err.textContent = 'Selected strategic goal no longer exists.'; err.hidden = false; return;
          }
          Object.assign(ex, { planId, title, desc, priority, dept, owner, startDate, targetDate, progress, status, criteria, completionAuthorised });
          logAudit('Updated Goal', id, 'Updated ' + id + ' [' + status + ' · ' + progress + '%].');
          showBanner('Updated goal ' + id + '.');
        } else {
          const ng = { id: 'GOL-' + (nextGoalSeq++), planId, title, desc, priority, dept, owner, startDate, targetDate, progress, status, criteria, completionAuthorised };
          GOALS.unshift(ng);
          logAudit('Created Goal', ng.id, 'Created strategic goal ' + ng.title + ' under ' + planId + '.');
          showBanner('Created goal ' + ng.id + '.');
        }
        closeModal('goal-modal');
        refreshAll();
      });

      function openCreateInitiativeModal() {
        document.getElementById('if-error').hidden = true;
        document.getElementById('initiative-form').reset();
        populateGoalSelect('if-goal');
        const dep = document.getElementById('if-dep');
        clearEl(dep);
        dep.appendChild(el('option', '', 'None'));
        INITIATIVES.forEach(i => { const o = el('option', '', i.id + ' — ' + i.name); o.value = i.id; dep.appendChild(o); });
        openModal('initiative-modal', 'im-title');
      }
      document.getElementById('open-create-initiative-btn').addEventListener('click', openCreateInitiativeModal);
      document.getElementById('initiative-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('if-error');
        const goalId = document.getElementById('if-goal').value;
        const name = document.getElementById('if-name').value.trim();
        const desc = document.getElementById('if-desc').value.trim();
        const team = document.getElementById('if-team').value.trim();
        const owner = document.getElementById('if-owner').value.trim();
        const timeline = document.getElementById('if-timeline').value.trim();
        const dependencyId = document.getElementById('if-dep').value;
        const resources = document.getElementById('if-res').value.trim();
        const risks = document.getElementById('if-risks').value.trim();
        if (!getGoal(goalId) || !name || !desc || !team || !owner || !timeline || !resources || !risks) {
          err.textContent = 'All required initiative fields and a valid strategic goal are required.'; err.hidden = false; return;
        }
        const newId = 'INI-' + nextInitSeq;
        if (dependencyId && (!INITIATIVES.some(i => i.id === dependencyId) || hasCircularInitiativeDependency(newId, dependencyId))) {
          err.textContent = 'Selected dependency is invalid or would create a circular dependency.'; err.hidden = false; return;
        }
        nextInitSeq++;
        const ni = { id: newId, goalId, name, desc, team, owner, timeline, milestones: [], resources, dependencyId, risks, progress: 0, status: 'In Progress' };
        INITIATIVES.unshift(ni);
        recalcGoalProgress(goalId);
        logAudit('Created Initiative', ni.id, 'Created initiative ' + name + ' linked to ' + goalId + '.');
        showBanner('Created initiative ' + ni.id + '.');
        closeModal('initiative-modal');
        refreshAll();
      });

      function openMilestoneModal(i) {
        document.getElementById('msf-error').hidden = true;
        document.getElementById('milestone-form').reset();
        document.getElementById('msf-init-id').value = i.id;
        document.getElementById('msf-summary').textContent = i.id + ' · ' + i.name;
        document.getElementById('msf-date').value = daysOffsetISO(14);
        document.getElementById('msf-progress').value = i.progress;
        openModal('milestone-modal', 'ms-title');
      }
      document.getElementById('milestone-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('msf-error');
        const i = INITIATIVES.find(x => x.id === document.getElementById('msf-init-id').value);
        const title = document.getElementById('msf-name').value.trim();
        const date = document.getElementById('msf-date').value;
        const progress = Number(document.getElementById('msf-progress').value);
        if (!i || !title || !isValidISODate(date) || !Number.isFinite(progress) || progress < 0 || progress > 100) {
          err.textContent = 'Provide milestone title, valid calendar date, and progress 0–100.'; err.hidden = false; return;
        }
        i.milestones.push({ title, date, done: progress === 100 });
        i.progress = progress;
        if (progress === 100) i.status = 'Completed';
        else if (progress > 0 && (i.status === 'Not Started' || i.status === 'Completed')) i.status = 'In Progress';
        recalcGoalProgress(i.goalId);
        logAudit('Added Milestone', i.id, 'Added milestone "' + title + '" (' + date + ').');
        showBanner('Added milestone to ' + i.id + '.');
        closeModal('milestone-modal');
        refreshAll();
      });

      function openSwotModal(s, defaultQuad, prePlanId) {
        document.getElementById('swf-error').hidden = true;
        document.getElementById('swot-form').reset();
        populatePlanSelect('swf-plan', s ? s.planId : prePlanId);
        if (s) {
          document.getElementById('sw-title').textContent = 'Edit / Review SWOT (' + s.id + ')';
          document.getElementById('swf-id').value = s.id;
          document.getElementById('swf-quadrant').value = s.quadrant;
          document.getElementById('swf-category').value = s.category;
          document.getElementById('swf-desc').value = s.desc;
          document.getElementById('swf-priority').value = s.priority;
          document.getElementById('swf-reviewer').value = s.reviewer;
          document.getElementById('swf-status').value = s.status;
        } else {
          document.getElementById('sw-title').textContent = 'Add SWOT Entry';
          document.getElementById('swf-id').value = '';
          if (defaultQuad) document.getElementById('swf-quadrant').value = defaultQuad;
          document.getElementById('swf-reviewer').value = currentUser;
        }
        openModal('swot-modal', 'sw-title');
      }
      document.getElementById('open-add-swot-btn').addEventListener('click', () => openSwotModal(null));
      document.getElementById('swot-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('swf-error');
        const id = document.getElementById('swf-id').value;
        const planId = document.getElementById('swf-plan').value;
        const quadrant = document.getElementById('swf-quadrant').value;
        const category = document.getElementById('swf-category').value.trim();
        const desc = document.getElementById('swf-desc').value.trim();
        const priority = document.getElementById('swf-priority').value;
        const reviewer = document.getElementById('swf-reviewer').value.trim();
        const status = document.getElementById('swf-status').value;
        if (!getPlan(planId) || !category || !desc || !reviewer) { err.textContent = 'Select a valid plan and complete all SWOT fields.'; err.hidden = false; return; }
        if (id) {
          const ex = SWOT_ENTRIES.find(x => x.id === id);
          if (!ex) { err.textContent = 'Selected SWOT entry no longer exists.'; err.hidden = false; return; }
          ex.history.unshift('Reviewed ' + formatStamp() + ' by ' + currentUser + ' → ' + status);
          Object.assign(ex, { planId, quadrant, category, desc, priority, reviewer, status });
          logAudit('Updated SWOT', id, 'Updated SWOT entry ' + id + ' [' + status + '].');
          showBanner('Updated SWOT entry ' + id + '.');
        } else {
          const ns = { id: 'SW-' + (nextSwotSeq++), planId, quadrant, category, desc, priority, reviewer, dateAdded: TODAY_ISO, status, archived: false, history: ['Created ' + formatStamp() + ' by ' + currentUser] };
          SWOT_ENTRIES.unshift(ns);
          logAudit('Added SWOT', ns.id, 'Added ' + quadrant + ' SWOT entry.');
          showBanner('Added SWOT entry ' + ns.id + '.');
        }
        closeModal('swot-modal');
        refreshAll();
      });

      function openCreateIndicatorModal() {
        document.getElementById('inf-error').hidden = true;
        document.getElementById('indicator-form').reset();
        populateGoalSelect('inf-goal');
        openModal('indicator-modal', 'in-title');
      }
      document.getElementById('open-create-indicator-btn').addEventListener('click', openCreateIndicatorModal);
      document.getElementById('indicator-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('inf-error');
        const goalId = document.getElementById('inf-goal').value;
        const name = document.getElementById('inf-name').value.trim();
        const baseline = Number(document.getElementById('inf-base').value);
        const target = Number(document.getElementById('inf-target').value);
        const unit = document.getElementById('inf-unit').value.trim();
        const frequency = document.getElementById('inf-freq').value;
        const owner = document.getElementById('inf-owner').value.trim();
        if (!getGoal(goalId) || !name || !Number.isFinite(baseline) || !Number.isFinite(target) || target === baseline || !unit || !owner) {
          err.textContent = 'Provide valid goal, name, distinct baseline & target, unit, and owner.'; err.hidden = false; return;
        }
        const ni = { id: 'IND-' + (nextIndSeq++), goalId, name, baseline, target, unit, frequency, owner, lastUpdated: TODAY_ISO, history: [{ date: TODAY_ISO, value: baseline, note: 'Initial baseline' }] };
        INDICATORS.unshift(ni);
        logAudit('Created Indicator', ni.id, 'Created strategic indicator ' + name + '.');
        showBanner('Created indicator ' + ni.id + '.');
        closeModal('indicator-modal');
        refreshAll();
      });

      document.getElementById('open-update-indicator-btn').addEventListener('click', () => {
        document.getElementById('iuf-error').hidden = true;
        document.getElementById('indicator-update-form').reset();
        const sel = document.getElementById('iuf-id');
        clearEl(sel);
        INDICATORS.forEach(ind => { const o = el('option', '', ind.id + ' — ' + ind.name + ' (' + ind.unit + ')'); o.value = ind.id; sel.appendChild(o); });
        document.getElementById('iuf-date').value = TODAY_ISO;
        openModal('indicator-update-modal', 'iu-title');
      });
      document.getElementById('indicator-update-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('iuf-error');
        const ind = INDICATORS.find(x => x.id === document.getElementById('iuf-id').value);
        const val = Number(document.getElementById('iuf-val').value);
        const date = document.getElementById('iuf-date').value;
        const note = document.getElementById('iuf-note').value.trim();
        if (!ind || !Number.isFinite(val) || !isValidISODate(date) || !note) {
          err.textContent = 'Provide valid indicator, numeric measurement, calendar date, and note.'; err.hidden = false; return;
        }
        ind.history.push({ date, value: val, note });
        ind.lastUpdated = date;
        logAudit('Updated Indicator', ind.id, 'Recorded measurement ' + val + ' ' + ind.unit + ' (' + date + ').');
        showBanner('Appended measurement to ' + ind.id + '.');
        closeModal('indicator-update-modal');
        refreshAll();
      });

      function openResourceModal(prePlanId) {
        document.getElementById('rf-error').hidden = true;
        document.getElementById('resource-form').reset();
        populatePlanSelect('rf-plan', prePlanId);
        openModal('resource-modal', 'rm-title');
      }
      document.getElementById('open-resource-btn').addEventListener('click', () => openResourceModal());
      document.getElementById('resource-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('rf-error');
        const planId = document.getElementById('rf-plan').value;
        const dept = document.getElementById('rf-dept').value.trim();
        const estimated = Number(document.getElementById('rf-est').value);
        const approved = Number(document.getElementById('rf-app').value);
        const allocated = Number(document.getElementById('rf-alloc').value);
        const spent = Number(document.getElementById('rf-spent').value);
        const priority = document.getElementById('rf-priority').value.trim();
        if (!getPlan(planId) || !dept || !priority || !Number.isFinite(estimated) || !Number.isFinite(approved) || !Number.isFinite(allocated) || !Number.isFinite(spent) || estimated <= 0 || approved < 0 || allocated < 0 || spent < 0 || allocated > approved || spent > allocated) {
          err.textContent = 'Select a valid plan and enter finite figures (Allocated <= Approved and Spent <= Allocated).'; err.hidden = false; return;
        }
        const nr = { id: 'RES-' + (nextResSeq++), planId, dept, estimated, approved, allocated, spent, priority };
        RESOURCES.push(nr);
        logAudit('Planned Resources', nr.id, 'Added resource requirement for ' + dept + ' under ' + planId + ' (Est ' + estimated + 'L).');
        showBanner('Saved resource plan for ' + dept + '.');
        closeModal('resource-modal');
        refreshAll();
      });

      document.getElementById('open-schedule-review-btn').addEventListener('click', () => {
        document.getElementById('srf-error').hidden = true;
        document.getElementById('schedule-review-form').reset();
        populatePlanSelect('srf-plan');
        document.getElementById('srf-date').value = daysOffsetISO(14);
        openModal('schedule-review-modal', 'sr-title');
      });
      document.getElementById('schedule-review-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('srf-error');
        const planId = document.getElementById('srf-plan').value;
        const date = document.getElementById('srf-date').value;
        const participants = document.getElementById('srf-participants').value.trim();
        const focus = document.getElementById('srf-focus').value.trim();
        if (!getPlan(planId) || !isValidISODate(date) || date < TODAY_ISO || !participants || !focus) {
          err.textContent = date && isValidISODate(date) && date < TODAY_ISO ? 'Review date cannot be in the past.' : 'Provide valid plan, future/today calendar date, participants, and focus.'; err.hidden = false; return;
        }
        const nr = { id: 'REV-' + (nextRevSeq++), planId, date, status: 'Scheduled', participants, assessment: focus, challenges: 'TBD', recommendations: 'TBD', decisions: 'Scheduled session.', nextDate: date };
        REVIEWS.unshift(nr);
        logAudit('Scheduled Review', nr.id, 'Scheduled strategic review for ' + planId + ' on ' + date + '.');
        showBanner('Scheduled review ' + nr.id + '.');
        closeModal('schedule-review-modal');
        refreshAll();
      });

      function openSubmitReviewModal(prePlanId) {
        document.getElementById('subrf-error').hidden = true;
        document.getElementById('submit-review-form').reset();
        populatePlanSelect('subrf-plan', prePlanId);
        document.getElementById('subrf-next').value = daysOffsetISO(90);
        openModal('submit-review-modal', 'subr-title');
      }
      document.getElementById('open-submit-review-btn').addEventListener('click', () => openSubmitReviewModal());
      document.getElementById('submit-review-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('subrf-error');
        const planId = document.getElementById('subrf-plan').value;
        const nextDate = document.getElementById('subrf-next').value;
        const participants = document.getElementById('subrf-participants').value.trim();
        const assessment = document.getElementById('subrf-assessment').value.trim();
        const challenges = document.getElementById('subrf-challenges').value.trim();
        const recommendations = document.getElementById('subrf-recs').value.trim();
        const decisions = document.getElementById('subrf-decisions').value.trim();
        if (!getPlan(planId) || !isValidISODate(nextDate) || nextDate < TODAY_ISO || !participants || !assessment || !challenges || !recommendations || !decisions) {
          err.textContent = 'Complete all fields and ensure Next Review Date is today or later.'; err.hidden = false; return;
        }
        const nr = { id: 'REV-' + (nextRevSeq++), planId, date: TODAY_ISO, status: 'Completed', participants, assessment, challenges, recommendations, decisions, nextDate };
        REVIEWS.unshift(nr);
        const p = getPlan(planId);
        if (p) p.lastReviewed = TODAY_ISO;
        logAudit('Submitted Review', nr.id, 'Recorded strategic review for ' + planId + ': ' + decisions);
        showBanner('Recorded strategic review ' + nr.id + '.');
        closeModal('submit-review-modal');
        refreshAll();
      });

      function openCorrectiveModal() {
        document.getElementById('caf-error').hidden = true;
        document.getElementById('corrective-form').reset();
        const sel = document.getElementById('caf-link');
        clearEl(sel);
        REVIEWS.forEach(r => { const o = el('option', '', r.id + ' (Review · ' + r.planId + ')'); o.value = r.id; sel.appendChild(o); });
        GOALS.forEach(g => { const o = el('option', '', g.id + ' (Goal · ' + g.title.slice(0, 24) + ')'); o.value = g.id; sel.appendChild(o); });
        document.getElementById('caf-due').value = daysOffsetISO(14);
        openModal('corrective-action-modal', 'ca-title');
      }
      document.getElementById('open-corrective-btn').addEventListener('click', openCorrectiveModal);
      document.getElementById('corrective-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('caf-error');
        const linkId = document.getElementById('caf-link').value;
        const action = document.getElementById('caf-action').value.trim();
        const owner = document.getElementById('caf-owner').value.trim();
        const dueDate = document.getElementById('caf-due').value;
        const validLink = REVIEWS.some(r => r.id === linkId) || GOALS.some(g => g.id === linkId);
        if (!validLink || !action || !owner || !isValidISODate(dueDate)) {
          err.textContent = 'Link to a valid review or goal and provide action, owner, and valid due date.'; err.hidden = false; return;
        }
        const nca = { id: 'CA-' + (nextCaSeq++), linkId, action, owner, dueDate, status: 'Open' };
        CORRECTIVE_ACTIONS.unshift(nca);
        logAudit('Created Corrective Action', nca.id, 'Linked to ' + linkId + ': ' + action);
        showBanner('Created corrective action ' + nca.id + '.');
        closeModal('corrective-action-modal');
        refreshAll();
      });

      function renderComparePlans() {
        const aId = document.getElementById('cmp-plan-a').value;
        const bId = document.getElementById('cmp-plan-b').value;
        const body = document.getElementById('cmp-body');
        clearEl(body);
        [getPlan(aId), getPlan(bId)].forEach(p => {
          if (!p) return;
          const card = el('div', 'p-4 rounded-xl bg-light-surface-container-low border border-light-outline-variant space-y-1.5 text-body-sm');
          card.appendChild(el('div', 'font-mono text-label-sm text-light-primary', p.id + ' · ' + p.version));
          card.appendChild(el('h4', 'font-label text-label-lg text-light-on-surface', p.title));
          card.appendChild(el('div', '', 'Period: ' + p.period + ' · Status: ' + p.status));
          card.appendChild(el('div', '', 'Leader: ' + p.leader));
          card.appendChild(el('div', '', 'Goals: ' + GOALS.filter(g => g.planId === p.id).length + ' · Progress: ' + getPlanProgress(p.id) + '%'));
          card.appendChild(el('p', 'text-light-on-surface-variant', p.summary));
          body.appendChild(card);
        });
      }
      document.getElementById('open-compare-btn').addEventListener('click', () => {
        populatePlanSelect('cmp-plan-a', PLANS[0] ? PLANS[0].id : null);
        populatePlanSelect('cmp-plan-b', PLANS[1] ? PLANS[1].id : null);
        renderComparePlans();
        openModal('compare-plans-modal', 'cmp-title');
      });
      document.getElementById('cmp-plan-a').addEventListener('change', renderComparePlans);
      document.getElementById('cmp-plan-b').addEventListener('change', renderComparePlans);

      document.getElementById('open-full-history-btn').addEventListener('click', () => {
        const body = document.getElementById('hist-body');
        clearEl(body);
        AUDIT_LOG.forEach(a => {
          const row = el('div', 'p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-body-sm');
          row.appendChild(el('div', 'font-mono text-label-sm text-light-primary', a.time + ' · ' + a.actor + ' · ' + a.action + ' (' + a.record + ')'));
          row.appendChild(el('div', '', a.detail));
          body.appendChild(row);
        });
        openModal('history-modal', 'hist-title');
      });

      // --- Refresh & Wiring ---
      function refreshAll() {
        renderKPIs();
        renderPlansDirectory();
        renderMissionVision();
        renderGoals();
        renderInitiatives();
        renderSwot();
        renderIndicators();
        renderResourcesAndOD();
        renderReviewsAndCorrective();
        renderCalendar();
        renderAnalytics();
        renderRemindersAndAudit();
        const ws = document.getElementById('plan-workspace-modal');
        if (ws && !ws.hidden && state.activePlanId) {
          renderPlanWorkspaceContent(state.activePlanId, state.activeWsTab, false);
        }
      }

      document.getElementById('header-search-input').addEventListener('input', e => { state.planSearch = e.target.value; document.getElementById('plan-search').value = state.planSearch; renderPlansDirectory(); });
      document.getElementById('plan-search').addEventListener('input', e => { state.planSearch = e.target.value; document.getElementById('header-search-input').value = state.planSearch; renderPlansDirectory(); });
      document.getElementById('plan-status-filter').addEventListener('change', e => { state.planStatus = e.target.value; renderPlansDirectory(); });
      document.getElementById('plan-period-filter').addEventListener('change', e => { state.planPeriod = e.target.value; renderPlansDirectory(); });
      document.getElementById('plan-sort').addEventListener('change', e => { state.planSort = e.target.value; renderPlansDirectory(); });
      document.getElementById('reset-plan-filters-btn').addEventListener('click', () => {
        state.planSearch = ''; state.planStatus = 'all'; state.planPeriod = 'all'; state.planSort = 'reviewed-desc';
        document.getElementById('plan-search').value = '';
        document.getElementById('header-search-input').value = '';
        document.getElementById('plan-status-filter').value = 'all';
        document.getElementById('plan-period-filter').value = 'all';
        document.getElementById('plan-sort').value = 'reviewed-desc';
        renderPlansDirectory();
      });

      document.getElementById('toggle-mv-history-btn').addEventListener('click', e => {
        const panel = document.getElementById('mv-history-panel');
        panel.hidden = !panel.hidden;
        e.currentTarget.setAttribute('aria-expanded', String(!panel.hidden));
      });
      document.getElementById('goal-plan-filter').addEventListener('change', e => { state.goalPlan = e.target.value; renderGoals(); });
      document.getElementById('goal-status-filter').addEventListener('change', e => { state.goalStatus = e.target.value; renderGoals(); });
      document.getElementById('swot-show-archived').addEventListener('change', renderSwot);
      document.getElementById('analytics-plan-filter').addEventListener('change', e => { state.analyticsPlan = e.target.value; renderAnalytics(); });

      document.querySelectorAll('.cal-view-btn').forEach(b => b.addEventListener('click', () => { state.calView = b.getAttribute('data-cal-view'); renderCalendar(); }));
      document.getElementById('cal-prev-btn').addEventListener('click', () => {
        const d = new Date(state.calDate);
        if (state.calView === 'week') d.setDate(d.getDate() - 7); else d.setMonth(d.getMonth() - 1);
        state.calDate = d; renderCalendar();
      });
      document.getElementById('cal-next-btn').addEventListener('click', () => {
        const d = new Date(state.calDate);
        if (state.calView === 'week') d.setDate(d.getDate() + 7); else d.setMonth(d.getMonth() + 1);
        state.calDate = d; renderCalendar();
      });

      document.getElementById('demo-role-select').addEventListener('change', e => {
        currentRole = e.target.value;
        document.getElementById('sidebar-role-label').textContent = currentRole + ' · Demo';
        document.getElementById('hero-role-pill').textContent = 'Role: ' + currentRole;
        showBanner('Switched demo role to ' + currentRole + '.');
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
      function closeAllDropdowns() { notifDrop.hidden = true; accDrop.hidden = true; notifBtn.setAttribute('aria-expanded', 'false'); accBtn.setAttribute('aria-expanded', 'false'); }
      notifBtn.addEventListener('click', e => { e.stopPropagation(); const n = notifDrop.hidden; closeAllDropdowns(); notifDrop.hidden = !n; notifBtn.setAttribute('aria-expanded', String(n)); });
      accBtn.addEventListener('click', e => { e.stopPropagation(); const n = accDrop.hidden; closeAllDropdowns(); accDrop.hidden = !n; accBtn.setAttribute('aria-expanded', String(n)); });
      document.addEventListener('click', e => {
        if (!notifDrop.hidden && !notifDrop.contains(e.target) && e.target !== notifBtn) closeAllDropdowns();
        if (!accDrop.hidden && !accDrop.contains(e.target) && e.target !== accBtn) closeAllDropdowns();
      });

      refreshAll();
    })();