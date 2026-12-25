     (() => {
      const CURRENT_USER = 'Rohan Mehta (Partnerships Admin)';
      const now = new Date();
      function formatLocalISO(dt) {
        return dt.getFullYear() + '-' + String(dt.getMonth() + 1).padStart(2, '0') + '-' + String(dt.getDate()).padStart(2, '0');
      }
      function daysOffsetISO(d) {
        const dt = new Date(now.getFullYear(), now.getMonth(), now.getDate() + d);
        return formatLocalISO(dt);
      }
      function formatStamp() {
        const d = new Date();
        return formatLocalISO(d) + ' ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
      }
      const TODAY_ISO = daysOffsetISO(0);
      document.getElementById('live-session-clock').textContent = 'Demo Session · ' + formatStamp();

      const PIPELINE_STAGES = [
        'Identified', 'Initial Contact', 'Discussion', 'Proposal Sent',
        'Under Review', 'Negotiation', 'Active Partnership', 'Completed', 'Declined'
      ];
      // Validated stage transitions
      const ALLOWED_TRANSITIONS = {
        'Identified': ['Initial Contact', 'Declined'],
        'Initial Contact': ['Discussion', 'Declined'],
        'Discussion': ['Proposal Sent', 'Declined'],
        'Proposal Sent': ['Under Review', 'Declined'],
        'Under Review': ['Negotiation', 'Declined'],
        'Negotiation': ['Active Partnership', 'Under Review', 'Declined'],
        'Active Partnership': ['Completed', 'Negotiation'],
        'Completed': ['Active Partnership'],
        'Declined': ['Identified']
      };
      const ALLOWED_AGREEMENT_TRANSITIONS = {
        'Under Review': ['Active', 'Archived'],
        'Active': ['Renewal Due', 'Archived'],
        'Renewal Due': ['Active', 'Archived'],
        'Archived': ['Under Review']
      };
      const ALLOWED_PROPOSAL_TRANSITIONS = {
        'Proposal Sent': ['Under Review', 'Declined'],
        'Under Review': ['Negotiation', 'Approved', 'Declined'],
        'Negotiation': ['Approved', 'Declined', 'Under Review'],
        'Approved': [],
        'Declined': ['Proposal Sent']
      };

      const PARTNERS = [
        {
          id: 'PRT-201', name: 'Sahyadri GreenTech CSR Foundation', category: 'CSR Partner',
          stage: 'Active Partnership', status: 'Active', city: 'Pune, Maharashtra',
          email: 'csr@sahyadrigreentech.demo', phone: '+91-20-5550-0142',
          focus: 'Solar Microgrids & Rural Digital Labs',
          summary: 'Multi-year CSR partner supporting off-grid school digital labs and community clean-energy hubs.',
          lastEngagement: daysOffsetISO(-3),
          reps: [{ name: 'Nandini Kulkarni', role: 'Head of CSR', email: 'nandini.k@sahyadrigreentech.demo', phone: '+91-98200-11201' }],
          jointProjects: ['Solar-Powered Learning Hubs (Block B)', 'Community Energy Literacy'],
          history: [
            { time: daysOffsetISO(-45) + ' 11:00', actor: 'Rohan Mehta', text: 'Activated 24-month CSR MoU (AGR-301).' },
            { time: daysOffsetISO(-3) + ' 15:20', actor: 'Rohan Mehta', text: 'Logged solar lab milestone review email.' }
          ]
        },
        {
          id: 'PRT-202', name: 'Deccan State Dept. of Rural Livelihoods', category: 'Government Department',
          stage: 'Active Partnership', status: 'Active', city: 'Nashik, Maharashtra',
          email: 'nodal.livelihoods@deccanstate.demo', phone: '+91-253-5550-0811',
          focus: 'Women Self-Help Group Market Linkages',
          summary: 'District-level government department co-hosting SHG financial literacy and procurement convergence.',
          lastEngagement: daysOffsetISO(-6),
          reps: [{ name: 'Suresh Deshpande', role: 'District Programme Officer', email: 's.deshpande@deccanstate.demo', phone: '+91-98200-22310' }],
          jointProjects: ['District SHG Enterprise Convergence'],
          history: [
            { time: daysOffsetISO(-60) + ' 10:15', actor: 'Ananya Deshmukh', text: 'Signed Joint Implementation Pact (AGR-302).' }
          ]
        },
        {
          id: 'PRT-203', name: 'Indus Institute of Public Health', category: 'Educational Institution',
          stage: 'Active Partnership', status: 'Active', city: 'Bengaluru, Karnataka',
          email: 'outreach@induspublichealth.demo', phone: '+91-80-5550-0394',
          focus: 'Community Health Worker Curriculum & Audits',
          summary: 'Academic partner providing faculty mentors, impact evaluation design, and field-health practicums.',
          lastEngagement: daysOffsetISO(-9),
          reps: [{ name: 'Dr. Kavitha Rao', role: 'Dean of Field Practice', email: 'kavitha.rao@induspublichealth.demo', phone: '+91-98450-33912' }],
          jointProjects: ['Maternal Nutrition Baseline Study'],
          history: [
            { time: daysOffsetISO(-30) + ' 14:00', actor: 'Rohan Mehta', text: 'Completed mid-term academic evaluation review.' }
          ]
        },
        {
          id: 'PRT-204', name: 'Kaveri Philanthropic Trust', category: 'Foundation & Grant-Making',
          stage: 'Negotiation', status: 'Prospective', city: 'Chennai, Tamil Nadu',
          email: 'grants@kaveritrust.demo', phone: '+91-44-5550-0721',
          focus: 'Early Childhood Nutrition & Anganwadi Support',
          summary: 'Grant-making foundation reviewing multi-year nutrition co-funding terms.',
          lastEngagement: daysOffsetISO(-2),
          reps: [{ name: 'Arvind Subramanian', role: 'Programmes Director', email: 'arvind@kaveritrust.demo', phone: '+91-98400-44108' }],
          jointProjects: [],
          history: [
            { time: daysOffsetISO(-12) + ' 16:30', actor: 'Rohan Mehta', text: 'Submitted revised budget & co-funding proposal.' }
          ]
        },
        {
          id: 'PRT-205', name: 'Navjeevan Grassroots Collective', category: 'Other NGO',
          stage: 'Active Partnership', status: 'Active', city: 'Satara, Maharashtra',
          email: 'alliance@navjeevanngo.demo', phone: '+91-2162-5550-019',
          focus: 'Watershed Restoration & Shared Field Logistics',
          summary: 'Peer NGO collaborating on watershed check-dams and shared regional warehousing.',
          lastEngagement: daysOffsetISO(-5),
          reps: [{ name: 'Prakash Jadhav', role: 'Field Director', email: 'prakash@navjeevanngo.demo', phone: '+91-97650-55019' }],
          jointProjects: ['Krishna Basin Micro-Watershed Alliance'],
          history: [
            { time: daysOffsetISO(-20) + ' 09:45', actor: 'Vikram Kulkarni', text: 'Coordinated joint watershed baseline survey.' }
          ]
        },
        {
          id: 'PRT-206', name: 'Aurelia Logistics & Cold-Chain Corp', category: 'Corporate Organisation',
          stage: 'Proposal Sent', status: 'Prospective', city: 'Mumbai, Maharashtra',
          email: 'partnerships@aurelialogistics.demo', phone: '+91-22-5550-0910',
          focus: 'Pro-Bono Cold-Chain & Relief Transport',
          summary: 'Corporate logistics partner evaluating pro-bono fleet hours for rural health supply distribution.',
          lastEngagement: daysOffsetISO(-4),
          reps: [{ name: 'Siddharth Menon', role: 'VP Sustainability', email: 's.menon@aurelialogistics.demo', phone: '+91-98201-66120' }],
          jointProjects: [],
          history: [
            { time: daysOffsetISO(-4) + ' 17:10', actor: 'Rohan Mehta', text: 'Sent formal partnership proposal for Q1 relief logistics.' }
          ]
        },
        {
          id: 'PRT-207', name: 'Bhimashankar Gram Panchayat Samiti', category: 'Community Organisation',
          stage: 'Completed', status: 'Inactive', city: 'Khed, Maharashtra',
          email: 'samiti@bhimashankargram.demo', phone: '+91-2135-5550-044',
          focus: 'Village Water Committee Handover',
          summary: 'Community body that co-governed the 2025–2026 village spring-shed restoration.',
          lastEngagement: daysOffsetISO(-28),
          reps: [{ name: 'Sunita Pawar', role: 'Water Committee Chairperson', email: 'sunita.p@bhimashankargram.demo', phone: '+91-98810-77214' }],
          jointProjects: ['Spring-Shed Community Stewardship (Completed)'],
          history: [
            { time: daysOffsetISO(-28) + ' 12:00', actor: 'Rohan Mehta', text: 'Marked partnership Completed upon village handover.' }
          ]
        }
      ];

      const AGREEMENTS = [
        {
          id: 'AGR-301', partnerId: 'PRT-201', title: 'Rural Solar Digital Labs CSR MoU',
          type: 'CSR Grant Agreement', startDate: daysOffsetISO(-180), expiryDate: daysOffsetISO(18),
          docSource: 'Sample Document Ref (Demo)', docRef: 'MOU-2026-SAHYADRI-01.pdf (Demo Ref)',
          responsibilities: 'Sahyadri funds solar hardware; Vidya Setu trains teachers & submits quarterly audits.',
          status: 'Renewal Due',
          revisions: [],
          reviews: [{ time: daysOffsetISO(-180) + ' 10:00', actor: 'Ananya Deshmukh', decision: 'Active', note: 'Initial CSR MoU approved.' }]
        },
        {
          id: 'AGR-302', partnerId: 'PRT-202', title: 'District SHG Livelihoods Convergence Pact',
          type: 'Joint Implementation Pact', startDate: daysOffsetISO(-120), expiryDate: daysOffsetISO(245),
          docSource: 'Uploaded Signed Copy (Demo)', docRef: 'DECCAN-SHG-PACT-SIGNED.pdf (Demo Ref)',
          responsibilities: 'Dept. provides block-level venues; Vidya Setu delivers enterprise coaching.',
          status: 'Active',
          revisions: [],
          reviews: [{ time: daysOffsetISO(-120) + ' 15:00', actor: 'Rohan Mehta', decision: 'Active', note: 'Signed by District Nodal Officer.' }]
        },
        {
          id: 'AGR-303', partnerId: 'PRT-203', title: 'Community Health Curriculum & Field Practicum MoU',
          type: 'Academic Research & Training MoU', startDate: daysOffsetISO(-90), expiryDate: daysOffsetISO(275),
          docSource: 'Sample Document Ref (Demo)', docRef: 'INDUS-VSF-ACAD-2026.pdf (Demo Ref)',
          responsibilities: 'Indus faculty co-design curriculum; Vidya Setu hosts field practicum cohorts.',
          status: 'Active',
          revisions: [],
          reviews: [{ time: daysOffsetISO(-90) + ' 11:30', actor: 'Rohan Mehta', decision: 'Active', note: 'Academic board endorsed.' }]
        },
        {
          id: 'AGR-304', partnerId: 'PRT-205', title: 'Krishna Basin Shared Logistics & Watershed MoU',
          type: 'Memorandum of Understanding (MoU)', startDate: daysOffsetISO(-150), expiryDate: daysOffsetISO(22),
          docSource: 'Sample Document Ref (Demo)', docRef: 'NAVJEEVAN-WATERSHED-MOU.pdf (Demo Ref)',
          responsibilities: 'Joint hydrological mapping and shared warehouse access across Satara.',
          status: 'Renewal Due',
          revisions: [],
          reviews: [{ time: daysOffsetISO(-150) + ' 09:00', actor: 'Vikram Kulkarni', decision: 'Active', note: 'Jointly ratified by both boards.' }]
        }
      ];

      const COLLABORATIONS = [
        {
          id: 'COL-401', title: 'Solar-Powered Rural Learning Network',
          orgs: ['Vidya Setu Foundation', 'Sahyadri GreenTech CSR Foundation', 'Indus Institute of Public Health'],
          coordinators: 'Rohan Mehta & Nandini Kulkarni',
          startDate: daysOffsetISO(-90), endDate: daysOffsetISO(120),
          milestoneDate: daysOffsetISO(25),
          objectives: 'Deploy 12 solar-powered digital classrooms and measure youth learning retention.',
          expectedContrib: 'Solar kits, teacher training, baseline evaluation',
          deliverables: '12 operational hubs + Q1 retention brief',
          status: 'In Progress', outcome: '8 of 12 hubs commissioned; 420 students enrolled (Demo).'
        },
        {
          id: 'COL-402', title: 'Krishna Basin Watershed & SHG Convergence',
          orgs: ['Vidya Setu Foundation', 'Navjeevan Grassroots Collective', 'Deccan State Dept. of Rural Livelihoods'],
          coordinators: 'Vikram Kulkarni & Prakash Jadhav',
          startDate: daysOffsetISO(-140), endDate: daysOffsetISO(-10),
          milestoneDate: daysOffsetISO(-15),
          objectives: 'Restore 4 micro-watershed check-dams and link 180 women farmers to district markets.',
          expectedContrib: 'Hydrology expertise, SHG mobilisation, venue access',
          deliverables: '4 restored check-dams + 180 SHG market cards',
          status: 'Completed', outcome: 'All 4 check-dams completed; 192 women farmers onboarded (Demo).'
        }
      ];

      const COMMITMENTS = [
        { id: 'CMT-501', partnerId: 'PRT-201', type: 'Financial Support', desc: 'Solar Lab Hardware Grant (INR)', originalCommitted: 1200000, committed: 1200000, unit: 'INR', dueDate: daysOffsetISO(30), adjustments: [] },
        { id: 'CMT-502', partnerId: 'PRT-203', type: 'Technical Expertise', desc: 'Faculty Evaluation Hours', originalCommitted: 120, committed: 120, unit: 'hrs', dueDate: daysOffsetISO(45), adjustments: [] },
        { id: 'CMT-503', partnerId: 'PRT-202', type: 'Equipment & Materials', desc: 'Block Training Kits & Printed Guides', originalCommitted: 300, committed: 300, unit: 'kits', dueDate: daysOffsetISO(-5), adjustments: [] },
        { id: 'CMT-504', partnerId: 'PRT-205', type: 'Volunteer Assistance', desc: 'Field Hydrologist Volunteer Days', originalCommitted: 40, committed: 40, unit: 'days', dueDate: daysOffsetISO(-12), adjustments: [] }
      ];

      const CONTRIBUTION_LEDGER = [
        { id: 'LED-1001', commitmentId: 'CMT-501', partnerId: 'PRT-201', type: 'Financial Support', amount: 900000, unit: 'INR', date: daysOffsetISO(-40), status: 'Received', reference: 'CSR-TRANCHE-01 (Demo)', actor: 'Rohan Mehta', adjustmentReason: '' },
        { id: 'LED-1002', commitmentId: 'CMT-502', partnerId: 'PRT-203', type: 'Technical Expertise', amount: 85, unit: 'hrs', date: daysOffsetISO(-18), status: 'Delivered', reference: 'FACULTY-LOG-Q4 (Demo)', actor: 'Rohan Mehta', adjustmentReason: '' },
        { id: 'LED-1003', commitmentId: 'CMT-503', partnerId: 'PRT-202', type: 'Equipment & Materials', amount: 120, unit: 'kits', date: daysOffsetISO(-14), status: 'Received', reference: 'KIT-BATCH-A (Demo)', actor: 'Vikram Kulkarni', adjustmentReason: '' },
        { id: 'LED-1004', commitmentId: 'CMT-504', partnerId: 'PRT-205', type: 'Volunteer Assistance', amount: 40, unit: 'days', date: daysOffsetISO(-15), status: 'Delivered', reference: 'HYDRO-FIELD-LOG (Demo)', actor: 'Vikram Kulkarni', adjustmentReason: '' }
      ];

      const MEETINGS = [
        {
          id: 'MTG-601', partnerId: 'PRT-201', date: daysOffsetISO(5), time: '11:00 IST · Video Call',
          participants: 'Rohan Mehta, Nandini Kulkarni',
          agenda: 'Renewal terms for Phase 2 Solar Digital Labs MoU (AGR-301).',
          minutesHistory: []
        },
        {
          id: 'MTG-602', partnerId: 'PRT-204', date: daysOffsetISO(-2), time: '15:30 IST · In-Person (Chennai)',
          participants: 'Rohan Mehta, Arvind Subramanian',
          agenda: 'Review nutrition grant co-funding milestones and reporting cadence.',
          minutesHistory: [
            {
              version: 1, time: daysOffsetISO(-2) + ' 16:40', actor: 'Rohan Mehta',
              notes: 'Reviewed Anganwadi baseline targets and quarterly audit format.',
              decisions: 'Proceed to final legal clause review before Active Partnership.',
              nextDate: daysOffsetISO(10)
            }
          ]
        }
      ];

      const COMMUNICATIONS = [
        { id: 'COM-701', partnerId: 'PRT-201', channel: 'Email', date: daysOffsetISO(-3), summary: 'Logged email sharing solar hub utilisation summary and renewal draft.' },
        { id: 'COM-702', partnerId: 'PRT-204', channel: 'Meeting', date: daysOffsetISO(-2), summary: 'Recorded in-person grant negotiation review with Kaveri Trust.' },
        { id: 'COM-703', partnerId: 'PRT-206', channel: 'Formal Letter', date: daysOffsetISO(-4), summary: 'Logged formal pro-bono cold-chain partnership proposal letter.' },
        { id: 'COM-704', partnerId: 'PRT-202', channel: 'Call', date: daysOffsetISO(-6), summary: 'Phone check-in with District Officer on SHG venue calendar.' },
        { id: 'COM-705', partnerId: 'PRT-203', channel: 'Email', date: daysOffsetISO(-95), summary: 'Logged baseline curriculum alignment notes with Indus Institute.' }
      ];

      const FOLLOWUPS = [
        { id: 'FU-801', partnerId: 'PRT-201', action: 'Circulate Phase 2 MoU renewal redlines', owner: 'Rohan Mehta', dueDate: daysOffsetISO(4), status: 'Open' },
        { id: 'FU-802', partnerId: 'PRT-202', action: 'Confirm delivery of remaining 180 training kits', owner: 'Vikram Kulkarni', dueDate: daysOffsetISO(-2), status: 'Open' }
      ];

      const PROPOSALS = [
        {
          id: 'PRP-901', partnerId: 'PRT-204', title: 'Early Childhood Nutrition Co-Funding',
          scope: '24 Anganwadi centres across 2 blocks.', status: 'Under Review', date: daysOffsetISO(-12),
          history: [
            { time: daysOffsetISO(-12) + ' 16:30', actor: 'Rohan Mehta', status: 'Under Review', note: 'Revised co-funding budget submitted for trustee review.' }
          ]
        },
        {
          id: 'PRP-902', partnerId: 'PRT-206', title: 'Pro-Bono Cold-Chain Relief Corridor',
          scope: 'Monthly medical & nutrition transport.', status: 'Proposal Sent', date: daysOffsetISO(-4),
          history: [
            { time: daysOffsetISO(-4) + ' 17:10', actor: 'Rohan Mehta', status: 'Proposal Sent', note: 'Initial logistics partnership proposal dispatched.' }
          ]
        }
      ];

      const AUDIT_LOG = [
        { time: formatStamp(), actor: CURRENT_USER, target: 'SYSTEM', detail: 'Opened Partnerships & Stakeholder Relationship Management workspace (Demo Data).' },
        { time: daysOffsetISO(-2) + ' 16:40', actor: 'Rohan Mehta', target: 'PRT-204', detail: 'Logged negotiation meeting minutes with Kaveri Philanthropic Trust.' },
        { time: daysOffsetISO(-3) + ' 15:20', actor: 'Rohan Mehta', target: 'PRT-201', detail: 'Recorded CSR milestone email and flagged AGR-301 for renewal.' },
        { time: daysOffsetISO(-4) + ' 17:10', actor: 'Rohan Mehta', target: 'PRT-206', detail: 'Submitted proposal PRP-902 to Aurelia Logistics & Cold-Chain Corp.' }
      ];

      let nextPartnerSeq = 208;
      let nextAgrSeq = 305;
      let nextCollabSeq = 403;
      let nextCmtSeq = 505;
      let nextLedSeq = 1005;
      let nextMtgSeq = 603;
      let nextComSeq = 706;
      let nextFuSeq = 803;
      let nextPropSeq = 903;

      const state = {
        search: '', category: 'all', stage: 'all', status: 'all', sortBy: 'name-asc',
        page: 1, pageSize: 6, activePartnerId: null, activeTab: 'overview'
      };

      // --- DOM & Timezone-Safe Date Helpers ---
      function el(tag, cls, text) {
        const node = document.createElement(tag);
        if (cls) node.className = cls;
        if (text !== undefined && text !== null) node.textContent = text;
        return node;
      }
      function clearEl(node) { while (node.firstChild) node.removeChild(node.firstChild); }
      function getPartner(id) { return PARTNERS.find(p => p.id === id); }
      function getPartnerName(id) { const p = getPartner(id); return p ? p.name : id; }
      function isValidEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v || '').trim()); }
      function parseLocalDate(iso) {
        const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || '').trim());
        if (!m) return null;
        const y = Number(m[1]), mo = Number(m[2]), d = Number(m[3]);
        const dt = new Date(y, mo - 1, d);
        if (dt.getFullYear() !== y || dt.getMonth() !== mo - 1 || dt.getDate() !== d) return null;
        return dt;
      }
      function isValidISODate(v) { return parseLocalDate(v) !== null; }
      function daysUntil(iso) {
        const d1 = parseLocalDate(iso);
        const d0 = parseLocalDate(TODAY_ISO);
        if (!d1 || !d0) return 0;
        return Math.round((d1.getTime() - d0.getTime()) / 86400000);
      }
      function getQuarterKey(iso) {
        const dt = parseLocalDate(iso);
        if (!dt) return { key: 'Unknown', sortVal: 0 };
        const q = Math.floor(dt.getMonth() / 3) + 1;
        const y = dt.getFullYear();
        return { key: 'Q' + q + ' ' + y, sortVal: y * 10 + q };
      }

      function getCommitmentLedger(commitmentId) {
        return CONTRIBUTION_LEDGER.filter(e => e.commitmentId === commitmentId);
      }
      function getCommitmentFulfilledTotal(commitmentId) {
        return getCommitmentLedger(commitmentId).reduce((sum, e) => sum + e.amount, 0);
      }
      function getCommitmentState(c) {
        const ledger = getCommitmentLedger(c.id);
        if (!ledger.length) return 'Committed';
        return ledger[0].status;
      }

      function badgeClass(val) {
        if (val === 'Active Partnership' || val === 'Active' || val === 'Completed' || val === 'Delivered' || val === 'Received' || val === 'Approved') return 'bg-light-primary-container text-light-on-primary-container';
        if (val === 'Renewal Due' || val === 'Negotiation' || val === 'Under Review' || val === 'Proposal Sent' || val === 'Prospective' || val === 'In Progress') return 'bg-light-tertiary-container text-light-on-tertiary-container';
        if (val === 'Declined' || val === 'Inactive' || val === 'Archived') return 'bg-light-error-container text-light-on-error-container';
        return 'bg-light-secondary-container text-light-on-secondary-container';
      }

      function showBanner(msg) {
        document.getElementById('status-banner-text').textContent = msg;
        document.getElementById('status-banner').hidden = false;
      }
      function logActivity(detail, target) {
        AUDIT_LOG.unshift({ time: formatStamp(), actor: CURRENT_USER, target: target || 'SYSTEM', detail });
      }

      function createEmptyState(message, actionLabel, onAction) {
        const box = el('div', 'p-5 rounded-lg bg-light-surface-container-low border border-dashed border-light-outline-variant text-center flex flex-col items-center gap-2');
        box.appendChild(el('p', 'font-body text-body-sm text-light-on-surface-variant', message));
        if (actionLabel && typeof onAction === 'function') {
          const btn = el('button', 'px-3.5 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm', actionLabel);
          btn.type = 'button';
          btn.addEventListener('click', onAction);
          box.appendChild(btn);
        }
        return box;
      }

      // --- Render KPIs ---
      function renderKPIs() {
        const grid = document.getElementById('kpi-grid');
        clearEl(grid);
        const total = PARTNERS.length;
        const active = PARTNERS.filter(p => p.status === 'Active' || p.stage === 'Active Partnership').length;
        const pendingProps = PROPOSALS.filter(pr => pr.status === 'Proposal Sent' || pr.status === 'Under Review' || pr.status === 'Negotiation').length;
        const expiringSoon = AGREEMENTS.filter(a => a.status !== 'Archived' && daysUntil(a.expiryDate) <= 30 && daysUntil(a.expiryDate) >= 0).length;
        const successCollab = COLLABORATIONS.filter(c => c.status === 'Completed' || c.status === 'In Progress').length;

        document.getElementById('header-active-pill').textContent = active + ' Active Partners';

        const cards = [
          { label: 'Total Partnerships', value: String(total), sub: 'Across 7 stakeholder categories', icon: 'handshake' },
          { label: 'Active Partners', value: String(active), sub: Math.round((active / Math.max(total, 1)) * 100) + '% of directory active', icon: 'verified' },
          { label: 'Pending Proposals', value: String(pendingProps), sub: 'Sent, under review, or negotiating', icon: 'pending_actions' },
          { label: 'Agreements Expiring Soon', value: String(expiringSoon), sub: 'Within next 30 days', icon: 'event_upcoming' },
          { label: 'Successful Collaborations', value: String(successCollab), sub: 'Joint multi-org initiatives', icon: 'hub' }
        ];
        cards.forEach(c => {
          const card = el('div', 'rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md shadow-sm flex flex-col justify-between gap-2 h-full');
          const top = el('div', 'flex items-center justify-between gap-2');
          top.appendChild(el('span', 'font-label text-label-md text-light-on-surface-variant', c.label));
          const ic = el('span', 'material-symbols-outlined text-title-md text-light-primary', c.icon);
          ic.setAttribute('aria-hidden', 'true');
          top.appendChild(ic);
          card.appendChild(top);
          card.appendChild(el('span', 'font-headline text-headline-lg text-light-primary tabular-nums', c.value));
          card.appendChild(el('span', 'font-body text-label-sm text-light-on-surface-variant', c.sub));
          grid.appendChild(card);
        });
      }

      // --- Render Pipeline ---
      function renderPipeline() {
        const board = document.getElementById('pipeline-board');
        clearEl(board);
        PIPELINE_STAGES.forEach(stage => {
          const list = PARTNERS.filter(p => p.stage === stage);
          const col = el('div', 'rounded-lg bg-light-surface-container-low border border-light-outline-variant p-3 flex flex-col gap-2 h-full');
          const head = el('div', 'flex items-center justify-between gap-2 pb-1.5 border-b border-light-outline-variant');
          head.appendChild(el('span', 'font-label text-label-md text-light-on-surface', stage));
          head.appendChild(el('span', 'px-2 py-0.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant font-mono text-label-sm tabular-nums', String(list.length)));
          col.appendChild(head);
          if (!list.length) {
            col.appendChild(el('p', 'font-body text-label-sm text-light-on-surface-variant italic', 'No partners in stage.'));
          } else {
            list.forEach(p => {
              const item = el('button', 'text-left p-2 rounded-md bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary transition-colors flex flex-col gap-0.5');
              item.type = 'button';
              item.appendChild(el('span', 'font-label text-label-sm text-light-on-surface', p.name));
              item.appendChild(el('span', 'font-mono text-label-sm text-light-on-surface-variant', p.id + ' · ' + p.category));
              item.addEventListener('click', () => openWorkspace(p.id, 'overview'));
              col.appendChild(item);
            });
          }
          board.appendChild(col);
        });
      }

      // --- Render Directory ---
      function getPartnerCommittedTotal(partnerId) {
        return COMMITMENTS.filter(c => c.partnerId === partnerId && c.unit === 'INR').reduce((s, c) => s + c.committed, 0);
      }

      function renderDirectory() {
        const grid = document.getElementById('partner-grid');
        clearEl(grid);
        let filtered = PARTNERS.filter(p => {
          const q = state.search.trim().toLowerCase();
          const matchQ = !q || p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q) || p.focus.toLowerCase().includes(q) || p.city.toLowerCase().includes(q);
          const matchCat = state.category === 'all' || p.category === state.category;
          const matchStage = state.stage === 'all' || p.stage === state.stage;
          const matchStatus = state.status === 'all' || p.status === state.status;
          return matchQ && matchCat && matchStage && matchStatus;
        });

        filtered.sort((a, b) => {
          if (state.sortBy === 'name-asc') return a.name.localeCompare(b.name);
          if (state.sortBy === 'stage') return PIPELINE_STAGES.indexOf(a.stage) - PIPELINE_STAGES.indexOf(b.stage);
          if (state.sortBy === 'engagement-desc') return b.lastEngagement.localeCompare(a.lastEngagement);
          if (state.sortBy === 'commit-desc') return getPartnerCommittedTotal(b.id) - getPartnerCommittedTotal(a.id);
          return 0;
        });

        const total = filtered.length;
        const totalPages = Math.max(1, Math.ceil(total / state.pageSize));
        if (state.page > totalPages) state.page = totalPages;
        const start = (state.page - 1) * state.pageSize;
        const slice = filtered.slice(start, start + state.pageSize);

        document.getElementById('dir-count-label').textContent = total ? ('Showing ' + (start + 1) + '–' + (start + slice.length) + ' of ' + total + ' partners') : 'No matching partners';
        document.getElementById('dir-page-label').textContent = 'Page ' + state.page + ' / ' + totalPages;
        document.getElementById('dir-prev-btn').disabled = state.page <= 1;
        document.getElementById('dir-next-btn').disabled = state.page >= totalPages;

        if (!slice.length) {
          const empty = createEmptyState('No partner organisations match your active filters. Adjust filters or add a new partner.', 'Add New Partner', () => openPartnerFormModal(null));
          empty.className += ' col-span-full';
          grid.appendChild(empty);
          return;
        }

        slice.forEach(p => {
          const card = el('article', 'rounded-xl bg-light-surface-container-low border border-light-outline-variant p-4 flex flex-col justify-between gap-3 h-full');
          const top = el('div', 'flex flex-col gap-2');
          const metaRow = el('div', 'flex flex-wrap items-center justify-between gap-2');
          const leftMeta = el('div', 'flex flex-wrap items-center gap-1.5');
          leftMeta.appendChild(el('span', 'font-mono text-label-sm text-light-primary', p.id));
          leftMeta.appendChild(el('span', 'px-2 py-0.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-sm', p.category));
          metaRow.appendChild(leftMeta);

          const badges = el('div', 'flex flex-wrap items-center gap-1.5');
          badges.appendChild(el('span', 'px-2.5 py-0.5 rounded-full font-label text-label-sm ' + badgeClass(p.stage), p.stage));
          badges.appendChild(el('span', 'px-2.5 py-0.5 rounded-full font-label text-label-sm ' + badgeClass(p.status), p.status));
          metaRow.appendChild(badges);
          top.appendChild(metaRow);

          top.appendChild(el('h3', 'font-headline text-title-lg text-light-on-surface', p.name));
          top.appendChild(el('p', 'font-body text-body-sm text-light-on-surface-variant', p.summary));

          const infoGrid = el('div', 'grid grid-cols-1 sm:grid-cols-2 gap-2 p-2.5 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant text-label-sm');
          infoGrid.appendChild(el('span', 'text-light-on-surface-variant min-w-0', 'Focus: ' + p.focus));
          infoGrid.appendChild(el('span', 'text-light-on-surface-variant min-w-0', 'Location: ' + p.city));
          infoGrid.appendChild(el('span', 'font-mono text-light-on-surface min-w-0 break-all', p.email));
          infoGrid.appendChild(el('span', 'text-light-on-surface-variant min-w-0', 'Last Engagement: ' + p.lastEngagement));
          top.appendChild(infoGrid);
          card.appendChild(top);

          const actions = el('div', 'flex flex-wrap gap-2 pt-2 border-t border-light-outline-variant');
          const wsBtn = el('button', 'px-3.5 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm', 'Open Workspace');
          wsBtn.type = 'button';
          wsBtn.addEventListener('click', () => openWorkspace(p.id, 'overview'));
          const editBtn = el('button', 'px-3 py-1.5 rounded-full border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-sm hover:bg-light-surface-container', 'Edit Profile');
          editBtn.type = 'button';
          editBtn.addEventListener('click', () => openPartnerFormModal(p));
          const histBtn = el('button', 'px-3 py-1.5 rounded-full border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-sm hover:bg-light-surface-container', 'View History');
          histBtn.type = 'button';
          histBtn.addEventListener('click', () => openHistoryModal(p));
          actions.appendChild(wsBtn);
          actions.appendChild(editBtn);
          actions.appendChild(histBtn);
          card.appendChild(actions);
          grid.appendChild(card);
        });
      }

      // --- Render Agreements ---
      function renderAgreements() {
        const tbody = document.getElementById('agreements-tbody');
        clearEl(tbody);
        if (!AGREEMENTS.length) {
          const tr = el('tr', '');
          const td = el('td', 'py-4', '');
          td.colSpan = 7;
          td.appendChild(createEmptyState('No partnership agreements or MoUs recorded yet. Create a sample agreement record to track terms and renewals.', 'Create Agreement', () => openAgreementModal(null)));
          tr.appendChild(td);
          tbody.appendChild(tr);
          return;
        }
        AGREEMENTS.forEach(a => {
          const tr = el('tr', 'hover:bg-light-surface-container-low/60');
          const tdTitle = el('td', 'py-3 pr-3');
          tdTitle.appendChild(el('div', 'font-label text-label-md text-light-on-surface', a.id + ' · ' + a.title + (a.revisions.length ? ' (v' + (a.revisions.length + 1) + ')' : '')));
          tdTitle.appendChild(el('div', 'text-label-sm text-light-on-surface-variant', a.responsibilities));
          tr.appendChild(tdTitle);

          tr.appendChild(el('td', 'py-3 pr-3 font-body text-body-sm', getPartnerName(a.partnerId)));
          tr.appendChild(el('td', 'py-3 pr-3 text-label-sm', a.type));

          const remDays = daysUntil(a.expiryDate);
          const tdTerm = el('td', 'py-3 pr-3 font-mono text-label-sm tabular-nums');
          tdTerm.appendChild(el('div', '', a.startDate + ' → ' + a.expiryDate));
          tdTerm.appendChild(el('div', remDays <= 30 ? 'text-light-error' : 'text-light-on-surface-variant', remDays >= 0 ? (remDays + ' days remaining') : 'Expired'));
          tr.appendChild(tdTerm);

          const tdDoc = el('td', 'py-3 pr-3 text-label-sm');
          tdDoc.appendChild(el('div', 'font-mono text-light-on-surface', a.docRef));
          tdDoc.appendChild(el('div', 'text-light-on-surface-variant', a.docSource));
          tr.appendChild(tdDoc);

          const tdSt = el('td', 'py-3 pr-3');
          tdSt.appendChild(el('span', 'px-2.5 py-0.5 rounded-full font-label text-label-sm ' + badgeClass(a.status), a.status));
          tr.appendChild(tdSt);

          const tdAct = el('td', 'py-3 text-right');
          const actWrap = el('div', 'inline-flex gap-1.5');
          const revBtn = el('button', 'px-2.5 py-1 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm', 'Review');
          revBtn.type = 'button';
          revBtn.addEventListener('click', () => openReviewAgreementModal(a));
          const editBtn = el('button', 'px-2.5 py-1 rounded-full border border-light-outline-variant font-label text-label-sm hover:bg-light-surface-container', 'Edit');
          editBtn.type = 'button';
          editBtn.addEventListener('click', () => openAgreementModal(a));
          actWrap.appendChild(revBtn);
          actWrap.appendChild(editBtn);
          tdAct.appendChild(actWrap);
          tr.appendChild(tdAct);
          tbody.appendChild(tr);
        });
      }

      // --- Render Joint Collaborations ---
      function renderCollaborations() {
        const grid = document.getElementById('collab-grid');
        clearEl(grid);
        if (!COLLABORATIONS.length) {
          const empty = createEmptyState('No joint inter-organisational collaborations recorded yet. Start a collaboration to track shared milestones and deliverables.', 'Create Joint Collaboration', openCollabModal);
          empty.className += ' col-span-full';
          grid.appendChild(empty);
          return;
        }
        COLLABORATIONS.forEach(c => {
          const card = el('article', 'rounded-xl bg-light-surface-container-low border border-light-outline-variant p-4 flex flex-col justify-between gap-3 h-full');
          const top = el('div', 'flex flex-col gap-2');
          const head = el('div', 'flex items-center justify-between gap-2');
          head.appendChild(el('span', 'font-mono text-label-sm text-light-primary', c.id + ' · ' + c.startDate + ' → ' + c.endDate));
          head.appendChild(el('span', 'px-2.5 py-0.5 rounded-full font-label text-label-sm ' + badgeClass(c.status), c.status));
          top.appendChild(head);
          top.appendChild(el('h3', 'font-headline text-title-lg text-light-on-surface', c.title));
          top.appendChild(el('p', 'text-body-sm text-light-on-surface-variant', c.objectives));

          const meta = el('div', 'grid grid-cols-1 sm:grid-cols-2 gap-2 p-2.5 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant text-label-sm');
          meta.appendChild(el('span', '', 'Organisations: ' + c.orgs.join(', ')));
          meta.appendChild(el('span', '', 'Coordinators: ' + c.coordinators));
          meta.appendChild(el('span', '', 'Deliverables: ' + c.deliverables));
          meta.appendChild(el('span', 'font-mono', 'Milestone: ' + c.milestoneDate));
          top.appendChild(meta);
          top.appendChild(el('p', 'text-label-sm text-light-primary', 'Outcome Summary: ' + c.outcome));
          card.appendChild(top);
          grid.appendChild(card);
        });
      }

      // --- Render Commitments & Contribution Ledger ---
      function renderCommitments() {
        const tbody = document.getElementById('commitments-tbody');
        clearEl(tbody);
        if (!COMMITMENTS.length) {
          const tr = el('tr', '');
          const td = el('td', 'py-4', '');
          td.colSpan = 7;
          td.appendChild(createEmptyState('No partner commitments recorded yet. Add a commitment before logging received or delivered contributions.', 'Add Commitment', () => document.getElementById('open-commitment-btn').click()));
          tr.appendChild(td);
          tbody.appendChild(tr);
          return;
        }
        COMMITMENTS.forEach(c => {
          const fulfilled = getCommitmentFulfilledTotal(c.id);
          const curState = getCommitmentState(c);
          const ledgerCount = getCommitmentLedger(c.id).length;
          const tr = el('tr', 'hover:bg-light-surface-container-low/60');
          tr.appendChild(el('td', 'py-3 pr-3 font-label text-label-md', c.id + ' · ' + getPartnerName(c.partnerId)));
          tr.appendChild(el('td', 'py-3 pr-3 text-label-sm', c.type));
          const tdDesc = el('td', 'py-3 pr-3 text-body-sm');
          tdDesc.appendChild(el('div', '', c.desc));
          tdDesc.appendChild(el('div', 'font-mono text-label-sm text-light-on-surface-variant', ledgerCount + ' ledger event(s)' + (c.adjustments.length ? ' · Orig: ' + c.originalCommitted.toLocaleString() + ' ' + c.unit : '')));
          tr.appendChild(tdDesc);
          tr.appendChild(el('td', 'py-3 pr-3 font-mono text-label-sm tabular-nums', c.committed.toLocaleString() + ' ' + c.unit));
          tr.appendChild(el('td', 'py-3 pr-3 font-mono text-label-sm tabular-nums text-light-primary', fulfilled.toLocaleString() + ' ' + c.unit));
          const overdue = fulfilled < c.committed && daysUntil(c.dueDate) < 0;
          tr.appendChild(el('td', 'py-3 pr-3 font-mono text-label-sm ' + (overdue ? 'text-light-error' : ''), c.dueDate + (overdue ? ' (Overdue)' : '')));
          const tdSt = el('td', 'py-3');
          tdSt.appendChild(el('span', 'px-2.5 py-0.5 rounded-full font-label text-label-sm ' + badgeClass(curState), curState));
          tr.appendChild(tdSt);
          tbody.appendChild(tr);
        });
      }

      // --- Render Meetings & Communications ---
      function renderMeetingsAndComms() {
        const mList = document.getElementById('meetings-list');
        clearEl(mList);
        if (!MEETINGS.length) {
          mList.appendChild(createEmptyState('No partnership meetings scheduled yet. Schedule a meeting to record agendas, minutes, and next steps.', 'Schedule Meeting', () => document.getElementById('open-meeting-btn').click()));
        } else {
          MEETINGS.forEach(m => {
            const box = el('div', 'p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-1.5');
            const top = el('div', 'flex items-center justify-between gap-2');
            top.appendChild(el('span', 'font-label text-label-md text-light-on-surface', getPartnerName(m.partnerId)));
            top.appendChild(el('span', 'font-mono text-label-sm text-light-primary', m.date + ' · ' + m.time));
            box.appendChild(top);
            box.appendChild(el('p', 'text-body-sm text-light-on-surface-variant', 'Agenda: ' + m.agenda));
            box.appendChild(el('p', 'text-label-sm text-light-on-surface-variant', 'Participants: ' + m.participants));
            const latestMin = m.minutesHistory.length ? m.minutesHistory[0] : null;
            if (latestMin) {
              box.appendChild(el('p', 'text-label-sm text-light-primary', 'Latest Minutes (v' + latestMin.version + ' by ' + latestMin.actor + '): ' + latestMin.decisions + (latestMin.nextDate ? ' · Next: ' + latestMin.nextDate : '')));
            }
            const minBtn = el('button', 'self-start px-3 py-1 rounded-full border border-light-primary text-light-primary font-label text-label-sm hover:bg-light-primary-container', latestMin ? 'Add Correction / Update Minutes' : 'Record Minutes');
            minBtn.type = 'button';
            minBtn.addEventListener('click', () => openMinutesModal(m));
            box.appendChild(minBtn);
            mList.appendChild(box);
          });
        }

        const cList = document.getElementById('comms-list');
        clearEl(cList);
        if (!COMMUNICATIONS.length) {
          cList.appendChild(createEmptyState('No communication records logged yet. Log external emails, calls, letters, or follow-ups for audit continuity.', 'Add Communication Record', () => openCommModal()));
        } else {
          COMMUNICATIONS.forEach(cm => {
            const box = el('div', 'p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-1');
            const top = el('div', 'flex items-center justify-between gap-2');
            top.appendChild(el('span', 'font-label text-label-md text-light-on-surface', cm.channel + ' · ' + getPartnerName(cm.partnerId)));
            top.appendChild(el('span', 'font-mono text-label-sm text-light-on-surface-variant', cm.date + ' (' + getQuarterKey(cm.date).key + ')'));
            box.appendChild(top);
            box.appendChild(el('p', 'text-body-sm text-light-on-surface-variant', cm.summary));
            cList.appendChild(box);
          });
        }
      }

      // --- Render Analytics (100% Record-Derived) ---
      function renderBar(container, label, count, maxVal, valueText) {
        const row = el('div', 'flex flex-col gap-1');
        const head = el('div', 'flex justify-between gap-2 text-label-sm');
        head.appendChild(el('span', 'text-light-on-surface', label));
        head.appendChild(el('span', 'font-mono tabular-nums text-light-on-surface-variant', valueText || String(count)));
        row.appendChild(head);
        const track = el('div', 'h-2 rounded-full bg-light-surface-container-highest overflow-hidden');
        const fill = el('div', 'h-full rounded-full bg-light-primary');
        fill.style.width = Math.min(100, Math.round((count / Math.max(maxVal, 1)) * 100)) + '%';
        track.appendChild(fill);
        row.appendChild(track);
        container.appendChild(row);
      }

      function renderAnalytics() {
        const catBox = document.getElementById('chart-by-category');
        clearEl(catBox);
        const cats = {};
        PARTNERS.forEach(p => { cats[p.category] = (cats[p.category] || 0) + 1; });
        Object.entries(cats).forEach(([k, v]) => renderBar(catBox, k, v, PARTNERS.length));

        const stBox = document.getElementById('chart-by-stage');
        clearEl(stBox);
        PIPELINE_STAGES.forEach(st => {
          const cnt = PARTNERS.filter(p => p.stage === st).length;
          if (cnt > 0) renderBar(stBox, st, cnt, PARTNERS.length);
        });

        const aoBox = document.getElementById('chart-active-outcomes');
        clearEl(aoBox);
        const act = PARTNERS.filter(p => p.status === 'Active').length;
        const inact = PARTNERS.length - act;
        const compCollab = COLLABORATIONS.filter(c => c.status === 'Completed').length;
        const progCollab = COLLABORATIONS.filter(c => c.status === 'In Progress').length;
        renderBar(aoBox, 'Active Partners', act, PARTNERS.length);
        renderBar(aoBox, 'Prospective / Inactive', inact, PARTNERS.length);
        renderBar(aoBox, 'Collaborations Completed', compCollab, Math.max(COLLABORATIONS.length, 1));
        renderBar(aoBox, 'Collaborations In Progress', progCollab, Math.max(COLLABORATIONS.length, 1));

        const ctBox = document.getElementById('chart-contrib-type');
        clearEl(ctBox);
        COMMITMENTS.forEach(c => {
          const fulfilled = getCommitmentFulfilledTotal(c.id);
          const pct = Math.round((fulfilled / Math.max(c.committed, 1)) * 100);
          renderBar(ctBox, c.type, pct, 100, fulfilled.toLocaleString() + '/' + c.committed.toLocaleString() + ' ' + c.unit);
        });

        const exBox = document.getElementById('chart-expiring-agreements');
        clearEl(exBox);
        AGREEMENTS.forEach(a => {
          const rem = Math.max(0, daysUntil(a.expiryDate));
          renderBar(exBox, a.id + ' (' + getPartnerName(a.partnerId).split(' ')[0] + ')', Math.max(1, 300 - rem), 300, rem + 'd left');
        });

        const trBox = document.getElementById('chart-engagement-trend');
        clearEl(trBox);
        const qMap = {};
        COMMUNICATIONS.forEach(cm => {
          const q = getQuarterKey(cm.date);
          if (!qMap[q.key]) qMap[q.key] = { sortVal: q.sortVal, count: 0 };
          qMap[q.key].count++;
        });
        MEETINGS.forEach(m => {
          const q = getQuarterKey(m.date);
          if (!qMap[q.key]) qMap[q.key] = { sortVal: q.sortVal, count: 0 };
          qMap[q.key].count++;
        });
        const sortedQ = Object.entries(qMap).sort((a, b) => a[1].sortVal - b[1].sortVal);
        const maxQ = sortedQ.reduce((mx, [, v]) => Math.max(mx, v.count), 1);
        sortedQ.forEach(([qLabel, data]) => renderBar(trBox, qLabel, data.count, maxQ, data.count + ' logs'));
      }

      // --- Render Reminders & Audit ---
      function renderRemindersAndAudit() {
        const alerts = [];
        AGREEMENTS.filter(a => a.status !== 'Archived' && daysUntil(a.expiryDate) <= 30).forEach(a => {
          alerts.push({ title: 'Agreement Expiring: ' + a.id, desc: a.title + ' (' + daysUntil(a.expiryDate) + ' days left)' });
        });
        PROPOSALS.filter(pr => pr.status === 'Proposal Sent' || pr.status === 'Under Review' || pr.status === 'Negotiation').forEach(pr => {
          alerts.push({ title: 'Pending Proposal: ' + pr.id, desc: pr.title + ' · ' + getPartnerName(pr.partnerId) });
        });
        COMMITMENTS.filter(c => getCommitmentFulfilledTotal(c.id) < c.committed && daysUntil(c.dueDate) < 0).forEach(c => {
          alerts.push({ title: 'Overdue Commitment: ' + c.id, desc: c.desc + ' (' + getPartnerName(c.partnerId) + ')' });
        });
        MEETINGS.filter(m => daysUntil(m.date) >= 0).forEach(m => {
          alerts.push({ title: 'Upcoming Meeting: ' + m.date, desc: getPartnerName(m.partnerId) + ' · ' + m.time });
        });
        FOLLOWUPS.filter(f => f.status === 'Open').forEach(f => {
          alerts.push({ title: 'Follow-up Due (' + f.dueDate + ')', desc: f.action + ' · ' + f.owner });
        });

        document.getElementById('notif-badge').textContent = String(alerts.length);
        const dropList = document.getElementById('notif-dropdown-list');
        clearEl(dropList);
        alerts.slice(0, 4).forEach(al => {
          const item = el('div', 'p-2 rounded-md bg-light-surface-container-low border border-light-outline-variant');
          item.appendChild(el('p', 'font-label text-label-sm text-light-on-surface', al.title));
          item.appendChild(el('p', 'text-label-sm text-light-on-surface-variant', al.desc));
          dropList.appendChild(item);
        });

        const remList = document.getElementById('reminders-list');
        clearEl(remList);
        if (!alerts.length) {
          remList.appendChild(createEmptyState('No pending partnership reminders or expiring obligations.', null, null));
        } else {
          alerts.forEach(al => {
            const box = el('div', 'p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant');
            box.appendChild(el('p', 'font-label text-label-md text-light-on-surface', al.title));
            box.appendChild(el('p', 'text-body-sm text-light-on-surface-variant', al.desc));
            remList.appendChild(box);
          });
        }

        const audList = document.getElementById('audit-list');
        clearEl(audList);
        AUDIT_LOG.forEach(a => {
          const box = el('div', 'p-2.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-0.5');
          box.appendChild(el('div', 'font-label text-label-sm text-light-on-surface', a.actor + ' · [' + a.target + ']'));
          box.appendChild(el('p', 'text-body-sm text-light-on-surface-variant', a.detail));
          box.appendChild(el('span', 'font-mono text-label-sm text-light-on-surface-variant', a.time));
          audList.appendChild(box);
        });
      }

      // --- 8-Tab Partner Profile Workspace ---
      const WS_TABS = [
        ['overview', 'Overview'],
        ['contacts', 'Contacts & Representatives'],
        ['collabs', 'Collaboration History'],
        ['agreements', 'Agreements & MoUs'],
        ['projects', 'Joint Projects'],
        ['commitments', 'Commitments & Deliverables'],
        ['comms', 'Communications'],
        ['history', 'Activity History']
      ];

      function renderWorkspaceContent(partnerId, tabKey, focusTab) {
        const p = getPartner(partnerId);
        if (!p) return;
        state.activePartnerId = partnerId;
        state.activeTab = tabKey || state.activeTab || 'overview';

        document.getElementById('ws-subtitle').textContent = p.id + ' · ' + p.category + ' · ' + p.stage;
        document.getElementById('ws-title').textContent = p.name;

        const actions = document.getElementById('ws-actions');
        clearEl(actions);
        const btnEdit = el('button', 'px-3 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm', 'Edit Profile');
        btnEdit.type = 'button';
        btnEdit.addEventListener('click', () => openPartnerFormModal(p));
        const btnStage = el('button', 'px-3 py-1.5 rounded-full border border-light-primary text-light-primary font-label text-label-sm', 'Update Stage');
        btnStage.type = 'button';
        btnStage.addEventListener('click', () => openStageModal(p.id));
        const btnRep = el('button', 'px-3 py-1.5 rounded-full border border-light-outline-variant font-label text-label-sm', 'Add Representative');
        btnRep.type = 'button';
        btnRep.addEventListener('click', () => openRepModal(p.id));
        const btnProp = el('button', 'px-3 py-1.5 rounded-full border border-light-outline-variant font-label text-label-sm', 'Create Proposal');
        btnProp.type = 'button';
        btnProp.addEventListener('click', () => openProposalModal(p.id));
        const btnComm = el('button', 'px-3 py-1.5 rounded-full border border-light-outline-variant font-label text-label-sm', 'Log Communication');
        btnComm.type = 'button';
        btnComm.addEventListener('click', () => openCommModal(p.id));
        actions.appendChild(btnEdit);
        actions.appendChild(btnStage);
        actions.appendChild(btnRep);
        actions.appendChild(btnProp);
        actions.appendChild(btnComm);

        const tablist = document.getElementById('ws-tablist');
        clearEl(tablist);
        WS_TABS.forEach(([k, label]) => {
          const active = state.activeTab === k;
          const b = el('button', 'px-3 py-1.5 rounded-full font-label text-label-sm ' + (active ? 'bg-light-primary text-light-on-primary' : 'bg-light-surface-container-low text-light-on-surface-variant hover:bg-light-surface-container'), label);
          b.type = 'button';
          b.id = 'ws-tab-' + k;
          b.setAttribute('role', 'tab');
          b.setAttribute('aria-selected', String(active));
          b.setAttribute('aria-controls', 'ws-tabpanel');
          b.setAttribute('tabindex', active ? '0' : '-1');
          b.addEventListener('click', () => renderWorkspaceContent(partnerId, k, true));
          tablist.appendChild(b);
        });
        tablist.onkeydown = e => {
          const keys = ['ArrowLeft', 'ArrowRight', 'Home', 'End'];
          if (!keys.includes(e.key)) return;
          e.preventDefault();
          const curIdx = WS_TABS.findIndex(([k]) => k === state.activeTab);
          let nextIdx = curIdx;
          if (e.key === 'ArrowRight') nextIdx = (curIdx + 1) % WS_TABS.length;
          else if (e.key === 'ArrowLeft') nextIdx = (curIdx - 1 + WS_TABS.length) % WS_TABS.length;
          else if (e.key === 'Home') nextIdx = 0;
          else if (e.key === 'End') nextIdx = WS_TABS.length - 1;
          renderWorkspaceContent(partnerId, WS_TABS[nextIdx][0], true);
        };

        const panel = document.getElementById('ws-tabpanel');
        panel.setAttribute('aria-labelledby', 'ws-tab-' + state.activeTab);
        clearEl(panel);
        if (state.activeTab === 'overview') {
          panel.appendChild(el('p', 'text-body-md text-light-on-surface', p.summary));
          const info = el('div', 'grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-body-sm');
          info.appendChild(el('div', '', 'Category: ' + p.category));
          info.appendChild(el('div', '', 'Status: ' + p.status + ' (' + p.stage + ')'));
          info.appendChild(el('div', '', 'Email: ' + p.email));
          info.appendChild(el('div', '', 'Phone: ' + p.phone));
          info.appendChild(el('div', '', 'City: ' + p.city));
          info.appendChild(el('div', '', 'Focus Area: ' + p.focus));
          panel.appendChild(info);

          const propWrap = el('div', 'space-y-2 pt-2');
          propWrap.appendChild(el('h4', 'font-label text-label-md text-light-on-surface', 'Partnership Proposals'));
          const props = PROPOSALS.filter(pr => pr.partnerId === p.id);
          if (!props.length) {
            propWrap.appendChild(createEmptyState('No partnership proposals recorded for this partner yet.', 'Create Proposal', () => openProposalModal(p.id)));
          } else {
            props.forEach(pr => {
              const row = el('div', 'p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant space-y-1.5');
              row.appendChild(el('div', 'font-label text-label-md', pr.id + ' · ' + pr.title + ' [' + pr.status + ']'));
              row.appendChild(el('p', 'text-body-sm text-light-on-surface-variant', pr.scope + ' · Submitted ' + pr.date));
              const nextStates = ALLOWED_PROPOSAL_TRANSITIONS[pr.status] || [];
              if (nextStates.length) {
                const btnRow = el('div', 'flex flex-wrap gap-1.5 pt-1');
                nextStates.forEach(ns => {
                  const sb = el('button', 'px-2.5 py-1 rounded-full border border-light-primary text-light-primary font-label text-label-sm hover:bg-light-primary/5', 'Mark ' + ns);
                  sb.type = 'button';
                  sb.addEventListener('click', () => {
                    const prevStatus = pr.status;
                    pr.status = ns;
                    pr.history = pr.history || [];
                    pr.history.unshift({ time: formatStamp(), actor: CURRENT_USER, status: ns, note: 'Proposal transitioned ' + prevStatus + ' → ' + ns + '.' });
                    if (ns === 'Under Review' && ['Identified', 'Initial Contact', 'Proposal Sent'].includes(p.stage)) {
                      p.stage = 'Negotiation';
                    } else if (ns === 'Approved') {
                      p.stage = 'Active Partnership';
                      p.status = 'Active';
                    } else if (ns === 'Declined') {
                      p.stage = 'Declined';
                      p.status = 'Inactive';
                    }
                    p.lastEngagement = TODAY_ISO;
                    p.history.unshift({ time: formatStamp(), actor: CURRENT_USER, text: 'Proposal ' + pr.id + ' updated: ' + prevStatus + ' → ' + ns + '.' });
                    logActivity('Updated proposal ' + pr.id + ' (' + p.id + ') → ' + ns + '.', p.id);
                    showBanner('Updated proposal ' + pr.id + ' to ' + ns + '.');
                    refreshAll();
                  });
                  btnRow.appendChild(sb);
                });
                row.appendChild(btnRow);
              }
              propWrap.appendChild(row);
            });
          }
          panel.appendChild(propWrap);
        } else if (state.activeTab === 'contacts') {
          if (!p.reps.length) {
            panel.appendChild(createEmptyState('No partner representatives recorded yet.', 'Add Representative', () => openRepModal(p.id)));
          } else {
            p.reps.forEach(r => {
              const row = el('div', 'p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-0.5');
              row.appendChild(el('span', 'font-label text-label-md', r.name + ' — ' + r.role));
              row.appendChild(el('span', 'font-mono text-label-sm text-light-on-surface-variant', r.email + ' · ' + r.phone));
              panel.appendChild(row);
            });
          }
        } else if (state.activeTab === 'collabs') {
          const list = COLLABORATIONS.filter(c => c.orgs.includes(p.name));
          if (!list.length) panel.appendChild(createEmptyState('No joint collaborations recorded yet.', 'New Joint Collaboration', openCollabModal));
          list.forEach(c => {
            const row = el('div', 'p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant');
            row.appendChild(el('div', 'font-label text-label-md', c.id + ' · ' + c.title + ' [' + c.status + ']'));
            row.appendChild(el('p', 'text-body-sm text-light-on-surface-variant', c.outcome));
            panel.appendChild(row);
          });
        } else if (state.activeTab === 'agreements') {
          const list = AGREEMENTS.filter(a => a.partnerId === p.id);
          if (!list.length) panel.appendChild(createEmptyState('No agreements recorded for this partner.', 'Create Agreement / MoU', () => openAgreementModal(null, p.id)));
          list.forEach(a => {
            const row = el('div', 'p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant space-y-1');
            row.appendChild(el('div', 'font-label text-label-md', a.id + ' · ' + a.title + ' [' + a.status + ']'));
            row.appendChild(el('div', 'font-mono text-label-sm text-light-on-surface-variant', a.startDate + ' → ' + a.expiryDate + ' · ' + a.docRef));
            const revCount = (a.revisions || []).length;
            const revNote = a.reviews && a.reviews[0] ? a.reviews[0].note : 'No review note';
            row.appendChild(el('div', 'text-body-sm text-light-on-surface-variant', 'Revisions: ' + revCount + ' · Latest review: ' + revNote));
            panel.appendChild(row);
          });
        } else if (state.activeTab === 'projects') {
          if (!p.jointProjects.length) panel.appendChild(el('p', 'text-body-sm text-light-on-surface-variant', 'No linked joint initiatives yet.'));
          p.jointProjects.forEach(jp => panel.appendChild(el('div', 'p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-body-sm', jp)));
        } else if (state.activeTab === 'commitments') {
          const list = COMMITMENTS.filter(c => c.partnerId === p.id);
          if (!list.length) panel.appendChild(createEmptyState('No commitments recorded for this partner.', 'Add Commitment', () => openCommitmentModal(p.id)));
          list.forEach(c => {
            const fulfilled = getCommitmentFulfilledTotal(c.id);
            const row = el('div', 'p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant space-y-1');
            row.appendChild(el('div', 'font-label text-label-md', c.type + ' · ' + c.desc));
            row.appendChild(el('div', 'font-mono text-label-sm text-light-on-surface-variant', 'Committed: ' + c.committed + ' ' + c.unit + ' · Fulfilled: ' + fulfilled + ' ' + c.unit + ' [' + c.state + ']'));
            const ledgerCount = CONTRIBUTION_LEDGER.filter(l => l.commitmentId === c.id).length;
            const adjCount = (c.adjustments || []).length;
            row.appendChild(el('div', 'text-body-sm text-light-on-surface-variant', 'Ledger entries: ' + ledgerCount + (adjCount ? ' · Authorised adjustments: ' + adjCount : '')));
            panel.appendChild(row);
          });
        } else if (state.activeTab === 'comms') {
          const list = COMMUNICATIONS.filter(cm => cm.partnerId === p.id);
          if (!list.length) panel.appendChild(createEmptyState('No recorded communications yet.', 'Log Communication', () => openCommModal(p.id)));
          list.forEach(cm => {
            const row = el('div', 'p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant');
            row.appendChild(el('div', 'font-label text-label-md', cm.channel + ' · ' + cm.date));
            row.appendChild(el('p', 'text-body-sm text-light-on-surface-variant', cm.summary));
            panel.appendChild(row);
          });
        } else if (state.activeTab === 'history') {
          p.history.forEach(h => {
            const row = el('div', 'p-2.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-body-sm');
            row.appendChild(el('div', 'font-mono text-label-sm text-light-primary', h.time + ' · ' + h.actor));
            row.appendChild(el('div', '', h.text));
            panel.appendChild(row);
          });
        }

        if (focusTab) {
          const activeTabBtn = document.getElementById('ws-tab-' + state.activeTab);
          if (activeTabBtn) activeTabBtn.focus();
        }
      }

      function openWorkspace(partnerId, tabKey) {
        renderWorkspaceContent(partnerId, tabKey, false);
        if (document.getElementById('workspace-modal').hidden) {
          openModal('workspace-modal', 'ws-title');
        }
      }

      // --- Modal Focus Management ---
      const modalStack = [];
      let activeModalEntry = null;
      const ALL_MODAL_IDS = [
        'workspace-modal', 'partner-form-modal', 'rep-modal', 'proposal-modal', 'stage-modal',
        'agreement-modal', 'review-agr-modal', 'collab-modal', 'commitment-modal', 'contribution-modal',
        'meeting-modal', 'minutes-modal', 'comm-modal', 'followup-modal', 'history-modal'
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
        if (e.key === 'Escape') {
          e.preventDefault();
          closeModal(activeModalEntry.id);
          return;
        }
        if (e.key === 'Tab') {
          const m = document.getElementById(activeModalEntry.id);
          const focusables = getFocusable(m);
          if (!focusables.length) return;
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (e.shiftKey) {
            if (document.activeElement === first || !m.contains(document.activeElement)) {
              e.preventDefault();
              last.focus();
            }
          } else if (document.activeElement === last || !m.contains(document.activeElement)) {
            e.preventDefault();
            first.focus();
          }
        }
      });

      function populatePartnerSelect(selId, preId) {
        const sel = document.getElementById(selId);
        clearEl(sel);
        PARTNERS.forEach(p => {
          const o = el('option', '', p.id + ' — ' + p.name);
          o.value = p.id;
          sel.appendChild(o);
        });
        if (preId && PARTNERS.some(p => p.id === preId)) sel.value = preId;
      }

      // --- Modal Form Handlers ---
      function openPartnerFormModal(p) {
        document.getElementById('pf-error').hidden = true;
        document.getElementById('partner-form').reset();
        if (p) {
          document.getElementById('partner-form-title').textContent = 'Edit Partner Profile (' + p.id + ')';
          document.getElementById('pf-id').value = p.id;
          document.getElementById('pf-name').value = p.name;
          document.getElementById('pf-category').value = p.category;
          document.getElementById('pf-status').value = p.status;
          document.getElementById('pf-email').value = p.email;
          document.getElementById('pf-phone').value = p.phone;
          document.getElementById('pf-city').value = p.city;
          document.getElementById('pf-focus').value = p.focus;
          document.getElementById('pf-summary').value = p.summary;
        } else {
          document.getElementById('partner-form-title').textContent = 'Add New Partner';
          document.getElementById('pf-id').value = '';
        }
        openModal('partner-form-modal', 'partner-form-title');
      }
      document.getElementById('open-add-partner-btn').addEventListener('click', () => openPartnerFormModal(null));
      document.getElementById('partner-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('pf-error');
        const id = document.getElementById('pf-id').value;
        const name = document.getElementById('pf-name').value.trim();
        const category = document.getElementById('pf-category').value;
        const status = document.getElementById('pf-status').value;
        const email = document.getElementById('pf-email').value.trim();
        const phone = document.getElementById('pf-phone').value.trim();
        const city = document.getElementById('pf-city').value.trim();
        const focus = document.getElementById('pf-focus').value.trim();
        const summary = document.getElementById('pf-summary').value.trim();
        if (!name || !isValidEmail(email) || phone.length < 7 || !city || !focus || !summary) {
          err.textContent = 'Complete all fields and provide a valid contact email and phone number.';
          err.hidden = false;
          return;
        }
        const dup = PARTNERS.some(x => x.id !== id && (x.name.trim().toLowerCase() === name.toLowerCase() || x.email.trim().toLowerCase() === email.toLowerCase()));
        if (dup) {
          err.textContent = 'A partner organisation with that name or email already exists.';
          err.hidden = false;
          return;
        }
        if (id) {
          const ex = getPartner(id);
          Object.assign(ex, { name, category, status, email, phone, city, focus, summary, lastEngagement: TODAY_ISO });
          ex.history.unshift({ time: formatStamp(), actor: CURRENT_USER, text: 'Updated partner profile.' });
          logActivity('Updated partner profile ' + id + ' (' + name + ').', id);
          showBanner('Updated partner ' + name + '.');
        } else {
          const np = {
            id: 'PRT-' + (nextPartnerSeq++), name, category, stage: 'Identified', status, city, email, phone, focus, summary,
            lastEngagement: TODAY_ISO, reps: [], jointProjects: [],
            history: [{ time: formatStamp(), actor: CURRENT_USER, text: 'Created partner profile at Identified stage.' }]
          };
          PARTNERS.unshift(np);
          logActivity('Added new partner ' + np.id + ' (' + name + ').', np.id);
          showBanner('Added partner ' + np.id + '.');
        }
        closeModal('partner-form-modal');
        refreshAll();
      });

      function openRepModal(preId) {
        document.getElementById('rf-error').hidden = true;
        document.getElementById('rep-form').reset();
        populatePartnerSelect('rf-partner', preId);
        openModal('rep-modal', 'rep-modal-title');
      }
      document.getElementById('rep-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('rf-error');
        const p = getPartner(document.getElementById('rf-partner').value);
        const name = document.getElementById('rf-name').value.trim();
        const role = document.getElementById('rf-role').value.trim();
        const email = document.getElementById('rf-email').value.trim();
        const phone = document.getElementById('rf-phone').value.trim();
        if (!p || !name || !role || !isValidEmail(email) || phone.length < 7) {
          err.textContent = 'Provide valid representative name, role, email, and phone.';
          err.hidden = false;
          return;
        }
        const dupRep = p.reps.some(r => r.email.trim().toLowerCase() === email.toLowerCase() || (r.name.trim().toLowerCase() === name.toLowerCase() && r.role.trim().toLowerCase() === role.toLowerCase()));
        if (dupRep) {
          err.textContent = 'This representative (or email) is already listed for ' + p.name + '.';
          err.hidden = false;
          return;
        }
        p.reps.push({ name, role, email, phone });
        p.history.unshift({ time: formatStamp(), actor: CURRENT_USER, text: 'Added representative ' + name + ' (' + role + ').' });
        logActivity('Added representative ' + name + ' to ' + p.id + '.', p.id);
        showBanner('Added representative ' + name + '.');
        closeModal('rep-modal');
        refreshAll();
      });

      function openProposalModal(preId) {
        document.getElementById('ppf-error').hidden = true;
        document.getElementById('proposal-form').reset();
        populatePartnerSelect('ppf-partner', preId);
        openModal('proposal-modal', 'proposal-modal-title');
      }
      document.getElementById('open-proposal-btn').addEventListener('click', () => openProposalModal());
      document.getElementById('proposal-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('ppf-error');
        const p = getPartner(document.getElementById('ppf-partner').value);
        const title = document.getElementById('ppf-title').value.trim();
        const scope = document.getElementById('ppf-scope').value.trim();
        if (!p || !title || !scope) { err.textContent = 'All proposal fields are required.'; err.hidden = false; return; }
        const dupProp = PROPOSALS.some(pr => pr.partnerId === p.id && pr.status !== 'Declined' && pr.title.trim().toLowerCase() === title.toLowerCase());
        if (dupProp) {
          err.textContent = 'An active proposal with this title already exists for ' + p.name + '.';
          err.hidden = false;
          return;
        }
        const pr = {
          id: 'PRP-' + (nextPropSeq++), partnerId: p.id, title, scope, status: 'Proposal Sent', date: TODAY_ISO,
          history: [{ time: formatStamp(), actor: CURRENT_USER, status: 'Proposal Sent', note: 'Proposal submitted.' }]
        };
        PROPOSALS.unshift(pr);
        if (p.stage === 'Identified' || p.stage === 'Initial Contact') {
          p.stage = 'Proposal Sent';
        }
        p.lastEngagement = TODAY_ISO;
        p.history.unshift({ time: formatStamp(), actor: CURRENT_USER, text: 'Created proposal ' + pr.id + ': ' + title });
        logActivity('Created proposal ' + pr.id + ' for ' + p.id + '.', p.id);
        showBanner('Created proposal ' + pr.id + '.');
        closeModal('proposal-modal');
        refreshAll();
      });

      function openStageModal(preId) {
        document.getElementById('stf-error').hidden = true;
        document.getElementById('stage-form').reset();
        populatePartnerSelect('stf-partner', preId);
        openModal('stage-modal', 'stage-modal-title');
      }
      document.getElementById('open-stage-btn').addEventListener('click', () => openStageModal());
      document.getElementById('stage-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('stf-error');
        const p = getPartner(document.getElementById('stf-partner').value);
        const nextStage = document.getElementById('stf-stage').value;
        const note = document.getElementById('stf-note').value.trim();
        if (!p || !note) { err.textContent = 'Partner and transition reason are required.'; err.hidden = false; return; }
        if (p.stage === nextStage) { err.textContent = 'Partner is already in ' + nextStage + '.'; err.hidden = false; return; }
        const allowed = ALLOWED_TRANSITIONS[p.stage] || [];
        if (!allowed.includes(nextStage)) {
          err.textContent = 'Invalid stage transition from "' + p.stage + '" to "' + nextStage + '". Allowed next stages: ' + allowed.join(', ') + '.';
          err.hidden = false;
          return;
        }
        const prev = p.stage;
        p.stage = nextStage;
        if (nextStage === 'Active Partnership') p.status = 'Active';
        if (nextStage === 'Completed' || nextStage === 'Declined') p.status = 'Inactive';
        p.lastEngagement = TODAY_ISO;
        p.history.unshift({ time: formatStamp(), actor: CURRENT_USER, text: 'Stage updated ' + prev + ' → ' + nextStage + ' (' + note + ').' });
        logActivity('Updated ' + p.id + ' stage: ' + prev + ' → ' + nextStage + '.', p.id);
        showBanner('Updated ' + p.name + ' to ' + nextStage + '.');
        closeModal('stage-modal');
        refreshAll();
      });

      function openAgreementModal(a, prePartnerId) {
        document.getElementById('agf-error').hidden = true;
        document.getElementById('agreement-form').reset();
        populatePartnerSelect('agf-partner', a ? a.partnerId : prePartnerId);
        if (a) {
          document.getElementById('agr-modal-title').textContent = 'Edit Agreement (' + a.id + ')';
          document.getElementById('agf-id').value = a.id;
          document.getElementById('agf-type').value = a.type;
          document.getElementById('agf-title').value = a.title;
          document.getElementById('agf-start').value = a.startDate;
          document.getElementById('agf-end').value = a.expiryDate;
          document.getElementById('agf-doc-source').value = a.docSource;
          document.getElementById('agf-doc-ref').value = a.docRef;
          document.getElementById('agf-resp').value = a.responsibilities;
        } else {
          document.getElementById('agr-modal-title').textContent = 'Create Agreement / MoU';
          document.getElementById('agf-id').value = '';
          document.getElementById('agf-start').value = TODAY_ISO;
          document.getElementById('agf-end').value = daysOffsetISO(365);
        }
        openModal('agreement-modal', 'agr-modal-title');
      }
      document.getElementById('open-agreement-btn').addEventListener('click', () => openAgreementModal(null));
      document.getElementById('agreement-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('agf-error');
        const id = document.getElementById('agf-id').value;
        const partnerId = document.getElementById('agf-partner').value;
        const type = document.getElementById('agf-type').value;
        const title = document.getElementById('agf-title').value.trim();
        const startDate = document.getElementById('agf-start').value;
        const expiryDate = document.getElementById('agf-end').value;
        const docSource = document.getElementById('agf-doc-source').value;
        const docRef = document.getElementById('agf-doc-ref').value.trim();
        const responsibilities = document.getElementById('agf-resp').value.trim();
        if (!getPartner(partnerId) || !title || !isValidISODate(startDate) || !isValidISODate(expiryDate) || expiryDate < startDate || !docRef || !responsibilities) {
          err.textContent = 'Complete all fields and ensure valid calendar dates (Expiry Date on or after Start Date).';
          err.hidden = false;
          return;
        }
        if (id) {
          const ex = AGREEMENTS.find(x => x.id === id);
          if (!ex) { err.textContent = 'Agreement record not found.'; err.hidden = false; return; }
          ex.revisions = ex.revisions || [];
          ex.revisions.unshift({
            version: ex.revisions.length + 1, time: formatStamp(), actor: CURRENT_USER,
            partnerId: ex.partnerId, type: ex.type, title: ex.title, startDate: ex.startDate,
            expiryDate: ex.expiryDate, docSource: ex.docSource, docRef: ex.docRef,
            responsibilities: ex.responsibilities, status: ex.status
          });
          ex.reviews.unshift({ time: formatStamp(), actor: CURRENT_USER, decision: ex.status, note: 'Revised agreement terms (' + title + '). Previous version archived.' });
          Object.assign(ex, { partnerId, type, title, startDate, expiryDate, docSource, docRef, responsibilities });
          logActivity('Updated agreement ' + id + ' (archived revision v' + ex.revisions.length + ').', id);
          showBanner('Updated agreement ' + id + '.');
        } else {
          const na = {
            id: 'AGR-' + (nextAgrSeq++), partnerId, title, type, startDate, expiryDate, docSource, docRef, responsibilities,
            status: 'Under Review',
            revisions: [],
            reviews: [{ time: formatStamp(), actor: CURRENT_USER, decision: 'Under Review', note: 'Drafted agreement.' }]
          };
          AGREEMENTS.unshift(na);
          logActivity('Created agreement ' + na.id + ' for ' + partnerId + '.', na.id);
          showBanner('Created agreement ' + na.id + '.');
        }
        closeModal('agreement-modal');
        refreshAll();
      });

      function openReviewAgreementModal(a) {
        document.getElementById('raf-error').hidden = true;
        document.getElementById('raf-id').value = a.id;
        document.getElementById('raf-summary').textContent = a.id + ' — ' + a.title + ' (' + getPartnerName(a.partnerId) + ')';
        document.getElementById('raf-status').value = a.status;
        document.getElementById('raf-note').value = '';
        openModal('review-agr-modal', 'rev-agr-title');
      }
      document.getElementById('review-agr-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('raf-error');
        const id = document.getElementById('raf-id').value;
        const status = document.getElementById('raf-status').value;
        const note = document.getElementById('raf-note').value.trim();
        const a = AGREEMENTS.find(x => x.id === id);
        if (!a || !note) { err.textContent = 'Agreement and reviewer note are required.'; err.hidden = false; return; }
        if (status !== a.status) {
          const allowed = ALLOWED_AGREEMENT_TRANSITIONS[a.status] || [];
          if (!allowed.includes(status)) {
            err.textContent = 'Invalid agreement status transition from "' + a.status + '" to "' + status + '". Allowed: ' + (allowed.length ? allowed.join(', ') : 'None') + '.';
            err.hidden = false;
            return;
          }
        }
        a.status = status;
        a.reviews.unshift({ time: formatStamp(), actor: CURRENT_USER, decision: status, note });
        logActivity('Reviewed agreement ' + a.id + ' → ' + status + '.', a.id);
        showBanner('Recorded agreement review for ' + a.id + '.');
        closeModal('review-agr-modal');
        refreshAll();
      });

      function openCollabModal() {
        document.getElementById('cf-error').hidden = true;
        document.getElementById('collab-form').reset();
        populatePartnerSelect('cf-partner');
        document.getElementById('cf-start').value = TODAY_ISO;
        document.getElementById('cf-end').value = daysOffsetISO(120);
        document.getElementById('cf-milestone-date').value = daysOffsetISO(45);
        openModal('collab-modal', 'collab-modal-title');
      }
      document.getElementById('open-collab-btn').addEventListener('click', openCollabModal);
      document.getElementById('open-collab-btn-2').addEventListener('click', openCollabModal);
      document.getElementById('collab-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('cf-error');
        const title = document.getElementById('cf-title').value.trim();
        const partner = getPartner(document.getElementById('cf-partner').value);
        const coordinators = document.getElementById('cf-coord').value.trim();
        const startDate = document.getElementById('cf-start').value;
        const endDate = document.getElementById('cf-end').value;
        const milestoneDate = document.getElementById('cf-milestone-date').value;
        const objectives = document.getElementById('cf-obj').value.trim();
        if (!title || !partner || !coordinators || !isValidISODate(startDate) || !isValidISODate(endDate) || endDate < startDate || !isValidISODate(milestoneDate) || milestoneDate < startDate || milestoneDate > endDate || !objectives) {
          err.textContent = 'Ensure valid partner, calendar dates (End >= Start), and Milestone Date within collaboration window.';
          err.hidden = false;
          return;
        }
        const nc = {
          id: 'COL-' + (nextCollabSeq++), title, orgs: ['Vidya Setu Foundation', partner.name],
          coordinators, startDate, endDate, milestoneDate, objectives,
          expectedContrib: 'Co-defined partner deliverables', deliverables: 'Joint milestone report',
          status: 'In Progress', outcome: 'Initiated (Demo).'
        };
        COLLABORATIONS.unshift(nc);
        logActivity('Created joint collaboration ' + nc.id + ' with ' + partner.name + '.', nc.id);
        showBanner('Created joint collaboration ' + nc.id + '.');
        closeModal('collab-modal');
        refreshAll();
      });

      function openCommitmentModal(prePartnerId) {
        document.getElementById('cmf-error').hidden = true;
        document.getElementById('commitment-form').reset();
        populatePartnerSelect('cmf-partner', prePartnerId);
        document.getElementById('cmf-due').value = daysOffsetISO(30);
        openModal('commitment-modal', 'cmt-modal-title');
      }
      document.getElementById('open-commitment-btn').addEventListener('click', () => openCommitmentModal());
      document.getElementById('commitment-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('cmf-error');
        const partnerId = document.getElementById('cmf-partner').value;
        const type = document.getElementById('cmf-type').value;
        const desc = document.getElementById('cmf-desc').value.trim();
        const committed = Number(document.getElementById('cmf-amount').value);
        const unit = document.getElementById('cmf-unit').value.trim();
        const dueDate = document.getElementById('cmf-due').value;
        if (!getPartner(partnerId) || !desc || !Number.isFinite(committed) || committed <= 0 || !unit || !isValidISODate(dueDate)) {
          err.textContent = 'Provide valid partner, description, positive amount, unit, and valid due date.';
          err.hidden = false;
          return;
        }
        const nc = { id: 'CMT-' + (nextCmtSeq++), partnerId, type, desc, originalCommitted: committed, committed, adjustments: [], unit, dueDate, state: 'Committed' };
        COMMITMENTS.unshift(nc);
        logActivity('Added partner commitment ' + nc.id + ' (' + committed + ' ' + unit + ').', partnerId);
        showBanner('Added commitment ' + nc.id + '.');
        closeModal('commitment-modal');
        refreshAll();
      });

      document.getElementById('open-contribution-btn').addEventListener('click', () => {
        document.getElementById('cbf-error').hidden = true;
        document.getElementById('contribution-form').reset();
        const sel = document.getElementById('cbf-commitment');
        clearEl(sel);
        COMMITMENTS.forEach(c => {
          const fulfilled = getCommitmentFulfilledTotal(c.id);
          const o = el('option', '', c.id + ' · ' + getPartnerName(c.partnerId) + ' (' + fulfilled + '/' + c.committed + ' ' + c.unit + ')');
          o.value = c.id;
          sel.appendChild(o);
        });
        openModal('contribution-modal', 'ctb-modal-title');
      });
      document.getElementById('contribution-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('cbf-error');
        const c = COMMITMENTS.find(x => x.id === document.getElementById('cbf-commitment').value);
        const amt = Number(document.getElementById('cbf-amount').value);
        const newState = document.getElementById('cbf-state').value;
        const adj = document.getElementById('cbf-adj').value.trim();
        if (!c || !Number.isFinite(amt) || amt <= 0) {
          err.textContent = 'Select a valid commitment and positive contribution amount.';
          err.hidden = false;
          return;
        }
        const fulfilled = getCommitmentFulfilledTotal(c.id);
        const nextTotal = fulfilled + amt;
        if (nextTotal > c.committed && !adj) {
          err.textContent = 'Contribution exceeds committed limit (' + c.committed + ' ' + c.unit + '). Provide an authorised adjustment note to proceed.';
          err.hidden = false;
          return;
        }
        c.adjustments = c.adjustments || [];
        if (nextTotal > c.committed && adj) {
          c.adjustments.unshift({ time: formatStamp(), actor: CURRENT_USER, previousCommitted: c.committed, adjustedLimit: nextTotal, reason: adj });
          c.committed = nextTotal;
        }
        const ledgerEntry = {
          id: 'LED-' + (nextLedSeq++),
          commitmentId: c.id,
          partnerId: c.partnerId,
          type: c.type,
          amount: amt,
          unit: c.unit,
          date: TODAY_ISO,
          status: newState,
          reference: 'Entry ' + formatStamp(),
          actor: CURRENT_USER,
          adjustmentReason: adj || ''
        };
        CONTRIBUTION_LEDGER.unshift(ledgerEntry);
        c.state = newState;
        logActivity('Recorded ' + ledgerEntry.id + ' (' + newState + ' +' + amt + ' ' + c.unit + ') on ' + c.id + (adj ? ' (Authorised adjustment: ' + adj + ')' : '') + '.', c.partnerId);
        showBanner('Recorded contribution ' + ledgerEntry.id + ' on ' + c.id + '.');
        closeModal('contribution-modal');
        refreshAll();
      });

      document.getElementById('open-meeting-btn').addEventListener('click', () => {
        document.getElementById('mf-error').hidden = true;
        document.getElementById('meeting-form').reset();
        populatePartnerSelect('mf-partner');
        document.getElementById('mf-date').value = daysOffsetISO(7);
        openModal('meeting-modal', 'mtg-modal-title');
      });
      document.getElementById('meeting-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('mf-error');
        const partnerId = document.getElementById('mf-partner').value;
        const date = document.getElementById('mf-date').value;
        const time = document.getElementById('mf-time').value.trim();
        const participants = document.getElementById('mf-participants').value.trim();
        const agenda = document.getElementById('mf-agenda').value.trim();
        if (!getPartner(partnerId) || !isValidISODate(date) || !time || !participants || !agenda) {
          err.textContent = 'All meeting fields and a valid calendar date are required.';
          err.hidden = false;
          return;
        }
        const nm = { id: 'MTG-' + (nextMtgSeq++), partnerId, date, time, participants, agenda, minutesHistory: [] };
        MEETINGS.unshift(nm);
        logActivity('Scheduled meeting ' + nm.id + ' with ' + partnerId + ' on ' + date + '.', partnerId);
        showBanner('Scheduled meeting ' + nm.id + '.');
        closeModal('meeting-modal');
        refreshAll();
      });

      function openMinutesModal(m) {
        document.getElementById('mnf-error').hidden = true;
        document.getElementById('minutes-form').reset();
        document.getElementById('mnf-id').value = m.id;
        document.getElementById('mnf-summary').textContent = m.id + ' · ' + getPartnerName(m.partnerId) + ' (' + m.date + ')';
        openModal('minutes-modal', 'min-modal-title');
      }
      document.getElementById('minutes-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('mnf-error');
        const m = MEETINGS.find(x => x.id === document.getElementById('mnf-id').value);
        const notes = document.getElementById('mnf-notes').value.trim();
        const decisions = document.getElementById('mnf-decisions').value.trim();
        const nextDate = document.getElementById('mnf-next').value;
        if (!m || !notes || !decisions) { err.textContent = 'Discussion notes and decisions are required.'; err.hidden = false; return; }
        if (nextDate && (!isValidISODate(nextDate) || nextDate < m.date)) {
          err.textContent = 'Next follow-up date must be a valid calendar date on or after the meeting date (' + m.date + ').';
          err.hidden = false;
          return;
        }
        m.minutesHistory = m.minutesHistory || [];
        const version = m.minutesHistory.length + 1;
        m.minutesHistory.unshift({ version, time: formatStamp(), actor: CURRENT_USER, notes, decisions, nextDate });
        logActivity('Recorded minutes v' + version + ' for meeting ' + m.id + '.', m.partnerId);
        showBanner('Saved minutes v' + version + ' for ' + m.id + '.');
        closeModal('minutes-modal');
        refreshAll();
      });

      function openCommModal(preId) {
        document.getElementById('cmr-error').hidden = true;
        document.getElementById('comm-form').reset();
        populatePartnerSelect('cmr-partner', preId);
        document.getElementById('cmr-date').value = TODAY_ISO;
        openModal('comm-modal', 'comm-modal-title');
      }
      document.getElementById('open-comm-btn').addEventListener('click', () => openCommModal());
      document.getElementById('comm-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('cmr-error');
        const partnerId = document.getElementById('cmr-partner').value;
        const channel = document.getElementById('cmr-channel').value;
        const date = document.getElementById('cmr-date').value;
        const summary = document.getElementById('cmr-summary').value.trim();
        if (!getPartner(partnerId) || !isValidISODate(date) || !summary) {
          err.textContent = 'Partner, valid calendar date, and communication summary are required.';
          err.hidden = false;
          return;
        }
        const nc = { id: 'COM-' + (nextComSeq++), partnerId, channel, date, summary };
        COMMUNICATIONS.unshift(nc);
        const p = getPartner(partnerId);
        if (p) {
          p.lastEngagement = date;
          p.history.unshift({ time: formatStamp(), actor: CURRENT_USER, text: 'Logged ' + channel + ' communication: ' + summary });
        }
        logActivity('Logged ' + channel + ' communication for ' + partnerId + '.', partnerId);
        showBanner('Logged communication record ' + nc.id + '.');
        closeModal('comm-modal');
        refreshAll();
      });

      document.getElementById('open-followup-btn').addEventListener('click', () => {
        document.getElementById('fuf-error').hidden = true;
        document.getElementById('followup-form').reset();
        populatePartnerSelect('fuf-partner');
        document.getElementById('fuf-due').value = daysOffsetISO(7);
        openModal('followup-modal', 'fu-modal-title');
      });
      document.getElementById('followup-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('fuf-error');
        const partnerId = document.getElementById('fuf-partner').value;
        const action = document.getElementById('fuf-action').value.trim();
        const owner = document.getElementById('fuf-owner').value.trim();
        const dueDate = document.getElementById('fuf-due').value;
        if (!getPartner(partnerId) || !action || !owner || !isValidISODate(dueDate)) {
          err.textContent = 'All follow-up fields are required.';
          err.hidden = false;
          return;
        }
        const nf = { id: 'FU-' + (nextFuSeq++), partnerId, action, owner, dueDate, status: 'Open' };
        FOLLOWUPS.unshift(nf);
        logActivity('Created follow-up ' + nf.id + ' for ' + partnerId + '.', partnerId);
        showBanner('Created follow-up action ' + nf.id + '.');
        closeModal('followup-modal');
        refreshAll();
      });

      function openHistoryModal(p) {
        document.getElementById('hist-modal-title').textContent = p.name + ' (' + p.id + ') — History';
        const body = document.getElementById('hist-modal-body');
        clearEl(body);
        p.history.forEach(h => {
          const box = el('div', 'p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant');
          box.appendChild(el('div', 'font-mono text-label-sm text-light-primary', h.time + ' · ' + h.actor));
          box.appendChild(el('p', 'text-body-sm text-light-on-surface', h.text));
          body.appendChild(box);
        });
        openModal('history-modal', 'hist-modal-title');
      }

      // --- Refresh & Wiring ---
      function refreshAll() {
        renderKPIs();
        renderPipeline();
        renderDirectory();
        renderAgreements();
        renderCollaborations();
        renderCommitments();
        renderMeetingsAndComms();
        renderAnalytics();
        renderRemindersAndAudit();
        const wsModal = document.getElementById('workspace-modal');
        if (wsModal && !wsModal.hidden && state.activePartnerId) {
          renderWorkspaceContent(state.activePartnerId, state.activeTab, false);
        }
      }

      document.getElementById('header-search-input').addEventListener('input', e => { state.search = e.target.value; state.page = 1; document.getElementById('dir-search').value = state.search; renderDirectory(); });
      document.getElementById('dir-search').addEventListener('input', e => { state.search = e.target.value; state.page = 1; document.getElementById('header-search-input').value = state.search; renderDirectory(); });
      document.getElementById('dir-category').addEventListener('change', e => { state.category = e.target.value; state.page = 1; renderDirectory(); });
      document.getElementById('dir-stage').addEventListener('change', e => { state.stage = e.target.value; state.page = 1; renderDirectory(); });
      document.getElementById('dir-status').addEventListener('change', e => { state.status = e.target.value; state.page = 1; renderDirectory(); });
      document.getElementById('dir-sort').addEventListener('change', e => { state.sortBy = e.target.value; renderDirectory(); });
      document.getElementById('dir-page-size').addEventListener('change', e => { state.pageSize = Number(e.target.value); state.page = 1; renderDirectory(); });
      document.getElementById('dir-prev-btn').addEventListener('click', () => { if (state.page > 1) { state.page--; renderDirectory(); } });
      document.getElementById('dir-next-btn').addEventListener('click', () => { state.page++; renderDirectory(); });
      document.getElementById('reset-filters-btn').addEventListener('click', () => {
        state.search = ''; state.category = 'all'; state.stage = 'all'; state.status = 'all'; state.sortBy = 'name-asc'; state.page = 1;
        document.getElementById('dir-search').value = '';
        document.getElementById('header-search-input').value = '';
        document.getElementById('dir-category').value = 'all';
        document.getElementById('dir-stage').value = 'all';
        document.getElementById('dir-status').value = 'all';
        document.getElementById('dir-sort').value = 'name-asc';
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
      function closeAllDropdowns() { notifDrop.hidden = true; accDrop.hidden = true; notifBtn.setAttribute('aria-expanded', 'false'); accBtn.setAttribute('aria-expanded', 'false'); }
      notifBtn.addEventListener('click', e => { e.stopPropagation(); const n = notifDrop.hidden; closeAllDropdowns(); notifDrop.hidden = !n; notifBtn.setAttribute('aria-expanded', String(n)); });
      accBtn.addEventListener('click', e => { e.stopPropagation(); const n = accDrop.hidden; closeAllDropdowns(); accDrop.hidden = !n; accBtn.setAttribute('aria-expanded', String(n)); });
      document.addEventListener('click', e => {
        if (!notifDrop.hidden && !notifDrop.contains(e.target) && e.target !== notifBtn) closeAllDropdowns();
        if (!accDrop.hidden && !accDrop.contains(e.target) && e.target !== accBtn) closeAllDropdowns();
      });

      refreshAll();
    })();
  