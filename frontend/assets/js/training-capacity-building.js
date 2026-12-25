    (() => {
      const CURRENT_USER = 'Rohan Mehta (Admin)';
      const now = new Date();
      function daysOffsetISO(d) {
        const dt = new Date(now);
        dt.setDate(dt.getDate() + d);
        return dt.toISOString().slice(0, 10);
      }
      function formatStamp() {
        const d = new Date();
        return d.toISOString().slice(0, 10) + ' ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
      }
      function isValidISODate(s) {
        return typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(new Date(s + 'T00:00:00').getTime());
      }
      const TODAY_ISO = daysOffsetISO(0);
      document.getElementById('last-updated-label').textContent = 'Demo Session · ' + formatStamp();

      // --- Seed Data (Sample / Demo) ---
      let nextTrainerSeq = 4;
      const TRAINERS = [
        { id: 'TRN-01', name: 'Ananya Deshmukh', spec: 'Child Safeguarding & Community Ethics', contact: 'ananya.d@vidyasetu.demo', avail: 'Mon–Thu Mornings', status: 'Active' },
        { id: 'TRN-02', name: 'Vikram Kulkarni', spec: 'Programme M&E & Data Quality', contact: 'vikram.k@vidyasetu.demo', avail: 'Tue, Thu & Fri', status: 'Active' },
        { id: 'TRN-03', name: 'Meera Nair', spec: 'Field Health, First Aid & Volunteer Safety', contact: 'meera.n@vidyasetu.demo', avail: 'Wed & Sat', status: 'Active' }
      ];

      const PARTICIPANTS = [
        { id: 'MEM-101', name: 'Priya Sharma', role: 'Staff', dept: 'Disaster Relief' },
        { id: 'MEM-102', name: 'Arjun Verma', role: 'Staff', dept: 'Monitoring & Evaluation' },
        { id: 'VOL-201', name: 'Kavita Iyer', role: 'Volunteer', dept: 'Youth Learning' },
        { id: 'VOL-202', name: 'Siddharth Rao', role: 'Volunteer', dept: 'Community Health' },
        { id: 'MBR-301', name: 'Neha Joshi', role: 'Member', dept: 'Finance & Compliance' },
        { id: 'MEM-103', name: 'Deepak Nair', role: 'Staff', dept: 'Community Health' }
      ];

      let nextProgSeq = 105;
      const PROGRAMMES = [
        {
          id: 'TRG-101',
          title: 'Child Safeguarding & Field Ethics Practicum',
          category: 'Safeguarding & Ethics',
          description: 'Mandatory safeguarding protocols, incident escalation pathways, and ethical beneficiary engagement for field teams and volunteers.',
          objectives: 'Equip 100% of active field staff and youth mentors to identify, document, and escalate safeguarding concerns safely.',
          outcomes: 'Zero unrecorded safeguarding escalations; consistent two-adult supervision compliance.',
          materials: 'Safeguarding Field Handbook v3.2, Case Scenario Workbook, Escalation Quick-Card.',
          trainerId: 'TRN-01',
          format: 'In-person',
          startDate: daysOffsetISO(-18),
          endDate: daysOffsetISO(-3),
          hours: 12,
          capacity: 20,
          location: 'Pune Learning Centre — Room B',
          status: 'Completed',
          reopenedBy: '',
          sessions: [
            { id: 'SES-101A', module: 'Module 1: Core Policy', title: 'Safeguarding Principles & Duty of Care', topics: 'Policy scope, consent, child protection boundaries', date: daysOffsetISO(-18), time: '09:30–13:30 (4h)', trainerId: 'TRN-01', status: 'Completed' },
            { id: 'SES-101B', module: 'Module 2: Escalation', title: 'Reporting & Emergency Response Drill', topics: 'Confidential intake, immediate safety measures', date: daysOffsetISO(-10), time: '09:30–13:30 (4h)', trainerId: 'TRN-01', status: 'Completed' },
            { id: 'SES-101C', module: 'Module 3: Practicum', title: 'Case Simulation & Assessment', topics: 'Role-play scenarios and post-test evaluation', date: daysOffsetISO(-3), time: '09:30–13:30 (4h)', trainerId: 'TRN-01', status: 'Completed' }
          ],
          history: [
            { time: daysOffsetISO(-3) + ' 16:00', actor: 'Ananya Deshmukh', text: 'Marked programme Completed after final practicum session.' },
            { time: daysOffsetISO(-18) + ' 09:00', actor: CURRENT_USER, text: 'Programme launched with 4 enrolled participants.' }
          ]
        },
        {
          id: 'TRG-102',
          title: 'Outcome Measurement & KoboToolbox Data Quality',
          category: 'Programme M&E',
          description: 'Hands-on training on indicator tracking, beneficiary sampling, and clean digital data collection.',
          objectives: 'Standardise quarterly outcome verification and eliminate duplicate household entries.',
          outcomes: 'Participants configure validated digital forms and reconcile baseline vs endline metrics.',
          materials: 'M&E Indicator Guide, Sample Survey Schema, Data Cleaning Checklist.',
          trainerId: 'TRN-02',
          format: 'Hybrid',
          startDate: daysOffsetISO(-4),
          endDate: daysOffsetISO(10),
          hours: 10,
          capacity: 18,
          location: 'Hybrid · HQ Conference Room & Zoom',
          status: 'Ongoing',
          reopenedBy: '',
          sessions: [
            { id: 'SES-102A', module: 'Module 1: Frameworks', title: 'Logframes & Outcome Indicators', topics: 'Outputs vs outcomes, disaggregation rules', date: daysOffsetISO(-4), time: '10:00–13:30 (3.5h)', trainerId: 'TRN-02', status: 'Completed' },
            { id: 'SES-102B', module: 'Module 2: Digital Forms', title: 'Mobile Data Validation & Sync', topics: 'Skip logic, offline caching, audit checks', date: daysOffsetISO(2), time: '10:00–13:30 (3.5h)', trainerId: 'TRN-02', status: 'Scheduled' },
            { id: 'SES-102C', module: 'Module 3: Reporting', title: 'Quarterly Analysis Workshop', topics: 'Variance explanation and donor reporting', date: daysOffsetISO(10), time: '10:00–13:00 (3h)', trainerId: 'TRN-02', status: 'Scheduled' }
          ],
          history: [
            { time: daysOffsetISO(-4) + ' 14:00', actor: 'Vikram Kulkarni', text: 'Completed Session 1 with 100% attendance.' }
          ]
        },
        {
          id: 'TRG-103',
          title: 'Community First Aid & Heat-Stress Response',
          category: 'Field Health & Safety',
          description: 'Practical emergency response, hydration protocols, and field travel safety for outreach staff and volunteers.',
          objectives: 'Prepare mobile clinic teams and plantation volunteers for summer field operations.',
          outcomes: 'Participants demonstrate primary triage and heat-exhaustion stabilisation.',
          materials: 'First Aid Field Kit Manual, Emergency Contact Card.',
          trainerId: 'TRN-03',
          format: 'In-person',
          startDate: daysOffsetISO(5),
          endDate: daysOffsetISO(12),
          hours: 6,
          capacity: 16,
          location: 'Zone B Community Clinic',
          status: 'Upcoming',
          reopenedBy: '',
          sessions: [
            { id: 'SES-103A', module: 'Module 1: Field Triage', title: 'Heat Stress & Basic First Aid', topics: 'Dehydration response, safe transport', date: daysOffsetISO(5), time: '08:30–11:30 (3h)', trainerId: 'TRN-03', status: 'Scheduled' },
            { id: 'SES-103B', module: 'Module 2: Travel Safety', title: 'Evening Outreach & Road Protocols', topics: 'Buddy system, incident logging', date: daysOffsetISO(12), time: '08:30–11:30 (3h)', trainerId: 'TRN-03', status: 'Scheduled' }
          ],
          history: [
            { time: daysOffsetISO(-2) + ' 11:00', actor: CURRENT_USER, text: 'Scheduled upcoming safety cohort.' }
          ]
        },
        {
          id: 'TRG-104',
          title: 'FCRA & Grant Audit Readiness Workshop',
          category: 'Finance & Compliance',
          description: 'Voucher verification, fund utilisation tracking, and statutory filing timelines for finance and programme leads.',
          objectives: 'Reduce monthly reconciliation exceptions and standardise digital receipt archiving.',
          outcomes: 'Participants complete sample grant audit packs with zero missing vouchers.',
          materials: 'Grant Compliance Playbook, Audit Trail Template.',
          trainerId: 'TRN-02',
          format: 'Online',
          startDate: daysOffsetISO(18),
          endDate: daysOffsetISO(24),
          hours: 6,
          capacity: 25,
          location: 'Online · NGO Connect Webinar Room',
          status: 'Draft',
          reopenedBy: '',
          sessions: [
            { id: 'SES-104A', module: 'Module 1: Documentation', title: 'Restricted Grant Voucher Standards', topics: 'Receipt retention, donor earmarking', date: daysOffsetISO(18), time: '14:00–17:00 (3h)', trainerId: 'TRN-02', status: 'Scheduled' }
          ],
          history: [
            { time: daysOffsetISO(-1) + ' 15:20', actor: CURRENT_USER, text: 'Drafted programme outline awaiting final participant list.' }
          ]
        }
      ];

      // Enrolments: one per (progId, participantId)
      const ENROLMENTS = [
        { progId: 'TRG-101', participantId: 'MEM-101', regStatus: 'Completed', completionDate: daysOffsetISO(-3) },
        { progId: 'TRG-101', participantId: 'VOL-201', regStatus: 'Completed', completionDate: daysOffsetISO(-3) },
        { progId: 'TRG-101', participantId: 'VOL-202', regStatus: 'Enrolled', completionDate: '' }, // missed 1 session / low score -> not completed
        { progId: 'TRG-102', participantId: 'MEM-102', regStatus: 'Enrolled', completionDate: '' },
        { progId: 'TRG-102', participantId: 'MEM-101', regStatus: 'Enrolled', completionDate: '' },
        { progId: 'TRG-102', participantId: 'MBR-301', regStatus: 'Enrolled', completionDate: '' },
        { progId: 'TRG-103', participantId: 'VOL-202', regStatus: 'Enrolled', completionDate: '' },
        { progId: 'TRG-103', participantId: 'MEM-103', regStatus: 'Enrolled', completionDate: '' }
      ];

      // Attendance: { progId, sessionId, participantId, status: 'Present'|'Absent'|'Excused' }
      const ATTENDANCE = [
        { progId: 'TRG-101', sessionId: 'SES-101A', participantId: 'MEM-101', status: 'Present' },
        { progId: 'TRG-101', sessionId: 'SES-101B', participantId: 'MEM-101', status: 'Present' },
        { progId: 'TRG-101', sessionId: 'SES-101C', participantId: 'MEM-101', status: 'Present' },
        { progId: 'TRG-101', sessionId: 'SES-101A', participantId: 'VOL-201', status: 'Present' },
        { progId: 'TRG-101', sessionId: 'SES-101B', participantId: 'VOL-201', status: 'Excused' },
        { progId: 'TRG-101', sessionId: 'SES-101C', participantId: 'VOL-201', status: 'Present' },
        { progId: 'TRG-101', sessionId: 'SES-101A', participantId: 'VOL-202', status: 'Present' },
        { progId: 'TRG-101', sessionId: 'SES-101B', participantId: 'VOL-202', status: 'Absent' },
        { progId: 'TRG-101', sessionId: 'SES-101C', participantId: 'VOL-202', status: 'Absent' },
        { progId: 'TRG-102', sessionId: 'SES-102A', participantId: 'MEM-102', status: 'Present' },
        { progId: 'TRG-102', sessionId: 'SES-102A', participantId: 'MEM-101', status: 'Present' },
        { progId: 'TRG-102', sessionId: 'SES-102A', participantId: 'MBR-301', status: 'Present' }
      ];
      const ATTENDANCE_HISTORY = [
        { progId: 'TRG-101', time: daysOffsetISO(-9) + ' 11:10', actor: 'Ananya Deshmukh', detail: 'SES-101B · Kavita Iyer updated Absent → Excused (Medical notice verified).' }
      ];

      // Assessments: historical revisions preserved { id, progId, participantId, preScore, postScore, feedback, recordedBy, recordedAt }
      let nextAssessSeq = 5;
      const ASSESSMENTS = [
        { id: 'ASR-01', progId: 'TRG-101', participantId: 'MEM-101', preScore: 62, postScore: 92, feedback: 'Clear escalation drills; ready to lead centre briefings.', recordedBy: 'Ananya Deshmukh', recordedAt: daysOffsetISO(-3) + ' 15:10' },
        { id: 'ASR-02', progId: 'TRG-101', participantId: 'VOL-201', preScore: 55, postScore: 84, feedback: 'Case simulations were practical for weekend sessions.', recordedBy: 'Ananya Deshmukh', recordedAt: daysOffsetISO(-3) + ' 15:25' },
        { id: 'ASR-03', progId: 'TRG-101', participantId: 'VOL-202', preScore: 48, postScore: 64, feedback: 'Needs follow-up session on reporting timelines.', recordedBy: 'Ananya Deshmukh', recordedAt: daysOffsetISO(-3) + ' 15:40' },
        { id: 'ASR-04', progId: 'TRG-102', participantId: 'MEM-102', preScore: 58, postScore: 78, feedback: 'Mid-course check completed.', recordedBy: 'Vikram Kulkarni', recordedAt: daysOffsetISO(-1) + ' 11:30' }
      ];

      let nextCertSeq = 903;
      const CERTIFICATES = [
        { progId: 'TRG-101', participantId: 'MEM-101', certId: 'CERT-DEMO-901', status: 'Prepared (Demo)', issueDate: daysOffsetISO(-2), history: [daysOffsetISO(-2) + ' · Prepared by ' + CURRENT_USER] },
        { progId: 'TRG-101', participantId: 'VOL-201', certId: '', status: 'Not Prepared', issueDate: '', history: [] }
      ];

      let nextGapSeq = 4;
      const SKILL_GAPS = [
        { id: 'GAP-01', category: 'Child Safeguarding & Escalation', teams: 'Youth Learning Volunteers', req: 5, curr: 3, gapDesc: 'New weekend mentors need hands-on escalation drill practice.', priority: 'Critical', recProgId: 'TRG-101', date: daysOffsetISO(-20), status: 'Actioned', history: [{ time: daysOffsetISO(-20) + ' 10:00', actor: CURRENT_USER, text: 'Identified gap (Req 5 / Curr 3) and linked TRG-101.' }] },
        { id: 'GAP-02', category: 'Digital M&E Data Validation', teams: 'Monitoring & Evaluation, Field Leads', req: 4, curr: 2, gapDesc: 'Inconsistent skip-logic checks causing duplicate household submissions.', priority: 'High', recProgId: 'TRG-102', date: daysOffsetISO(-7), status: 'Reviewed', history: [{ time: daysOffsetISO(-7) + ' 14:20', actor: CURRENT_USER, text: 'Reviewed gap (Req 4 / Curr 2) and linked TRG-102.' }] },
        { id: 'GAP-03', category: 'Field Heat-Stress & Triage', teams: 'Community Health, Agroecology', req: 4, curr: 2, gapDesc: 'Seasonal volunteers require refresher on heat-exhaustion first aid.', priority: 'High', recProgId: 'TRG-103', date: daysOffsetISO(-3), status: 'Pending Review', history: [{ time: daysOffsetISO(-3) + ' 09:45', actor: CURRENT_USER, text: 'Logged gap assessment (Req 4 / Curr 2).' }] }
      ];

      const ACTIVITY_LOG = [
        { time: formatStamp(), actor: CURRENT_USER, action: 'Opened Training & Capacity Building workspace (Demo Data).', ref: 'SYSTEM' },
        { time: daysOffsetISO(-2) + ' 15:10', actor: CURRENT_USER, action: 'Prepared demo certificate preview CERT-DEMO-901 for Priya Sharma.', ref: 'TRG-101' },
        { time: daysOffsetISO(-3) + ' 16:00', actor: 'Ananya Deshmukh', action: 'Marked programme TRG-101 as Completed.', ref: 'TRG-101' },
        { time: daysOffsetISO(-4) + ' 14:00', actor: 'Vikram Kulkarni', action: 'Recorded attendance for SES-102A.', ref: 'TRG-102' }
      ];

      const state = {
        search: '',
        category: 'all',
        status: 'all',
        dateFilter: 'all',
        sortBy: 'start-asc',
        pageSize: 6,
        page: 1,
        calView: 'month',
        calDate: new Date(now.getFullYear(), now.getMonth(), now.getDate())
      };

      // --- Helpers ---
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
      function logActivity(action, ref) {
        ACTIVITY_LOG.unshift({ time: formatStamp(), actor: CURRENT_USER, action, ref });
      }
      function badgeCls(val) {
        if (val === 'Critical' || val === 'Cancelled' || val === 'Absent') return 'bg-light-error-container text-light-on-error-container';
        if (val === 'High' || val === 'Upcoming' || val === 'Scheduled' || val === 'Pending Review' || val === 'Excused' || val === 'Draft') return 'bg-light-tertiary-container text-light-on-tertiary-container';
        if (val === 'Completed' || val === 'Present' || val === 'Active' || val === 'Prepared (Demo)' || val === 'Achieved' || val === 'Actioned' || val === 'Low') return 'bg-light-primary-container text-light-on-primary-container';
        return 'bg-light-secondary-container text-light-on-secondary-container';
      }
      function getTrainerName(id) {
        const t = TRAINERS.find(x => x.id === id);
        return t ? t.name : 'Unassigned';
      }
      function getParticipant(id) {
        return PARTICIPANTS.find(x => x.id === id);
      }
      function getProgEnrolments(progId) {
        return ENROLMENTS.filter(e => e.progId === progId && e.regStatus !== 'Withdrawn');
      }
      function parseSessionHours(timeStr) {
        const m = String(timeStr || '').match(/(\d+(?:\.\d+)?)\s*h/i);
        return m ? Number(m[1]) : 2;
      }
      function getParticipantAssessments(progId, participantId) {
        return ASSESSMENTS.filter(a => a.progId === progId && a.participantId === participantId);
      }
      function getLatestAssessment(progId, participantId) {
        const list = getParticipantAssessments(progId, participantId);
        return list.length ? list[0] : null;
      }
      // Attendance calculated against ALL applicable non-cancelled programme sessions (missing records count as 0, never inflate %)
      function getParticipantProgAttendancePct(progId, participantId) {
        const prog = PROGRAMMES.find(p => p.id === progId);
        if (!prog) return 0;
        const activeSessions = prog.sessions.filter(s => s.status !== 'Cancelled');
        if (!activeSessions.length) return 0;
        let attended = 0;
        activeSessions.forEach(s => {
          const rec = ATTENDANCE.find(a => a.progId === progId && a.sessionId === s.id && a.participantId === participantId);
          if (rec && (rec.status === 'Present' || rec.status === 'Excused')) attended++;
        });
        return Math.round((attended / activeSessions.length) * 100);
      }
      function getParticipantOverallAttendancePct(participantId) {
        const activeEnr = ENROLMENTS.filter(e => e.participantId === participantId && e.regStatus !== 'Withdrawn');
        let totalSessions = 0;
        let totalAttended = 0;
        activeEnr.forEach(e => {
          const prog = PROGRAMMES.find(p => p.id === e.progId);
          if (!prog || prog.status === 'Cancelled') return;
          const activeSessions = prog.sessions.filter(s => s.status !== 'Cancelled');
          totalSessions += activeSessions.length;
          activeSessions.forEach(s => {
            const rec = ATTENDANCE.find(a => a.progId === prog.id && a.sessionId === s.id && a.participantId === participantId);
            if (rec && (rec.status === 'Present' || rec.status === 'Excused')) totalAttended++;
          });
        });
        if (!totalSessions) return null;
        return Math.round((totalAttended / totalSessions) * 100);
      }
      function isEligibleForCompletion(progId, participantId) {
        const prog = PROGRAMMES.find(p => p.id === progId);
        if (!prog || prog.status === 'Cancelled') return false;
        const activeSessions = prog.sessions.filter(s => s.status !== 'Cancelled');
        if (!activeSessions.length) return false;
        const attPct = getParticipantProgAttendancePct(progId, participantId);
        const assess = getLatestAssessment(progId, participantId);
        return attPct >= 80 && Boolean(assess && assess.postScore >= 70);
      }
      function getProgCompletionPct(p) {
        const enr = getProgEnrolments(p.id);
        if (!enr.length) return 0;
        const done = enr.filter(e => isEligibleForCompletion(p.id, e.participantId)).length;
        return Math.round((done / enr.length) * 100);
      }

      // --- 3. Overview KPIs ---
      function renderKPIs() {
        const totalProgs = PROGRAMMES.length;
        const upcomingSessions = PROGRAMMES.filter(p => p.status !== 'Cancelled').reduce((s, p) => s + p.sessions.filter(x => x.status === 'Scheduled').length, 0);
        const activeEnrolments = ENROLMENTS.filter(e => e.regStatus !== 'Withdrawn');
        const uniqueReg = new Set(activeEnrolments.map(e => e.participantId)).size;
        const completedEnr = activeEnrolments.filter(e => isEligibleForCompletion(e.progId, e.participantId)).length;
        const compRate = activeEnrolments.length ? Math.round((completedEnr / activeEnrolments.length) * 100) : 0;

        // Latest post-score per (progId, participantId)
        const latestScores = [];
        const seenKeys = new Set();
        ASSESSMENTS.forEach(a => {
          const key = a.progId + '::' + a.participantId;
          if (!seenKeys.has(key)) { seenKeys.add(key); latestScores.push(a.postScore); }
        });
        const avgPost = latestScores.length ? Math.round(latestScores.reduce((s, x) => s + x, 0) / latestScores.length) : 0;

        const activeCount = PROGRAMMES.filter(p => p.status === 'Ongoing' || p.status === 'Upcoming').length;
        document.getElementById('header-active-badge').textContent = activeCount + ' Active / Upcoming';

        const kpis = [
          { label: 'Total Training Programmes', value: String(totalProgs), sub: PROGRAMMES.filter(p => p.status === 'Completed').length + ' completed · ' + activeCount + ' active', icon: 'school' },
          { label: 'Upcoming Training Sessions', value: String(upcomingSessions), sub: 'Scheduled across active cohorts', icon: 'event' },
          { label: 'Registered Participants', value: String(uniqueReg), sub: activeEnrolments.length + ' total active enrolments', icon: 'groups' },
          { label: 'Training Completion Rate', value: compRate + '%', sub: completedEnr + ' of ' + activeEnrolments.length + ' enrolments qualified', icon: 'task_alt' },
          { label: 'Avg Learning Score', value: avgPost + '%', sub: 'Mean latest post-training score', icon: 'grade' }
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

      // --- 4. Training Programmes Directory ---
      function renderDirectory() {
        const q = state.search.trim().toLowerCase();
        const in30 = daysOffsetISO(30);
        const rows = PROGRAMMES.filter(p => {
          if (state.category !== 'all' && p.category !== state.category) return false;
          if (state.status !== 'all' && p.status !== state.status) return false;
          if (state.dateFilter === 'active' && (p.startDate > TODAY_ISO || p.endDate < TODAY_ISO)) return false;
          if (state.dateFilter === 'upcoming30' && (p.startDate < TODAY_ISO || p.startDate > in30)) return false;
          if (state.dateFilter === 'past' && p.endDate >= TODAY_ISO) return false;
          if (q && ![p.id, p.title, p.category, getTrainerName(p.trainerId), p.format].join(' ').toLowerCase().includes(q)) return false;
          return true;
        }).sort((a, b) => {
          if (state.sortBy === 'start-desc') return b.startDate.localeCompare(a.startDate);
          if (state.sortBy === 'title-asc') return a.title.localeCompare(b.title);
          if (state.sortBy === 'comp-desc') return getProgCompletionPct(b) - getProgCompletionPct(a);
          return a.startDate.localeCompare(b.startDate);
        });

        const totalPages = Math.max(1, Math.ceil(rows.length / state.pageSize));
        if (state.page > totalPages) state.page = totalPages;
        const startIdx = (state.page - 1) * state.pageSize;
        const pageRows = rows.slice(startIdx, startIdx + state.pageSize);

        document.getElementById('prog-pagination-summary').textContent = 'Showing ' + (rows.length ? (startIdx + 1) + '–' + (startIdx + pageRows.length) : '0') + ' of ' + rows.length + ' programmes';
        document.getElementById('prog-page-indicator').textContent = 'Page ' + state.page + ' / ' + totalPages;
        document.getElementById('prog-prev-btn').disabled = state.page <= 1;
        document.getElementById('prog-next-btn').disabled = state.page >= totalPages;

        const grid = document.getElementById('programmes-grid');
        clearEl(grid);
        if (!pageRows.length) {
          const empty = el('div', 'xl:col-span-2 p-8 rounded-xl bg-light-surface-container-low border border-light-outline-variant text-center flex flex-col items-center gap-2');
          empty.appendChild(el('p', 'font-headline text-title-lg text-light-on-surface', 'No training programmes match your filters'));
          empty.appendChild(el('p', 'font-body text-body-sm text-light-on-surface-variant', 'Adjust your search, category, status, or date window, or create a new programme.'));
          grid.appendChild(empty);
          return;
        }

        pageRows.forEach(p => {
          const enrCount = getProgEnrolments(p.id).length;
          const compPct = getProgCompletionPct(p);
          const card = el('article', 'h-full p-gutter-md rounded-xl bg-light-surface-container-low border border-light-outline-variant flex flex-col justify-between gap-3');

          const top = el('div', 'flex flex-col gap-2');
          const badges = el('div', 'flex flex-wrap items-center justify-between gap-2');
          const leftB = el('div', 'flex flex-wrap items-center gap-1.5');
          leftB.appendChild(el('span', 'font-mono text-label-sm text-light-on-surface-variant', p.id));
          leftB.appendChild(el('span', 'px-2 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm', p.category));
          leftB.appendChild(el('span', 'px-2 py-0.5 rounded-full bg-light-surface-container text-light-on-surface font-label text-label-sm', p.format));
          badges.appendChild(leftB);
          badges.appendChild(el('span', 'px-2.5 py-0.5 rounded-full font-label text-label-sm ' + badgeCls(p.status), p.status));
          top.appendChild(badges);

          top.appendChild(el('h3', 'font-headline text-title-lg text-light-on-surface', p.title));
          top.appendChild(el('p', 'font-body text-body-sm text-light-on-surface-variant', p.description));

          const meta = el('div', 'grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t border-light-outline-variant/60 text-label-sm');
          function metaCell(lbl, val) {
            const box = el('div', 'flex flex-col');
            box.appendChild(el('span', 'text-light-on-surface-variant', lbl));
            box.appendChild(el('span', 'font-label text-light-on-surface tabular-nums', val));
            return box;
          }
          meta.appendChild(metaCell('Facilitator', getTrainerName(p.trainerId)));
          meta.appendChild(metaCell('Schedule', p.startDate + ' → ' + p.endDate));
          meta.appendChild(metaCell('Duration', p.hours + ' hours'));
          meta.appendChild(metaCell('Participants', enrCount + ' / ' + p.capacity + ' (' + compPct + '% done)'));
          top.appendChild(meta);
          card.appendChild(top);

          const actions = el('div', 'flex flex-wrap items-center gap-2 pt-2 border-t border-light-outline-variant/60');
          function actBtn(label, cls, fn) {
            const b = el('button', 'px-3 py-1 rounded-full font-label text-label-sm ' + cls, label);
            b.type = 'button';
            b.addEventListener('click', fn);
            actions.appendChild(b);
          }
          actBtn('View Details', 'bg-light-primary text-light-on-primary', () => openProgrammeWorkspace(p, 'overview'));
          actBtn('Edit Programme', 'border border-light-outline-variant bg-light-surface-container-lowest', () => openProgrammeFormModal(p));
          actBtn('Manage Participants', 'border border-light-outline-variant bg-light-surface-container-lowest', () => openProgrammeWorkspace(p, 'participants'));
          actBtn('View Results', 'border border-light-outline-variant bg-light-surface-container-lowest', () => openProgrammeWorkspace(p, 'assessments'));
          if (p.status !== 'Cancelled' && p.status !== 'Completed') {
            actBtn('Cancel Programme', 'text-light-error hover:bg-light-error-container', () => openLifecycleModal('cancel', p));
          }
          card.appendChild(actions);
          grid.appendChild(card);
        });
      }

      // --- 5. Training Programme Workspace ---
      function openProgrammeWorkspace(p, initialTab) {
        let activeTab = initialTab || 'overview';
        const tabs = [
          { id: 'overview', label: 'Overview' },
          { id: 'sessions', label: 'Curriculum & Sessions' },
          { id: 'participants', label: 'Participants' },
          { id: 'attendance', label: 'Attendance' },
          { id: 'assessments', label: 'Assessments & Results' },
          { id: 'reports', label: 'Reports & History' }
        ];

        function renderPwsChrome() {
          document.getElementById('pws-title').textContent = p.id + ' — ' + p.title;
          const badges = document.getElementById('pws-badges');
          clearEl(badges);
          badges.appendChild(el('span', 'px-2.5 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm', p.category));
          badges.appendChild(el('span', 'px-2.5 py-0.5 rounded-full bg-light-surface-container text-light-on-surface font-label text-label-sm', p.format));
          badges.appendChild(el('span', 'px-2.5 py-0.5 rounded-full font-label text-label-sm ' + badgeCls(p.status), p.status));

          const bar = document.getElementById('pws-actions-bar');
          clearEl(bar);
          function wsBtn(label, cls, fn) {
            const b = el('button', 'px-3 py-1.5 rounded-full font-label text-label-sm ' + cls, label);
            b.type = 'button';
            b.addEventListener('click', fn);
            bar.appendChild(b);
          }
          wsBtn('Edit Programme', 'border border-light-outline-variant bg-light-surface-container-low', () => openProgrammeFormModal(p));
          if (p.status !== 'Completed' && p.status !== 'Cancelled') {
            wsBtn('Add Training Session', 'border border-light-outline-variant bg-light-surface-container-low', () => openSessionModal(p));
            wsBtn('Enrol Participant', 'border border-light-outline-variant bg-light-surface-container-low', () => openEnrolModal(p.id));
            wsBtn('Add Assessment Results', 'border border-light-outline-variant bg-light-surface-container-low', () => openAssessmentModal(p));
          } else if (p.status === 'Completed') {
            wsBtn('Authorised Reopen', 'bg-light-tertiary-container text-light-on-tertiary-container', () => openLifecycleModal('reopen', p));
          }
          if (p.status !== 'Cancelled' && p.status !== 'Completed') {
            wsBtn('Cancel Programme', 'text-light-error border border-light-outline-variant bg-light-surface-container-low', () => openLifecycleModal('cancel', p));
          }
        }

        function renderPwsTab() {
          const tablist = document.getElementById('pws-tablist');
          const panel = document.getElementById('pws-tabpanel');
          clearEl(tablist);
          tabs.forEach((t, idx) => {
            const isSel = activeTab === t.id;
            const b = el('button', 'px-3 py-1.5 rounded-full font-label text-label-sm ' + (isSel ? 'bg-light-primary text-light-on-primary' : 'bg-light-surface-container-low text-light-on-surface'), t.label);
            b.type = 'button';
            b.id = 'pws-tab-' + t.id;
            b.setAttribute('role', 'tab');
            b.setAttribute('aria-selected', String(isSel));
            b.setAttribute('aria-controls', 'pws-tabpanel');
            b.setAttribute('tabindex', isSel ? '0' : '-1');
            b.addEventListener('click', () => { activeTab = t.id; renderPwsTab(); });
            b.addEventListener('keydown', e => {
              let nextIdx = null;
              if (e.key === 'ArrowRight') nextIdx = (idx + 1) % tabs.length;
              else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + tabs.length) % tabs.length;
              if (nextIdx !== null) {
                e.preventDefault();
                activeTab = tabs[nextIdx].id;
                renderPwsTab();
                document.getElementById('pws-tab-' + activeTab).focus();
              }
            });
            tablist.appendChild(b);
          });
          panel.setAttribute('aria-labelledby', 'pws-tab-' + activeTab);
          clearEl(panel);

          function kv(k, v) {
            const row = el('p', 'font-body text-body-sm');
            row.appendChild(el('strong', 'text-light-on-surface', k + ': '));
            row.appendChild(el('span', 'text-light-on-surface-variant', v));
            panel.appendChild(row);
          }

          const enr = getProgEnrolments(p.id);
          if (activeTab === 'overview') {
            kv('Description', p.description);
            kv('Objectives', p.objectives);
            kv('Learning Outcomes', p.outcomes);
            kv('Lead Trainer', getTrainerName(p.trainerId));
            kv('Schedule & Location', p.startDate + ' to ' + p.endDate + ' (' + p.hours + 'h) · ' + p.location);
            kv('Training Materials', p.materials);
            if (p.reopenedBy) kv('Last Authorised Reopening', p.reopenedBy);
          } else if (activeTab === 'sessions') {
            if (!p.sessions.length) panel.appendChild(el('p', 'text-body-sm text-light-on-surface-variant', 'No training sessions scheduled yet.'));
            p.sessions.forEach(s => {
              const box = el('div', 'p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-1');
              const top = el('div', 'flex flex-wrap items-center justify-between gap-2');
              top.appendChild(el('span', 'font-mono text-label-sm text-light-on-surface-variant', s.module + ' · ' + s.date + ' · ' + s.time));
              top.appendChild(el('span', 'px-2 py-0.5 rounded-full font-label text-label-sm ' + badgeCls(s.status), s.status));
              box.appendChild(top);
              box.appendChild(el('h3', 'font-headline text-title-md text-light-on-surface', s.title));
              box.appendChild(el('p', 'text-body-sm text-light-on-surface-variant', 'Topics: ' + s.topics + ' · Trainer: ' + getTrainerName(s.trainerId)));
              if (p.status !== 'Cancelled' && s.status !== 'Cancelled') {
                const btns = el('div', 'flex gap-2 pt-1');
                const attBtn = el('button', 'px-3 py-1 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm', 'Record Attendance');
                attBtn.type = 'button';
                attBtn.addEventListener('click', () => openAttendanceModal(p, s));
                btns.appendChild(attBtn);
                box.appendChild(btns);
              }
              panel.appendChild(box);
            });
          } else if (activeTab === 'participants') {
            if (!enr.length) panel.appendChild(el('p', 'text-body-sm text-light-on-surface-variant', 'No participants enrolled yet.'));
            enr.forEach(e => {
              const part = getParticipant(e.participantId);
              if (!part) return;
              const attPct = getParticipantProgAttendancePct(p.id, part.id);
              const assess = getLatestAssessment(p.id, part.id);
              const qualified = isEligibleForCompletion(p.id, part.id);
              const box = el('div', 'p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-wrap items-center justify-between gap-2');
              const left = el('div', 'flex flex-col');
              left.appendChild(el('span', 'font-label text-label-md text-light-on-surface', part.name + ' (' + part.id + ')'));
              left.appendChild(el('span', 'font-body text-body-sm text-light-on-surface-variant', part.role + ' · ' + part.dept + ' · Attendance: ' + attPct + '% · Post-Score: ' + (assess ? assess.postScore + '%' : 'Pending')));
              box.appendChild(left);
              const right = el('div', 'flex items-center gap-2');
              right.appendChild(el('span', 'px-2 py-0.5 rounded-full font-label text-label-sm ' + badgeCls(qualified ? 'Completed' : 'Enrolled'), qualified ? 'Completed' : 'Enrolled'));
              if (p.status !== 'Completed' && p.status !== 'Cancelled') {
                const rmBtn = el('button', 'px-2.5 py-1 rounded-full border border-light-outline-variant text-light-error font-label text-label-sm hover:bg-light-error-container', 'Remove');
                rmBtn.type = 'button';
                rmBtn.addEventListener('click', () => {
                  e.regStatus = 'Withdrawn';
                  p.history.unshift({ time: formatStamp(), actor: CURRENT_USER, text: 'Removed enrolment for ' + part.name + ' (' + part.id + ').' });
                  logActivity('Removed ' + part.name + ' from ' + p.id + '.', p.id);
                  showBanner('Removed ' + part.name + ' from ' + p.id + ' (historical records preserved).');
                  refreshAll();
                  renderPwsTab();
                });
                right.appendChild(rmBtn);
              }
              box.appendChild(right);
              panel.appendChild(box);
            });
          } else if (activeTab === 'attendance') {
            p.sessions.forEach(s => {
              const sRecs = ATTENDANCE.filter(a => a.progId === p.id && a.sessionId === s.id);
              const summary = sRecs.length
                ? sRecs.map(a => (getParticipant(a.participantId)?.name || a.participantId) + ': ' + a.status).join(' · ')
                : 'No attendance recorded yet.';
              panel.appendChild(el('div', 'p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-body-sm', s.date + ' · ' + s.title + ' — ' + summary));
            });
            const corr = ATTENDANCE_HISTORY.filter(h => h.progId === p.id);
            panel.appendChild(el('h3', 'font-headline text-title-md text-light-on-surface mt-1', 'Attendance Submission & Correction History'));
            if (!corr.length) panel.appendChild(el('p', 'text-body-sm text-light-on-surface-variant', 'No attendance submissions or corrections logged.'));
            corr.forEach(c => panel.appendChild(el('div', 'p-2.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant font-mono text-label-sm', c.time + ' · ' + c.actor + ' — ' + c.detail)));
          } else if (activeTab === 'assessments') {
            const pAssess = ASSESSMENTS.filter(a => a.progId === p.id);
            if (!pAssess.length) panel.appendChild(el('p', 'text-body-sm text-light-on-surface-variant', 'No pre/post assessment scores recorded yet.'));
            pAssess.forEach((a, idx) => {
              const part = getParticipant(a.participantId);
              const diff = a.postScore - a.preScore;
              const achieved = a.postScore >= 70 ? 'Achieved' : 'In Progress';
              const isLatest = pAssess.findIndex(x => x.participantId === a.participantId) === idx;
              const box = el('div', 'p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-1');
              const top = el('div', 'flex flex-wrap items-center justify-between gap-2');
              top.appendChild(el('span', 'font-label text-label-md text-light-on-surface', (part ? part.name : a.participantId) + ' · Pre ' + a.preScore + '% → Post ' + a.postScore + '% (' + (diff >= 0 ? '+' : '') + diff + ' pts)' + (isLatest ? ' · Latest' : ' · Historical Revision')));
              top.appendChild(el('span', 'px-2 py-0.5 rounded-full font-label text-label-sm ' + badgeCls(achieved), achieved));
              box.appendChild(top);
              box.appendChild(el('p', 'text-body-sm text-light-on-surface-variant', 'Feedback: ' + a.feedback));
              box.appendChild(el('p', 'font-mono text-label-sm text-light-on-surface-variant', 'Recorded: ' + a.recordedAt + ' · By: ' + (a.recordedBy || CURRENT_USER)));
              panel.appendChild(box);
            });
          } else {
            kv('Completion Summary', getProgCompletionPct(p) + '% of enrolled participants meet completion criteria (>=80% attendance across all non-cancelled sessions and >=70% post-assessment)');
            kv('Total Sessions', p.sessions.length + ' (' + p.sessions.filter(s => s.status === 'Completed').length + ' completed)');
            panel.appendChild(el('h3', 'font-headline text-title-md text-light-on-surface mt-1', 'Programme Activity History'));
            p.history.forEach(h => panel.appendChild(el('div', 'p-2.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant font-mono text-label-sm', h.time + ' · [' + h.actor + '] — ' + h.text)));
          }
        }

        function refreshWorkspace() {
          renderPwsChrome();
          renderPwsTab();
        }
        refreshWorkspace();
        openModal('prog-workspace-modal', 'pws-title', { refreshFn: refreshWorkspace });
      }

      // --- 6. Skill Gap Assessment ---
      function renderSkillGaps() {
        const chart = document.getElementById('skill-gap-chart');
        clearEl(chart);
        if (!SKILL_GAPS.length) {
          chart.appendChild(el('p', 'text-body-sm text-light-on-surface-variant', 'No skill gap assessments recorded.'));
        } else {
          SKILL_GAPS.forEach(g => {
            const row = el('div', 'flex flex-col gap-1');
            const head = el('div', 'flex justify-between gap-2 font-label text-label-sm');
            head.appendChild(el('span', 'text-light-on-surface truncate', g.category));
            head.appendChild(el('span', 'font-mono tabular-nums text-light-on-surface-variant shrink-0', 'Curr ' + g.curr + '/5 · Req ' + g.req + '/5'));
            const track = el('div', 'w-full h-2.5 rounded-full bg-light-surface-container-high relative overflow-hidden');
            const reqBar = el('div', 'h-full rounded-full bg-light-tertiary-container absolute left-0 top-0');
            reqBar.style.width = ((g.req / 5) * 100) + '%';
            const currBar = el('div', 'h-full rounded-full bg-light-primary relative z-10');
            currBar.style.width = ((g.curr / 5) * 100) + '%';
            track.appendChild(reqBar);
            track.appendChild(currBar);
            row.appendChild(head);
            row.appendChild(track);
            chart.appendChild(row);
          });
        }

        const tbody = document.getElementById('skill-gaps-tbody');
        clearEl(tbody);
        if (!SKILL_GAPS.length) {
          const tr = el('tr');
          const td = el('td', 'py-6 px-3 text-center text-light-on-surface-variant', 'No skill gaps recorded.');
          td.colSpan = 8;
          tr.appendChild(td);
          tbody.appendChild(tr);
          return;
        }
        SKILL_GAPS.forEach(g => {
          const gapVal = Math.max(0, g.req - g.curr);
          const recProg = PROGRAMMES.find(p => p.id === g.recProgId);
          const tr = el('tr', 'hover:bg-light-surface-container-low/60');
          tr.appendChild(el('td', 'py-2.5 px-2.5 font-label text-label-md text-light-on-surface', g.category));
          tr.appendChild(el('td', 'py-2.5 px-2.5 text-light-on-surface-variant', g.teams));
          tr.appendChild(el('td', 'py-2.5 px-2.5 font-mono text-label-sm tabular-nums whitespace-nowrap', g.req + ' / ' + g.curr));
          tr.appendChild(el('td', 'py-2.5 px-2.5 font-mono text-label-sm tabular-nums whitespace-nowrap', '-' + gapVal));
          const tdPri = el('td', 'py-2.5 px-2.5');
          tdPri.appendChild(el('span', 'inline-flex px-2 py-0.5 rounded-full font-label text-label-sm ' + badgeCls(g.priority), g.priority));
          tr.appendChild(tdPri);
          tr.appendChild(el('td', 'py-2.5 px-2.5 text-light-on-surface-variant hidden xl:table-cell', recProg ? (recProg.id + ': ' + recProg.title) : 'Unassigned'));
          const tdSt = el('td', 'py-2.5 px-2.5');
          tdSt.appendChild(el('span', 'inline-flex px-2 py-0.5 rounded-full font-label text-label-sm ' + badgeCls(g.status), g.status));
          tr.appendChild(tdSt);
          const tdAct = el('td', 'py-2.5 px-2.5 text-right whitespace-nowrap');
          const edBtn = el('button', 'px-2.5 py-1 rounded-full border border-light-outline-variant bg-light-surface-container-low font-label text-label-sm', 'Edit / Review');
          edBtn.type = 'button';
          edBtn.addEventListener('click', () => openGapModal(g));
          tdAct.appendChild(edBtn);
          tr.appendChild(tdAct);
          tbody.appendChild(tr);
        });
      }

      // --- 7. Training Calendar ---
      function renderCalendar() {
        const yr = state.calDate.getFullYear();
        const mo = state.calDate.getMonth();
        const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
        const prevBtn = document.getElementById('cal-prev-btn');
        const nextBtn = document.getElementById('cal-next-btn');

        if (state.calView === 'week') {
          const startOfWeek = new Date(state.calDate);
          startOfWeek.setDate(state.calDate.getDate() - state.calDate.getDay());
          document.getElementById('cal-period-label').textContent = 'Week of ' + startOfWeek.toISOString().slice(0, 10);
          prevBtn.setAttribute('aria-label', 'Previous week');
          nextBtn.setAttribute('aria-label', 'Next week');
        } else {
          document.getElementById('cal-period-label').textContent = monthNames[mo] + ' ' + yr;
          prevBtn.setAttribute('aria-label', 'Previous month');
          nextBtn.setAttribute('aria-label', 'Next month');
        }

        document.querySelectorAll('.cal-view-btn').forEach(b => {
          const active = b.getAttribute('data-cal-view') === state.calView;
          b.className = 'cal-view-btn px-3 py-1 rounded-full font-label text-label-sm ' + (active ? 'bg-light-primary text-light-on-primary' : 'text-light-on-surface');
        });

        const allSessions = [];
        PROGRAMMES.forEach(p => {
          const cnt = getProgEnrolments(p.id).length;
          p.sessions.forEach(s => {
            allSessions.push({
              prog: p,
              session: s,
              date: s.date,
              title: s.title,
              progTitle: p.title,
              trainer: getTrainerName(s.trainerId),
              count: cnt,
              status: p.status === 'Cancelled' ? 'Cancelled' : s.status
            });
          });
        });

        const wrap = document.getElementById('calendar-container');
        clearEl(wrap);
        const monthPrefix = yr + '-' + String(mo + 1).padStart(2, '0');

        if (state.calView === 'agenda') {
          const periodSessions = allSessions.filter(e => e.date.startsWith(monthPrefix)).sort((a, b) => a.date.localeCompare(b.date));
          if (!periodSessions.length) {
            wrap.appendChild(el('p', 'p-6 rounded-xl bg-light-surface-container-low border border-light-outline-variant text-center text-body-sm text-light-on-surface-variant', 'No training sessions scheduled in ' + monthNames[mo] + ' ' + yr + '.'));
            return;
          }
          const list = el('div', 'flex flex-col gap-2');
          periodSessions.forEach(ev => {
            const btn = el('button', 'w-full text-left p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant hover:border-light-primary flex flex-wrap items-center justify-between gap-2');
            btn.type = 'button';
            btn.addEventListener('click', () => openProgrammeWorkspace(ev.prog, 'sessions'));
            const left = el('div', 'flex flex-col');
            left.appendChild(el('span', 'font-mono text-label-sm text-light-on-surface-variant', ev.date + ' · ' + ev.session.time + ' · ' + ev.prog.id));
            left.appendChild(el('span', 'font-label text-label-md text-light-on-surface', ev.progTitle + ' — ' + ev.title));
            left.appendChild(el('span', 'font-body text-body-sm text-light-on-surface-variant', 'Trainer: ' + ev.trainer + ' · ' + ev.count + ' participants'));
            btn.appendChild(left);
            btn.appendChild(el('span', 'px-2.5 py-0.5 rounded-full font-label text-label-sm ' + badgeCls(ev.status), ev.status));
            list.appendChild(btn);
          });
          wrap.appendChild(list);
          return;
        }

        if (state.calView === 'week') {
          const startOfWeek = new Date(state.calDate);
          startOfWeek.setDate(state.calDate.getDate() - state.calDate.getDay());
          const grid = el('div', 'grid grid-cols-1 md:grid-cols-7 gap-2');
          for (let d = 0; d < 7; d++) {
            const dt = new Date(startOfWeek);
            dt.setDate(startOfWeek.getDate() + d);
            const iso = dt.toISOString().slice(0, 10);
            const dayEvs = allSessions.filter(e => e.date === iso);
            const col = el('div', 'min-h-[110px] p-2.5 rounded-lg bg-light-surface-container-low border ' + (iso === TODAY_ISO ? 'border-light-primary ring-1 ring-light-primary' : 'border-light-outline-variant') + ' flex flex-col gap-1.5');
            col.appendChild(el('div', 'font-mono text-label-sm text-light-on-surface-variant', iso));
            if (!dayEvs.length) col.appendChild(el('span', 'text-label-sm text-light-on-surface-variant/70', 'No sessions'));
            dayEvs.forEach(ev => {
              const b = el('button', 'w-full text-left p-1.5 rounded text-label-sm font-label ' + badgeCls(ev.status), ev.prog.id + ': ' + ev.title);
              b.type = 'button';
              b.addEventListener('click', () => openProgrammeWorkspace(ev.prog, 'sessions'));
              col.appendChild(b);
            });
            grid.appendChild(col);
          }
          wrap.appendChild(grid);
          return;
        }

        // Month view
        const firstDay = new Date(yr, mo, 1);
        const lastDay = new Date(yr, mo + 1, 0);
        const startPad = firstDay.getDay();
        const totalDays = lastDay.getDate();
        const monthSessions = allSessions.filter(e => e.date.startsWith(monthPrefix));

        if (!monthSessions.length) {
          wrap.appendChild(el('p', 'mb-3 p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-body-sm text-light-on-surface-variant', 'No training sessions scheduled in ' + monthNames[mo] + ' ' + yr + '.'));
        }

        const calScroll = el('div', 'overflow-x-auto');
        const calInner = el('div', 'min-w-[640px]');
        const headerRow = el('div', 'grid grid-cols-7 gap-1.5 mb-1.5 text-center font-label text-label-sm text-light-on-surface-variant');
        ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].forEach(d => headerRow.appendChild(el('div', 'py-1', d)));
        calInner.appendChild(headerRow);

        const mGrid = el('div', 'grid grid-cols-7 gap-1.5');
        for (let i = 0; i < startPad; i++) mGrid.appendChild(el('div', 'min-h-[76px] rounded-lg bg-light-surface-container-low/40'));
        for (let day = 1; day <= totalDays; day++) {
          const iso = monthPrefix + '-' + String(day).padStart(2, '0');
          const dayEvs = monthSessions.filter(e => e.date === iso);
          const cell = el('div', 'min-h-[76px] p-1.5 rounded-lg bg-light-surface-container-low border ' + (iso === TODAY_ISO ? 'border-light-primary ring-1 ring-light-primary' : 'border-light-outline-variant') + ' flex flex-col gap-1');
          cell.appendChild(el('span', 'font-mono text-label-sm tabular-nums text-light-on-surface-variant', String(day)));
          dayEvs.forEach(ev => {
            const b = el('button', 'w-full text-left px-1.5 py-0.5 rounded text-label-sm font-label truncate ' + badgeCls(ev.status), ev.prog.id + ' · ' + ev.title);
            b.type = 'button';
            b.title = ev.progTitle + ' — ' + ev.title + ' (' + ev.trainer + ')';
            b.addEventListener('click', () => openProgrammeWorkspace(ev.prog, 'sessions'));
            cell.appendChild(b);
          });
          mGrid.appendChild(cell);
        }
        calInner.appendChild(mGrid);
        calScroll.appendChild(calInner);
        wrap.appendChild(calScroll);
      }

      // --- 8. Trainers ---
      function renderTrainers() {
        const list = document.getElementById('trainers-list');
        clearEl(list);
        TRAINERS.forEach(t => {
          const assigned = PROGRAMMES.filter(p => p.trainerId === t.id);
          const upSess = PROGRAMMES.reduce((s, p) => s + p.sessions.filter(x => x.trainerId === t.id && x.status === 'Scheduled').length, 0);
          const card = el('article', 'p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-1');
          const top = el('div', 'flex flex-wrap items-center justify-between gap-2');
          top.appendChild(el('h3', 'font-headline text-title-md text-light-on-surface', t.name));
          top.appendChild(el('span', 'px-2 py-0.5 rounded-full font-label text-label-sm ' + badgeCls(t.status), t.status));
          card.appendChild(top);
          card.appendChild(el('p', 'font-body text-body-sm text-light-on-surface-variant', t.spec));
          card.appendChild(el('p', 'font-mono text-label-sm text-light-on-surface-variant', t.contact + ' · ' + t.avail));
          card.appendChild(el('p', 'font-label text-label-sm text-light-on-surface', assigned.length + ' assigned programmes · ' + upSess + ' upcoming sessions'));
          const btns = el('div', 'flex gap-2 pt-1');
          const edBtn = el('button', 'px-3 py-1 rounded-full border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-sm', 'Edit Trainer');
          edBtn.type = 'button';
          edBtn.addEventListener('click', () => openTrainerModal(t));
          btns.appendChild(edBtn);
          card.appendChild(btns);
          list.appendChild(card);
        });
      }

      // --- 9. Participant Directory ---
      function renderParticipants() {
        const tbody = document.getElementById('participants-tbody');
        clearEl(tbody);
        PARTICIPANTS.forEach(part => {
          const enr = ENROLMENTS.filter(e => e.participantId === part.id && e.regStatus !== 'Withdrawn');
          const attPct = getParticipantOverallAttendancePct(part.id);
          const latestScores = enr.map(e => getLatestAssessment(e.progId, part.id)).filter(Boolean);
          const avgScore = latestScores.length ? Math.round(latestScores.reduce((s, a) => s + a.postScore, 0) / latestScores.length) : null;
          const completedCount = enr.filter(e => isEligibleForCompletion(e.progId, part.id)).length;
          const statusLabel = !enr.length ? 'Not Enrolled' : (completedCount === enr.length ? 'Completed' : 'In Progress');

          const tr = el('tr', 'hover:bg-light-surface-container-low/60');
          const tdName = el('td', 'py-2.5 px-2.5');
          tdName.appendChild(el('div', 'font-label text-label-md text-light-on-surface', part.name));
          tdName.appendChild(el('div', 'font-mono text-label-sm text-light-on-surface-variant', part.id));
          tr.appendChild(tdName);
          tr.appendChild(el('td', 'py-2.5 px-2.5 text-light-on-surface-variant', part.role + ' · ' + part.dept));
          tr.appendChild(el('td', 'py-2.5 px-2.5 font-mono text-label-sm tabular-nums', String(enr.length)));
          tr.appendChild(el('td', 'py-2.5 px-2.5 font-mono text-label-sm tabular-nums', attPct !== null ? attPct + '%' : '—'));
          tr.appendChild(el('td', 'py-2.5 px-2.5 font-mono text-label-sm tabular-nums', avgScore !== null ? avgScore + '%' : '—'));
          const tdSt = el('td', 'py-2.5 px-2.5');
          tdSt.appendChild(el('span', 'inline-flex px-2 py-0.5 rounded-full font-label text-label-sm ' + badgeCls(statusLabel), statusLabel));
          tr.appendChild(tdSt);
          const tdAct = el('td', 'py-2.5 px-2.5 text-right whitespace-nowrap');
          const hBtn = el('button', 'px-2.5 py-1 rounded-full border border-light-outline-variant bg-light-surface-container-low font-label text-label-sm', 'View History');
          hBtn.type = 'button';
          hBtn.addEventListener('click', () => openParticipantHistoryModal(part));
          tdAct.appendChild(hBtn);
          tr.appendChild(tdAct);
          tbody.appendChild(tr);
        });
      }

      // --- 10. Certificates ---
      function renderCertificates() {
        const tbody = document.getElementById('certs-tbody');
        clearEl(tbody);
        const rows = [];
        ENROLMENTS.filter(e => e.regStatus !== 'Withdrawn').forEach(e => {
          const p = PROGRAMMES.find(x => x.id === e.progId);
          const part = getParticipant(e.participantId);
          if (!p || !part) return;
          const eligible = isEligibleForCompletion(p.id, part.id);
          const attPct = getParticipantProgAttendancePct(p.id, part.id);
          const assess = getLatestAssessment(p.id, part.id);
          const cert = CERTIFICATES.find(c => c.progId === p.id && c.participantId === part.id);
          if (eligible || cert) rows.push({ p, part, e, eligible, attPct, assess, cert });
        });

        if (!rows.length) {
          const tr = el('tr');
          const td = el('td', 'py-6 px-3 text-center text-light-on-surface-variant', 'No participants currently meet certificate criteria.');
          td.colSpan = 7;
          tr.appendChild(td);
          tbody.appendChild(tr);
          return;
        }
        rows.forEach(r => {
          const tr = el('tr', 'hover:bg-light-surface-container-low/60');
          tr.appendChild(el('td', 'py-2.5 px-2.5 font-label text-label-md text-light-on-surface', r.part.name + ' (' + r.part.id + ')'));
          tr.appendChild(el('td', 'py-2.5 px-2.5 text-light-on-surface-variant', r.p.id + ': ' + r.p.title));
          tr.appendChild(el('td', 'py-2.5 px-2.5 font-mono text-label-sm tabular-nums', 'Att ' + r.attPct + '% · Score ' + (r.assess ? r.assess.postScore + '%' : '—')));
          tr.appendChild(el('td', 'py-2.5 px-2.5 font-mono text-label-sm tabular-nums', r.e.completionDate || r.p.endDate));
          tr.appendChild(el('td', 'py-2.5 px-2.5 font-mono text-label-sm', r.cert && r.cert.certId ? r.cert.certId : '—'));
          const stText = r.cert ? r.cert.status : 'Eligible (Not Prepared)';
          const tdSt = el('td', 'py-2.5 px-2.5');
          tdSt.appendChild(el('span', 'inline-flex px-2 py-0.5 rounded-full font-label text-label-sm ' + badgeCls(stText), stText));
          tr.appendChild(tdSt);
          const tdAct = el('td', 'py-2.5 px-2.5 text-right whitespace-nowrap');
          if (r.eligible && (!r.cert || r.cert.status !== 'Prepared (Demo)')) {
            const btn = el('button', 'px-3 py-1 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm', 'Prepare Certificate');
            btn.type = 'button';
            btn.addEventListener('click', () => openCertModal(r.p, r.part));
            tdAct.appendChild(btn);
          } else {
            tdAct.appendChild(el('span', 'font-mono text-label-sm text-light-on-surface-variant', r.cert && r.cert.issueDate ? r.cert.issueDate : 'Ineligible'));
          }
          tr.appendChild(tdAct);
          tbody.appendChild(tr);
        });
      }

      // --- 11. Training Analytics (100% Data-Derived) ---
      function renderAnalytics() {
        const grid = document.getElementById('analytics-grid');
        clearEl(grid);
        function barCard(title, rows, barCls, emptyMsg) {
          const card = el('article', 'h-full p-gutter-md rounded-xl bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-2');
          card.appendChild(el('h3', 'font-headline text-title-lg text-light-on-surface', title));
          if (!rows.length) {
            card.appendChild(el('p', 'text-body-sm text-light-on-surface-variant', emptyMsg || 'No records available.'));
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
            row.appendChild(head);
            row.appendChild(track);
            card.appendChild(row);
          });
          return card;
        }

        // 1. Participation by Role
        const activeEnr = ENROLMENTS.filter(e => e.regStatus !== 'Withdrawn');
        const roles = ['Staff', 'Volunteer', 'Member'];
        grid.appendChild(barCard('Participation by Role', roles.map(role => {
          const cnt = activeEnr.filter(e => getParticipant(e.participantId)?.role === role).length;
          return { label: role, pct: activeEnr.length ? Math.round((cnt / activeEnr.length) * 100) : 0, text: String(cnt) };
        }), 'bg-light-primary'));

        // 2. Programme Completion Trends
        const statuses = ['Completed', 'Ongoing', 'Upcoming', 'Draft'];
        grid.appendChild(barCard('Programme Status Breakdown', statuses.map(st => {
          const cnt = PROGRAMMES.filter(p => p.status === st).length;
          return { label: st, pct: PROGRAMMES.length ? Math.round((cnt / PROGRAMMES.length) * 100) : 0, text: String(cnt) };
        }), 'bg-light-secondary'));

        // 3. Attendance Trends
        const attStatuses = ['Present', 'Excused', 'Absent'];
        grid.appendChild(barCard('Attendance Distribution', attStatuses.map(st => {
          const cnt = ATTENDANCE.filter(a => a.status === st).length;
          return { label: st, pct: ATTENDANCE.length ? Math.round((cnt / ATTENDANCE.length) * 100) : 0, text: String(cnt) };
        }), 'bg-accent'));

        // 4. Skill-Gap Distribution
        const priorities = ['Critical', 'High', 'Medium', 'Low'];
        grid.appendChild(barCard('Skill-Gap Priority Distribution', priorities.map(pri => {
          const cnt = SKILL_GAPS.filter(g => g.priority === pri).length;
          return { label: pri, pct: SKILL_GAPS.length ? Math.round((cnt / SKILL_GAPS.length) * 100) : 0, text: String(cnt) };
        }), 'bg-light-primary'));

        // 5. Pre vs Post Assessment Results (latest per enrolment)
        const latestList = [];
        const seen = new Set();
        ASSESSMENTS.forEach(a => {
          const k = a.progId + '::' + a.participantId;
          if (!seen.has(k)) { seen.add(k); latestList.push(a); }
        });
        const avgPre = latestList.length ? Math.round(latestList.reduce((s, a) => s + a.preScore, 0) / latestList.length) : 0;
        const avgPost = latestList.length ? Math.round(latestList.reduce((s, a) => s + a.postScore, 0) / latestList.length) : 0;
        const avgGain = avgPost - avgPre;
        grid.appendChild(barCard('Pre vs Post Assessment Scores', latestList.length ? [
          { label: 'Avg Pre-Training Score', pct: avgPre, text: avgPre + '%' },
          { label: 'Avg Post-Training Score', pct: avgPost, text: avgPost + '%' },
          { label: 'Average Learning Gain', pct: Math.max(0, avgGain), text: (avgGain >= 0 ? '+' : '') + avgGain + ' pts' }
        ] : [], 'bg-light-secondary'));

        // 6. Attended vs Scheduled Training Hours by Department
        const deptStats = {};
        activeEnr.forEach(e => {
          const part = getParticipant(e.participantId);
          const prog = PROGRAMMES.find(p => p.id === e.progId);
          if (!part || !prog || prog.status === 'Cancelled') return;
          if (!deptStats[part.dept]) deptStats[part.dept] = { attended: 0, scheduled: 0 };
          prog.sessions.filter(s => s.status !== 'Cancelled').forEach(s => {
            const hrs = parseSessionHours(s.time);
            deptStats[part.dept].scheduled += hrs;
            const rec = ATTENDANCE.find(a => a.progId === prog.id && a.sessionId === s.id && a.participantId === part.id);
            if (rec && rec.status === 'Present') deptStats[part.dept].attended += hrs;
          });
        });
        const maxH = Math.max(1, ...Object.values(deptStats).map(v => v.scheduled));
        const deptRows = Object.entries(deptStats).sort((a, b) => b[1].attended - a[1].attended).map(([d, v]) => ({
          label: d, pct: Math.round((v.attended / maxH) * 100), text: v.attended + 'h att / ' + v.scheduled + 'h sched'
        }));
        grid.appendChild(barCard('Attended vs Scheduled Hours by Dept', deptRows, 'bg-accent'));
      }

      // --- 12. Notifications & Reminders + 13. Activity History ---
      function renderRemindersAndAudit() {
        const reminders = [];
        PROGRAMMES.filter(p => p.status === 'Upcoming' || p.status === 'Ongoing').forEach(p => {
          const nextSess = p.sessions.find(s => s.status === 'Scheduled');
          if (nextSess) reminders.push({ title: p.id + ': Upcoming Session (' + nextSess.date + ')', detail: nextSess.title + ' · Trainer: ' + getTrainerName(nextSess.trainerId) });
        });
        const pendingGaps = SKILL_GAPS.filter(g => g.status === 'Pending Review');
        if (pendingGaps.length) reminders.push({ title: pendingGaps.length + ' Skill Gap Assessment(s) Awaiting Review', detail: pendingGaps.map(g => g.category).join(', ') });
        const draftProgs = PROGRAMMES.filter(p => p.status === 'Draft');
        if (draftProgs.length) reminders.push({ title: draftProgs.length + ' Draft Programme(s) Awaiting Launch', detail: draftProgs.map(p => p.id + ': ' + p.title).join(', ') });

        const remList = document.getElementById('reminders-list');
        const dropList = document.getElementById('notif-dropdown-list');
        clearEl(remList);
        clearEl(dropList);
        reminders.forEach(r => {
          const item = el('div', 'p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-0.5');
          item.appendChild(el('p', 'font-label text-label-md text-light-on-surface', r.title));
          item.appendChild(el('p', 'font-body text-body-sm text-light-on-surface-variant', r.detail));
          remList.appendChild(item);

          const dItem = el('div', 'py-2 first:pt-0 last:pb-0');
          dItem.appendChild(el('p', 'font-label text-label-sm text-light-on-surface', r.title));
          dItem.appendChild(el('p', 'font-body text-label-sm text-light-on-surface-variant', r.detail));
          dropList.appendChild(dItem);
        });

        const audit = document.getElementById('activity-timeline');
        clearEl(audit);
        ACTIVITY_LOG.slice(0, 12).forEach(a => {
          const row = el('div', 'py-2.5 flex flex-wrap items-center justify-between gap-2');
          const left = el('div', 'flex flex-wrap items-baseline gap-2');
          left.appendChild(el('span', 'px-2 py-0.5 rounded-full bg-light-surface-container text-light-on-surface-variant font-label text-label-sm', a.actor));
          left.appendChild(el('span', 'font-mono text-label-sm text-light-primary', '[' + a.ref + ']'));
          left.appendChild(el('span', 'font-body text-body-sm text-light-on-surface', a.action));
          row.appendChild(left);
          row.appendChild(el('span', 'font-mono text-label-sm tabular-nums text-light-on-surface-variant', a.time));
          audit.appendChild(row);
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
          const idx = modalStack.findIndex(e => e.id === id);
          if (idx !== -1) modalStack.splice(idx, 1);
          if (!activeModalEntry) document.body.style.overflow = '';
        }
      }
      document.querySelectorAll('[data-close-modal]').forEach(b => b.addEventListener('click', () => closeModal(b.getAttribute('data-close-modal'))));
      ['prog-workspace-modal', 'prog-form-modal', 'session-modal', 'trainer-modal', 'enrol-modal', 'attendance-modal', 'gap-modal', 'assessment-modal', 'cert-modal', 'cancel-prog-modal', 'part-history-modal'].forEach(id => {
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

      // --- Modal Form Handlers ---
      function populateTrainerSelect(selectEl) {
        clearEl(selectEl);
        TRAINERS.filter(t => t.status === 'Active').forEach(t => {
          const o = el('option', '', t.name + ' (' + t.spec + ')');
          o.value = t.id;
          selectEl.appendChild(o);
        });
      }

      function openProgrammeFormModal(p) {
        document.getElementById('pf-error').hidden = true;
        document.getElementById('prog-form').reset();
        populateTrainerSelect(document.getElementById('pf-trainer'));
        if (p) {
          document.getElementById('prog-form-title').textContent = 'Edit Training Programme (' + p.id + ')';
          document.getElementById('pf-id').value = p.id;
          document.getElementById('pf-title').value = p.title;
          document.getElementById('pf-cat').value = p.category;
          document.getElementById('pf-format').value = p.format;
          document.getElementById('pf-trainer').value = p.trainerId;
          document.getElementById('pf-status').value = p.status;
          document.getElementById('pf-start').value = p.startDate;
          document.getElementById('pf-end').value = p.endDate;
          document.getElementById('pf-hours').value = String(p.hours);
          document.getElementById('pf-cap').value = String(p.capacity);
          document.getElementById('pf-location').value = p.location;
          document.getElementById('pf-desc').value = p.description;
          document.getElementById('pf-obj').value = p.objectives;
        } else {
          document.getElementById('prog-form-title').textContent = 'Create Training Programme';
          document.getElementById('pf-id').value = '';
          document.getElementById('pf-start').value = daysOffsetISO(7);
          document.getElementById('pf-end').value = daysOffsetISO(14);
        }
        openModal('prog-form-modal', 'prog-form-title');
      }
      document.getElementById('open-create-prog-btn').addEventListener('click', () => openProgrammeFormModal(null));
      document.getElementById('prog-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('pf-error');
        const id = document.getElementById('pf-id').value;
        const title = document.getElementById('pf-title').value.trim();
        const category = document.getElementById('pf-cat').value;
        const format = document.getElementById('pf-format').value;
        const trainerId = document.getElementById('pf-trainer').value;
        const status = document.getElementById('pf-status').value;
        const startDate = document.getElementById('pf-start').value;
        const endDate = document.getElementById('pf-end').value;
        const hours = Number(document.getElementById('pf-hours').value);
        const capacity = Number(document.getElementById('pf-cap').value);
        const location = document.getElementById('pf-location').value.trim();
        const description = document.getElementById('pf-desc').value.trim();
        const objectives = document.getElementById('pf-obj').value.trim();

        if (!title || !isValidISODate(startDate) || !isValidISODate(endDate) || endDate < startDate || !Number.isFinite(hours) || hours < 1 || !Number.isFinite(capacity) || !Number.isInteger(capacity) || capacity < 1 || !location || !description || !objectives) {
          err.textContent = 'Please complete all fields, use a whole-number capacity, and ensure End Date is on or after Start Date.';
          err.hidden = false;
          return;
        }
        const assignedTrainer = TRAINERS.find(t => t.id === trainerId);
        if (!assignedTrainer || assignedTrainer.status !== 'Active') {
          err.textContent = 'Lead trainer must be an active trainer in the roster.';
          err.hidden = false;
          return;
        }
        if (id) {
          const ex = PROGRAMMES.find(x => x.id === id);
          if (!ex) { err.textContent = 'Programme record not found.'; err.hidden = false; return; }
          const activeEnrCount = getProgEnrolments(id).length;
          if (capacity < activeEnrCount) {
            err.textContent = 'Capacity (' + capacity + ') cannot be lower than existing active enrolments (' + activeEnrCount + ').';
            err.hidden = false;
            return;
          }
          if (status === 'Completed') {
            const hasActiveSession = ex.sessions.some(s => s.status !== 'Cancelled');
            const allDone = ex.sessions.every(s => s.status === 'Completed' || s.status === 'Cancelled');
            if (!ex.sessions.length || !hasActiveSession || !allDone) {
              err.textContent = 'Programme cannot be marked Completed until at least one non-cancelled session exists and all sessions are Completed or Cancelled.';
              err.hidden = false;
              return;
            }
          }
          Object.assign(ex, { title, category, format, trainerId, status, startDate, endDate, hours, capacity, location, description, objectives });
          ex.history.unshift({ time: formatStamp(), actor: CURRENT_USER, text: 'Updated programme details (' + status + ').' });
          logActivity('Updated training programme ' + ex.id + '.', ex.id);
          showBanner('Updated ' + ex.id + '.');
        } else {
          if (status === 'Completed') {
            err.textContent = 'New programmes cannot be created directly as Completed before sessions are delivered.';
            err.hidden = false;
            return;
          }
          const np = {
            id: 'TRG-' + (nextProgSeq++), title, category, description, objectives,
            outcomes: 'Learning outcomes tracked via pre/post assessments.',
            materials: 'Facilitator guide and participant workbook.',
            trainerId, format, startDate, endDate, hours, capacity, location, status, reopenedBy: '',
            sessions: [], history: [{ time: formatStamp(), actor: CURRENT_USER, text: 'Created programme (' + status + ').' }]
          };
          PROGRAMMES.unshift(np);
          logActivity('Created training programme ' + np.id + ' (' + title + ').', np.id);
          showBanner('Created programme ' + np.id + '.');
        }
        closeModal('prog-form-modal');
        refreshAll();
      });

      function openSessionModal(p) {
        if (p.status === 'Completed' || p.status === 'Cancelled') {
          showBanner('Completed or cancelled programmes cannot accept new sessions without reopening.');
          return;
        }
        document.getElementById('sf-error').hidden = true;
        document.getElementById('session-form').reset();
        document.getElementById('sf-prog-id').value = p.id;
        document.getElementById('sf-prog-label').textContent = p.id + ' (' + p.startDate + ' to ' + p.endDate + ')';
        document.getElementById('sf-date').value = p.startDate;
        populateTrainerSelect(document.getElementById('sf-trainer'));
        document.getElementById('sf-trainer').value = p.trainerId;
        openModal('session-modal', 'session-modal-title');
      }
      document.getElementById('session-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('sf-error');
        const progId = document.getElementById('sf-prog-id').value;
        const p = PROGRAMMES.find(x => x.id === progId);
        if (!p) { err.textContent = 'Target programme not found.'; err.hidden = false; return; }
        if (p.status === 'Completed' || p.status === 'Cancelled') {
          err.textContent = 'Completed or cancelled programmes cannot accept new sessions.';
          err.hidden = false;
          return;
        }
        const module = document.getElementById('sf-module').value.trim();
        const title = document.getElementById('sf-title').value.trim();
        const date = document.getElementById('sf-date').value;
        const time = document.getElementById('sf-time').value.trim();
        const trainerId = document.getElementById('sf-trainer').value;
        const topics = document.getElementById('sf-topics').value.trim();
        if (!module || !title || !isValidISODate(date) || !time || !topics) {
          err.textContent = 'All session fields are required.';
          err.hidden = false;
          return;
        }
        const sessTrainer = TRAINERS.find(t => t.id === trainerId);
        if (!sessTrainer || sessTrainer.status !== 'Active') {
          err.textContent = 'Assigned session trainer must be an active trainer.';
          err.hidden = false;
          return;
        }
        if (date < p.startDate || date > p.endDate) {
          err.textContent = 'Session date must fall within programme period (' + p.startDate + ' to ' + p.endDate + ').';
          err.hidden = false;
          return;
        }
        const ns = { id: 'SES-' + Date.now().toString().slice(-4), module, title, topics, date, time, trainerId, status: 'Scheduled' };
        p.sessions.push(ns);
        p.history.unshift({ time: formatStamp(), actor: CURRENT_USER, text: 'Added session "' + title + '" on ' + date + '.' });
        logActivity('Added session to ' + p.id + ' (' + date + ').', p.id);
        showBanner('Added session to ' + p.id + '.');
        closeModal('session-modal');
        refreshAll();
      });

      function openTrainerModal(t) {
        document.getElementById('tf-error').hidden = true;
        document.getElementById('trainer-form').reset();
        if (t) {
          document.getElementById('trainer-modal-title').textContent = 'Edit Trainer (' + t.id + ')';
          document.getElementById('tf-id').value = t.id;
          document.getElementById('tf-name').value = t.name;
          document.getElementById('tf-spec').value = t.spec;
          document.getElementById('tf-contact').value = t.contact;
          document.getElementById('tf-avail').value = t.avail;
          document.getElementById('tf-status').value = t.status;
        } else {
          document.getElementById('trainer-modal-title').textContent = 'Add Trainer / Facilitator';
          document.getElementById('tf-id').value = '';
        }
        openModal('trainer-modal', 'trainer-modal-title');
      }
      document.getElementById('open-add-trainer-btn').addEventListener('click', () => openTrainerModal(null));
      document.getElementById('trainer-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('tf-error');
        const id = document.getElementById('tf-id').value;
        const name = document.getElementById('tf-name').value.trim();
        const spec = document.getElementById('tf-spec').value.trim();
        const contact = document.getElementById('tf-contact').value.trim();
        const avail = document.getElementById('tf-avail').value.trim();
        const status = document.getElementById('tf-status').value;
        if (!name || !spec || !contact || !avail) { err.textContent = 'All trainer fields are required.'; err.hidden = false; return; }
        const dupEmail = TRAINERS.some(x => x.id !== id && x.contact.trim().toLowerCase() === contact.toLowerCase());
        if (dupEmail) {
          err.textContent = 'A trainer with contact email "' + contact + '" already exists.';
          err.hidden = false;
          return;
        }
        if (id) {
          const ex = TRAINERS.find(x => x.id === id);
          if (ex) Object.assign(ex, { name, spec, contact, avail, status });
          logActivity('Updated trainer ' + name + '.', id);
          showBanner('Updated trainer ' + name + '.');
        } else {
          const nt = { id: 'TRN-0' + (nextTrainerSeq++), name, spec, contact, avail, status };
          TRAINERS.push(nt);
          logActivity('Added trainer ' + name + '.', nt.id);
          showBanner('Added trainer ' + name + '.');
        }
        closeModal('trainer-modal');
        refreshAll();
      });

      function openEnrolModal(preProgId) {
        document.getElementById('ef-error').hidden = true;
        const pSel = document.getElementById('ef-prog');
        clearEl(pSel);
        PROGRAMMES.filter(p => p.status !== 'Cancelled' && p.status !== 'Completed').forEach(p => {
          const o = el('option', '', p.id + ' — ' + p.title);
          o.value = p.id;
          pSel.appendChild(o);
        });
        if (preProgId && Array.from(pSel.options).some(o => o.value === preProgId)) pSel.value = preProgId;

        const partSel = document.getElementById('ef-part');
        clearEl(partSel);
        PARTICIPANTS.forEach(pt => {
          const o = el('option', '', pt.name + ' (' + pt.role + ' · ' + pt.dept + ')');
          o.value = pt.id;
          partSel.appendChild(o);
        });
        openModal('enrol-modal', 'enrol-modal-title');
      }
      document.getElementById('open-enrol-btn').addEventListener('click', () => openEnrolModal(''));
      document.getElementById('enrol-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('ef-error');
        const progId = document.getElementById('ef-prog').value;
        const participantId = document.getElementById('ef-part').value;
        const prog = PROGRAMMES.find(p => p.id === progId);
        const part = getParticipant(participantId);
        if (!prog || !part) { err.textContent = 'Select a valid programme and participant.'; err.hidden = false; return; }
        if (ENROLMENTS.some(x => x.progId === progId && x.participantId === participantId && x.regStatus !== 'Withdrawn')) {
          err.textContent = part.name + ' is already enrolled in ' + prog.id + '. Duplicate enrolments are not allowed.';
          err.hidden = false;
          return;
        }
        if (getProgEnrolments(progId).length >= prog.capacity) {
          err.textContent = prog.id + ' has reached maximum capacity (' + prog.capacity + ').';
          err.hidden = false;
          return;
        }
        ENROLMENTS.push({ progId, participantId, regStatus: 'Enrolled', completionDate: '' });
        prog.history.unshift({ time: formatStamp(), actor: CURRENT_USER, text: 'Enrolled ' + part.name + ' (' + part.id + ').' });
        logActivity('Enrolled ' + part.name + ' in ' + prog.id + '.', prog.id);
        showBanner('Enrolled ' + part.name + ' in ' + prog.id + '.');
        closeModal('enrol-modal');
        refreshAll();
      });

      function openAttendanceModal(prog, sess) {
        document.getElementById('af-error').hidden = true;
        document.getElementById('af-prog-id').value = prog.id;
        document.getElementById('af-sess-id').value = sess.id;
        document.getElementById('af-sess-label').textContent = prog.id + ' · ' + sess.title + ' (' + sess.date + ')';
        document.getElementById('af-reason').value = '';
        const rows = document.getElementById('af-rows');
        clearEl(rows);
        const enr = getProgEnrolments(prog.id);
        if (!enr.length) {
          rows.appendChild(el('p', 'text-body-sm text-light-on-surface-variant', 'No enrolled participants to record attendance for.'));
        } else {
          enr.forEach(e => {
            const pt = getParticipant(e.participantId);
            if (!pt) return;
            const existing = ATTENDANCE.find(a => a.progId === prog.id && a.sessionId === sess.id && a.participantId === pt.id);
            const row = el('div', 'flex items-center justify-between gap-3 p-2.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant');
            row.appendChild(el('span', 'font-label text-label-md text-light-on-surface', pt.name + ' (' + pt.role + ')'));
            const sel = el('select', 'rounded-lg border-light-outline-variant bg-light-surface-container-lowest text-body-sm');
            sel.setAttribute('data-att-part', pt.id);
            const placeholder = el('option', '', '-- Select status --');
            placeholder.value = '';
            sel.appendChild(placeholder);
            ['Present', 'Absent', 'Excused'].forEach(st => {
              const o = el('option', '', st);
              o.value = st;
              sel.appendChild(o);
            });
            sel.value = existing ? existing.status : '';
            row.appendChild(sel);
            rows.appendChild(row);
          });
        }
        openModal('attendance-modal', 'att-modal-title');
      }
      document.getElementById('attendance-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('af-error');
        const progId = document.getElementById('af-prog-id').value;
        const sessId = document.getElementById('af-sess-id').value;
        const reason = document.getElementById('af-reason').value.trim();
        const prog = PROGRAMMES.find(p => p.id === progId);
        const sess = prog ? prog.sessions.find(s => s.id === sessId) : null;
        if (!prog || !sess) { err.textContent = 'Invalid programme or session reference.'; err.hidden = false; return; }
        if (sess.status === 'Cancelled' || prog.status === 'Cancelled') {
          err.textContent = 'Attendance cannot be recorded for a cancelled programme or session.';
          err.hidden = false;
          return;
        }
        if (!reason) { err.textContent = 'Enter an attendance note or correction reason.'; err.hidden = false; return; }

        const activeEnr = getProgEnrolments(prog.id);
        if (!activeEnr.length) {
          err.textContent = 'At least one actively enrolled participant is required to record attendance.';
          err.hidden = false;
          return;
        }
        const selects = Array.from(document.querySelectorAll('[data-att-part]'));
        const validStatuses = ['Present', 'Absent', 'Excused'];
        const missingParticipant = activeEnr.some(enr => {
          const sel = selects.find(s => s.getAttribute('data-att-part') === enr.participantId);
          return !sel || !validStatuses.includes(sel.value);
        });
        if (missingParticipant || selects.some(s => !activeEnr.some(enr => enr.participantId === s.getAttribute('data-att-part')))) {
          err.textContent = 'Select a valid status (Present, Absent, or Excused) for every enrolled participant.';
          err.hidden = false;
          return;
        }

        const stamp = formatStamp();
        selects.forEach(sel => {
          const partId = sel.getAttribute('data-att-part');
          const newStatus = sel.value;
          const pt = getParticipant(partId);
          const existing = ATTENDANCE.find(a => a.progId === progId && a.sessionId === sessId && a.participantId === partId);
          if (existing) {
            if (existing.status !== newStatus) {
              ATTENDANCE_HISTORY.unshift({ progId, time: stamp, actor: CURRENT_USER, detail: sess.id + ' · ' + (pt ? pt.name : partId) + ' corrected ' + existing.status + ' → ' + newStatus + ' (' + reason + ').' });
              existing.status = newStatus;
            }
          } else {
            ATTENDANCE.push({ progId, sessionId: sessId, participantId: partId, status: newStatus });
            ATTENDANCE_HISTORY.unshift({ progId, time: stamp, actor: CURRENT_USER, detail: sess.id + ' · ' + (pt ? pt.name : partId) + ' recorded ' + newStatus + ' (' + reason + ').' });
          }
        });

        const allRecorded = activeEnr.every(enr => ATTENDANCE.some(a => a.progId === progId && a.sessionId === sessId && a.participantId === enr.participantId && validStatuses.includes(a.status)));
        const eligibleForCompletion = prog.status !== 'Cancelled' && prog.status !== 'Draft' && allRecorded;
        if (eligibleForCompletion) {
          sess.status = 'Completed';
          prog.history.unshift({ time: stamp, actor: CURRENT_USER, text: 'Session "' + sess.title + '" marked Completed after full attendance submission.' });
        }
        logActivity('Recorded attendance for ' + prog.id + ' (' + sess.title + ').', prog.id);
        showBanner(eligibleForCompletion ? 'Attendance saved and session marked Completed.' : 'Attendance saved (session remains ' + sess.status + ' while programme is ' + prog.status + ').');
        closeModal('attendance-modal');
        refreshAll();
      });

      function openGapModal(g) {
        document.getElementById('gf-error').hidden = true;
        document.getElementById('gap-form').reset();
        const recSel = document.getElementById('gf-rec');
        clearEl(recSel);
        PROGRAMMES.forEach(p => {
          const o = el('option', '', p.id + ' — ' + p.title);
          o.value = p.id;
          recSel.appendChild(o);
        });
        if (g) {
          document.getElementById('gap-modal-title').textContent = 'Edit / Review Skill Gap (' + g.id + ')';
          document.getElementById('gf-id').value = g.id;
          document.getElementById('gf-cat').value = g.category;
          document.getElementById('gf-teams').value = g.teams;
          document.getElementById('gf-req').value = String(g.req);
          document.getElementById('gf-curr').value = String(g.curr);
          document.getElementById('gf-gap-desc').value = g.gapDesc;
          document.getElementById('gf-pri').value = g.priority;
          document.getElementById('gf-status').value = g.status;
          document.getElementById('gf-rec').value = g.recProgId;
        } else {
          document.getElementById('gap-modal-title').textContent = 'Identify Skill Gap Assessment';
          document.getElementById('gf-id').value = '';
        }
        openModal('gap-modal', 'gap-modal-title');
      }
      document.getElementById('open-create-gap-btn').addEventListener('click', () => openGapModal(null));
      document.getElementById('add-gap-btn-2').addEventListener('click', () => openGapModal(null));
      document.getElementById('gap-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('gf-error');
        const id = document.getElementById('gf-id').value;
        const category = document.getElementById('gf-cat').value.trim();
        const teams = document.getElementById('gf-teams').value.trim();
        const req = Number(document.getElementById('gf-req').value);
        const curr = Number(document.getElementById('gf-curr').value);
        const gapDesc = document.getElementById('gf-gap-desc').value.trim();
        const priority = document.getElementById('gf-pri').value;
        const status = document.getElementById('gf-status').value;
        const recProgId = document.getElementById('gf-rec').value;
        if (!category || !teams || !gapDesc || !PROGRAMMES.some(p => p.id === recProgId)) {
          err.textContent = 'Complete all skill gap fields and select a valid recommended programme.';
          err.hidden = false;
          return;
        }
        if (!Number.isInteger(req) || req < 1 || req > 5 || !Number.isInteger(curr) || curr < 1 || curr > 5) {
          err.textContent = 'Required and Current skill levels must be whole numbers between 1 and 5.';
          err.hidden = false;
          return;
        }
        if (curr > req) {
          err.textContent = 'Current level (' + curr + ') cannot exceed Required level (' + req + ').';
          err.hidden = false;
          return;
        }
        const stamp = formatStamp();
        if (id) {
          const ex = SKILL_GAPS.find(x => x.id === id);
          if (!ex) { err.textContent = 'Skill gap record not found.'; err.hidden = false; return; }
          if (!Array.isArray(ex.history)) ex.history = [];
          ex.history.unshift({ time: stamp, actor: CURRENT_USER, detail: 'Updated levels ' + curr + '/' + req + ', priority ' + priority + ', status ' + status + '.' });
          Object.assign(ex, { category, teams, req, curr, gapDesc, priority, status, recProgId });
          logActivity('Updated skill gap assessment ' + id + ' (' + status + ').', id);
          showBanner('Updated skill gap ' + id + '.');
        } else {
          const ng = {
            id: 'GAP-0' + (nextGapSeq++), category, teams, req, curr, gapDesc, priority, recProgId, date: TODAY_ISO, status,
            history: [{ time: stamp, actor: CURRENT_USER, detail: 'Created skill gap (' + curr + '/' + req + ', ' + priority + ').' }]
          };
          SKILL_GAPS.unshift(ng);
          logActivity('Created skill gap assessment ' + ng.id + ' (' + category + ').', ng.id);
          showBanner('Created skill gap ' + ng.id + '.');
        }
        closeModal('gap-modal');
        refreshAll();
      });

      function openAssessmentModal(p) {
        document.getElementById('arf-error').hidden = true;
        document.getElementById('assessment-form').reset();
        document.getElementById('arf-prog-id').value = p.id;
        document.getElementById('arf-prog-label').textContent = p.id + ' — ' + p.title;
        const sel = document.getElementById('arf-part');
        clearEl(sel);
        getProgEnrolments(p.id).forEach(e => {
          const pt = getParticipant(e.participantId);
          if (!pt) return;
          const o = el('option', '', pt.name + ' (' + pt.id + ')');
          o.value = pt.id;
          sel.appendChild(o);
        });
        openModal('assessment-modal', 'assess-modal-title');
      }
      document.getElementById('assessment-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('arf-error');
        const progId = document.getElementById('arf-prog-id').value;
        const participantId = document.getElementById('arf-part').value;
        const preScore = Number(document.getElementById('arf-pre').value);
        const postScore = Number(document.getElementById('arf-post').value);
        const feedback = document.getElementById('arf-feedback').value.trim();
        const enr = ENROLMENTS.find(x => x.progId === progId && x.participantId === participantId && x.regStatus !== 'Withdrawn');
        if (!enr) { err.textContent = 'Participant must be actively enrolled in this programme.'; err.hidden = false; return; }
        if (!Number.isFinite(preScore) || preScore < 0 || preScore > 100 || !Number.isFinite(postScore) || postScore < 0 || postScore > 100 || !feedback) {
          err.textContent = 'Scores must be between 0 and 100, and feedback is required.';
          err.hidden = false;
          return;
        }
        const stamp = formatStamp();
        const revId = 'ASR-' + (nextAssessSeq++);
        ASSESSMENTS.unshift({ id: revId, progId, participantId, preScore, postScore, feedback, recordedBy: CURRENT_USER, recordedAt: stamp });
        if (isEligibleForCompletion(progId, participantId)) {
          enr.regStatus = 'Completed';
          enr.completionDate = TODAY_ISO;
        } else if (enr.regStatus === 'Completed') {
          enr.regStatus = 'Enrolled';
          enr.completionDate = '';
        }
        const pt = getParticipant(participantId);
        const prog = PROGRAMMES.find(x => x.id === progId);
        if (prog) prog.history.unshift({ time: stamp, actor: CURRENT_USER, text: 'Recorded assessment ' + revId + ' for ' + (pt ? pt.name : participantId) + ' (Pre ' + preScore + '%, Post ' + postScore + '%).' });
        logActivity('Submitted assessment revision ' + revId + ' for ' + (pt ? pt.name : participantId) + ' (' + progId + ': ' + postScore + '%).', progId);
        showBanner('Saved assessment revision ' + revId + ' (' + postScore + '%).');
        closeModal('assessment-modal');
        refreshAll();
      });

      let pendingCertTarget = null;
      function openCertModal(p, part) {
        if (!isEligibleForCompletion(p.id, part.id)) {
          showBanner(part.name + ' does not yet meet completion criteria (>=80% attendance and >=70% post-score).');
          return;
        }
        pendingCertTarget = { p, part };
        const card = document.getElementById('cert-preview-card');
        clearEl(card);
        card.appendChild(el('span', 'font-label text-label-sm text-accent uppercase tracking-wider', 'Vidya Setu Foundation · Demo Certificate Preview'));
        card.appendChild(el('h3', 'font-headline text-headline-md text-light-primary', part.name));
        card.appendChild(el('p', 'font-body text-body-sm text-light-on-surface-variant', 'Has successfully completed the training programme:'));
        card.appendChild(el('p', 'font-headline text-title-lg text-light-on-surface', p.title));
        card.appendChild(el('p', 'font-mono text-label-sm text-light-on-surface-variant', 'Demo Ref: CERT-DEMO-' + nextCertSeq + ' · Date: ' + TODAY_ISO));
        openModal('cert-modal', 'cert-modal-title');
      }
      document.getElementById('confirm-cert-btn').addEventListener('click', () => {
        if (!pendingCertTarget) return;
        const { p, part } = pendingCertTarget;
        const certId = 'CERT-DEMO-' + (nextCertSeq++);
        const ex = CERTIFICATES.find(c => c.progId === p.id && c.participantId === part.id);
        if (ex) {
          ex.certId = certId;
          ex.status = 'Prepared (Demo)';
          ex.issueDate = TODAY_ISO;
          ex.history.unshift(TODAY_ISO + ' · Prepared by ' + CURRENT_USER);
        } else {
          CERTIFICATES.push({ progId: p.id, participantId: part.id, certId, status: 'Prepared (Demo)', issueDate: TODAY_ISO, history: [TODAY_ISO + ' · Prepared by ' + CURRENT_USER] });
        }
        logActivity('Prepared demo certificate ' + certId + ' for ' + part.name + '.', p.id);
        showBanner('Prepared demo certificate ' + certId + ' for ' + part.name + '.');
        pendingCertTarget = null;
        closeModal('cert-modal');
        refreshAll();
      });

      let lifecycleModalMode = 'cancel';
      function openLifecycleModal(mode, p) {
        lifecycleModalMode = mode;
        document.getElementById('cpf-error').hidden = true;
        document.getElementById('cpf-id').value = p.id;
        document.getElementById('cpf-reason').value = '';
        const titleEl = document.getElementById('cancel-modal-title');
        const labelEl = document.querySelector('label[for="cpf-reason"]');
        const submitBtn = document.querySelector('#cancel-prog-form button[type="submit"]');
        if (mode === 'reopen') {
          titleEl.textContent = 'Reopen Training Programme (Authorised Action)';
          document.getElementById('cpf-summary').textContent = 'Reopen ' + p.id + ' — ' + p.title + ' from ' + p.status + ' to Ongoing? Your identity (' + CURRENT_USER + '), timestamp, and justification will be recorded in the audit trail.';
          if (labelEl) labelEl.textContent = 'Authorised Reopening Reason';
          if (submitBtn) {
            submitBtn.textContent = 'Confirm Reopening';
            submitBtn.className = 'px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm';
          }
        } else {
          titleEl.textContent = 'Cancel Training Programme';
          document.getElementById('cpf-summary').textContent = 'Cancel ' + p.id + ' — ' + p.title + '? Enrolled participants and historical records will be preserved.';
          if (labelEl) labelEl.textContent = 'Cancellation Reason';
          if (submitBtn) {
            submitBtn.textContent = 'Confirm Cancellation';
            submitBtn.className = 'px-4 py-2 rounded-full bg-light-error text-light-on-error font-label text-label-sm';
          }
        }
        openModal('cancel-prog-modal', 'cancel-modal-title');
      }
      document.getElementById('cancel-prog-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('cpf-error');
        const id = document.getElementById('cpf-id').value;
        const reason = document.getElementById('cpf-reason').value.trim();
        const p = PROGRAMMES.find(x => x.id === id);
        if (!p) { err.textContent = 'Programme not found.'; err.hidden = false; return; }
        if (!reason) {
          err.textContent = lifecycleModalMode === 'reopen' ? 'Authorised reopening reason is required.' : 'Cancellation reason is required.';
          err.hidden = false;
          return;
        }
        const stamp = formatStamp();
        if (lifecycleModalMode === 'reopen') {
          const prevStatus = p.status;
          p.status = 'Ongoing';
          p.reopenedBy = CURRENT_USER + ' @ ' + stamp;
          p.history.unshift({ time: stamp, actor: CURRENT_USER, text: 'Authorised reopening from ' + prevStatus + ' to Ongoing — ' + reason });
          logActivity('Reopened training programme ' + p.id + ' from ' + prevStatus + ' (' + reason + ').', p.id);
          showBanner('Reopened ' + p.id + ' to Ongoing.');
        } else {
          p.status = 'Cancelled';
          p.sessions.forEach(s => { if (s.status === 'Scheduled') s.status = 'Cancelled'; });
          p.history.unshift({ time: stamp, actor: CURRENT_USER, text: 'Programme cancelled — ' + reason });
          logActivity('Cancelled training programme ' + p.id + ' (' + reason + ').', p.id);
          showBanner('Cancelled ' + p.id + '.');
        }
        closeModal('cancel-prog-modal');
        refreshAll();
      });

      function openParticipantHistoryModal(part) {
        document.getElementById('phm-title').textContent = part.name + ' (' + part.id + ') — Training History';
        const body = document.getElementById('phm-body');
        clearEl(body);
        body.appendChild(el('p', 'font-body text-body-sm text-light-on-surface-variant', part.role + ' · ' + part.dept + ' · Private internal NGO workspace record.'));
        const enr = ENROLMENTS.filter(e => e.participantId === part.id);
        if (!enr.length) {
          body.appendChild(el('p', 'text-body-sm text-light-on-surface-variant', 'No training enrolments recorded.'));
        } else {
          enr.forEach(e => {
            const p = PROGRAMMES.find(x => x.id === e.progId);
            const attPct = getParticipantProgAttendancePct(e.progId, part.id);
            const assess = getLatestAssessment(e.progId, part.id);
            const revCount = getParticipantAssessments(e.progId, part.id).length;
            const cert = CERTIFICATES.find(c => c.progId === e.progId && c.participantId === part.id);
            const box = el('div', 'p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-1');
            box.appendChild(el('span', 'font-label text-label-md text-light-on-surface', (p ? p.id + ': ' + p.title : e.progId) + ' [' + e.regStatus + ']'));
            box.appendChild(el('span', 'font-mono text-label-sm text-light-on-surface-variant', 'Attendance: ' + attPct + '% · Latest Assessment: ' + (assess ? assess.preScore + '% → ' + assess.postScore + '% (' + revCount + ' rev)' : 'Pending') + ' · Certificate: ' + (cert ? cert.status : 'None')));
            body.appendChild(box);
          });
        }
        openModal('part-history-modal', 'phm-title');
      }

      // --- Refresh & Wiring ---
      function refreshAll() {
        renderKPIs();
        renderDirectory();
        renderSkillGaps();
        renderCalendar();
        renderTrainers();
        renderParticipants();
        renderCertificates();
        renderAnalytics();
        renderRemindersAndAudit();
      }

      document.getElementById('header-search-input').addEventListener('input', e => { state.search = e.target.value; state.page = 1; document.getElementById('prog-search').value = state.search; renderDirectory(); });
      document.getElementById('prog-search').addEventListener('input', e => { state.search = e.target.value; state.page = 1; document.getElementById('header-search-input').value = state.search; renderDirectory(); });
      document.getElementById('prog-category').addEventListener('change', e => { state.category = e.target.value; state.page = 1; renderDirectory(); });
      document.getElementById('prog-status').addEventListener('change', e => { state.status = e.target.value; state.page = 1; renderDirectory(); });
      document.getElementById('prog-date-filter').addEventListener('change', e => { state.dateFilter = e.target.value; state.page = 1; renderDirectory(); });
      document.getElementById('prog-sort').addEventListener('change', e => { state.sortBy = e.target.value; renderDirectory(); });
      document.getElementById('prog-page-size').addEventListener('change', e => { state.pageSize = Number(e.target.value); state.page = 1; renderDirectory(); });
      document.getElementById('prog-prev-btn').addEventListener('click', () => { if (state.page > 1) { state.page--; renderDirectory(); } });
      document.getElementById('prog-next-btn').addEventListener('click', () => { state.page++; renderDirectory(); });
      document.getElementById('reset-filters-btn').addEventListener('click', () => {
        state.search = ''; state.category = 'all'; state.status = 'all'; state.dateFilter = 'all'; state.sortBy = 'start-asc'; state.page = 1;
        document.getElementById('prog-search').value = '';
        document.getElementById('header-search-input').value = '';
        document.getElementById('prog-category').value = 'all';
        document.getElementById('prog-status').value = 'all';
        document.getElementById('prog-date-filter').value = 'all';
        document.getElementById('prog-sort').value = 'start-asc';
        renderDirectory();
      });

      document.querySelectorAll('.cal-view-btn').forEach(b => b.addEventListener('click', () => { state.calView = b.getAttribute('data-cal-view'); renderCalendar(); }));
      document.getElementById('cal-prev-btn').addEventListener('click', () => {
        if (state.calView === 'week') {
          state.calDate = new Date(state.calDate.getFullYear(), state.calDate.getMonth(), state.calDate.getDate() - 7);
        } else {
          state.calDate = new Date(state.calDate.getFullYear(), state.calDate.getMonth() - 1, 1);
        }
        renderCalendar();
      });
      document.getElementById('cal-next-btn').addEventListener('click', () => {
        if (state.calView === 'week') {
          state.calDate = new Date(state.calDate.getFullYear(), state.calDate.getMonth(), state.calDate.getDate() + 7);
        } else {
          state.calDate = new Date(state.calDate.getFullYear(), state.calDate.getMonth() + 1, 1);
        }
        renderCalendar();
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

