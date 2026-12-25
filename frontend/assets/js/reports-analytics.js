    (function () {
      'use strict';

      // --- Dynamic Date Helpers (never hardcode current year) ---
      const now = new Date();
      const CURRENT_YEAR = now.getFullYear();
      function toISODate(d) {
        const y = d.getFullYear();
        const m = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        return y + '-' + m + '-' + day;
      }
      function daysAgoISO(n) {
        const d = new Date(now.getTime());
        d.setDate(d.getDate() - n);
        return toISODate(d);
      }
      function monthsAgoISO(mCount) {
        const d = new Date(now.getTime());
        d.setMonth(d.getMonth() - mCount);
        return toISODate(d);
      }
      function formatTimeHHMM(d) {
        return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
      }

      const TODAY_ISO = toISODate(now);
      const YEAR_START_ISO = CURRENT_YEAR + '-01-01';

      function getDateWindow(rangeKey) {
        if (rangeKey === 'today') return { start: TODAY_ISO, end: TODAY_ISO, label: 'Today (' + TODAY_ISO + ')' };
        if (rangeKey === '7d') return { start: daysAgoISO(6), end: TODAY_ISO, label: 'Last 7 Days' };
        if (rangeKey === '30d') return { start: daysAgoISO(29), end: TODAY_ISO, label: 'Last 30 Days' };
        if (rangeKey === '3m') return { start: monthsAgoISO(3), end: TODAY_ISO, label: 'Last 3 Months' };
        if (rangeKey === '6m') return { start: monthsAgoISO(6), end: TODAY_ISO, label: 'Last 6 Months' };
        if (rangeKey === 'custom') return { start: state.customFrom, end: state.customTo, label: state.customFrom + ' to ' + state.customTo };
        return { start: YEAR_START_ISO, end: TODAY_ISO, label: 'This Year (' + CURRENT_YEAR + ')' };
      }

      function inRange(dateStr, win) {
        return dateStr >= win.start && dateStr <= win.end;
      }

      // --- Consistent Timestamped Sample Dataset (Vidya Setu Foundation, Demo Data) ---
      const PROJECTS = [
        { id: 'PRJ-01', name: 'Digital Learning Centres', dept: 'Education & Literacy', manager: 'Meera Nair', start: CURRENT_YEAR + '-01-15', target: CURRENT_YEAR + '-12-28', status: 'Active', lastActivity: TODAY_ISO },
        { id: 'PRJ-02', name: 'Clean Water Access', dept: 'Water & Sanitation', manager: 'Vikram Kulkarni', start: CURRENT_YEAR + '-02-01', target: CURRENT_YEAR + '-11-30', status: 'Completed', lastActivity: daysAgoISO(17) },
        { id: 'PRJ-03', name: 'Rural Maternal Health Drive', dept: 'Healthcare Outreach', manager: 'Ananya Deshmukh', start: CURRENT_YEAR + '-04-10', target: CURRENT_YEAR + '-12-31', status: 'Active', lastActivity: daysAgoISO(1) },
        { id: 'PRJ-04', name: 'Youth STEM & Career Bridge', dept: 'Community & Youth', manager: 'Priya Sharma', start: CURRENT_YEAR + '-05-18', target: (CURRENT_YEAR + 1) + '-02-15', status: 'Active', lastActivity: daysAgoISO(2) },
        { id: 'PRJ-05', name: 'Solar Evening Study Hubs', dept: 'Education & Literacy', manager: 'Meera Nair', start: CURRENT_YEAR + '-03-05', target: CURRENT_YEAR + '-10-20', status: 'Completed', lastActivity: daysAgoISO(58) },
        { id: 'PRJ-06', name: 'Urban Agroecology Pilots', dept: 'Operations & Logistics', manager: 'Vikram Kulkarni', start: CURRENT_YEAR + '-06-01', target: (CURRENT_YEAR + 1) + '-03-10', status: 'On Hold', lastActivity: daysAgoISO(24) },
        { id: 'PRJ-07', name: 'Mobile Diagnostic Clinics', dept: 'Healthcare Outreach', manager: 'Ananya Deshmukh', start: CURRENT_YEAR + '-09-12', target: (CURRENT_YEAR + 1) + '-04-30', status: 'Planning', lastActivity: daysAgoISO(5) },
        { id: 'PRJ-08', name: 'Flood Relief Shelter Prep', dept: 'Operations & Logistics', manager: 'Priya Sharma', start: CURRENT_YEAR + '-03-20', target: CURRENT_YEAR + '-08-15', status: 'Cancelled', lastActivity: daysAgoISO(124) }
      ];

      // Dated milestone/project-closure events for monthly project trends
      const PROJECT_EVENTS = [
        { date: daysAgoISO(165), projectId: 'PRJ-01', dept: 'Education & Literacy', milestones: 5, closed: 0 },
        { date: daysAgoISO(150), projectId: 'PRJ-02', dept: 'Water & Sanitation', milestones: 6, closed: 0 },
        { date: daysAgoISO(124), projectId: 'PRJ-08', dept: 'Operations & Logistics', milestones: 3, closed: 0 },
        { date: daysAgoISO(110), projectId: 'PRJ-05', dept: 'Education & Literacy', milestones: 7, closed: 0 },
        { date: daysAgoISO(85), projectId: 'PRJ-03', dept: 'Healthcare Outreach', milestones: 5, closed: 0 },
        { date: daysAgoISO(58), projectId: 'PRJ-05', dept: 'Education & Literacy', milestones: 4, closed: 1 },
        { date: daysAgoISO(40), projectId: 'PRJ-04', dept: 'Community & Youth', milestones: 5, closed: 0 },
        { date: daysAgoISO(17), projectId: 'PRJ-02', dept: 'Water & Sanitation', milestones: 6, closed: 1 },
        { date: daysAgoISO(6), projectId: 'PRJ-01', dept: 'Education & Literacy', milestones: 4, closed: 0 },
        { date: daysAgoISO(2), projectId: 'PRJ-04', dept: 'Community & Youth', milestones: 3, closed: 0 },
        { date: TODAY_ISO, projectId: 'PRJ-03', dept: 'Healthcare Outreach', milestones: 2, closed: 0 }
      ];

      // Volunteer profiles (privacy-masked: no phone, email, or address)
      const VOLUNTEERS = [
        { id: 'VOL-01', name: 'Aarav Joshi', dept: 'Education & Literacy', projectIds: ['PRJ-01', 'PRJ-05'], skill: 'Teaching & STEM', availability: 'Weekends', joinedDate: daysAgoISO(220), status: 'Active' },
        { id: 'VOL-02', name: 'Sneha Patil', dept: 'Healthcare Outreach', projectIds: ['PRJ-03'], skill: 'Healthcare Support', availability: 'Full-Time Field', joinedDate: daysAgoISO(190), status: 'Active' },
        { id: 'VOL-03', name: 'Kabir Deshpande', dept: 'Water & Sanitation', projectIds: ['PRJ-02', 'PRJ-06'], skill: 'Water & Sanitation', availability: 'Weekdays', joinedDate: daysAgoISO(175), status: 'Active' },
        { id: 'VOL-04', name: 'Neha Kulkarni', dept: 'Community & Youth', projectIds: ['PRJ-04'], skill: 'Teaching & STEM', availability: 'Weekends', joinedDate: daysAgoISO(130), status: 'Active' },
        { id: 'VOL-05', name: 'Riya Gokhale', dept: 'Education & Literacy', projectIds: ['PRJ-01'], skill: 'Tech & Data', availability: 'Remote / Advisory', joinedDate: daysAgoISO(22), status: 'New' },
        { id: 'VOL-06', name: 'Siddharth Rao', dept: 'Healthcare Outreach', projectIds: ['PRJ-07'], skill: 'Field Logistics', availability: 'Weekdays', joinedDate: daysAgoISO(95), status: 'On Leave' }
      ];

      // Timestamped volunteer activity logs (reconciles KPIs, charts, and tables)
      const VOLUNTEER_LOGS = [
        { date: daysAgoISO(160), volunteerId: 'VOL-01', projectId: 'PRJ-01', dept: 'Education & Literacy', hours: 42, tasks: 8 },
        { date: daysAgoISO(140), volunteerId: 'VOL-03', projectId: 'PRJ-02', dept: 'Water & Sanitation', hours: 56, tasks: 9 },
        { date: daysAgoISO(120), volunteerId: 'VOL-02', projectId: 'PRJ-03', dept: 'Healthcare Outreach', hours: 48, tasks: 8 },
        { date: daysAgoISO(95), volunteerId: 'VOL-01', projectId: 'PRJ-05', dept: 'Education & Literacy', hours: 52, tasks: 9 },
        { date: daysAgoISO(75), volunteerId: 'VOL-04', projectId: 'PRJ-04', dept: 'Community & Youth', hours: 46, tasks: 7 },
        { date: daysAgoISO(50), volunteerId: 'VOL-03', projectId: 'PRJ-02', dept: 'Water & Sanitation', hours: 44, tasks: 7 },
        { date: daysAgoISO(35), volunteerId: 'VOL-02', projectId: 'PRJ-03', dept: 'Healthcare Outreach', hours: 54, tasks: 9 },
        { date: daysAgoISO(20), volunteerId: 'VOL-05', projectId: 'PRJ-01', dept: 'Education & Literacy', hours: 38, tasks: 7 },
        { date: daysAgoISO(14), volunteerId: 'VOL-04', projectId: 'PRJ-04', dept: 'Community & Youth', hours: 40, tasks: 7 },
        { date: daysAgoISO(6), volunteerId: 'VOL-01', projectId: 'PRJ-01', dept: 'Education & Literacy', hours: 34, tasks: 6 },
        { date: daysAgoISO(4), volunteerId: 'VOL-06', projectId: 'PRJ-07', dept: 'Healthcare Outreach', hours: 22, tasks: 4 },
        { date: daysAgoISO(2), volunteerId: 'VOL-05', projectId: 'PRJ-01', dept: 'Education & Literacy', hours: 24, tasks: 4 },
        { date: TODAY_ISO, volunteerId: 'VOL-02', projectId: 'PRJ-03', dept: 'Healthcare Outreach', hours: 16, tasks: 3 }
      ];

      // Resource catalog & dated movements (received vs distributed reconcile to usable)
      const RESOURCES = [
        { id: 'RES-01', name: 'Primary Science & Numeracy Kits', category: 'Educational Materials', dept: 'Education & Literacy', projectIds: ['PRJ-01'] },
        { id: 'RES-02', name: 'Water Testing & Filtration Kits', category: 'Water & Sanitation', dept: 'Water & Sanitation', projectIds: ['PRJ-02'] },
        { id: 'RES-03', name: 'Maternal & First-Aid Packs', category: 'Medical Supplies', dept: 'Healthcare Outreach', projectIds: ['PRJ-03', 'PRJ-07'] },
        { id: 'RES-04', name: 'Solar Study Lamps', category: 'Equipment & Solar', dept: 'Education & Literacy', projectIds: ['PRJ-05', 'PRJ-01'] },
        { id: 'RES-05', name: 'Refurbished Learning Tablets', category: 'Equipment & Solar', dept: 'Community & Youth', projectIds: ['PRJ-04', 'PRJ-01'] },
        { id: 'RES-06', name: 'Community Hygiene & Soap Bundles', category: 'Water & Sanitation', dept: 'Operations & Logistics', projectIds: ['PRJ-02', 'PRJ-06'] }
      ];

      const RESOURCE_MOVEMENTS = [
        { date: daysAgoISO(165), resourceId: 'RES-01', projectId: 'PRJ-01', dept: 'Education & Literacy', type: 'received', qty: 420 },
        { date: daysAgoISO(140), resourceId: 'RES-01', projectId: 'PRJ-01', dept: 'Education & Literacy', type: 'distributed', qty: 210 },
        { date: daysAgoISO(20), resourceId: 'RES-01', projectId: 'PRJ-01', dept: 'Education & Literacy', type: 'distributed', qty: 145 },
        { date: daysAgoISO(155), resourceId: 'RES-02', projectId: 'PRJ-02', dept: 'Water & Sanitation', type: 'received', qty: 260 },
        { date: daysAgoISO(110), resourceId: 'RES-02', projectId: 'PRJ-02', dept: 'Water & Sanitation', type: 'distributed', qty: 150 },
        { date: daysAgoISO(25), resourceId: 'RES-02', projectId: 'PRJ-02', dept: 'Water & Sanitation', type: 'distributed', qty: 68 },
        { date: daysAgoISO(130), resourceId: 'RES-03', projectId: 'PRJ-03', dept: 'Healthcare Outreach', type: 'received', qty: 340 },
        { date: daysAgoISO(60), resourceId: 'RES-03', projectId: 'PRJ-03', dept: 'Healthcare Outreach', type: 'distributed', qty: 180 },
        { date: daysAgoISO(3), resourceId: 'RES-03', projectId: 'PRJ-03', dept: 'Healthcare Outreach', type: 'distributed', qty: 112 },
        { date: daysAgoISO(145), resourceId: 'RES-04', projectId: 'PRJ-05', dept: 'Education & Literacy', type: 'received', qty: 300 },
        { date: daysAgoISO(70), resourceId: 'RES-04', projectId: 'PRJ-05', dept: 'Education & Literacy', type: 'distributed', qty: 240 },
        { date: daysAgoISO(5), resourceId: 'RES-04', projectId: 'PRJ-01', dept: 'Education & Literacy', type: 'distributed', qty: 42 },
        { date: daysAgoISO(100), resourceId: 'RES-05', projectId: 'PRJ-04', dept: 'Community & Youth', type: 'received', qty: 120 },
        { date: daysAgoISO(15), resourceId: 'RES-05', projectId: 'PRJ-04', dept: 'Community & Youth', type: 'distributed', qty: 96 },
        { date: daysAgoISO(120), resourceId: 'RES-06', projectId: 'PRJ-06', dept: 'Operations & Logistics', type: 'received', qty: 500 },
        { date: daysAgoISO(45), resourceId: 'RES-06', projectId: 'PRJ-02', dept: 'Operations & Logistics', type: 'distributed', qty: 320 },
        { date: TODAY_ISO, resourceId: 'RES-06', projectId: 'PRJ-06', dept: 'Operations & Logistics', type: 'distributed', qty: 90 }
      ];

      const DEPARTMENTS = [
        { name: 'Education & Literacy', members: 9 },
        { name: 'Water & Sanitation', members: 6 },
        { name: 'Healthcare Outreach', members: 7 },
        { name: 'Community & Youth', members: 5 },
        { name: 'Operations & Logistics', members: 5 }
      ];

      // Dated team tasks (drives Pending Tasks KPI, Project Completion Rate, and Team Analytics)
      const TEAM_TASKS = [
        { id: 'TSK-01', projectId: 'PRJ-01', dept: 'Education & Literacy', date: daysAgoISO(120), status: 'Completed', count: 18, cycleDays: 3.0 },
        { id: 'TSK-02', projectId: 'PRJ-01', dept: 'Education & Literacy', date: daysAgoISO(12), status: 'Completed', count: 13, cycleDays: 3.2 },
        { id: 'TSK-03', projectId: 'PRJ-01', dept: 'Education & Literacy', date: daysAgoISO(3), status: 'Open', count: 4, cycleDays: 0 },
        { id: 'TSK-04', projectId: 'PRJ-01', dept: 'Education & Literacy', date: TODAY_ISO, status: 'Overdue', count: 1, cycleDays: 0 },
        { id: 'TSK-05', projectId: 'PRJ-02', dept: 'Water & Sanitation', date: daysAgoISO(90), status: 'Completed', count: 18, cycleDays: 2.5 },
        { id: 'TSK-06', projectId: 'PRJ-02', dept: 'Water & Sanitation', date: daysAgoISO(17), status: 'Completed', count: 10, cycleDays: 2.7 },
        { id: 'TSK-07', projectId: 'PRJ-03', dept: 'Healthcare Outreach', date: daysAgoISO(65), status: 'Completed', count: 12, cycleDays: 4.2 },
        { id: 'TSK-08', projectId: 'PRJ-03', dept: 'Healthcare Outreach', date: daysAgoISO(8), status: 'Completed', count: 7, cycleDays: 4.6 },
        { id: 'TSK-09', projectId: 'PRJ-03', dept: 'Healthcare Outreach', date: daysAgoISO(4), status: 'Open', count: 5, cycleDays: 0 },
        { id: 'TSK-10', projectId: 'PRJ-03', dept: 'Healthcare Outreach', date: TODAY_ISO, status: 'Overdue', count: 4, cycleDays: 0 },
        { id: 'TSK-11', projectId: 'PRJ-04', dept: 'Community & Youth', date: daysAgoISO(42), status: 'Completed', count: 9, cycleDays: 3.6 },
        { id: 'TSK-12', projectId: 'PRJ-04', dept: 'Community & Youth', date: daysAgoISO(6), status: 'Completed', count: 4, cycleDays: 4.0 },
        { id: 'TSK-13', projectId: 'PRJ-04', dept: 'Community & Youth', date: daysAgoISO(2), status: 'Open', count: 9, cycleDays: 0 },
        { id: 'TSK-14', projectId: 'PRJ-04', dept: 'Community & Youth', date: TODAY_ISO, status: 'Overdue', count: 2, cycleDays: 0 },
        { id: 'TSK-15', projectId: 'PRJ-05', dept: 'Education & Literacy', date: daysAgoISO(58), status: 'Completed', count: 22, cycleDays: 2.9 },
        { id: 'TSK-16', projectId: 'PRJ-06', dept: 'Operations & Logistics', date: daysAgoISO(45), status: 'Completed', count: 8, cycleDays: 4.1 },
        { id: 'TSK-17', projectId: 'PRJ-06', dept: 'Operations & Logistics', date: daysAgoISO(24), status: 'Overdue', count: 3, cycleDays: 0 },
        { id: 'TSK-18', projectId: 'PRJ-06', dept: 'Operations & Logistics', date: daysAgoISO(24), status: 'Open', count: 8, cycleDays: 0 },
        { id: 'TSK-19', projectId: 'PRJ-07', dept: 'Healthcare Outreach', date: daysAgoISO(10), status: 'Completed', count: 4, cycleDays: 3.9 },
        { id: 'TSK-20', projectId: 'PRJ-07', dept: 'Healthcare Outreach', date: daysAgoISO(5), status: 'Open', count: 13, cycleDays: 0 },
        { id: 'TSK-21', projectId: 'PRJ-08', dept: 'Operations & Logistics', date: daysAgoISO(124), status: 'Completed', count: 6, cycleDays: 4.0 },
        { id: 'TSK-22', projectId: 'PRJ-08', dept: 'Operations & Logistics', date: daysAgoISO(124), status: 'Open', count: 14, cycleDays: 0 }
      ];

      const BOTTLENECKS = [
        { title: 'Rural Maternal Health Drive — Pending Field Audits', projectId: 'PRJ-03', dept: 'Healthcare Outreach', overdue: 4, detail: '4 clinic verification checklists awaiting district coordinator sign-off.' },
        { title: 'Solar Study Lamps — Low Reserve Threshold', projectId: 'PRJ-01', dept: 'Education & Literacy', overdue: 1, detail: 'Usable stock dropped to 18 units (6% of received); replenishment request queued.' },
        { title: 'Urban Agroecology Pilots — Permit Hold', projectId: 'PRJ-06', dept: 'Operations & Logistics', overdue: 3, detail: 'Municipal site clearance delayed 12 days; 3 setup tasks paused.' }
      ];

      // Aggregated beneficiary impact records (zero PII)
      const IMPACT_RECORDS = [
        { date: daysAgoISO(155), projectId: 'PRJ-01', dept: 'Education & Literacy', zone: 'Pune District', communities: 8, recorded: 820, verified: 690 },
        { date: daysAgoISO(18), projectId: 'PRJ-01', dept: 'Education & Literacy', zone: 'Pune District', communities: 6, recorded: 600, verified: 490 },
        { date: daysAgoISO(130), projectId: 'PRJ-02', dept: 'Water & Sanitation', zone: 'Nashik Rural', communities: 7, recorded: 1310, verified: 1180 },
        { date: daysAgoISO(17), projectId: 'PRJ-02', dept: 'Water & Sanitation', zone: 'Nashik Rural', communities: 4, recorded: 840, verified: 760 },
        { date: daysAgoISO(58), projectId: 'PRJ-05', dept: 'Education & Literacy', zone: 'Satara Cluster', communities: 5, recorded: 890, verified: 840 },
        { date: daysAgoISO(32), projectId: 'PRJ-03', dept: 'Healthcare Outreach', zone: 'Satara Cluster', communities: 4, recorded: 640, verified: 510 },
        { date: TODAY_ISO, projectId: 'PRJ-03', dept: 'Healthcare Outreach', zone: 'Satara Cluster', communities: 2, recorded: 340, verified: 280 },
        { date: daysAgoISO(12), projectId: 'PRJ-04', dept: 'Community & Youth', zone: 'Pune District', communities: 4, recorded: 640, verified: 510 },
        { date: daysAgoISO(24), projectId: 'PRJ-06', dept: 'Operations & Logistics', zone: 'Mumbai Peri-Urban', communities: 5, recorded: 310, verified: 220 },
        { date: daysAgoISO(5), projectId: 'PRJ-07', dept: 'Healthcare Outreach', zone: 'Nagpur Belt', communities: 6, recorded: 180, verified: 120 },
        { date: daysAgoISO(124), projectId: 'PRJ-08', dept: 'Operations & Logistics', zone: 'Nagpur Belt', communities: 2, recorded: 150, verified: 150 }
      ];

      const INSIGHTS = [
        {
          id: 'INS-01', category: 'Deadline Alert', priority: 'High', projectId: 'PRJ-03', dept: 'Healthcare Outreach',
          title: 'Rural Maternal Health Drive approaching target date',
          explanation: 'Target completion is 14 days away with 9 open/overdue tasks remaining.',
          related: 'Rural Maternal Health Drive · Healthcare Outreach',
          action: 'Reallocate 2 field coordinators to clear clinic audit backlog this week.'
        },
        {
          id: 'INS-02', category: 'Resource Threshold', priority: 'High', projectId: 'PRJ-01', dept: 'Education & Literacy',
          title: 'Solar Study Lamps below 10% usable reserve',
          explanation: 'Only 18 of 300 received units remain usable (94% distributed).',
          related: 'Solar Evening Study Hubs · Education & Literacy',
          action: 'Trigger procurement review or check NGO Network Resource Exchange.'
        },
        {
          id: 'INS-03', category: 'Volunteer Trend', priority: 'Medium', projectId: 'PRJ-04', dept: 'Community & Youth',
          title: 'Weekend STEM mentoring logs increased',
          explanation: 'Community & Youth shifts recorded 86 volunteer hours across recent cohorts.',
          related: 'Youth STEM & Career Bridge · Community & Youth',
          action: 'Open 2 additional Saturday cohort slots to absorb volunteer capacity.'
        },
        {
          id: 'INS-04', category: 'Team Bottleneck', priority: 'Medium', projectId: 'PRJ-03', dept: 'Healthcare Outreach',
          title: 'Healthcare Outreach has 4 overdue tasks',
          explanation: 'Average completed task cycle time is 4.4 days, highest among active teams.',
          related: 'Healthcare Outreach Team',
          action: 'Review task dependencies during Tuesday operational stand-up.'
        },
        {
          id: 'INS-05', category: 'Progress Pace', priority: 'Low', projectId: 'PRJ-02', dept: 'Water & Sanitation',
          title: 'Clean Water Access achieved 100% task completion',
          explanation: 'All 28 planned tasks and 1,940 verified reach outcomes completed on schedule.',
          related: 'Clean Water Access · Water & Sanitation',
          action: 'Archive closure report and share learnings with Satara Cluster.'
        }
      ];

      const REPORT_TEMPLATES = [
        { id: 'RPT-PROJ', name: 'Project Performance Report', category: 'Project Performance', icon: 'folder_check_2', desc: 'Status distribution, weighted task completion %, and schedule progress.' },
        { id: 'RPT-VOL', name: 'Volunteer Activity Report', category: 'Volunteer Activity', icon: 'volunteer_activism', desc: 'Dated volunteer logs, hours contributed, skills mix, and availability.' },
        { id: 'RPT-RES', name: 'Resource Utilisation Report', category: 'Resource Utilisation', icon: 'inventory', desc: 'Received, distributed, and usable stock levels with utilisation %.' },
        { id: 'RPT-TEAM', name: 'Team Performance Report', category: 'Team Performance', icon: 'engineering', desc: 'Departmental task completions, overdue counts, and cycle-time averages.' },
        { id: 'RPT-IMP', name: 'Beneficiary Reach Report', category: 'Beneficiary Reach', icon: 'public', desc: 'Aggregated regional reach comparing field-recorded totals and verified outcomes.' },
        { id: 'RPT-ORG', name: 'Operational Summary Report', category: 'Operational Summary', icon: 'analytics', desc: 'Consolidated organisation-wide operational metrics across all five pillars.' }
      ];

      let reportSeq = 104;
      const REPORT_HISTORY = [
        { id: 'HIS-' + CURRENT_YEAR + '-104', name: 'Q4 Project Performance Summary', category: 'Project Performance', rangeKey: '3m', period: 'Last 3 Months', by: 'Rohan Mehta', date: daysAgoISO(2) + ' 16:40', status: 'Demo Snapshot', templateId: 'RPT-PROJ' },
        { id: 'HIS-' + CURRENT_YEAR + '-103', name: 'Volunteer Hours & Skills Review', category: 'Volunteer Activity', rangeKey: '30d', period: 'Last 30 Days', by: 'Meera Nair', date: daysAgoISO(5) + ' 11:15', status: 'Demo Snapshot', templateId: 'RPT-VOL' },
        { id: 'HIS-' + CURRENT_YEAR + '-102', name: 'Resource Utilisation Audit', category: 'Resource Utilisation', rangeKey: '6m', period: 'Last 6 Months', by: 'Vikram Kulkarni', date: daysAgoISO(9) + ' 09:30', status: 'Demo Snapshot', templateId: 'RPT-RES' },
        { id: 'HIS-' + CURRENT_YEAR + '-101', name: 'Regional Beneficiary Reach Brief', category: 'Beneficiary Reach', rangeKey: 'year', period: 'This Year (' + CURRENT_YEAR + ')', by: 'Ananya Deshmukh', date: daysAgoISO(14) + ' 14:20', status: 'Demo Snapshot', templateId: 'RPT-IMP' }
      ];

      // --- Filter State ---
      const state = {
        range: 'year',
        customFrom: daysAgoISO(30),
        customTo: TODAY_ISO,
        project: 'all',
        department: 'all',
        category: 'all',
        search: '',
        projChartMode: 'bar',
        projTableStatus: 'all',
        projTableManager: 'all',
        projTableSort: 'completion-desc',
        volStatusFilter: 'all',
        historyCatFilter: 'all'
      };

      // --- Safe DOM Helpers ---
      function el(tag, className, text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined && text !== null) node.textContent = String(text);
        return node;
      }
      function clearEl(node) {
        while (node.firstChild) node.removeChild(node.firstChild);
      }
      function showBanner(msg) {
        document.getElementById('status-banner-msg').textContent = msg;
        document.getElementById('status-banner').hidden = false;
      }

      // --- Chart Instances ---
      const charts = {};
      function mountChart(key, canvasId, config) {
        const canvas = document.getElementById(canvasId);
        if (!canvas || typeof Chart === 'undefined') return;
        if (charts[key]) charts[key].destroy();
        charts[key] = new Chart(canvas.getContext('2d'), config);
      }

      // --- Reconciled Scoped Computations ---
      function getFilteredProjects(rangeOverride) {
        const win = getDateWindow(rangeOverride || state.range);
        const q = state.search.trim().toLowerCase();
        return PROJECTS.filter(p => {
          if (state.project !== 'all' && p.id !== state.project) return false;
          if (state.department !== 'all' && p.dept !== state.department) return false;
          if (p.lastActivity < win.start || p.start > win.end) return false;
          if (q && !(p.name.toLowerCase().includes(q) || p.manager.toLowerCase().includes(q) || p.dept.toLowerCase().includes(q))) return false;
          return true;
        }).map(p => {
          const tasks = TEAM_TASKS.filter(t => t.projectId === p.id);
          const tasksDone = tasks.filter(t => t.status === 'Completed').reduce((s, t) => s + t.count, 0);
          const tasksTotal = tasks.reduce((s, t) => s + t.count, 0);
          const completion = tasksTotal ? Math.round((tasksDone / tasksTotal) * 100) : 0;
          return Object.assign({}, p, { tasksDone, tasksTotal, completion });
        });
      }

      function getFilteredVolunteerLogs(rangeOverride) {
        const win = getDateWindow(rangeOverride || state.range);
        const q = state.search.trim().toLowerCase();
        return VOLUNTEER_LOGS.filter(l => {
          if (!inRange(l.date, win)) return false;
          if (state.project !== 'all' && l.projectId !== state.project) return false;
          if (state.department !== 'all' && l.dept !== state.department) return false;
          if (q) {
            const v = VOLUNTEERS.find(vol => vol.id === l.volunteerId);
            const p = PROJECTS.find(pr => pr.id === l.projectId);
            const matchV = v && v.name.toLowerCase().includes(q);
            const matchP = p && p.name.toLowerCase().includes(q);
            if (!matchV && !matchP) return false;
          }
          return true;
        });
      }

      function getFilteredVolunteers(rangeOverride) {
        const q = state.search.trim().toLowerCase();
        const logs = getFilteredVolunteerLogs(rangeOverride);
        return VOLUNTEERS.filter(v => {
          if (state.project !== 'all' && !v.projectIds.includes(state.project)) return false;
          if (state.department !== 'all' && v.dept !== state.department) return false;
          if (state.volStatusFilter !== 'all' && v.status !== state.volStatusFilter) return false;
          if (q && !(v.name.toLowerCase().includes(q) || v.skill.toLowerCase().includes(q))) return false;
          return true;
        }).map(v => {
          const vLogs = logs.filter(l => l.volunteerId === v.id);
          const hours = vLogs.reduce((s, l) => s + l.hours, 0);
          const tasks = vLogs.reduce((s, l) => s + l.tasks, 0);
          const projNames = v.projectIds.map(pid => PROJECTS.find(p => p.id === pid)?.name || pid).join(', ');
          return Object.assign({}, v, { hours, tasks, projects: projNames });
        });
      }

      function getFilteredResources(rangeOverride) {
        const win = getDateWindow(rangeOverride || state.range);
        const q = state.search.trim().toLowerCase();
        return RESOURCES.filter(r => {
          if (state.project !== 'all' && !r.projectIds.includes(state.project)) return false;
          if (state.department !== 'all' && r.dept !== state.department) return false;
          if (q && !(r.name.toLowerCase().includes(q) || r.category.toLowerCase().includes(q))) return false;
          return true;
        }).map(r => {
          const movs = RESOURCE_MOVEMENTS.filter(m => m.resourceId === r.id && inRange(m.date, win) && (state.project === 'all' || m.projectId === state.project));
          const received = movs.filter(m => m.type === 'received').reduce((s, m) => s + m.qty, 0);
          const distributed = movs.filter(m => m.type === 'distributed').reduce((s, m) => s + m.qty, 0);
          const allMovsUpToEnd = RESOURCE_MOVEMENTS.filter(m => m.resourceId === r.id && m.date <= win.end);
          const cumRec = allMovsUpToEnd.filter(m => m.type === 'received').reduce((s, m) => s + m.qty, 0);
          const cumDist = allMovsUpToEnd.filter(m => m.type === 'distributed').reduce((s, m) => s + m.qty, 0);
          const usable = Math.max(0, cumRec - cumDist);
          return Object.assign({}, r, { received, distributed, usable });
        }).filter(r => r.received > 0 || r.distributed > 0 || (state.range === 'year' && r.usable > 0));
      }

      function getFilteredDepartments() {
        return DEPARTMENTS.filter(d => state.department === 'all' || d.name === state.department);
      }

      function getFilteredTasks(rangeOverride) {
        const win = getDateWindow(rangeOverride || state.range);
        return TEAM_TASKS.filter(t => {
          if (!inRange(t.date, win)) return false;
          if (state.project !== 'all' && t.projectId !== state.project) return false;
          if (state.department !== 'all' && t.dept !== state.department) return false;
          return true;
        });
      }

      function getFilteredImpact(rangeOverride) {
        const win = getDateWindow(rangeOverride || state.range);
        return IMPACT_RECORDS.filter(r => {
          if (!inRange(r.date, win)) return false;
          if (state.project !== 'all' && r.projectId !== state.project) return false;
          if (state.department !== 'all' && r.dept !== state.department) return false;
          return true;
        });
      }

      // --- Render KPI Cards (100% derived & reconciled) ---
      function renderKPIs() {
        const win = getDateWindow(state.range);
        const projs = getFilteredProjects();
        const volLogs = getFilteredVolunteerLogs();
        const res = getFilteredResources();
        const depts = getFilteredDepartments();

        const activeProjs = projs.filter(p => p.status === 'Active');
        const completedProjs = projs.filter(p => p.status === 'Completed');
        const activeProjIds = new Set(activeProjs.map(p => p.id));

        // Pending Tasks strictly across Active projects in scope
        const pendingTasks = TEAM_TASKS
          .filter(t => activeProjIds.has(t.projectId) && (t.status === 'Open' || t.status === 'Overdue') && inRange(t.date, win))
          .reduce((s, t) => s + t.count, 0);

        // Weighted task completion rate across non-cancelled projects
        const nonCancelled = projs.filter(p => p.status !== 'Cancelled');
        const sumDone = nonCancelled.reduce((s, p) => s + p.tasksDone, 0);
        const sumTotal = nonCancelled.reduce((s, p) => s + p.tasksTotal, 0);
        const weightedRate = sumTotal ? Math.round((sumDone / sumTotal) * 100) : 0;

        const engagedVols = new Set(volLogs.map(l => l.volunteerId)).size;
        const totalVolHours = volLogs.reduce((s, l) => s + l.hours, 0);
        const totalResDist = res.reduce((s, r) => s + r.distributed, 0);
        const activeMembers = depts.reduce((s, d) => s + d.members, 0);

        const kpis = [
          { label: 'Active Projects', value: String(activeProjs.length), sub: 'Active status in scope', meta: win.label, icon: 'rocket_launch' },
          { label: 'Completed Projects', value: String(completedProjs.length), sub: 'Closed in scope', meta: win.label, icon: 'task_alt' },
          { label: 'Volunteers With Logs', value: String(engagedVols), sub: 'Logged activity in range', meta: 'Matches Volunteer section', icon: 'volunteer_activism' },
          { label: 'Volunteer Hours Contributed', value: totalVolHours.toLocaleString(), sub: 'Sum of dated volunteer logs', meta: 'Matches Volunteer section', icon: 'schedule' },
          { label: 'Resources Distributed', value: totalResDist.toLocaleString(), sub: 'Units dispatched in range', meta: 'Matches Resource table', icon: 'local_shipping' },
          { label: 'Pending Tasks', value: String(pendingTasks), sub: 'Open/overdue on Active projects', meta: 'Excl. Hold/Cancel/Plan', icon: 'pending_actions' },
          { label: 'Project Completion Rate', value: weightedRate + '%', sub: 'Weighted tasks (' + sumDone + '/' + sumTotal + ')', meta: 'Excl. cancelled projects', icon: 'donut_large' },
          { label: 'Active Team Members', value: String(activeMembers), sub: 'Staff in filtered departments', meta: 'Org / Dept scope', icon: 'badge' }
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

          const mid = el('p', 'font-headline text-headline-lg text-light-on-surface tabular-nums', k.value);
          const bot = el('div', 'flex flex-wrap items-center justify-between gap-1 pt-1 border-t border-light-outline-variant/60');
          bot.appendChild(el('span', 'font-body text-label-sm text-light-on-surface-variant', k.sub));
          bot.appendChild(el('span', 'font-label text-label-sm text-light-secondary', k.meta));

          card.appendChild(top);
          card.appendChild(mid);
          card.appendChild(bot);
          grid.appendChild(card);
        });
      }

      // --- Render Project Analytics ---
      function renderProjectSection() {
        const win = getDateWindow(state.range);
        const projs = getFilteredProjects();
        document.getElementById('proj-total-count').textContent = projs.length + ' projects';

        const statuses = ['Planning', 'Active', 'On Hold', 'Completed', 'Cancelled'];
        const counts = statuses.map(s => projs.filter(p => p.status === s).length);

        mountChart('projStatus', 'chart-project-status', {
          type: 'doughnut',
          data: {
            labels: statuses,
            datasets: [{
              data: counts,
              backgroundColor: ['#D6A337', '#1B4332', '#7B5800', '#3F665C', '#BA1A1A'],
              borderWidth: 2,
              borderColor: '#FFFFFF'
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { position: 'bottom', labels: { boxWidth: 12, font: { family: 'Lato', size: 12 } } } }
          }
        });

        // Monthly trends derived from timestamped PROJECT_EVENTS
        const monthBuckets = {};
        PROJECT_EVENTS.filter(ev => inRange(ev.date, win) && (state.project === 'all' || ev.projectId === state.project) && (state.department === 'all' || ev.dept === state.department))
          .sort((a, b) => a.date.localeCompare(b.date))
          .forEach(ev => {
            const ym = ev.date.slice(0, 7);
            if (!monthBuckets[ym]) monthBuckets[ym] = { milestones: 0, closed: 0 };
            monthBuckets[ym].milestones += ev.milestones;
            monthBuckets[ym].closed += ev.closed;
          });
        const labels = Object.keys(monthBuckets).length ? Object.keys(monthBuckets) : [TODAY_ISO.slice(0, 7)];
        const milestoneSeries = Object.keys(monthBuckets).length ? labels.map(k => monthBuckets[k].milestones) : [0];
        const closedSeries = Object.keys(monthBuckets).length ? labels.map(k => monthBuckets[k].closed) : [0];

        mountChart('projTrends', 'chart-project-trends', {
          type: state.projChartMode,
          data: {
            labels: labels,
            datasets: [
              { label: 'Milestones Logged', data: milestoneSeries, backgroundColor: '#1B4332', borderColor: '#1B4332', tension: 0.35 },
              { label: 'Projects Closed', data: closedSeries, backgroundColor: '#D6A337', borderColor: '#D6A337', tension: 0.35 }
            ]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: { y: { beginAtZero: true } },
            plugins: { legend: { position: 'bottom', labels: { boxWidth: 12, font: { family: 'Lato', size: 12 } } } }
          }
        });

        let rows = projs.filter(p => {
          if (state.projTableStatus !== 'all' && p.status !== state.projTableStatus) return false;
          if (state.projTableManager !== 'all' && p.manager !== state.projTableManager) return false;
          return true;
        });

        rows.sort((a, b) => {
          if (state.projTableSort === 'completion-desc') return b.completion - a.completion;
          if (state.projTableSort === 'completion-asc') return a.completion - b.completion;
          if (state.projTableSort === 'target-asc') return a.target.localeCompare(b.target);
          return a.name.localeCompare(b.name);
        });

        const tbody = document.getElementById('project-table-body');
        clearEl(tbody);
        if (!rows.length) {
          const tr = el('tr');
          const td = el('td', 'py-8 px-4 text-center text-light-on-surface-variant', 'No projects match the selected date range and filters.');
          td.colSpan = 7;
          tr.appendChild(td);
          tbody.appendChild(tr);
          return;
        }

        const badgeClassMap = {
          Active: 'bg-light-primary-container text-light-on-primary-container',
          Completed: 'bg-light-secondary-container text-light-on-secondary-container',
          Planning: 'bg-light-tertiary-container text-light-on-tertiary-container',
          'On Hold': 'bg-light-surface-container-high text-light-on-surface',
          Cancelled: 'bg-light-error-container text-light-on-error-container'
        };

        rows.forEach(p => {
          const tr = el('tr', 'hover:bg-light-surface-container-low/60');
          const tdName = el('td', 'py-3 px-4 font-label text-label-md text-light-on-surface');
          tdName.appendChild(el('div', '', p.name));
          tdName.appendChild(el('div', 'font-body text-label-sm text-light-on-surface-variant', p.dept));
          tr.appendChild(tdName);

          tr.appendChild(el('td', 'py-3 px-4 text-light-on-surface', p.manager));
          tr.appendChild(el('td', 'py-3 px-4 font-mono text-label-sm tabular-nums text-light-on-surface-variant', p.start));
          tr.appendChild(el('td', 'py-3 px-4 font-mono text-label-sm tabular-nums text-light-on-surface-variant', p.target));

          const tdProg = el('td', 'py-3 px-4');
          const progWrap = el('div', 'flex items-center gap-2');
          const barBg = el('div', 'w-24 h-2 rounded-full bg-light-surface-container-high overflow-hidden');
          const barFill = el('div', 'h-full rounded-full bg-light-primary');
          barFill.style.width = p.completion + '%';
          barBg.appendChild(barFill);
          progWrap.appendChild(barBg);
          progWrap.appendChild(el('span', 'font-mono text-label-sm tabular-nums text-light-on-surface', p.completion + '%'));
          tdProg.appendChild(progWrap);
          tr.appendChild(tdProg);

          const tdStatus = el('td', 'py-3 px-4');
          tdStatus.appendChild(el('span', 'inline-flex px-2.5 py-0.5 rounded-full font-label text-label-sm ' + (badgeClassMap[p.status] || ''), p.status));
          tr.appendChild(tdStatus);

          tr.appendChild(el('td', 'py-3 px-4 text-right font-mono text-label-sm tabular-nums text-light-on-surface', p.tasksDone + ' / ' + p.tasksTotal));
          tbody.appendChild(tr);
        });
      }

      // --- Render Volunteer Analytics ---
      function renderVolunteerSection() {
        const win = getDateWindow(state.range);
        const vols = getFilteredVolunteers();
        const logs = getFilteredVolunteerLogs();

        const totalReg = vols.length;
        const activeInWindow = new Set(logs.map(l => l.volunteerId)).size;
        const newlyJoined = vols.filter(v => inRange(v.joinedDate, win)).length;
        const totalHours = logs.reduce((s, l) => s + l.hours, 0);
        const avgHours = activeInWindow ? (totalHours / activeInWindow).toFixed(1) : '0.0';
        const partRate = totalReg ? Math.round((activeInWindow / totalReg) * 100) : 0;

        const stats = [
          { label: 'Sample Roster', val: totalReg },
          { label: 'Active in Range', val: activeInWindow },
          { label: 'Joined in Range', val: newlyJoined },
          { label: 'Total Hours', val: totalHours.toLocaleString() },
          { label: 'Avg Hrs / Active', val: avgHours },
          { label: 'Participation Rate', val: partRate + '%' }
        ];
        const strip = document.getElementById('volunteer-stat-strip');
        clearEl(strip);
        stats.forEach(s => {
          const box = el('div', 'p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-0.5');
          box.appendChild(el('span', 'font-label text-label-sm text-light-on-surface-variant', s.label));
          box.appendChild(el('span', 'font-headline text-headline-sm text-light-on-surface tabular-nums', String(s.val)));
          strip.appendChild(box);
        });

        // Volunteer participation hours over time from dated logs
        const monthHours = {};
        logs.slice().sort((a, b) => a.date.localeCompare(b.date)).forEach(l => {
          const ym = l.date.slice(0, 7);
          monthHours[ym] = (monthHours[ym] || 0) + l.hours;
        });
        const mLabels = Object.keys(monthHours).length ? Object.keys(monthHours) : [TODAY_ISO.slice(0, 7)];
        const mData = Object.keys(monthHours).length ? mLabels.map(k => monthHours[k]) : [0];

        mountChart('volPart', 'chart-vol-participation', {
          type: 'line',
          data: {
            labels: mLabels,
            datasets: [{
              label: 'Logged Hours',
              data: mData,
              borderColor: '#1B4332',
              backgroundColor: 'rgba(27, 67, 50, 0.12)',
              fill: true,
              tension: 0.35
            }]
          },
          options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
        });

        // Volunteer hours by project
        const projHours = {};
        logs.forEach(l => { projHours[l.projectId] = (projHours[l.projectId] || 0) + l.hours; });
        const pKeys = Object.keys(projHours);
        mountChart('volHoursProj', 'chart-vol-hours-project', {
          type: 'bar',
          data: {
            labels: pKeys.length ? pKeys.map(id => { const nm = PROJECTS.find(p => p.id === id)?.name || id; return nm.length > 18 ? nm.slice(0, 18) + '…' : nm; }) : ['No logs in range'],
            datasets: [{ label: 'Volunteer Hours', data: pKeys.length ? pKeys.map(id => projHours[id]) : [0], backgroundColor: '#3F665C', borderRadius: 6 }]
          },
          options: { indexAxis: 'y', responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
        });

        // Skills & availability directly from filtered VOLUNTEERS
        const skillCounts = {};
        const availCounts = {};
        vols.forEach(v => {
          skillCounts[v.skill] = (skillCounts[v.skill] || 0) + 1;
          availCounts[v.availability] = (availCounts[v.availability] || 0) + 1;
        });

        mountChart('volSkills', 'chart-vol-skills', {
          type: 'doughnut',
          data: {
            labels: Object.keys(skillCounts),
            datasets: [{ data: Object.values(skillCounts), backgroundColor: ['#1B4332', '#3F665C', '#D6A337', '#7B5800', '#A5D0B9'], borderWidth: 2, borderColor: '#FFFFFF' }]
          },
          options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'right', labels: { boxWidth: 10, font: { family: 'Lato', size: 11 } } } } }
        });

        mountChart('volAvail', 'chart-vol-availability', {
          type: 'bar',
          data: {
            labels: Object.keys(availCounts),
            datasets: [{ label: 'Volunteers', data: Object.values(availCounts), backgroundColor: '#D6A337', borderRadius: 6 }]
          },
          options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } }, plugins: { legend: { display: false } } }
        });

        const tbody = document.getElementById('volunteer-table-body');
        clearEl(tbody);
        if (!vols.length) {
          const tr = el('tr');
          const td = el('td', 'py-6 px-4 text-center text-light-on-surface-variant', 'No sample volunteers match the selected filters.');
          td.colSpan = 5;
          tr.appendChild(td);
          tbody.appendChild(tr);
          return;
        }
        vols.slice().sort((a, b) => b.hours - a.hours).forEach(v => {
          const tr = el('tr', 'hover:bg-light-surface-container-low/60');
          tr.appendChild(el('td', 'py-3 px-4 font-label text-label-md text-light-on-surface', v.name));
          tr.appendChild(el('td', 'py-3 px-4 text-light-on-surface-variant', v.projects));
          tr.appendChild(el('td', 'py-3 px-4 text-right font-mono text-label-sm tabular-nums', v.hours + ' hrs'));
          tr.appendChild(el('td', 'py-3 px-4 text-right font-mono text-label-sm tabular-nums', String(v.tasks)));
          const tdSt = el('td', 'py-3 px-4');
          const stCls = v.status === 'Active' ? 'bg-light-primary-container text-light-on-primary-container' : (v.status === 'New' ? 'bg-light-tertiary-container text-light-on-tertiary-container' : 'bg-light-surface-container-high text-light-on-surface');
          tdSt.appendChild(el('span', 'inline-flex px-2.5 py-0.5 rounded-full font-label text-label-sm ' + stCls, v.status));
          tr.appendChild(tdSt);
          tbody.appendChild(tr);
        });
      }

      // --- Render Resource Utilisation ---
      function renderResourceSection() {
        const win = getDateWindow(state.range);
        const res = getFilteredResources();
        const totalTracked = res.length;
        const totalDist = res.reduce((s, r) => s + r.distributed, 0);
        const totalUsable = res.reduce((s, r) => s + r.usable, 0);
        const lowStock = res.filter(r => r.usable <= 25).length;

        const stats = [
          { label: 'Resources Tracked', val: totalTracked + ' items' },
          { label: 'Distributed in Range', val: totalDist.toLocaleString() + ' units' },
          { label: 'Usable Stock (End Date)', val: totalUsable.toLocaleString() + ' units' },
          { label: 'Low-Stock Alerts', val: String(lowStock) + ' items' }
        ];
        const strip = document.getElementById('resource-stat-strip');
        clearEl(strip);
        stats.forEach(s => {
          const box = el('div', 'p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-0.5');
          box.appendChild(el('span', 'font-label text-label-sm text-light-on-surface-variant', s.label));
          box.appendChild(el('span', 'font-headline text-headline-sm text-light-on-surface tabular-nums', s.val));
          strip.appendChild(box);
        });

        const cats = [...new Set(res.map(r => r.category))];
        const catTotals = cats.map(c => res.filter(r => r.category === c).reduce((s, r) => s + r.distributed, 0));

        mountChart('resCat', 'chart-res-category', {
          type: 'bar',
          data: {
            labels: cats.length ? cats : ['No matching resources'],
            datasets: [{ label: 'Units Distributed', data: cats.length ? catTotals : [0], backgroundColor: '#1B4332', borderRadius: 6 }]
          },
          options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
        });

        const resIds = new Set(res.map(r => r.id));
        const movByMonth = {};
        RESOURCE_MOVEMENTS.filter(m => resIds.has(m.resourceId) && inRange(m.date, win) && (state.project === 'all' || m.projectId === state.project))
          .sort((a, b) => a.date.localeCompare(b.date))
          .forEach(m => {
            const ym = m.date.slice(0, 7);
            if (!movByMonth[ym]) movByMonth[ym] = { received: 0, distributed: 0 };
            movByMonth[ym][m.type] += m.qty;
          });
        const rLabels = Object.keys(movByMonth).length ? Object.keys(movByMonth) : [TODAY_ISO.slice(0, 7)];

        mountChart('resTrends', 'chart-res-trends', {
          type: 'line',
          data: {
            labels: rLabels,
            datasets: [
              { label: 'Incoming Stock', data: Object.keys(movByMonth).length ? rLabels.map(k => movByMonth[k].received) : [0], borderColor: '#3F665C', tension: 0.3 },
              { label: 'Distributed Stock', data: Object.keys(movByMonth).length ? rLabels.map(k => movByMonth[k].distributed) : [0], borderColor: '#D6A337', tension: 0.3 }
            ]
          },
          options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { boxWidth: 12 } } } }
        });

        const tbody = document.getElementById('resource-table-body');
        clearEl(tbody);
        if (!res.length) {
          const tr = el('tr');
          const td = el('td', 'py-8 px-4 text-center text-light-on-surface-variant', 'No resource movements match the selected date range and filters.');
          td.colSpan = 6;
          tr.appendChild(td);
          tbody.appendChild(tr);
          return;
        }

        res.forEach(r => {
          const denom = r.distributed + r.usable;
          const util = denom ? Math.round((r.distributed / denom) * 100) : 0;
          const tr = el('tr', 'hover:bg-light-surface-container-low/60');
          tr.appendChild(el('td', 'py-3 px-4 font-label text-label-md text-light-on-surface', r.name));
          tr.appendChild(el('td', 'py-3 px-4 text-light-on-surface-variant', r.category));
          tr.appendChild(el('td', 'py-3 px-4 text-right font-mono text-label-sm tabular-nums', String(r.received)));
          tr.appendChild(el('td', 'py-3 px-4 text-right font-mono text-label-sm tabular-nums', String(r.distributed)));
          tr.appendChild(el('td', 'py-3 px-4 text-right font-mono text-label-sm tabular-nums', String(r.usable)));
          const tdUtil = el('td', 'py-3 px-4');
          const wrap = el('div', 'flex items-center gap-2');
          const bg = el('div', 'w-20 h-2 rounded-full bg-light-surface-container-high overflow-hidden');
          const fill = el('div', 'h-full rounded-full ' + (util >= 90 ? 'bg-accent' : 'bg-light-primary'));
          fill.style.width = util + '%';
          bg.appendChild(fill);
          wrap.appendChild(bg);
          wrap.appendChild(el('span', 'font-mono text-label-sm tabular-nums', util + '%'));
          tdUtil.appendChild(wrap);
          tr.appendChild(tdUtil);
          tbody.appendChild(tr);
        });
      }

      // --- Render Team & Operational Performance ---
      function renderTeamSection() {
        const depts = getFilteredDepartments();
        const tasks = getFilteredTasks();
        const members = depts.reduce((s, d) => s + d.members, 0);
        const assigned = tasks.reduce((s, t) => s + t.count, 0);
        const completed = tasks.filter(t => t.status === 'Completed').reduce((s, t) => s + t.count, 0);
        const overdue = tasks.filter(t => t.status === 'Overdue').reduce((s, t) => s + t.count, 0);
        const compBatches = tasks.filter(t => t.status === 'Completed' && t.cycleDays > 0);
        const avgDays = compBatches.length ? (compBatches.reduce((s, t) => s + t.count * t.cycleDays, 0) / completed).toFixed(1) : '0.0';
        const compRate = assigned ? Math.round((completed / assigned) * 100) : 0;

        const stats = [
          { label: 'Active Members', val: members },
          { label: 'Tasks Assigned', val: assigned },
          { label: 'Tasks Completed', val: completed },
          { label: 'Overdue Tasks', val: overdue },
          { label: 'Avg Cycle Time', val: avgDays + ' days' },
          { label: 'Completion Rate', val: compRate + '%' }
        ];
        const strip = document.getElementById('team-stat-strip');
        clearEl(strip);
        stats.forEach(s => {
          const box = el('div', 'p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-0.5');
          box.appendChild(el('span', 'font-label text-label-sm text-light-on-surface-variant', s.label));
          box.appendChild(el('span', 'font-headline text-headline-sm text-light-on-surface tabular-nums', String(s.val)));
          strip.appendChild(box);
        });

        const tMonths = {};
        tasks.slice().sort((a, b) => a.date.localeCompare(b.date)).forEach(t => {
          const ym = t.date.slice(0, 7);
          if (!tMonths[ym]) tMonths[ym] = { assigned: 0, completed: 0 };
          tMonths[ym].assigned += t.count;
          if (t.status === 'Completed') tMonths[ym].completed += t.count;
        });
        const tLabels = Object.keys(tMonths).length ? Object.keys(tMonths) : [TODAY_ISO.slice(0, 7)];

        mountChart('teamTasks', 'chart-team-tasks', {
          type: 'line',
          data: {
            labels: tLabels,
            datasets: [
              { label: 'Assigned', data: Object.keys(tMonths).length ? tLabels.map(k => tMonths[k].assigned) : [0], borderColor: '#7B5800', tension: 0.3 },
              { label: 'Completed', data: Object.keys(tMonths).length ? tLabels.map(k => tMonths[k].completed) : [0], borderColor: '#1B4332', tension: 0.3 }
            ]
          },
          options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { boxWidth: 12 } } } }
        });

        mountChart('teamDept', 'chart-team-dept', {
          type: 'bar',
          data: {
            labels: depts.map(d => d.name.split(' ')[0]),
            datasets: [
              { label: 'Completed', data: depts.map(d => tasks.filter(t => t.dept === d.name && t.status === 'Completed').reduce((s, t) => s + t.count, 0)), backgroundColor: '#1B4332', borderRadius: 4 },
              { label: 'Overdue', data: depts.map(d => tasks.filter(t => t.dept === d.name && t.status === 'Overdue').reduce((s, t) => s + t.count, 0)), backgroundColor: '#BA1A1A', borderRadius: 4 }
            ]
          },
          options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { boxWidth: 12 } } } }
        });

        const scopedBottlenecks = BOTTLENECKS.filter(b => (state.project === 'all' || b.projectId === state.project) && (state.department === 'all' || b.dept === state.department));
        const bGrid = document.getElementById('bottlenecks-grid');
        clearEl(bGrid);
        if (!scopedBottlenecks.length) {
          bGrid.appendChild(el('p', 'col-span-full font-body text-body-sm text-light-on-surface-variant p-4 rounded-lg bg-light-surface-container-low border border-light-outline-variant', 'No active operational bottlenecks recorded for the selected project/department scope.'));
          return;
        }
        scopedBottlenecks.forEach(b => {
          const card = el('div', 'p-gutter-md rounded-xl bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-1.5');
          const top = el('div', 'flex items-center justify-between gap-2');
          top.appendChild(el('span', 'font-label text-label-sm text-light-secondary', b.dept));
          top.appendChild(el('span', 'px-2 py-0.5 rounded-full bg-light-error-container text-light-on-error-container font-label text-label-sm', b.overdue + ' overdue'));
          card.appendChild(top);
          card.appendChild(el('h4', 'font-label text-label-md text-light-on-surface', b.title));
          card.appendChild(el('p', 'font-body text-body-sm text-light-on-surface-variant', b.detail));
          bGrid.appendChild(card);
        });
      }

      // --- Render Impact & Beneficiary Analytics ---
      function renderImpactSection() {
        const imp = getFilteredImpact();
        const totalRec = imp.reduce((s, r) => s + r.recorded, 0);
        const totalVer = imp.reduce((s, r) => s + r.verified, 0);
        const totalComms = imp.reduce((s, r) => s + r.communities, 0);
        const totalZones = new Set(imp.map(r => r.zone)).size;

        const stats = [
          { label: 'Recorded Beneficiaries (Demo)', val: totalRec.toLocaleString() },
          { label: 'Verified Outcomes (Sample)', val: totalVer.toLocaleString() },
          { label: 'Communities Served', val: totalComms + ' clusters' },
          { label: 'Districts Covered', val: totalZones + ' districts' }
        ];
        const strip = document.getElementById('impact-stat-strip');
        clearEl(strip);
        stats.forEach(s => {
          const box = el('div', 'p-3.5 rounded-xl bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-0.5');
          box.appendChild(el('span', 'font-label text-label-sm text-light-on-surface-variant', s.label));
          box.appendChild(el('span', 'font-headline text-headline-sm text-light-on-surface tabular-nums', s.val));
          strip.appendChild(box);
        });

        const iMonths = {};
        imp.slice().sort((a, b) => a.date.localeCompare(b.date)).forEach(r => {
          const ym = r.date.slice(0, 7);
          if (!iMonths[ym]) iMonths[ym] = { rec: 0, ver: 0 };
          iMonths[ym].rec += r.recorded;
          iMonths[ym].ver += r.verified;
        });
        const iLabels = Object.keys(iMonths).length ? Object.keys(iMonths) : [TODAY_ISO.slice(0, 7)];

        mountChart('impTrends', 'chart-impact-trends', {
          type: 'line',
          data: {
            labels: iLabels,
            datasets: [
              { label: 'Field-Recorded Reach', data: Object.keys(iMonths).length ? iLabels.map(k => iMonths[k].rec) : [0], borderColor: '#3F665C', tension: 0.35 },
              { label: 'Verified Outcomes', data: Object.keys(iMonths).length ? iLabels.map(k => iMonths[k].ver) : [0], borderColor: '#D6A337', tension: 0.35 }
            ]
          },
          options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { boxWidth: 12 } } } }
        });

        const projImpact = {};
        imp.forEach(r => {
          if (!projImpact[r.projectId]) projImpact[r.projectId] = { rec: 0, ver: 0 };
          projImpact[r.projectId].rec += r.recorded;
          projImpact[r.projectId].ver += r.verified;
        });
        const pKeys = Object.keys(projImpact);
        mountChart('impProj', 'chart-impact-projects', {
          type: 'bar',
          data: {
            labels: pKeys.length ? pKeys.map(id => { const nm = PROJECTS.find(p => p.id === id)?.name || id; return nm.length > 16 ? nm.slice(0, 16) + '…' : nm; }) : ['No records in range'],
            datasets: [
              { label: 'Recorded', data: pKeys.length ? pKeys.map(id => projImpact[id].rec) : [0], backgroundColor: '#3F665C', borderRadius: 4 },
              { label: 'Verified', data: pKeys.length ? pKeys.map(id => projImpact[id].ver) : [0], backgroundColor: '#1B4332', borderRadius: 4 }
            ]
          },
          options: { indexAxis: 'y', responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { boxWidth: 12 } } } }
        });

        const zoneMap = {};
        imp.forEach(r => {
          if (!zoneMap[r.zone]) zoneMap[r.zone] = { communities: 0, recorded: 0, verified: 0 };
          zoneMap[r.zone].communities += r.communities;
          zoneMap[r.zone].recorded += r.recorded;
          zoneMap[r.zone].verified += r.verified;
        });

        const locGrid = document.getElementById('location-reach-grid');
        clearEl(locGrid);
        const zKeys = Object.keys(zoneMap);
        if (!zKeys.length) {
          locGrid.appendChild(el('p', 'col-span-full font-body text-body-sm text-light-on-surface-variant p-4 rounded-lg bg-light-surface-container-low border border-light-outline-variant', 'No regional beneficiary records match the selected date range and filters.'));
          return;
        }
        zKeys.forEach(z => {
          const loc = zoneMap[z];
          const card = el('div', 'p-3.5 rounded-xl bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-1.5');
          card.appendChild(el('span', 'font-label text-label-md text-light-primary', z));
          card.appendChild(el('span', 'font-mono text-label-sm tabular-nums text-light-on-surface', loc.recorded.toLocaleString() + ' recorded'));
          card.appendChild(el('span', 'font-mono text-label-sm tabular-nums text-light-secondary', loc.verified.toLocaleString() + ' verified'));
          card.appendChild(el('span', 'font-body text-label-sm text-light-on-surface-variant', loc.communities + ' communities in scope'));
          locGrid.appendChild(card);
        });
      }

      // --- Render Insights (scoped to project/department) ---
      function renderInsights() {
        const grid = document.getElementById('insights-grid');
        clearEl(grid);
        const filtered = INSIGHTS.filter(ins => (state.project === 'all' || ins.projectId === state.project) && (state.department === 'all' || ins.dept === state.department));
        if (!filtered.length) {
          grid.appendChild(el('p', 'col-span-full font-body text-body-sm text-light-on-surface-variant p-4 rounded-lg bg-light-surface-container-low border border-light-outline-variant', 'No sample insights match the selected project or department filter.'));
          return;
        }
        filtered.forEach(ins => {
          const card = el('article', 'h-full p-gutter-md rounded-xl bg-light-surface-container-low border border-light-outline-variant flex flex-col justify-between gap-3');
          const top = el('div', 'flex flex-col gap-1.5');
          const row = el('div', 'flex items-center justify-between gap-2');
          row.appendChild(el('span', 'font-label text-label-sm text-light-secondary', ins.category));
          const pCls = ins.priority === 'High' ? 'bg-light-error-container text-light-on-error-container' : (ins.priority === 'Medium' ? 'bg-light-tertiary-container text-light-on-tertiary-container' : 'bg-light-primary-container text-light-on-primary-container');
          row.appendChild(el('span', 'px-2 py-0.5 rounded-full font-label text-label-sm ' + pCls, ins.priority));
          top.appendChild(row);
          top.appendChild(el('h3', 'font-label text-label-lg text-light-on-surface', ins.title));
          top.appendChild(el('p', 'font-body text-body-sm text-light-on-surface-variant', ins.explanation));
          top.appendChild(el('p', 'font-label text-label-sm text-light-on-surface', 'Scope: ' + ins.related));

          const bot = el('div', 'pt-2 border-t border-light-outline-variant flex items-center justify-between gap-2');
          bot.appendChild(el('span', 'font-body text-label-sm text-light-on-surface-variant truncate', ins.action));
          const btn = el('button', 'shrink-0 px-3 py-1 rounded-full border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-sm text-light-primary hover:bg-light-surface-container transition-colors', 'View Detail');
          btn.type = 'button';
          btn.addEventListener('click', () => openInsightModal(ins));
          bot.appendChild(btn);

          card.appendChild(top);
          card.appendChild(bot);
          grid.appendChild(card);
        });
      }

      // --- Render Report Generation Centre ---
      function renderReportTemplates() {
        const grid = document.getElementById('report-templates-grid');
        clearEl(grid);
        const rangeOptions = [
          { key: '30d', label: 'Last 30 Days' },
          { key: '3m', label: 'Last 3 Months' },
          { key: '6m', label: 'Last 6 Months' },
          { key: 'year', label: 'This Year (' + CURRENT_YEAR + ')' }
        ];
        REPORT_TEMPLATES.forEach(tpl => {
          const card = el('article', 'h-full p-gutter-md rounded-xl bg-light-surface-container-low border border-light-outline-variant flex flex-col justify-between gap-3');
          const top = el('div', 'flex flex-col gap-2');
          const head = el('div', 'flex items-center gap-2.5');
          const iconBox = el('div', 'w-10 h-10 rounded-lg bg-light-primary-container text-light-on-primary-container flex items-center justify-center shrink-0');
          const ic = el('span', 'material-symbols-outlined text-title-lg', tpl.icon);
          ic.setAttribute('aria-hidden', 'true');
          iconBox.appendChild(ic);
          head.appendChild(iconBox);
          head.appendChild(el('h3', 'font-label text-label-lg text-light-on-surface', tpl.name));
          top.appendChild(head);
          top.appendChild(el('p', 'font-body text-body-sm text-light-on-surface-variant', tpl.desc));

          const controls = el('div', 'flex flex-col gap-2 pt-2 border-t border-light-outline-variant');
          const sel = el('select', 'w-full rounded-lg border-light-outline-variant bg-light-surface-container-lowest text-body-sm text-light-on-surface');
          sel.setAttribute('aria-label', 'Select date range for ' + tpl.name);
          rangeOptions.forEach(optObj => {
            const opt = el('option', '', optObj.label);
            opt.value = optObj.key;
            if (optObj.key === 'year') opt.selected = true;
            sel.appendChild(opt);
          });
          const btn = el('button', 'w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:opacity-95 transition-opacity', 'Generate Report');
          btn.type = 'button';
          btn.addEventListener('click', () => generateReportPreview(tpl, sel.value, true, { modeNote: 'Generated live from current filtered sample data.' }));
          controls.appendChild(sel);
          controls.appendChild(btn);

          card.appendChild(top);
          card.appendChild(controls);
          grid.appendChild(card);
        });
      }

      // --- Render Report History ---
      function renderReportHistory() {
        const tbody = document.getElementById('report-history-body');
        clearEl(tbody);
        const rows = REPORT_HISTORY.filter(h => state.historyCatFilter === 'all' || h.category === state.historyCatFilter);
        if (!rows.length) {
          const tr = el('tr');
          const td = el('td', 'py-6 px-4 text-center text-light-on-surface-variant', 'No report history entries match this category.');
          td.colSpan = 7;
          tr.appendChild(td);
          tbody.appendChild(tr);
          return;
        }
        rows.forEach(h => {
          const tr = el('tr', 'hover:bg-light-surface-container-low/60');
          const tdName = el('td', 'py-3 px-4 font-label text-label-md text-light-on-surface');
          tdName.appendChild(el('div', '', h.name));
          tdName.appendChild(el('div', 'font-mono text-label-sm text-light-on-surface-variant', h.id));
          tr.appendChild(tdName);
          tr.appendChild(el('td', 'py-3 px-4 text-light-on-surface-variant', h.category));
          tr.appendChild(el('td', 'py-3 px-4 text-light-on-surface-variant', h.period));
          tr.appendChild(el('td', 'py-3 px-4 text-light-on-surface', h.by));
          tr.appendChild(el('td', 'py-3 px-4 font-mono text-label-sm tabular-nums text-light-on-surface-variant', h.date));
          const tdSt = el('td', 'py-3 px-4');
          const stCls = h.status === 'Demo Snapshot' ? 'bg-light-tertiary-container text-light-on-tertiary-container' : 'bg-light-primary-container text-light-on-primary-container';
          tdSt.appendChild(el('span', 'inline-flex px-2.5 py-0.5 rounded-full font-label text-label-sm ' + stCls, h.status));
          tr.appendChild(tdSt);

          const tdAct = el('td', 'py-3 px-4 text-right');
          const actWrap = el('div', 'inline-flex items-center gap-1.5');
          const tpl = REPORT_TEMPLATES.find(t => t.id === h.templateId) || REPORT_TEMPLATES[0];

          const viewBtn = el('button', 'px-2.5 py-1 rounded-full border border-light-outline-variant font-label text-label-sm text-light-primary hover:bg-light-surface-container', 'View');
          viewBtn.type = 'button';
          viewBtn.addEventListener('click', () => {
            const isSnapshot = h.status === 'Demo Snapshot';
            generateReportPreview(tpl, h.rangeKey || 'year', false, {
              customTitle: h.name,
              statusLabel: h.status,
              modeNote: isSnapshot
                ? 'Viewing saved demo snapshot (' + h.id + ') — rendered using current sample data for the "' + h.period + '" window.'
                : 'Viewing prototype-generated preview (' + h.id + ').'
            });
          });

          const dlBtn = el('button', 'px-2.5 py-1 rounded-full border border-light-outline-variant font-label text-label-sm text-light-on-surface hover:bg-light-surface-container', 'Download');
          dlBtn.type = 'button';
          dlBtn.addEventListener('click', () => showBanner('Simulated download started for "' + h.name + '" (' + h.id + '). No real backend file is generated in this frontend prototype.'));

          const regenBtn = el('button', 'px-2.5 py-1 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm hover:opacity-95', 'Regenerate');
          regenBtn.type = 'button';
          regenBtn.addEventListener('click', () => generateReportPreview(tpl, h.rangeKey || state.range, true, {
            modeNote: 'Regenerated fresh prototype preview from current filtered sample data.'
          }));

          actWrap.appendChild(viewBtn);
          actWrap.appendChild(dlBtn);
          actWrap.appendChild(regenBtn);
          tdAct.appendChild(actWrap);
          tr.appendChild(tdAct);
          tbody.appendChild(tr);
        });
      }

      // --- Modal Accessibility (True Focus Trap + Escape + Focus Restore) ---
      let lastFocusedEl = null;
      let activeModalId = null;

      function getFocusable(container) {
        return Array.from(container.querySelectorAll('a[href], button:not([disabled]), select:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'))
          .filter(elItem => !elItem.hasAttribute('hidden') && elItem.offsetParent !== null);
      }

      function openModal(modalId, focusTargetId) {
        if (activeModalId && activeModalId !== modalId) closeModal(activeModalId);
        lastFocusedEl = document.activeElement;
        activeModalId = modalId;
        const modal = document.getElementById(modalId);
        modal.hidden = false;
        const target = document.getElementById(focusTargetId) || modal;
        target.focus();
      }

      function closeModal(modalId) {
        const modal = document.getElementById(modalId);
        if (!modal || modal.hidden) return;
        modal.hidden = true;
        if (activeModalId === modalId) activeModalId = null;
        if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') lastFocusedEl.focus();
      }

      document.querySelectorAll('[data-close-modal]').forEach(btn => {
        btn.addEventListener('click', () => closeModal(btn.getAttribute('data-close-modal')));
      });
      ['report-preview-modal', 'insight-detail-modal'].forEach(id => {
        const m = document.getElementById(id);
        m.addEventListener('click', e => { if (e.target === m) closeModal(id); });
      });

      document.addEventListener('keydown', e => {
        if (e.key === 'Escape') {
          if (activeModalId) closeModal(activeModalId);
          closeAllDropdowns();
          return;
        }
        if (e.key === 'Tab' && activeModalId) {
          const modal = document.getElementById(activeModalId);
          const focusables = getFocusable(modal);
          if (!focusables.length) { e.preventDefault(); return; }
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (e.shiftKey && (document.activeElement === first || !modal.contains(document.activeElement))) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && (document.activeElement === last || !modal.contains(document.activeElement))) {
            e.preventDefault();
            first.focus();
          }
        }
      });

      function openInsightModal(ins) {
        document.getElementById('insight-modal-cat').textContent = ins.category + ' · ' + ins.priority + ' Priority';
        document.getElementById('insight-modal-title').textContent = ins.title;
        const body = document.getElementById('insight-modal-body');
        clearEl(body);
        body.appendChild(el('p', '', ins.explanation));
        body.appendChild(el('p', 'font-label text-label-md text-light-on-surface', 'Affected Scope: ' + ins.related));
        const box = el('div', 'p-3 rounded-lg bg-light-secondary-container text-light-on-secondary-container');
        box.appendChild(el('p', 'font-label text-label-sm', 'Suggested Next Action'));
        box.appendChild(el('p', 'mt-1', ins.action));
        body.appendChild(box);
        body.appendChild(el('p', 'font-body text-label-sm text-light-on-surface-variant', 'Note: Sample threshold observation for demonstration purposes.'));
        openModal('insight-detail-modal', 'insight-modal-title');
      }

      // --- Category-Specific Report Preview Builder ---
      function generateReportPreview(tpl, rangeKey, addToHistory, opts) {
        const options = opts || {};
        const win = getDateWindow(rangeKey);
        const title = options.customTitle || tpl.name;
        const status = options.statusLabel || 'Prototype Preview';
        const stamp = TODAY_ISO + ' ' + formatTimeHHMM(now);

        document.getElementById('report-preview-title').textContent = title;
        document.getElementById('report-preview-status').textContent = status;
        document.getElementById('report-preview-meta').textContent = 'Period: ' + win.label + ' (' + win.start + ' to ' + win.end + ') · Prepared: ' + stamp + ' · Rohan Mehta (Demo)';
        document.getElementById('report-preview-mode-note').textContent = options.modeNote || '';

        const metrics = document.getElementById('report-preview-metrics');
        const thead = document.getElementById('report-preview-thead');
        const tbody = document.getElementById('report-preview-tbody');
        clearEl(metrics);
        clearEl(thead);
        clearEl(tbody);

        let mData = [];
        let cols = [];
        let tableRows = [];
        let chartConfig = null;

        if (tpl.id === 'RPT-PROJ') {
          const projs = getFilteredProjects(rangeKey);
          const done = projs.reduce((s, p) => s + p.tasksDone, 0);
          const tot = projs.reduce((s, p) => s + p.tasksTotal, 0);
          mData = [
            { k: 'Projects in Scope', v: String(projs.length) },
            { k: 'Active / Completed', v: projs.filter(p => p.status === 'Active').length + ' / ' + projs.filter(p => p.status === 'Completed').length },
            { k: 'Weighted Completion', v: (tot ? Math.round((done / tot) * 100) : 0) + '%' }
          ];
          cols = ['Project', 'Manager', 'Tasks (Done/Total)', 'Status'];
          tableRows = projs.map(p => [p.name, p.manager, p.tasksDone + ' / ' + p.tasksTotal + ' (' + p.completion + '%)', p.status]);
          chartConfig = {
            type: 'bar',
            data: { labels: projs.map(p => p.name.slice(0, 16)), datasets: [{ label: 'Completion %', data: projs.map(p => p.completion), backgroundColor: '#1B4332', borderRadius: 4 }] },
            options: { responsive: true, maintainAspectRatio: false, scales: { y: { max: 100, beginAtZero: true } }, plugins: { legend: { display: false } } }
          };
        } else if (tpl.id === 'RPT-VOL') {
          const vols = getFilteredVolunteers(rangeKey);
          const logs = getFilteredVolunteerLogs(rangeKey);
          const hrs = logs.reduce((s, l) => s + l.hours, 0);
          const tsk = logs.reduce((s, l) => s + l.tasks, 0);
          mData = [
            { k: 'Active Volunteers', v: String(new Set(logs.map(l => l.volunteerId)).size) },
            { k: 'Hours Logged', v: hrs.toLocaleString() + ' hrs' },
            { k: 'Tasks Completed', v: String(tsk) }
          ];
          cols = ['Volunteer (Masked)', 'Primary Skill', 'Hours Logged', 'Status'];
          tableRows = vols.map(v => [v.name, v.skill, v.hours + ' hrs', v.status]);
          chartConfig = {
            type: 'bar',
            data: { labels: vols.map(v => v.name), datasets: [{ label: 'Hours Logged', data: vols.map(v => v.hours), backgroundColor: '#3F665C', borderRadius: 4 }] },
            options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true } }, plugins: { legend: { display: false } } }
          };
        } else if (tpl.id === 'RPT-RES') {
          const res = getFilteredResources(rangeKey);
          mData = [
            { k: 'Resources Tracked', v: String(res.length) },
            { k: 'Units Distributed', v: res.reduce((s, r) => s + r.distributed, 0).toLocaleString() },
            { k: 'Usable Remaining', v: res.reduce((s, r) => s + r.usable, 0).toLocaleString() }
          ];
          cols = ['Resource Name', 'Category', 'Received / Distributed', 'Usable Stock'];
          tableRows = res.map(r => [r.name, r.category, r.received + ' / ' + r.distributed, String(r.usable)]);
          chartConfig = {
            type: 'bar',
            data: {
              labels: res.map(r => r.name.slice(0, 16)),
              datasets: [
                { label: 'Distributed', data: res.map(r => r.distributed), backgroundColor: '#1B4332', borderRadius: 4 },
                { label: 'Usable', data: res.map(r => r.usable), backgroundColor: '#D6A337', borderRadius: 4 }
              ]
            },
            options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { boxWidth: 12 } } } }
          };
        } else if (tpl.id === 'RPT-TEAM') {
          const depts = getFilteredDepartments();
          const tasks = getFilteredTasks(rangeKey);
          const comp = tasks.filter(t => t.status === 'Completed').reduce((s, t) => s + t.count, 0);
          const ovd = tasks.filter(t => t.status === 'Overdue').reduce((s, t) => s + t.count, 0);
          mData = [
            { k: 'Departments', v: String(depts.length) },
            { k: 'Tasks Completed', v: String(comp) },
            { k: 'Overdue Tasks', v: String(ovd) }
          ];
          cols = ['Department', 'Members', 'Completed Tasks', 'Overdue Tasks'];
          tableRows = depts.map(d => [
            d.name,
            String(d.members),
            String(tasks.filter(t => t.dept === d.name && t.status === 'Completed').reduce((s, t) => s + t.count, 0)),
            String(tasks.filter(t => t.dept === d.name && t.status === 'Overdue').reduce((s, t) => s + t.count, 0))
          ]);
          chartConfig = {
            type: 'bar',
            data: {
              labels: depts.map(d => d.name.split(' ')[0]),
              datasets: [
                { label: 'Completed', data: depts.map(d => tasks.filter(t => t.dept === d.name && t.status === 'Completed').reduce((s, t) => s + t.count, 0)), backgroundColor: '#1B4332', borderRadius: 4 },
                { label: 'Overdue', data: depts.map(d => tasks.filter(t => t.dept === d.name && t.status === 'Overdue').reduce((s, t) => s + t.count, 0)), backgroundColor: '#BA1A1A', borderRadius: 4 }
              ]
            },
            options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { boxWidth: 12 } } } }
          };
        } else if (tpl.id === 'RPT-IMP') {
          const imp = getFilteredImpact(rangeKey);
          const zones = {};
          imp.forEach(r => {
            if (!zones[r.zone]) zones[r.zone] = { comm: 0, rec: 0, ver: 0 };
            zones[r.zone].comm += r.communities;
            zones[r.zone].rec += r.recorded;
            zones[r.zone].ver += r.verified;
          });
          mData = [
            { k: 'Field-Recorded Reach', v: imp.reduce((s, r) => s + r.recorded, 0).toLocaleString() },
            { k: 'Verified Outcomes', v: imp.reduce((s, r) => s + r.verified, 0).toLocaleString() },
            { k: 'Districts Covered', v: String(Object.keys(zones).length) }
          ];
          cols = ['Operational Zone', 'Communities', 'Recorded Reach', 'Verified Outcomes'];
          tableRows = Object.keys(zones).map(z => [z, String(zones[z].comm), zones[z].rec.toLocaleString(), zones[z].ver.toLocaleString()]);
          chartConfig = {
            type: 'bar',
            data: {
              labels: Object.keys(zones),
              datasets: [
                { label: 'Recorded', data: Object.keys(zones).map(z => zones[z].rec), backgroundColor: '#3F665C', borderRadius: 4 },
                { label: 'Verified', data: Object.keys(zones).map(z => zones[z].ver), backgroundColor: '#1B4332', borderRadius: 4 }
              ]
            },
            options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { boxWidth: 12 } } } }
          };
        } else {
          // RPT-ORG: Operational Summary Report
          const projs = getFilteredProjects(rangeKey);
          const logs = getFilteredVolunteerLogs(rangeKey);
          const res = getFilteredResources(rangeKey);
          const imp = getFilteredImpact(rangeKey);
          mData = [
            { k: 'Active Projects', v: String(projs.filter(p => p.status === 'Active').length) },
            { k: 'Volunteer Hours', v: logs.reduce((s, l) => s + l.hours, 0).toLocaleString() },
            { k: 'Verified Reach', v: imp.reduce((s, r) => s + r.verified, 0).toLocaleString() }
          ];
          cols = ['Operational Pillar', 'Scope Count', 'Primary Output', 'Status'];
          tableRows = [
            ['Projects', projs.length + ' projects', projs.filter(p => p.status === 'Completed').length + ' completed', 'Tracked'],
            ['Volunteers', new Set(logs.map(l => l.volunteerId)).size + ' active', logs.reduce((s, l) => s + l.hours, 0) + ' hrs logged', 'Verified Logs'],
            ['Resources', res.length + ' items', res.reduce((s, r) => s + r.distributed, 0) + ' units distributed', 'Reconciled'],
            ['Beneficiary Reach', imp.reduce((s, r) => s + r.communities, 0) + ' clusters', imp.reduce((s, r) => s + r.verified, 0) + ' verified outcomes', 'Aggregated']
          ];
          chartConfig = {
            type: 'bar',
            data: {
              labels: ['Projects', 'Volunteer Logs', 'Resource Units (/10)', 'Verified Reach (/10)'],
              datasets: [{ label: 'Operational Volume', data: [projs.length, logs.length, Math.round(res.reduce((s, r) => s + r.distributed, 0) / 10), Math.round(imp.reduce((s, r) => s + r.verified, 0) / 10)], backgroundColor: '#1B4332', borderRadius: 4 }]
            },
            options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
          };
        }

        mData.forEach(m => {
          const card = el('div', 'p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant');
          card.appendChild(el('div', 'font-label text-label-sm text-light-on-surface-variant', m.k));
          card.appendChild(el('div', 'font-headline text-headline-sm text-light-on-surface tabular-nums', m.v));
          metrics.appendChild(card);
        });

        const hRow = el('tr', 'font-label text-label-sm text-light-on-surface-variant');
        cols.forEach(c => hRow.appendChild(el('th', 'py-2.5 px-3', c)));
        thead.appendChild(hRow);

        if (!tableRows.length) {
          const tr = el('tr');
          const td = el('td', 'py-6 px-3 text-center text-light-on-surface-variant', 'No records match the selected reporting window and filters.');
          td.colSpan = cols.length;
          tr.appendChild(td);
          tbody.appendChild(tr);
        } else {
          tableRows.forEach(r => {
            const tr = el('tr');
            r.forEach((cell, idx) => tr.appendChild(el('td', idx === 0 ? 'py-2.5 px-3 font-label text-label-sm text-light-on-surface' : 'py-2.5 px-3 text-light-on-surface-variant', cell)));
            tbody.appendChild(tr);
          });
        }

        mountChart('reportPreview', 'chart-report-preview', chartConfig);

        if (addToHistory) {
          reportSeq += 1;
          REPORT_HISTORY.unshift({
            id: 'HIS-' + CURRENT_YEAR + '-' + reportSeq,
            name: tpl.name,
            category: tpl.category,
            rangeKey: rangeKey,
            period: win.label,
            by: 'Rohan Mehta',
            date: stamp,
            status: 'Prototype Generated',
            templateId: tpl.id
          });
          renderReportHistory();
        }

        openModal('report-preview-modal', 'report-preview-title');
      }

      document.getElementById('sim-export-csv-btn').addEventListener('click', () => {
        showBanner('Simulated CSV export triggered for "' + document.getElementById('report-preview-title').textContent + '". No real file is generated in this prototype.');
      });
      document.getElementById('sim-export-pdf-btn').addEventListener('click', () => {
        showBanner('Simulated PDF download triggered for "' + document.getElementById('report-preview-title').textContent + '". No real file is generated in this prototype.');
      });

      // --- Category Section Visibility ---
      function applyCategoryVisibility() {
        document.querySelectorAll('[data-section-cat]').forEach(sec => {
          const cat = sec.getAttribute('data-section-cat');
          sec.hidden = state.category !== 'all' && state.category !== cat;
        });
      }

      function updateScopeBadge() {
        const win = getDateWindow(state.range);
        const projLabel = state.project === 'all' ? 'All Projects' : (PROJECTS.find(p => p.id === state.project)?.name || 'Selected Project');
        const deptLabel = state.department === 'all' ? 'All Teams' : state.department;
        document.getElementById('active-scope-badge').textContent = 'Scope: ' + win.label + ' · ' + projLabel + ' · ' + deptLabel;
        document.getElementById('project-scope-note').textContent = projLabel + ' · ' + deptLabel;
      }

      function refreshAll() {
        updateScopeBadge();
        applyCategoryVisibility();
        renderKPIs();
        renderProjectSection();
        renderVolunteerSection();
        renderResourceSection();
        renderTeamSection();
        renderImpactSection();
        renderInsights();
      }

      // --- Filter & Navigation Listeners ---
      document.querySelectorAll('.range-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('.range-btn').forEach(b => {
            b.className = 'range-btn px-3.5 py-1.5 rounded-full font-label text-label-sm border border-light-outline-variant bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container transition-colors';
            b.setAttribute('aria-pressed', 'false');
          });
          btn.className = 'range-btn px-3.5 py-1.5 rounded-full font-label text-label-sm bg-light-primary text-light-on-primary transition-colors';
          btn.setAttribute('aria-pressed', 'true');
          state.range = btn.getAttribute('data-range');
          const customRow = document.getElementById('custom-date-row');
          customRow.hidden = state.range !== 'custom';
          if (state.range !== 'custom') refreshAll();
        });
      });

      document.getElementById('custom-from-date').value = state.customFrom;
      document.getElementById('custom-to-date').value = state.customTo;
      document.getElementById('apply-custom-date-btn').addEventListener('click', () => {
        const from = document.getElementById('custom-from-date').value;
        const to = document.getElementById('custom-to-date').value;
        const err = document.getElementById('custom-date-err');
        if (!from || !to || from > to) {
          err.textContent = 'Start date must not be later than end date.';
          err.hidden = false;
          return;
        }
        err.hidden = true;
        state.customFrom = from;
        state.customTo = to;
        refreshAll();
      });

      document.getElementById('filter-project').addEventListener('change', e => { state.project = e.target.value; refreshAll(); });
      document.getElementById('filter-department').addEventListener('change', e => { state.department = e.target.value; refreshAll(); });
      document.getElementById('filter-category').addEventListener('change', e => { state.category = e.target.value; applyCategoryVisibility(); });
      document.getElementById('header-search-input').addEventListener('input', e => { state.search = e.target.value; refreshAll(); });

      document.getElementById('reset-analytics-filters').addEventListener('click', () => {
        state.range = 'year';
        state.project = 'all';
        state.department = 'all';
        state.category = 'all';
        state.search = '';
        state.projTableStatus = 'all';
        state.projTableManager = 'all';
        state.projTableSort = 'completion-desc';
        state.volStatusFilter = 'all';
        document.getElementById('filter-project').value = 'all';
        document.getElementById('filter-department').value = 'all';
        document.getElementById('filter-category').value = 'all';
        document.getElementById('header-search-input').value = '';
        document.getElementById('proj-table-status').value = 'all';
        document.getElementById('proj-table-manager').value = 'all';
        document.getElementById('proj-table-sort').value = 'completion-desc';
        document.getElementById('vol-status-filter').value = 'all';
        document.getElementById('custom-date-row').hidden = true;
        document.getElementById('custom-date-err').hidden = true;
        document.querySelectorAll('.range-btn').forEach(b => {
          const isYear = b.getAttribute('data-range') === 'year';
          b.className = isYear
            ? 'range-btn px-3.5 py-1.5 rounded-full font-label text-label-sm bg-light-primary text-light-on-primary transition-colors'
            : 'range-btn px-3.5 py-1.5 rounded-full font-label text-label-sm border border-light-outline-variant bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container transition-colors';
          b.setAttribute('aria-pressed', isYear ? 'true' : 'false');
        });
        refreshAll();
      });

      document.querySelectorAll('.proj-chart-toggle').forEach(btn => {
        btn.addEventListener('click', () => {
          state.projChartMode = btn.getAttribute('data-proj-chart-mode');
          document.querySelectorAll('.proj-chart-toggle').forEach(b => {
            const active = b === btn;
            b.className = active
              ? 'proj-chart-toggle px-2.5 py-1 rounded-full font-label text-label-sm bg-light-primary text-light-on-primary'
              : 'proj-chart-toggle px-2.5 py-1 rounded-full font-label text-label-sm bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface';
            b.setAttribute('aria-pressed', String(active));
          });
          renderProjectSection();
        });
      });

      document.getElementById('proj-table-status').addEventListener('change', e => { state.projTableStatus = e.target.value; renderProjectSection(); });
      document.getElementById('proj-table-manager').addEventListener('change', e => { state.projTableManager = e.target.value; renderProjectSection(); });
      document.getElementById('proj-table-sort').addEventListener('change', e => { state.projTableSort = e.target.value; renderProjectSection(); });
      document.getElementById('vol-status-filter').addEventListener('change', e => { state.volStatusFilter = e.target.value; renderVolunteerSection(); });
      document.getElementById('history-cat-filter').addEventListener('change', e => { state.historyCatFilter = e.target.value; renderReportHistory(); });
      document.getElementById('close-status-banner').addEventListener('click', () => { document.getElementById('status-banner').hidden = true; });

      // --- Sidebar & Header Dropdowns with full ARIA + outside-click ---
      const sidebar = document.getElementById('admin-sidebar');
      const backdrop = document.getElementById('sidebar-backdrop');
      const openSidebarBtn = document.getElementById('open-sidebar-btn');
      const collapseSidebarBtn = document.getElementById('collapse-sidebar-btn');

      openSidebarBtn.addEventListener('click', () => {
        sidebar.classList.remove('-translate-x-full');
        backdrop.hidden = false;
        openSidebarBtn.setAttribute('aria-expanded', 'true');
      });
      function closeSidebar() {
        sidebar.classList.add('-translate-x-full');
        backdrop.hidden = true;
        openSidebarBtn.setAttribute('aria-expanded', 'false');
      }
      document.getElementById('close-sidebar-btn').addEventListener('click', closeSidebar);
      backdrop.addEventListener('click', closeSidebar);
      collapseSidebarBtn.addEventListener('click', () => {
        const isHidden = sidebar.classList.toggle('lg:hidden');
        collapseSidebarBtn.setAttribute('aria-expanded', String(!isHidden));
      });

      const notifBtn = document.getElementById('notif-menu-btn');
      const notifDrop = document.getElementById('notif-dropdown');
      const accBtn = document.getElementById('account-menu-btn');
      const accDrop = document.getElementById('account-dropdown');

      function closeAllDropdowns() {
        notifDrop.hidden = true;
        accDrop.hidden = true;
        notifBtn.setAttribute('aria-expanded', 'false');
        accBtn.setAttribute('aria-expanded', 'false');
      }

      notifBtn.addEventListener('click', e => {
        e.stopPropagation();
        const next = notifDrop.hidden;
        closeAllDropdowns();
        notifDrop.hidden = !next;
        notifBtn.setAttribute('aria-expanded', String(next));
      });
      accBtn.addEventListener('click', e => {
        e.stopPropagation();
        const next = accDrop.hidden;
        closeAllDropdowns();
        accDrop.hidden = !next;
        accBtn.setAttribute('aria-expanded', String(next));
      });
      document.addEventListener('click', e => {
        if (!notifDrop.hidden && !notifDrop.contains(e.target) && e.target !== notifBtn) closeAllDropdowns();
        if (!accDrop.hidden && !accDrop.contains(e.target) && e.target !== accBtn) closeAllDropdowns();
      });

      // Initial render
      refreshAll();
      renderReportTemplates();
      renderReportHistory();
    })();

