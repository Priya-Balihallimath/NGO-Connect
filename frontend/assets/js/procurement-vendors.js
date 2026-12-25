    (function () {
      const TODAY_ISO = '2026-12-18';
      let currentRole = 'Executive Director';
      let currentUser = 'Ananya Sharma';
      let activeModalId = null;
      let lastFocusedEl = null;
      let pendingConfirmFn = null;

      function el(tag, cls, text) {
        const node = document.createElement(tag);
        if (cls) node.className = cls;
        if (text !== undefined && text !== null) node.textContent = text;
        return node;
      }
      function clearEl(node) { while (node.firstChild) node.removeChild(node.firstChild); }
      function isValidISODate(v) {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(v || '')) return false;
        const [y, m, d] = v.split('-').map(Number);
        const dt = new Date(Date.UTC(y, m - 1, d));
        return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
      }
      function daysUntil(iso) {
        if (!isValidISODate(iso)) return 9999;
        const a = Date.parse(TODAY_ISO + 'T00:00:00Z');
        const b = Date.parse(iso + 'T00:00:00Z');
        return Math.round((b - a) / 86400000);
      }
      function daysOffsetISO(offset) {
        const dt = new Date(Date.parse(TODAY_ISO + 'T00:00:00Z') + offset * 86400000);
        return dt.toISOString().slice(0, 10);
      }
      function fmtINR(n) { return 'INR ' + Number(n || 0).toLocaleString('en-IN'); }
      function formatStamp() { return TODAY_ISO + ' 10:15'; }

      // --- Demo Data ---
      const PROJECTS = [
        { id: 'PRJ-101', name: 'Rural Solar Digital Classrooms' },
        { id: 'PRJ-102', name: 'Mobile Maternal Health Clinics' },
        { id: 'PRJ-103', name: 'Clean Water Borewell & Filtration' },
        { id: 'PRJ-104', name: 'Central Volunteer Logistics Hub' }
      ];

      const SUPPLIERS = [
        { id: 'SUP-01', name: 'Sahyadri Solar & Power Systems', category: 'Equipment Suppliers', rep: 'Rajesh Deshmukh', email: 'sales@sahyadrisolar.demo', phone: '+91 20 2555 0112', address: 'Bhosari MIDC, Pune', offer: 'Off-grid solar inverters, LiFePO4 batteries, classroom lighting kits', taxRef: 'GSTIN-27DEMO101', contract: 'Annual Framework', rating: 4.7, status: 'Active', history: ['2026-10-12: Completed PO-2026-011 on time', '2026-06-04: Onboarded (Demo)'] },
        { id: 'SUP-02', name: 'Navjeevan MedTech Supplies', category: 'Medical and Healthcare Suppliers', rep: 'Dr. Kavita Joshi', email: 'orders@navjeevanmed.demo', phone: '+91 22 2444 0198', address: 'Andheri East, Mumbai', offer: 'Portable diagnostic kits, maternal care consumables, cold-chain boxes', taxRef: 'GSTIN-27DEMO204', contract: 'Preferred Vendor', rating: 4.5, status: 'Active', history: ['2026-11-18: Partial delivery recorded for PO-2026-012'] },
        { id: 'SUP-03', name: 'VidyaBooks Educational Press', category: 'Educational Material Suppliers', rep: 'Sunil Kulkarni', email: 'institutional@vidyabooks.demo', phone: '+91 20 2566 0145', address: 'Sadashiv Peth, Pune', offer: 'Bilingual STEM workbooks, tactile learning kits, teacher manuals', taxRef: 'GSTIN-27DEMO309', contract: 'Rate Contract 2026', rating: 4.6, status: 'Active', history: ['2026-09-20: Delivered 1,200 workbook sets'] },
        { id: 'SUP-04', name: 'Deccan Civic Tech Solutions', category: 'Technology Providers', rep: 'Neha Patwardhan', email: 'ngo@deccancivic.demo', phone: '+91 80 4111 0180', address: 'Indiranagar, Bengaluru', offer: 'Offline-first Android tablets, rugged cases, MDM licensing', taxRef: 'GSTIN-29DEMO412', contract: 'Per-Order', rating: 4.3, status: 'Active', history: ['2026-11-01: Submitted quotation for PR-2026-002'] },
        { id: 'SUP-05', name: 'Gramin Jal Infrastructure Co.', category: 'Construction and Infrastructure Suppliers', rep: 'Mahesh Patil', email: 'projects@graminjal.demo', phone: '+91 240 233 0177', address: 'Aurangabad Industrial Area', offer: 'Community RO filtration units, HDPE storage tanks, piping', taxRef: 'GSTIN-27DEMO518', contract: 'Pending Renewal', rating: 3.9, status: 'Pending Review', history: ['2026-11-28: Flagged for 1 packaging discrepancy'] },
        { id: 'SUP-06', name: 'Kaveri Rural Transport & Logistics', category: 'Transport and Logistics Providers', rep: 'Arvind Nair', email: 'dispatch@kaverilogistics.demo', phone: '+91 20 2777 0164', address: 'Chakan Logistics Park, Pune', offer: 'Last-mile cold-chain & equipment freight across Maharashtra', taxRef: 'GSTIN-27DEMO622', contract: 'Inactive', rating: 3.6, status: 'Inactive', history: ['2026-08-14: Contract paused pending fleet audit'] }
      ];

      const REQUESTS = [
        { id: 'PR-2026-001', title: 'Solar Classroom Power Kits (Batch B)', dept: 'Education Delivery', projectId: 'PRJ-101', requester: 'Meera Nair', priority: 'High', requestDate: '2026-11-25', requiredBy: '2026-12-28', status: 'Converted to Purchase Order', stage: 'Final Approval', budgetRef: 'BUD-2026-EDU-02', docRef: 'DOC-NEED-001', desc: '15 off-grid solar power kits for rural learning hubs.', items: [
          { id: 'ITM-01', name: '1kW Solar Inverter & Battery Kit', category: 'Solar & Power', unit: 'Units', qty: 15, unitPrice: 42000, requiredBy: '2026-12-28', use: 'Classroom power', specs: '1kW pure sine wave + 100Ah LiFePO4' }
        ], approvalHistory: [
          { stage: 'Submitted', actor: 'Meera Nair', decision: 'Submitted', time: '2026-11-25 11:00', comments: 'Batch B rollout.' },
          { stage: 'Department Review', actor: 'Rohan Mehta', decision: 'Passed', time: '2026-11-26 14:20', comments: 'Specs verified.' },
          { stage: 'Financial Review', actor: 'Vikram Kulkarni', decision: 'Passed', time: '2026-11-27 09:45', comments: 'Budget BUD-2026-EDU-02 available.' },
          { stage: 'Final Approval', actor: 'Ananya Sharma', decision: 'Approved', time: '2026-11-28 16:10', comments: 'Approved for PO.' }
        ] },
        { id: 'PR-2026-002', title: 'Offline Learning Tablets & Rugged Cases', dept: 'Technology & Systems', projectId: 'PRJ-101', requester: 'Vikram Kulkarni', priority: 'High', requestDate: '2026-12-04', requiredBy: '2027-01-10', status: 'Approved', stage: 'Final Approval', budgetRef: 'BUD-2026-TECH-01', docRef: 'DOC-NEED-002', desc: '40 rugged Android tablets preloaded with offline curriculum.', items: [
          { id: 'ITM-02', name: '10-inch Rugged Android Tablet', category: 'Technology', unit: 'Units', qty: 40, unitPrice: 12500, requiredBy: '2027-01-10', use: 'Student learning', specs: '4GB RAM, 64GB, IP54 case' }
        ], approvalHistory: [
          { stage: 'Submitted', actor: 'Vikram Kulkarni', decision: 'Submitted', time: '2026-12-04 10:00', comments: 'Q1 classroom expansion.' },
          { stage: 'Department Review', actor: 'Meera Nair', decision: 'Passed', time: '2026-12-05 15:00', comments: 'Aligned with hub plan.' },
          { stage: 'Financial Review', actor: 'Rohan Mehta', decision: 'Passed', time: '2026-12-06 11:30', comments: 'Funds confirmed.' },
          { stage: 'Final Approval', actor: 'Ananya Sharma', decision: 'Approved', time: '2026-12-07 17:00', comments: 'Ready for PO creation.' }
        ] },
        { id: 'PR-2026-003', title: 'Maternal Clinic Diagnostic Kits', dept: 'Community Health', projectId: 'PRJ-102', requester: 'Dr. Kavita Rao', priority: 'Critical', requestDate: '2026-12-10', requiredBy: '2026-12-24', status: 'Under Review', stage: 'Financial Review', budgetRef: 'BUD-2026-HLT-05', docRef: 'DOC-NEED-003', desc: 'Portable haemoglobin & BP diagnostic kits for 12 mobile vans.', items: [
          { id: 'ITM-03', name: 'Portable Maternal Diagnostic Kit', category: 'Medical Kits', unit: 'Kits', qty: 12, unitPrice: 18500, requiredBy: '2026-12-24', use: 'Mobile clinics', specs: 'Digital BP + haemoglobinometer' }
        ], approvalHistory: [
          { stage: 'Submitted', actor: 'Dr. Kavita Rao', decision: 'Submitted', time: '2026-12-10 09:30', comments: 'Urgent replenishment.' },
          { stage: 'Department Review', actor: 'Rohan Mehta', decision: 'Passed', time: '2026-12-11 12:15', comments: 'Verified clinic need.' }
        ] },
        { id: 'PR-2026-004', title: 'Bilingual STEM Workbooks (Grade 4–6)', dept: 'Education Delivery', projectId: 'PRJ-101', requester: 'Meera Nair', priority: 'Medium', requestDate: '2026-12-14', requiredBy: '2027-01-20', status: 'Submitted', stage: 'Submitted', budgetRef: 'BUD-2026-EDU-04', docRef: 'DOC-NEED-004', desc: 'Printed bilingual workbooks for winter learning camps.', items: [
          { id: 'ITM-04', name: 'Bilingual STEM Workbook Set', category: 'Educational Print', unit: 'Sets', qty: 500, unitPrice: 280, requiredBy: '2027-01-20', use: 'Winter camps', specs: 'Marathi/English, 120 pages' }
        ], approvalHistory: [
          { stage: 'Submitted', actor: 'Meera Nair', decision: 'Submitted', time: '2026-12-14 10:15', comments: 'Awaiting department review.' }
        ] },
        { id: 'PR-2026-005', title: 'Community Water Filtration Spares', dept: 'Water & Sanitation', projectId: 'PRJ-103', requester: 'Rohan Mehta', priority: 'Medium', requestDate: '2026-12-16', requiredBy: '2027-01-25', status: 'Draft', stage: 'Draft', budgetRef: 'BUD-2026-WAT-01', docRef: 'DOC-NEED-005', desc: 'Replacement UV membranes and sediment cartridges.', items: [
          { id: 'ITM-05', name: 'RO & UV Filter Cartridge Pack', category: 'Water Filtration', unit: 'Packs', qty: 20, unitPrice: 3500, requiredBy: '2027-01-25', use: 'Village RO maintenance', specs: 'Food-grade 10-micron + UV' }
        ], approvalHistory: [] }
      ];

      const QUOTATIONS = [
        { id: 'QT-01', requestId: 'PR-2026-001', supplierId: 'SUP-01', ref: 'QTN-SAH-2026-88', date: '2026-11-26', validUntil: '2026-12-30', subtotal: 615000, tax: 73800, deliveryDays: 12, terms: 'Net 30 on Delivery', warranty: '3-year battery & inverter warranty', docRef: 'DOC-QTN-01', selected: true },
        { id: 'QT-02', requestId: 'PR-2026-002', supplierId: 'SUP-04', ref: 'QTN-DEC-2026-19', date: '2026-12-05', validUntil: '2026-12-29', subtotal: 488000, tax: 87840, deliveryDays: 10, terms: '50% on Delivery, 50% Net 15', warranty: '2-year device replacement warranty', docRef: 'DOC-QTN-02', selected: false },
        { id: 'QT-03', requestId: 'PR-2026-002', supplierId: 'SUP-01', ref: 'QTN-SAH-2026-92', date: '2026-12-05', validUntil: '2026-12-12', subtotal: 472000, tax: 84960, deliveryDays: 18, terms: '100% Advance', warranty: '1-year standard warranty', docRef: 'DOC-QTN-03', selected: false },
        { id: 'QT-04', requestId: 'PR-2026-003', supplierId: 'SUP-02', ref: 'QTN-NAV-2026-54', date: '2026-12-11', validUntil: '2026-12-27', subtotal: 218000, tax: 26160, deliveryDays: 7, terms: 'Net 30', warranty: '2-year calibration & sensor warranty', docRef: 'DOC-QTN-04', selected: false }
      ];

      const SELECTION_DECISIONS = [
        { id: 'SEL-01', requestId: 'PR-2026-001', quotationId: 'QT-01', supplierId: 'SUP-01', actor: 'Ananya Sharma', date: '2026-11-28', rationale: 'Selected Sahyadri Solar for 3-year LiFePO4 warranty, 12-day delivery commitment, and Net 30 terms.' }
      ];

      const PURCHASE_ORDERS = [
        { id: 'PO-2026-011', requestId: 'PR-2026-001', supplierId: 'SUP-01', orderedQty: 15, subtotal: 615000, tax: 73800, total: 688800, address: 'Vidya Setu Central Hub, Pune', expectedDelivery: '2026-12-22', terms: 'Net 30 on Delivery', status: 'Partially Delivered', approver: 'Ananya Sharma' },
        { id: 'PO-2026-010', requestId: 'PR-2026-001', supplierId: 'SUP-03', orderedQty: 1200, subtotal: 312000, tax: 15600, total: 327600, address: 'Vidya Setu Central Hub, Pune', expectedDelivery: '2026-10-15', terms: 'Net 30', status: 'Delivered', approver: 'Ananya Sharma' }
      ];

      const DELIVERIES = [
        { id: 'DEL-01', poId: 'PO-2026-011', expectedDate: '2026-12-22', actualDate: '2026-12-12', ref: 'CHALLAN-SAH-401', receivedQty: 10, damagedQty: 0, condition: 'Partial - Good', receivedBy: 'Rohan Mehta', notes: '10 of 15 solar kits received in intact crates; 5 remaining.', evidenceRef: 'GRN-IMG-401', confirmed: true },
        { id: 'DEL-02', poId: 'PO-2026-010', expectedDate: '2026-10-15', actualDate: '2026-10-14', ref: 'CHALLAN-VB-118', receivedQty: 1200, damagedQty: 0, condition: 'Good', receivedBy: 'Meera Nair', notes: 'All 1,200 workbook sets verified.', evidenceRef: 'GRN-IMG-118', confirmed: true }
      ];

      const DISCREPANCIES = [
        { id: 'DSC-01', poId: 'PO-2026-010', supplierId: 'SUP-05', type: 'Spec Mismatch', detail: 'Outer carton labelling differed on prior batch; resolved via supplier credit note.', date: '2026-11-28', status: 'Resolved' }
      ];

      const INVOICES = [
        { id: 'INV-2026-301', supplierId: 'SUP-01', poId: 'PO-2026-011', date: '2026-12-14', amount: 688800, tax: 73800, status: 'Discrepancy Flagged', reconciliation: 'Quantity Mismatch (10/15 delivered)', notes: 'Full PO invoiced while 5 units are still pending delivery.' },
        { id: 'INV-2026-290', supplierId: 'SUP-03', poId: 'PO-2026-010', date: '2026-10-16', amount: 327600, tax: 15600, status: 'Verified - Ready for Finance', reconciliation: 'Matched - Ready for Finance', notes: '3-way match complete across PO, GRN, and invoice.' }
      ];

      const SUPPLIER_REVIEWS = [
        { id: 'SRV-01', supplierId: 'SUP-05', date: '2026-12-26', focus: 'Packaging compliance & renewal readiness' }
      ];

      const NOTIFICATIONS = [
        { id: 'N-01', title: 'Pending Financial Review', detail: 'PR-2026-003 (Maternal Clinic Diagnostic Kits) requires Financial Review.', read: false, time: '2026-12-18 09:00' },
        { id: 'N-02', title: 'Invoice Quantity Mismatch', detail: 'INV-2026-301 for PO-2026-011 billed 15 units while 10 units are delivered.', read: false, time: '2026-12-17 16:40' },
        { id: 'N-03', title: 'Upcoming Expected Delivery', detail: 'PO-2026-011 remaining 5 solar kits expected by 2026-12-22.', read: false, time: '2026-12-17 11:20' },
        { id: 'N-04', title: 'Quotation Expiring Soon', detail: 'QT-04 from Navjeevan MedTech expires on 2026-12-27.', read: true, time: '2026-12-15 14:00' }
      ];

      const AUDIT_LOG = [
        { time: '2026-12-16 14:30', actor: 'Rohan Mehta (Department Reviewer)', action: 'Created Draft Request', record: 'PR-2026-005', detail: 'Drafted Community Water Filtration Spares request.' },
        { time: '2026-12-14 10:15', actor: 'Meera Nair (Programme Coordinator)', action: 'Submitted Request', record: 'PR-2026-004', detail: 'Submitted Bilingual STEM Workbooks for Department Review.' },
        { time: '2026-12-12 15:20', actor: 'Rohan Mehta (Department Reviewer)', action: 'Recorded Partial Delivery', record: 'DEL-01', detail: 'Received 10 of 15 units for PO-2026-011.' }
      ];

      let nextReqSeq = 6, nextSupSeq = 7, nextQuoteSeq = 5, nextPoSeq = 12, nextDelSeq = 3, nextInvSeq = 302, nextSelSeq = 2, nextDscSeq = 2, nextSrvSeq = 2;

      const state = {
        reqPage: 1,
        reqPageSize: 5,
        activeReqId: 'PR-2026-001',
        activeWsTab: 'overview',
        calView: 'month',
        calDate: new Date(2026, 11, 1)
      };

      // --- Helpers ---
      function getProject(id) { return PROJECTS.find(p => p.id === id); }
      function getSupplier(id) { return SUPPLIERS.find(s => s.id === id); }
      function getRequest(id) { return REQUESTS.find(r => r.id === id); }
      function getPO(id) { return PURCHASE_ORDERS.find(p => p.id === id); }
      function getRequestTotal(req) {
        return (req.items || []).reduce((s, it) => s + (Number(it.qty) * Number(it.unitPrice)), 0);
      }
      function getPOReceivedQty(poId) {
        return DELIVERIES.filter(d => d.poId === poId).reduce((s, d) => s + Number(d.receivedQty || 0), 0);
      }
      function badgeClass(status) {
        if (['Approved', 'Active', 'Delivered', 'Closed', 'Verified - Ready for Finance', 'Matched - Ready for Finance', 'Resolved'].includes(status)) return 'bg-light-primary-container text-light-on-primary-container';
        if (['Rejected', 'Cancelled', 'Suspended', 'Discrepancy Flagged', 'Critical'].includes(status)) return 'bg-light-error-container text-light-on-error-container';
        if (['Under Review', 'Pending Review', 'Partially Delivered', 'High', 'Submitted'].includes(status)) return 'bg-light-tertiary-container text-light-on-tertiary-container';
        return 'bg-light-secondary-container text-light-on-secondary-container';
      }
      function showBanner(msg) {
        document.getElementById('status-banner-text').textContent = msg;
        document.getElementById('status-banner').hidden = false;
      }
      function logAudit(action, record, detail) {
        AUDIT_LOG.unshift({ time: formatStamp(), actor: currentUser + ' (' + currentRole + ')', action, record, detail });
      }
      function confirmAction(title, msg, onConfirm) {
        document.getElementById('cfm-title').textContent = title;
        document.getElementById('cfm-msg').textContent = msg;
        pendingConfirmFn = onConfirm;
        openModal('confirm-modal', 'cfm-title');
      }

      // --- Accessible Modal Management (Focus Trap + Escape + Restore) ---
      function openModal(id, focusId) {
        lastFocusedEl = document.activeElement;
        const m = document.getElementById(id);
        m.hidden = false;
        activeModalId = id;
        const focusables = m.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
        const target = (focusId && document.getElementById(focusId)) || focusables[0];
        if (target) setTimeout(() => target.focus(), 10);
      }
      function closeModal(id) {
        const m = document.getElementById(id);
        if (!m) return;
        m.hidden = true;
        if (activeModalId === id) activeModalId = null;
        if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') lastFocusedEl.focus();
      }
      document.addEventListener('click', e => {
        const closeId = e.target.closest('[data-close-modal]')?.getAttribute('data-close-modal');
        if (closeId) closeModal(closeId);
      });
      document.addEventListener('keydown', e => {
        if (!activeModalId) return;
        const m = document.getElementById(activeModalId);
        if (!m || m.hidden) return;
        if (e.key === 'Escape') { e.preventDefault(); closeModal(activeModalId); return; }
        if (e.key === 'Tab') {
          const focusables = Array.from(m.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')).filter(el => el.offsetParent !== null);
          if (!focusables.length) return;
          const first = focusables[0], last = focusables[focusables.length - 1];
          if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
          else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
      });

      // --- Populate Selects ---
      function populateSelects() {
        const depts = Array.from(new Set(REQUESTS.map(r => r.dept)));
        ['req-filter-dept', 'rep-filter-dept'].forEach(id => {
          const sel = document.getElementById(id);
          const prev = sel.value;
          clearEl(sel);
          sel.appendChild(el('option', '', 'All Departments')).value = 'ALL';
          depts.forEach(d => { const o = el('option', '', d); o.value = d; sel.appendChild(o); });
          if (depts.includes(prev)) sel.value = prev;
        });
        ['cr-project', 'er-project'].forEach(id => {
          const sel = document.getElementById(id);
          clearEl(sel);
          PROJECTS.forEach(p => { const o = el('option', '', p.id + ' — ' + p.name); o.value = p.id; sel.appendChild(o); });
        });
        const qReq = document.getElementById('quote-req-select');
        const prevQ = qReq.value;
        clearEl(qReq);
        REQUESTS.forEach(r => { const o = el('option', '', r.id + ' — ' + r.title); o.value = r.id; qReq.appendChild(o); });
        if (REQUESTS.some(r => r.id === prevQ)) qReq.value = prevQ;
      }

      // --- 1. Render Overview ---
      function renderOverview() {
        const totalReqs = REQUESTS.length;
        const pendingApprovals = REQUESTS.filter(r => ['Submitted', 'Under Review'].includes(r.status)).length;
        const activePOs = PURCHASE_ORDERS.filter(p => !['Closed', 'Cancelled', 'Delivered'].includes(p.status)).length;
        const awaitingDeliv = PURCHASE_ORDERS.filter(p => ['Issued', 'Supplier Acknowledged', 'Partially Delivered'].includes(p.status)).length;
        const completedPurchases = PURCHASE_ORDERS.filter(p => ['Delivered', 'Closed'].includes(p.status)).length;
        const committedVal = PURCHASE_ORDERS.filter(p => p.status !== 'Cancelled').reduce((s, p) => s + p.total, 0);

        document.getElementById('hero-active-pos-pill').textContent = activePOs + ' Active POs';

        const kpis = [
          ['Total Requests', totalReqs, 'Procurement requests', 'assignment'],
          ['Pending Approvals', pendingApprovals, 'In review queue', 'pending_actions'],
          ['Active Purchase Orders', activePOs, 'Open PO lifecycle', 'receipt_long'],
          ['Awaiting Delivery', awaitingDeliv, 'Expected shipments', 'local_shipping'],
          ['Completed Purchases', completedPurchases, 'Delivered or closed', 'task_alt'],
          ['Committed Value', fmtINR(committedVal), 'Non-cancelled POs', 'payments']
        ];
        const grid = document.getElementById('kpi-grid');
        clearEl(grid);
        kpis.forEach(([label, val, sub, icon]) => {
          const card = el('div', 'rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-4 flex flex-col justify-between gap-2 h-full');
          const top = el('div', 'flex items-center justify-between gap-2');
          top.appendChild(el('span', 'font-label text-label-sm text-light-on-surface-variant', label));
          top.appendChild(el('span', 'material-symbols-outlined text-title-md text-light-primary', icon));
          card.appendChild(top);
          card.appendChild(el('div', 'font-headline text-headline-md text-light-primary tabular-nums', String(val)));
          card.appendChild(el('div', 'text-label-sm text-light-on-surface-variant', sub));
          grid.appendChild(card);
        });

        const dist = document.getElementById('overview-status-dist');
        clearEl(dist);
        ['Draft', 'Submitted', 'Under Review', 'Approved', 'Converted to Purchase Order', 'Rejected'].forEach(st => {
          const cnt = REQUESTS.filter(r => r.status === st).length;
          const pct = totalReqs ? Math.round((cnt / totalReqs) * 100) : 0;
          const row = el('div', 'space-y-1');
          const hdr = el('div', 'flex justify-between text-label-sm');
          hdr.appendChild(el('span', '', st));
          hdr.appendChild(el('span', 'font-mono tabular-nums', cnt + ' (' + pct + '%)'));
          row.appendChild(hdr);
          const bar = el('div', 'w-full h-1.5 rounded-full bg-light-surface-container overflow-hidden');
          const fill = el('div', 'h-full bg-light-primary rounded-full');
          fill.style.width = pct + '%';
          bar.appendChild(fill);
          row.appendChild(bar);
          dist.appendChild(row);
        });

        const trends = document.getElementById('overview-monthly-trends');
        clearEl(trends);
        const byMonth = {};
        REQUESTS.forEach(r => {
          const ym = r.requestDate.slice(0, 7);
          byMonth[ym] = (byMonth[ym] || 0) + getRequestTotal(r);
        });
        const maxM = Math.max(1, ...Object.values(byMonth));
        Object.keys(byMonth).sort().forEach(ym => {
          const row = el('div', 'space-y-1');
          const hdr = el('div', 'flex justify-between text-label-sm');
          hdr.appendChild(el('span', 'font-mono', ym));
          hdr.appendChild(el('span', 'font-mono tabular-nums', fmtINR(byMonth[ym])));
          row.appendChild(hdr);
          const bar = el('div', 'w-full h-1.5 rounded-full bg-light-surface-container overflow-hidden');
          const fill = el('div', 'h-full bg-accent rounded-full');
          fill.style.width = Math.round((byMonth[ym] / maxM) * 100) + '%';
          bar.appendChild(fill);
          row.appendChild(bar);
          trends.appendChild(row);
        });

        const pend = document.getElementById('overview-pending-deliveries');
        clearEl(pend);
        REQUESTS.filter(r => ['Submitted', 'Under Review'].includes(r.status)).forEach(r => {
          pend.appendChild(el('div', 'p-2.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-label-sm', 'Approval needed: ' + r.id + ' (' + r.stage + ')'));
        });
        PURCHASE_ORDERS.filter(p => ['Issued', 'Supplier Acknowledged', 'Partially Delivered'].includes(p.status)).forEach(p => {
          pend.appendChild(el('div', 'p-2.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-label-sm', 'Delivery expected ' + p.expectedDelivery + ': ' + p.id + ' (' + p.status + ')'));
        });
      }

      // --- 2. Render Requests Table ---
      function renderRequests() {
        const q = (document.getElementById('req-search').value || document.getElementById('header-search-input').value || '').trim().toLowerCase();
        const st = document.getElementById('req-filter-status').value;
        const pr = document.getElementById('req-filter-priority').value;
        const dp = document.getElementById('req-filter-dept').value;
        const fromD = document.getElementById('req-filter-from').value;
        const sort = document.getElementById('req-sort').value;

        let list = REQUESTS.filter(r => {
          const proj = getProject(r.projectId)?.name || '';
          if (q && !(r.id + ' ' + r.title + ' ' + r.dept + ' ' + proj).toLowerCase().includes(q)) return false;
          if (st !== 'ALL' && r.status !== st) return false;
          if (pr !== 'ALL' && r.priority !== pr) return false;
          if (dp !== 'ALL' && r.dept !== dp) return false;
          if (fromD && r.requiredBy < fromD) return false;
          return true;
        });

        list.sort((a, b) => {
          if (sort === 'required-asc') return a.requiredBy.localeCompare(b.requiredBy);
          if (sort === 'cost-desc') return getRequestTotal(b) - getRequestTotal(a);
          if (sort === 'title-asc') return a.title.localeCompare(b.title);
          return b.requestDate.localeCompare(a.requestDate);
        });

        const total = list.length;
        const pages = Math.max(1, Math.ceil(total / state.reqPageSize));
        if (state.reqPage > pages) state.reqPage = pages;
        const slice = list.slice((state.reqPage - 1) * state.reqPageSize, state.reqPage * state.reqPageSize);

        document.getElementById('req-page-summary').textContent = 'Showing ' + slice.length + ' of ' + total + ' requests';
        document.getElementById('req-page-indicator').textContent = 'Page ' + state.reqPage + ' / ' + pages;
        document.getElementById('req-prev-page').disabled = state.reqPage <= 1;
        document.getElementById('req-next-page').disabled = state.reqPage >= pages;

        const tbody = document.getElementById('requests-tbody');
        clearEl(tbody);
        if (!slice.length) {
          const tr = el('tr');
          const td = el('td', 'py-6 px-4 text-center text-light-on-surface-variant', 'No procurement requests match the current filters.');
          td.colSpan = 8;
          tr.appendChild(td);
          tbody.appendChild(tr);
          return;
        }
        slice.forEach(r => {
          const tr = el('tr', 'hover:bg-light-surface-container-low/60');
          const c1 = el('td', 'py-3 px-3');
          c1.appendChild(el('div', 'font-mono text-label-sm text-light-on-surface-variant', r.id));
          c1.appendChild(el('div', 'font-label text-label-md text-light-on-surface', r.title));
          tr.appendChild(c1);

          const c2 = el('td', 'py-3 px-3');
          c2.appendChild(el('div', 'text-body-sm', r.dept));
          c2.appendChild(el('div', 'text-label-sm text-light-on-surface-variant', getProject(r.projectId)?.name || r.projectId));
          tr.appendChild(c2);

          tr.appendChild(el('td', 'py-3 px-3', r.requester));
          tr.appendChild(el('td', 'py-3 px-3 font-mono tabular-nums', fmtINR(getRequestTotal(r))));

          const c5 = el('td', 'py-3 px-3');
          c5.appendChild(el('span', 'px-2.5 py-0.5 rounded-full font-label text-label-sm ' + badgeClass(r.priority), r.priority));
          tr.appendChild(c5);

          const c6 = el('td', 'py-3 px-3 font-mono text-label-sm');
          c6.appendChild(el('div', '', 'Req: ' + r.requestDate));
          c6.appendChild(el('div', 'text-light-on-surface-variant', 'Due: ' + r.requiredBy));
          tr.appendChild(c6);

          const c7 = el('td', 'py-3 px-3');
          c7.appendChild(el('span', 'px-2.5 py-0.5 rounded-full font-label text-label-sm ' + badgeClass(r.status), r.status));
          tr.appendChild(c7);

          const c8 = el('td', 'py-3 px-3 text-right');
          const btns = el('div', 'flex flex-wrap justify-end gap-1.5');
          const bWs = el('button', 'px-2.5 py-1 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm', 'Workspace');
          bWs.type = 'button';
          bWs.addEventListener('click', () => openRequestWorkspace(r.id));
          btns.appendChild(bWs);
          if (r.status === 'Draft') {
            const bSub = el('button', 'px-2.5 py-1 rounded-full border border-light-primary text-light-primary font-label text-label-sm', 'Submit');
            bSub.type = 'button';
            bSub.addEventListener('click', () => submitRequest(r.id));
            btns.appendChild(bSub);
          }
          if (!['Converted to Purchase Order', 'Cancelled', 'Rejected'].includes(r.status)) {
            const bCan = el('button', 'px-2.5 py-1 rounded-full border border-light-error text-light-error font-label text-label-sm', 'Cancel');
            bCan.type = 'button';
            bCan.addEventListener('click', () => confirmAction('Cancel Request', 'Cancel procurement request ' + r.id + '?', () => {
              r.status = 'Cancelled';
              logAudit('Cancelled Request', r.id, 'Cancelled procurement request ' + r.title);
              showBanner('Cancelled request ' + r.id + '.');
              refreshAll();
            }));
            btns.appendChild(bCan);
          }
          c8.appendChild(btns);
          tr.appendChild(c8);
          tbody.appendChild(tr);
        });
      }

      // --- 3. Render Suppliers ---
      function renderSuppliers() {
        const q = (document.getElementById('sup-search').value || '').trim().toLowerCase();
        const cat = document.getElementById('sup-filter-category').value;
        const st = document.getElementById('sup-filter-status').value;
        const list = SUPPLIERS.filter(s => {
          if (q && !(s.id + ' ' + s.name + ' ' + s.offer).toLowerCase().includes(q)) return false;
          if (cat !== 'ALL' && s.category !== cat) return false;
          if (st !== 'ALL' && s.status !== st) return false;
          return true;
        });

        const grid = document.getElementById('suppliers-grid');
        clearEl(grid);
        if (!list.length) {
          grid.appendChild(el('div', 'col-span-full p-6 rounded-xl bg-light-surface-container-low text-center text-body-sm text-light-on-surface-variant', 'No suppliers match the selected filters.'));
          return;
        }
        list.forEach(s => {
          const card = el('div', 'rounded-xl bg-light-surface-container-low border border-light-outline-variant p-4 flex flex-col justify-between gap-3 h-full');
          const top = el('div', 'space-y-1.5');
          const hdr = el('div', 'flex items-center justify-between gap-2');
          hdr.appendChild(el('span', 'font-mono text-label-sm text-light-on-surface-variant', s.id + ' · ' + s.category));
          hdr.appendChild(el('span', 'px-2.5 py-0.5 rounded-full font-label text-label-sm ' + badgeClass(s.status), s.status));
          top.appendChild(hdr);
          top.appendChild(el('h3', 'font-label text-label-lg text-light-on-surface', s.name));
          top.appendChild(el('p', 'text-body-sm text-light-on-surface-variant', s.offer));
          top.appendChild(el('div', 'text-label-sm text-light-on-surface-variant', 'Rep: ' + s.rep + ' · ' + s.phone));
          top.appendChild(el('div', 'text-label-sm text-light-on-surface-variant', 'Contract: ' + s.contract + ' · Internal Rating: ' + s.rating + '/5 (Demo Sample)'));
          card.appendChild(top);

          const btns = el('div', 'flex flex-wrap gap-1.5 pt-2 border-t border-light-outline-variant');
          const bProf = el('button', 'px-2.5 py-1 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm', 'Profile');
          bProf.type = 'button';
          bProf.addEventListener('click', () => openSupplierProfile(s.id));
          const bEd = el('button', 'px-2.5 py-1 rounded-full border border-light-outline-variant font-label text-label-sm', 'Edit');
          bEd.type = 'button';
          bEd.addEventListener('click', () => openSupplierModal(s));
          btns.appendChild(bProf);
          btns.appendChild(bEd);
          if (s.status === 'Active') {
            const bDe = el('button', 'px-2.5 py-1 rounded-full border border-light-error text-light-error font-label text-label-sm', 'Deactivate');
            bDe.type = 'button';
            bDe.addEventListener('click', () => confirmAction('Deactivate Supplier', 'Mark ' + s.name + ' as Inactive?', () => {
              s.status = 'Inactive';
              s.history.unshift(TODAY_ISO + ': Deactivated by ' + currentUser);
              logAudit('Deactivated Supplier', s.id, 'Changed supplier status to Inactive.');
              showBanner('Deactivated supplier ' + s.id + '.');
              refreshAll();
            }));
            btns.appendChild(bDe);
          }
          card.appendChild(btns);
          grid.appendChild(card);
        });
      }

      // --- 4. Render Quotations & Comparison ---
      function buildQuoteComparisonTable(reqId) {
        const quotes = QUOTATIONS.filter(q => q.requestId === reqId);
        if (!quotes.length) {
          return el('div', 'p-6 text-center text-body-sm text-light-on-surface-variant', 'No quotations recorded for ' + reqId + ' yet.');
        }
        const tbl = el('table', 'w-full text-left border-collapse');
        const thead = el('thead', 'bg-light-surface-container-low border-b border-light-outline-variant font-label text-label-sm text-light-on-surface-variant');
        const htr = el('tr');
        ['Quotation Ref', 'Supplier', 'Subtotal + Tax', 'Total Quoted', 'Delivery', 'Validity', 'Payment & Warranty', 'Status'].forEach(h => htr.appendChild(el('th', 'py-2.5 px-3', h)));
        thead.appendChild(htr);
        tbl.appendChild(thead);
        const tbody = el('tbody', 'divide-y divide-light-outline-variant text-body-sm');
        quotes.forEach(q => {
          const sup = getSupplier(q.supplierId);
          const expired = q.validUntil < TODAY_ISO;
          const tr = el('tr');
          tr.appendChild(el('td', 'py-2.5 px-3 font-mono text-label-sm', q.ref + ' (' + q.docRef + ')'));
          tr.appendChild(el('td', 'py-2.5 px-3 font-label', sup ? sup.name : q.supplierId));
          tr.appendChild(el('td', 'py-2.5 px-3 font-mono tabular-nums', fmtINR(q.subtotal) + ' + ' + fmtINR(q.tax)));
          tr.appendChild(el('td', 'py-2.5 px-3 font-mono font-bold tabular-nums', fmtINR(q.subtotal + q.tax)));
          tr.appendChild(el('td', 'py-2.5 px-3', q.deliveryDays + ' days'));
          tr.appendChild(el('td', 'py-2.5 px-3 font-mono text-label-sm ' + (expired ? 'text-light-error' : ''), q.validUntil + (expired ? ' (Expired)' : '')));
          tr.appendChild(el('td', 'py-2.5 px-3 text-label-sm', q.terms + ' · ' + q.warranty));
          const stTd = el('td', 'py-2.5 px-3');
          stTd.appendChild(el('span', 'px-2.5 py-0.5 rounded-full font-label text-label-sm ' + badgeClass(q.selected ? 'Approved' : (expired ? 'Rejected' : 'Pending Review')), q.selected ? 'Selected' : (expired ? 'Expired' : 'Evaluated')));
          tr.appendChild(stTd);
          tbody.appendChild(tr);
        });
        tbl.appendChild(tbody);
        return tbl;
      }

      function renderQuotations() {
        const reqId = document.getElementById('quote-req-select').value || REQUESTS[0].id;
        const box = document.getElementById('quote-comparison-box');
        clearEl(box);
        box.appendChild(buildQuoteComparisonTable(reqId));

        const selList = document.getElementById('selection-decisions-list');
        clearEl(selList);
        SELECTION_DECISIONS.filter(d => d.requestId === reqId).forEach(d => {
          const sup = getSupplier(d.supplierId);
          selList.appendChild(el('div', 'p-3 rounded-lg bg-light-secondary-container/50 border border-light-outline-variant text-body-sm', d.id + ' · Selected ' + (sup ? sup.name : d.supplierId) + ' (' + d.date + ' by ' + d.actor + '): ' + d.rationale));
        });
      }

      // --- 5. Render Approval Queue ---
      function renderApprovals() {
        const grid = document.getElementById('approval-queue-grid');
        clearEl(grid);
        const queue = REQUESTS.filter(r => ['Submitted', 'Under Review'].includes(r.status));
        if (!queue.length) {
          grid.appendChild(el('div', 'col-span-full p-6 rounded-xl bg-light-surface-container-low text-center text-body-sm text-light-on-surface-variant', 'No requests currently awaiting review or approval.'));
          return;
        }
        queue.forEach(r => {
          const card = el('div', 'rounded-xl bg-light-surface-container-low border border-light-outline-variant p-4 flex flex-col justify-between gap-3 h-full');
          const top = el('div', 'space-y-1.5');
          const hdr = el('div', 'flex items-center justify-between gap-2');
          hdr.appendChild(el('span', 'font-mono text-label-sm text-light-on-surface-variant', r.id + ' · ' + r.budgetRef));
          hdr.appendChild(el('span', 'px-2.5 py-0.5 rounded-full font-label text-label-sm ' + badgeClass(r.status), r.stage));
          top.appendChild(hdr);
          top.appendChild(el('h3', 'font-label text-label-lg text-light-on-surface', r.title));
          top.appendChild(el('div', 'text-body-sm text-light-on-surface-variant', 'Requester: ' + r.requester + ' · Dept: ' + r.dept));
          top.appendChild(el('div', 'text-body-sm font-mono tabular-nums', 'Est. Value: ' + fmtINR(getRequestTotal(r)) + ' · Quotes: ' + QUOTATIONS.filter(q => q.requestId === r.id).length));
          card.appendChild(top);

          const btns = el('div', 'flex flex-wrap gap-2 pt-2 border-t border-light-outline-variant');
          if (['Submitted', 'Department Review', 'Financial Review'].includes(r.stage)) {
            const bRev = el('button', 'px-3 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm', 'Review Stage');
            bRev.type = 'button';
            bRev.addEventListener('click', () => openReviewRequestModal(r.id));
            btns.appendChild(bRev);
          }
          if (r.stage === 'Final Approval') {
            const bApp = el('button', 'px-3 py-1.5 rounded-full bg-accent text-on-accent font-label text-label-sm', 'Final Approval');
            bApp.type = 'button';
            bApp.addEventListener('click', () => openApproveRejectModal(r.id));
            btns.appendChild(bApp);
          }
          card.appendChild(btns);
          grid.appendChild(card);
        });
      }

      // --- 6. Render Purchase Orders ---
      function renderPOs() {
        const tbody = document.getElementById('po-tbody');
        clearEl(tbody);
        PURCHASE_ORDERS.forEach(po => {
          const sup = getSupplier(po.supplierId);
          const recQty = getPOReceivedQty(po.id);
          const tr = el('tr', 'hover:bg-light-surface-container-low/60');
          tr.appendChild(el('td', 'py-3 px-3 font-mono text-label-sm', po.id + ' (' + po.requestId + ')'));
          tr.appendChild(el('td', 'py-3 px-3 font-label', sup ? sup.name : po.supplierId));
          tr.appendChild(el('td', 'py-3 px-3 font-mono tabular-nums', recQty + '/' + po.orderedQty + ' qty · ' + fmtINR(po.total)));
          tr.appendChild(el('td', 'py-3 px-3 font-mono text-label-sm', po.expectedDelivery));
          tr.appendChild(el('td', 'py-3 px-3 text-label-sm', po.approver + ' · ' + po.terms));
          const stTd = el('td', 'py-3 px-3');
          stTd.appendChild(el('span', 'px-2.5 py-0.5 rounded-full font-label text-label-sm ' + badgeClass(po.status), po.status));
          tr.appendChild(stTd);

          const actTd = el('td', 'py-3 px-3 text-right');
          const btns = el('div', 'flex flex-wrap justify-end gap-1.5');
          const bPrev = el('button', 'px-2.5 py-1 rounded-full border border-light-outline-variant font-label text-label-sm', 'Preview');
          bPrev.type = 'button';
          bPrev.addEventListener('click', () => openPOPreviewModal(po.id));
          const bEd = el('button', 'px-2.5 py-1 rounded-full border border-light-primary text-light-primary font-label text-label-sm', 'Edit');
          bEd.type = 'button';
          bEd.addEventListener('click', () => openEditPOModal(po.id));
          btns.appendChild(bPrev);
          btns.appendChild(bEd);
          if (!['Delivered', 'Closed', 'Cancelled'].includes(po.status)) {
            const bCan = el('button', 'px-2.5 py-1 rounded-full border border-light-error text-light-error font-label text-label-sm', 'Cancel');
            bCan.type = 'button';
            bCan.addEventListener('click', () => confirmAction('Cancel Purchase Order', 'Cancel ' + po.id + '?', () => {
              po.status = 'Cancelled';
              logAudit('Cancelled PO', po.id, 'Cancelled purchase order.');
              showBanner('Cancelled PO ' + po.id + '.');
              refreshAll();
            }));
            btns.appendChild(bCan);
          }
          actTd.appendChild(btns);
          tr.appendChild(actTd);
          tbody.appendChild(tr);
        });
      }

      // --- 7. Render Deliveries ---
      function renderDeliveries() {
        const grid = document.getElementById('deliveries-grid');
        clearEl(grid);
        DELIVERIES.forEach(d => {
          const po = getPO(d.poId);
          const pending = po ? Math.max(0, po.orderedQty - getPOReceivedQty(po.id)) : 0;
          const card = el('div', 'rounded-xl bg-light-surface-container-low border border-light-outline-variant p-4 flex flex-col justify-between gap-2 h-full');
          const hdr = el('div', 'flex items-center justify-between gap-2');
          hdr.appendChild(el('span', 'font-mono text-label-sm text-light-on-surface-variant', d.id + ' · ' + d.poId + ' · ' + d.ref));
          hdr.appendChild(el('span', 'px-2.5 py-0.5 rounded-full font-label text-label-sm ' + badgeClass(d.confirmed ? 'Delivered' : 'Pending Review'), d.confirmed ? 'Receipt Confirmed' : 'Awaiting Confirmation'));
          card.appendChild(hdr);
          card.appendChild(el('div', 'text-body-sm', 'Expected: ' + d.expectedDate + ' · Actual: ' + d.actualDate + ' · Condition: ' + d.condition));
          card.appendChild(el('div', 'text-body-sm font-mono tabular-nums', 'Received: ' + d.receivedQty + ' · Damaged/Missing: ' + d.damagedQty + ' · PO Pending: ' + pending));
          card.appendChild(el('div', 'text-label-sm text-light-on-surface-variant', 'Received by ' + d.receivedBy + ' · ' + d.notes + ' (' + d.evidenceRef + ')'));
          if (!d.confirmed) {
            const bConf = el('button', 'self-start px-3 py-1 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm', 'Confirm Goods Receipt');
            bConf.type = 'button';
            bConf.addEventListener('click', () => openConfirmReceiptModal(d.id));
            card.appendChild(bConf);
          }
          grid.appendChild(card);
        });
      }

      // --- 8. Render Invoices ---
      function renderInvoices() {
        const tbody = document.getElementById('invoices-tbody');
        clearEl(tbody);
        INVOICES.forEach(inv => {
          const sup = getSupplier(inv.supplierId);
          const po = getPO(inv.poId);
          const recQty = po ? getPOReceivedQty(po.id) : 0;
          const dupCount = INVOICES.filter(x => x.id === inv.id).length;
          const tr = el('tr', 'hover:bg-light-surface-container-low/60');
          tr.appendChild(el('td', 'py-3 px-3 font-mono text-label-sm', inv.id + ' (' + inv.date + ')' + (dupCount > 1 ? ' [DUPLICATE]' : '')));
          tr.appendChild(el('td', 'py-3 px-3', (sup ? sup.name : inv.supplierId) + ' · ' + inv.poId));
          tr.appendChild(el('td', 'py-3 px-3 font-mono text-label-sm tabular-nums', 'PO: ' + (po ? fmtINR(po.total) + ' (Tax ' + fmtINR(po.tax) + ')' : 'N/A') + ' | Deliv: ' + recQty + '/' + (po ? po.orderedQty : 0) + ' | Inv: ' + fmtINR(inv.amount) + ' (Tax ' + fmtINR(inv.tax) + ')'));
          const stTd = el('td', 'py-3 px-3');
          stTd.appendChild(el('span', 'px-2.5 py-0.5 rounded-full font-label text-label-sm ' + badgeClass(inv.status), inv.status));
          tr.appendChild(stTd);
          tr.appendChild(el('td', 'py-3 px-3 text-label-sm', inv.reconciliation));
          const actTd = el('td', 'py-3 px-3 text-right');
          const bRec = el('button', 'px-2.5 py-1 rounded-full border border-light-primary text-light-primary font-label text-label-sm', 'Reconcile');
          bRec.type = 'button';
          bRec.addEventListener('click', () => openReconcileModal(inv.id));
          actTd.appendChild(bRec);
          tr.appendChild(actTd);
          tbody.appendChild(tr);
        });
      }

      // --- 9. Render Supplier Performance ---
      function renderSupplierPerformance() {
        const grid = document.getElementById('supplier-performance-grid');
        clearEl(grid);
        SUPPLIERS.slice(0, 6).forEach(s => {
          const pos = PURCHASE_ORDERS.filter(p => p.supplierId === s.id);
          const completed = pos.filter(p => ['Delivered', 'Closed'].includes(p.status)).length;
          const delivs = DELIVERIES.filter(d => pos.some(p => p.id === d.poId));
          const onTime = delivs.filter(d => d.actualDate <= d.expectedDate).length;
          const onTimePct = delivs.length ? Math.round((onTime / delivs.length) * 100) + '%' : 'N/A';
          const issues = DISCREPANCIES.filter(x => x.supplierId === s.id).length;

          const card = el('div', 'rounded-xl bg-light-surface-container-low border border-light-outline-variant p-4 space-y-2 h-full');
          card.appendChild(el('div', 'font-label text-label-lg text-light-on-surface', s.name));
          card.appendChild(el('div', 'text-body-sm font-mono tabular-nums', 'Completed POs: ' + completed + ' · On-Time Delivery: ' + onTimePct));
          card.appendChild(el('div', 'text-body-sm font-mono tabular-nums', 'Recorded Discrepancies: ' + issues + ' · Avg Lead Time: ~11 days'));
          card.appendChild(el('div', 'text-label-sm text-light-on-surface-variant', 'Subjective Internal Rating: ' + s.rating + '/5 (Separate from recorded metrics)'));
          grid.appendChild(card);
        });
      }

      // --- 10. Render Calendar ---
      function getCalendarEvents() {
        const evs = [];
        REQUESTS.forEach(r => evs.push({ date: r.requiredBy, label: r.id + ' Required By', kind: 'Request' }));
        QUOTATIONS.forEach(q => evs.push({ date: q.validUntil, label: q.ref + ' Quote Expiry', kind: 'Quotation' }));
        PURCHASE_ORDERS.forEach(p => evs.push({ date: p.expectedDelivery, label: p.id + ' Expected Delivery', kind: 'Delivery' }));
        SUPPLIER_REVIEWS.forEach(s => evs.push({ date: s.date, label: s.supplierId + ' Supplier Review', kind: 'Review' }));
        return evs;
      }
      function renderCalendar() {
        const body = document.getElementById('calendar-body');
        clearEl(body);
        const evs = getCalendarEvents();
        const y = state.calDate.getFullYear(), m = state.calDate.getMonth();
        const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
        document.getElementById('cal-period-label').textContent = monthNames[m] + ' ' + y;

        if (state.calView === 'agenda') {
          const list = el('div', 'space-y-2');
          evs.sort((a, b) => a.date.localeCompare(b.date)).forEach(ev => {
            list.appendChild(el('div', 'p-2.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-body-sm flex justify-between', ev.date + ' · ' + ev.label + ' [' + ev.kind + ']'));
          });
          body.appendChild(list);
          return;
        }
        const firstDay = new Date(y, m, 1).getDay();
        const daysInMonth = new Date(y, m + 1, 0).getDate();
        const grid = el('div', 'grid grid-cols-7 gap-1.5');
        ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].forEach(d => grid.appendChild(el('div', 'text-center font-label text-label-sm text-light-on-surface-variant py-1', d)));

        let startDay = 1, endDay = daysInMonth;
        if (state.calView === 'week') {
          startDay = Math.max(1, state.calDate.getDate() - state.calDate.getDay());
          endDay = Math.min(daysInMonth, startDay + 6);
        } else {
          for (let i = 0; i < firstDay; i++) grid.appendChild(el('div', 'min-h-[72px] rounded-lg bg-light-surface-container-low/40'));
        }
        for (let d = startDay; d <= endDay; d++) {
          const iso = y + '-' + String(m + 1).padStart(2, '0') + '-' + String(d).padStart(2, '0');
          const cell = el('div', 'min-h-[72px] rounded-lg border border-light-outline-variant p-1.5 bg-light-surface-container-lowest space-y-1');
          cell.appendChild(el('div', 'font-mono text-label-sm text-light-on-surface-variant', String(d)));
          evs.filter(e => e.date === iso).forEach(e => {
            cell.appendChild(el('div', 'px-1.5 py-0.5 rounded bg-light-primary-container text-light-on-primary-container text-label-sm leading-tight', e.label));
          });
          grid.appendChild(cell);
        }
        body.appendChild(grid);
      }

      // --- 11. Render Reports ---
      function renderReports() {
        const dp = document.getElementById('rep-filter-dept').value;
        const st = document.getElementById('rep-filter-status').value;
        const scoped = REQUESTS.filter(r => (dp === 'ALL' || r.dept === dp) && (st === 'ALL' || r.status === st));
        const grid = document.getElementById('reports-grid');
        clearEl(grid);

        function addCard(title, rows) {
          const c = el('div', 'rounded-xl bg-light-surface-container-low border border-light-outline-variant p-4 space-y-2.5 h-full');
          c.appendChild(el('h3', 'font-label text-label-lg text-light-primary', title));
          rows.forEach(([k, v]) => {
            const row = el('div', 'flex justify-between text-body-sm border-b border-light-outline-variant/50 pb-1');
            row.appendChild(el('span', '', k));
            row.appendChild(el('span', 'font-mono tabular-nums', String(v)));
            c.appendChild(row);
          });
          grid.appendChild(c);
        }
        const byDept = {};
        scoped.forEach(r => byDept[r.dept] = (byDept[r.dept] || 0) + getRequestTotal(r));
        addCard('Purchasing Value by Department', Object.entries(byDept).map(([k, v]) => [k, fmtINR(v)]));

        const byProj = {};
        scoped.forEach(r => { const n = getProject(r.projectId)?.name || r.projectId; byProj[n] = (byProj[n] || 0) + getRequestTotal(r); });
        addCard('Procurement Value by Project', Object.entries(byProj).map(([k, v]) => [k, fmtINR(v)]));

        addCard('Outstanding POs & Discrepancies', [
          ['Open / Partial POs', PURCHASE_ORDERS.filter(p => !['Delivered', 'Closed', 'Cancelled'].includes(p.status)).length],
          ['Invoice Discrepancies', INVOICES.filter(i => i.status === 'Discrepancy Flagged').length],
          ['Recorded Delivery Issues', DISCREPANCIES.length]
        ]);
      }

      // --- 12. Render Notifications & Audit ---
      function renderNotificationsAndAudit() {
        const unread = NOTIFICATIONS.filter(n => !n.read).length;
        document.getElementById('notif-badge').textContent = String(unread);

        const drop = document.getElementById('notif-dropdown-list');
        const list = document.getElementById('notifications-list');
        clearEl(drop);
        clearEl(list);
        NOTIFICATIONS.forEach((n, idx) => {
          const item = el('div', 'p-2.5 rounded-lg border border-light-outline-variant ' + (n.read ? 'bg-light-surface-container-low' : 'bg-light-tertiary-container/40'));
          const hdr = el('div', 'flex items-center justify-between gap-2');
          hdr.appendChild(el('span', 'font-label text-label-sm text-light-primary', n.title + (n.read ? '' : ' · Unread')));
          if (!n.read) {
            const bRead = el('button', 'text-label-sm text-light-primary underline', 'Mark read');
            bRead.type = 'button';
            bRead.addEventListener('click', () => { n.read = true; renderNotificationsAndAudit(); });
            hdr.appendChild(bRead);
          }
          item.appendChild(hdr);
          item.appendChild(el('div', 'text-body-sm', n.detail));
          list.appendChild(item);
          if (idx < 3) drop.appendChild(item.cloneNode(true));
        });

        const aList = document.getElementById('audit-list');
        clearEl(aList);
        AUDIT_LOG.slice(0, 6).forEach(a => {
          const row = el('div', 'p-2.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-body-sm');
          row.appendChild(el('div', 'font-mono text-label-sm text-light-primary', a.time + ' · ' + a.actor + ' · ' + a.action + ' (' + a.record + ')'));
          row.appendChild(el('div', '', a.detail));
          aList.appendChild(row);
        });
      }

      // --- 7-Tab Request Workspace ---
      const WS_TABS = [
        ['overview', 'Request Overview'],
        ['items', 'Requested Items'],
        ['quotations', 'Supplier Quotations'],
        ['approvals', 'Approval History'],
        ['pos', 'Purchase Orders'],
        ['deliveries', 'Delivery Records'],
        ['activity', 'Activity History']
      ];
      function renderWorkspace(reqId, tabKey, focusTab) {
        const r = getRequest(reqId);
        if (!r) return;
        state.activeReqId = reqId;
        state.activeWsTab = tabKey || 'overview';
        document.getElementById('ws-subtitle').textContent = r.id + ' · ' + r.dept + ' · ' + r.stage + ' · ' + r.status;
        document.getElementById('ws-title').textContent = r.title;

        const acts = document.getElementById('ws-actions');
        clearEl(acts);
        if (r.status === 'Draft') {
          const bEdit = el('button', 'px-3 py-1 rounded-full border border-light-primary text-light-primary font-label text-label-sm', 'Edit Request');
          bEdit.type = 'button';
          bEdit.addEventListener('click', () => openEditRequestModal(r));
          const bItem = el('button', 'px-3 py-1 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm', 'Add Item');
          bItem.type = 'button';
          bItem.addEventListener('click', () => openItemModal(r.id));
          acts.appendChild(bEdit);
          acts.appendChild(bItem);
        }

        const tablist = document.getElementById('ws-tablist');
        clearEl(tablist);
        WS_TABS.forEach(([k, label]) => {
          const active = state.activeWsTab === k;
          const b = el('button', 'px-3 py-1.5 rounded-full font-label text-label-sm ' + (active ? 'bg-light-primary text-light-on-primary' : 'bg-light-surface-container-low text-light-on-surface-variant'), label);
          b.type = 'button';
          b.setAttribute('role', 'tab');
          b.setAttribute('aria-selected', String(active));
          b.addEventListener('click', () => renderWorkspace(reqId, k, true));
          tablist.appendChild(b);
        });

        const panel = document.getElementById('ws-tabpanel');
        clearEl(panel);
        if (state.activeWsTab === 'overview') {
          panel.appendChild(el('p', 'text-body-md', r.desc));
          panel.appendChild(el('div', 'p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-body-sm', 'Project: ' + (getProject(r.projectId)?.name || r.projectId) + ' · Budget: ' + r.budgetRef + ' · Est. Total: ' + fmtINR(getRequestTotal(r)) + ' · Doc: ' + r.docRef));
        } else if (state.activeWsTab === 'items') {
          if (!r.items.length) panel.appendChild(el('div', 'p-4 text-center text-body-sm text-light-on-surface-variant', 'No items added yet.'));
          r.items.forEach(it => {
            const row = el('div', 'p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-wrap justify-between gap-2 text-body-sm');
            row.appendChild(el('div', '', it.name + ' (' + it.qty + ' ' + it.unit + ' @ ' + fmtINR(it.unitPrice) + ' = ' + fmtINR(it.qty * it.unitPrice) + ') · ' + it.specs));
            if (r.status === 'Draft') {
              const bDel = el('button', 'text-label-sm text-light-error underline', 'Remove');
              bDel.type = 'button';
              bDel.addEventListener('click', () => { r.items = r.items.filter(x => x.id !== it.id); renderWorkspace(reqId, 'items'); refreshAll(); });
              row.appendChild(bDel);
            }
            panel.appendChild(row);
          });
        } else if (state.activeWsTab === 'quotations') {
          const qs = QUOTATIONS.filter(q => q.requestId === r.id);
          if (!qs.length) panel.appendChild(el('div', 'p-4 text-center text-body-sm text-light-on-surface-variant', 'No quotations linked to this request yet.'));
          qs.forEach(q => panel.appendChild(el('div', 'p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-body-sm', q.ref + ' · ' + (getSupplier(q.supplierId)?.name || q.supplierId) + ' · Total: ' + fmtINR(q.subtotal + q.tax) + ' · Valid until ' + q.validUntil)));
        } else if (state.activeWsTab === 'approvals') {
          if (!r.approvalHistory.length) panel.appendChild(el('div', 'p-4 text-center text-body-sm text-light-on-surface-variant', 'No approval decisions recorded yet.'));
          r.approvalHistory.forEach(a => panel.appendChild(el('div', 'p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-body-sm', a.time + ' · ' + a.stage + ' (' + a.decision + ') by ' + a.actor + ' — ' + a.comments)));
        } else if (state.activeWsTab === 'pos') {
          const pos = PURCHASE_ORDERS.filter(p => p.requestId === r.id);
          if (!pos.length) panel.appendChild(el('div', 'p-4 text-center text-body-sm text-light-on-surface-variant', 'No purchase orders created from this request yet.'));
          pos.forEach(p => panel.appendChild(el('div', 'p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-body-sm', p.id + ' · ' + (getSupplier(p.supplierId)?.name || p.supplierId) + ' · ' + fmtINR(p.total) + ' [' + p.status + ']')));
        } else if (state.activeWsTab === 'deliveries') {
          const pos = PURCHASE_ORDERS.filter(p => p.requestId === r.id).map(p => p.id);
          const dels = DELIVERIES.filter(d => pos.includes(d.poId));
          if (!dels.length) panel.appendChild(el('div', 'p-4 text-center text-body-sm text-light-on-surface-variant', 'No deliveries recorded yet.'));
          dels.forEach(d => panel.appendChild(el('div', 'p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-body-sm', d.id + ' (' + d.poId + ') · Received ' + d.receivedQty + ' on ' + d.actualDate)));
        } else if (state.activeWsTab === 'activity') {
          const logs = AUDIT_LOG.filter(a => a.record === r.id || a.detail.includes(r.id));
          if (!logs.length) panel.appendChild(el('div', 'p-4 text-center text-body-sm text-light-on-surface-variant', 'No request-specific audit entries yet.'));
          logs.forEach(l => panel.appendChild(el('div', 'p-2.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-body-sm', l.time + ' · ' + l.actor + ' — ' + l.detail)));
        }
      }
      function openRequestWorkspace(reqId) {
        renderWorkspace(reqId, 'overview', false);
        openModal('request-workspace-modal', 'ws-title');
      }

      // --- Modal Openers & Form Handlers ---
      function submitRequest(id) {
        const r = getRequest(id);
        if (!r || r.status !== 'Draft') return;
        if (!r.items.length) { showBanner('Add at least one requested item before submitting ' + id + '.'); openRequestWorkspace(id); return; }
        r.status = 'Submitted';
        r.stage = 'Submitted';
        r.approvalHistory.push({ stage: 'Submitted', actor: currentUser, decision: 'Submitted', time: formatStamp(), comments: 'Submitted for department review.' });
        logAudit('Submitted Request', r.id, 'Submitted procurement request ' + r.title);
        showBanner('Submitted ' + r.id + ' for Department Review.');
        refreshAll();
      }

      function openCreateRequestModal() {
        document.getElementById('cr-error').hidden = true;
        document.getElementById('create-request-form').reset();
        document.getElementById('cr-required').value = daysOffsetISO(14);
        openModal('create-request-modal', 'cr-title');
      }
      document.getElementById('open-create-request-btn').addEventListener('click', openCreateRequestModal);
      document.getElementById('open-create-request-btn-2').addEventListener('click', openCreateRequestModal);
      document.getElementById('create-request-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('cr-error');
        const title = document.getElementById('cr-name').value.trim();
        const dept = document.getElementById('cr-dept').value;
        const projectId = document.getElementById('cr-project').value;
        const budgetRef = document.getElementById('cr-budget').value.trim();
        const priority = document.getElementById('cr-priority').value;
        const requiredBy = document.getElementById('cr-required').value;
        const docRef = document.getElementById('cr-doc').value.trim() || 'DOC-NEED-NEW';
        const desc = document.getElementById('cr-desc').value.trim();
        if (!title || !getProject(projectId) || !budgetRef || !isValidISODate(requiredBy) || requiredBy < TODAY_ISO || !desc) {
          err.textContent = 'Provide all fields, valid project, and Required By date today or later.'; err.hidden = false; return;
        }
        if (REQUESTS.some(r => r.title.toLowerCase() === title.toLowerCase() && r.projectId === projectId && r.status !== 'Cancelled')) {
          err.textContent = 'A procurement request with this title already exists for the selected project.'; err.hidden = false; return;
        }
        const nr = { id: 'PR-2026-00' + (nextReqSeq++), title, dept, projectId, requester: currentUser, priority, requestDate: TODAY_ISO, requiredBy, status: 'Draft', stage: 'Draft', budgetRef, docRef, desc, items: [], approvalHistory: [] };
        REQUESTS.unshift(nr);
        logAudit('Created Request', nr.id, 'Created draft procurement request ' + nr.title);
        showBanner('Created draft request ' + nr.id + '. Add items in Workspace before submitting.');
        closeModal('create-request-modal');
        refreshAll();
      });

      function openEditRequestModal(r) {
        document.getElementById('er-error').hidden = true;
        document.getElementById('er-id').value = r.id;
        document.getElementById('er-name').value = r.title;
        document.getElementById('er-dept').value = r.dept;
        document.getElementById('er-project').value = r.projectId;
        document.getElementById('er-priority').value = r.priority;
        document.getElementById('er-required').value = r.requiredBy;
        document.getElementById('er-desc').value = r.desc;
        openModal('edit-request-modal', 'er-title');
      }
      document.getElementById('edit-request-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('er-error');
        const r = getRequest(document.getElementById('er-id').value);
        const title = document.getElementById('er-name').value.trim();
        const requiredBy = document.getElementById('er-required').value;
        const desc = document.getElementById('er-desc').value.trim();
        if (!r || r.status !== 'Draft' || !title || !isValidISODate(requiredBy) || !desc) {
          err.textContent = 'Only Draft requests can be edited with valid fields.'; err.hidden = false; return;
        }
        Object.assign(r, { title, dept: document.getElementById('er-dept').value, projectId: document.getElementById('er-project').value, priority: document.getElementById('er-priority').value, requiredBy, desc });
        logAudit('Edited Request', r.id, 'Updated draft request ' + r.title);
        showBanner('Updated request ' + r.id + '.');
        closeModal('edit-request-modal');
        refreshAll();
        if (!document.getElementById('request-workspace-modal').hidden) renderWorkspace(r.id, state.activeWsTab);
      });

      function openItemModal(reqId) {
        document.getElementById('itm-error').hidden = true;
        document.getElementById('item-form').reset();
        document.getElementById('itm-req-id').value = reqId;
        document.getElementById('itm-date').value = daysOffsetISO(14);
        openModal('item-modal', 'itm-title');
      }
      document.getElementById('item-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('itm-error');
        const r = getRequest(document.getElementById('itm-req-id').value);
        const name = document.getElementById('itm-name').value.trim();
        const category = document.getElementById('itm-cat').value.trim();
        const unit = document.getElementById('itm-unit').value.trim();
        const qty = Number(document.getElementById('itm-qty').value);
        const unitPrice = Number(document.getElementById('itm-price').value);
        const requiredBy = document.getElementById('itm-date').value;
        const use = document.getElementById('itm-use').value.trim();
        const specs = document.getElementById('itm-specs').value.trim();
        if (!r || !name || !category || !unit || !Number.isFinite(qty) || qty <= 0 || !Number.isFinite(unitPrice) || unitPrice <= 0 || !isValidISODate(requiredBy) || !use || !specs) {
          err.textContent = 'Provide valid positive quantity, unit price, date, and specifications.'; err.hidden = false; return;
        }
        r.items.push({ id: 'ITM-' + Date.now(), name, category, unit, qty, unitPrice, requiredBy, use, specs });
        logAudit('Added Request Item', r.id, 'Added ' + qty + ' ' + unit + ' of ' + name);
        showBanner('Added item to ' + r.id + ' (Estimated Total: ' + fmtINR(getRequestTotal(r)) + ').');
        closeModal('item-modal');
        refreshAll();
        if (!document.getElementById('request-workspace-modal').hidden) renderWorkspace(r.id, 'items');
      });

      function openSupplierModal(s) {
        document.getElementById('supf-error').hidden = true;
        document.getElementById('supplier-form').reset();
        if (s) {
          document.getElementById('supm-title').textContent = 'Edit Supplier (' + s.id + ')';
          document.getElementById('supf-id').value = s.id;
          document.getElementById('supf-name').value = s.name;
          document.getElementById('supf-cat').value = s.category;
          document.getElementById('supf-status').value = s.status;
          document.getElementById('supf-rep').value = s.rep;
          document.getElementById('supf-email').value = s.email;
          document.getElementById('supf-phone').value = s.phone;
          document.getElementById('supf-tax').value = s.taxRef;
          document.getElementById('supf-contract').value = s.contract;
          document.getElementById('supf-rating').value = s.rating;
          document.getElementById('supf-addr').value = s.address;
          document.getElementById('supf-offer').value = s.offer;
        } else {
          document.getElementById('supm-title').textContent = 'Add Supplier';
          document.getElementById('supf-id').value = '';
        }
        openModal('supplier-modal', 'supm-title');
      }
      document.getElementById('open-add-supplier-btn').addEventListener('click', () => openSupplierModal(null));
      document.getElementById('open-add-supplier-btn-2').addEventListener('click', () => openSupplierModal(null));
      document.getElementById('supplier-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('supf-error');
        const id = document.getElementById('supf-id').value;
        const name = document.getElementById('supf-name').value.trim();
        const rating = Number(document.getElementById('supf-rating').value);
        if (!name || !Number.isFinite(rating) || rating < 1 || rating > 5) {
          err.textContent = 'Provide valid supplier name and rating 1–5.'; err.hidden = false; return;
        }
        const data = {
          name, category: document.getElementById('supf-cat').value, status: document.getElementById('supf-status').value,
          rep: document.getElementById('supf-rep').value.trim(), email: document.getElementById('supf-email').value.trim(),
          phone: document.getElementById('supf-phone').value.trim(), taxRef: document.getElementById('supf-tax').value.trim(),
          contract: document.getElementById('supf-contract').value.trim(), rating,
          address: document.getElementById('supf-addr').value.trim(), offer: document.getElementById('supf-offer').value.trim()
        };
        if (id) {
          const ex = getSupplier(id);
          Object.assign(ex, data);
          ex.history.unshift(TODAY_ISO + ': Profile updated by ' + currentUser);
          logAudit('Updated Supplier', id, 'Updated supplier profile ' + name);
          showBanner('Updated supplier ' + id + '.');
        } else {
          const ns = Object.assign({ id: 'SUP-0' + (nextSupSeq++), history: [TODAY_ISO + ': Added by ' + currentUser + ' (Demo Sample)'] }, data);
          SUPPLIERS.unshift(ns);
          logAudit('Added Supplier', ns.id, 'Added supplier ' + name);
          showBanner('Added supplier ' + ns.id + '.');
        }
        closeModal('supplier-modal');
        refreshAll();
      });

      function openSupplierProfile(id) {
        const s = getSupplier(id);
        if (!s) return;
        const body = document.getElementById('supp-body');
        clearEl(body);
        body.appendChild(el('div', 'font-label text-label-lg text-light-primary', s.name + ' (' + s.id + ')'));
        body.appendChild(el('div', '', 'Category: ' + s.category + ' · Status: ' + s.status + ' · Tax Ref: ' + (s.taxRef || 'N/A')));
        body.appendChild(el('div', '', 'Contact: ' + s.rep + ' · ' + s.email + ' · ' + s.phone));
        body.appendChild(el('div', '', 'Address: ' + s.address));
        body.appendChild(el('div', '', 'Offerings: ' + s.offer));
        body.appendChild(el('div', 'text-label-sm text-light-on-surface-variant', 'Demo Sample Profile — not externally verified.'));
        s.history.forEach(h => body.appendChild(el('div', 'p-2 rounded bg-light-surface-container-low text-label-sm', h)));
        openModal('supplier-profile-modal', 'supp-title');
      }

      document.getElementById('open-record-quote-btn').addEventListener('click', () => {
        document.getElementById('qf-error').hidden = true;
        document.getElementById('quotation-form').reset();
        const rSel = document.getElementById('qf-req'); clearEl(rSel);
        REQUESTS.forEach(r => rSel.appendChild(el('option', '', r.id + ' — ' + r.title)).value = r.id);
        const sSel = document.getElementById('qf-sup'); clearEl(sSel);
        SUPPLIERS.filter(s => s.status === 'Active').forEach(s => sSel.appendChild(el('option', '', s.id + ' — ' + s.name)).value = s.id);
        document.getElementById('qf-date').value = TODAY_ISO;
        document.getElementById('qf-valid').value = daysOffsetISO(15);
        openModal('quotation-modal', 'qm-title');
      });
      document.getElementById('quotation-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('qf-error');
        const requestId = document.getElementById('qf-req').value;
        const supplierId = document.getElementById('qf-sup').value;
        const subtotal = Number(document.getElementById('qf-sub').value);
        const tax = Number(document.getElementById('qf-tax').value);
        const deliveryDays = Number(document.getElementById('qf-days').value);
        const date = document.getElementById('qf-date').value;
        const validUntil = document.getElementById('qf-valid').value;
        if (!getRequest(requestId) || !getSupplier(supplierId) || !Number.isFinite(subtotal) || subtotal <= 0 || !Number.isFinite(tax) || tax < 0 || !Number.isFinite(deliveryDays) || deliveryDays <= 0 || !isValidISODate(date) || !isValidISODate(validUntil) || validUntil < date) {
          err.textContent = 'Provide valid request, supplier, positive amounts, and Validity >= Quotation Date.'; err.hidden = false; return;
        }
        const nq = {
          id: 'QT-0' + (nextQuoteSeq++), requestId, supplierId,
          ref: document.getElementById('qf-ref').value.trim(), docRef: document.getElementById('qf-doc').value.trim(),
          date, validUntil, subtotal, tax, deliveryDays,
          terms: document.getElementById('qf-terms').value.trim(), warranty: document.getElementById('qf-warranty').value.trim(),
          selected: false
        };
        QUOTATIONS.unshift(nq);
        logAudit('Recorded Quotation', nq.id, 'Recorded quotation ' + nq.ref + ' for ' + requestId);
        showBanner('Recorded quotation ' + nq.ref + '.');
        closeModal('quotation-modal');
        refreshAll();
      });

      document.getElementById('open-compare-quotes-btn').addEventListener('click', () => {
        const reqId = document.getElementById('quote-req-select').value || REQUESTS[0].id;
        const body = document.getElementById('cq-body');
        clearEl(body);
        body.appendChild(buildQuoteComparisonTable(reqId));
        openModal('compare-quotations-modal', 'cq-title');
      });

      document.getElementById('open-select-supplier-btn').addEventListener('click', () => {
        document.getElementById('sdf-error').hidden = true;
        document.getElementById('selection-decision-form').reset();
        const qSel = document.getElementById('sdf-quote'); clearEl(qSel);
        QUOTATIONS.forEach(q => qSel.appendChild(el('option', '', q.ref + ' (' + q.requestId + ' · ' + fmtINR(q.subtotal + q.tax) + ' · Valid ' + q.validUntil + ')')).value = q.id);
        openModal('selection-decision-modal', 'sd-title');
      });
      document.getElementById('selection-decision-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('sdf-error');
        if (!['Executive Director', 'Financial Reviewer'].includes(currentRole)) {
          err.textContent = 'Only Executive Director or Financial Reviewer can record a supplier selection decision.'; err.hidden = false; return;
        }
        const q = QUOTATIONS.find(x => x.id === document.getElementById('sdf-quote').value);
        const exc = document.getElementById('sdf-exception').checked;
        const rationale = document.getElementById('sdf-rationale').value.trim();
        if (!q || !rationale) { err.textContent = 'Select a quotation and provide evaluation rationale.'; err.hidden = false; return; }
        if (q.validUntil < TODAY_ISO && (!exc || currentRole !== 'Executive Director')) {
          err.textContent = 'Expired quotation cannot be selected without Executive Director authorised exception.'; err.hidden = false; return;
        }
        QUOTATIONS.filter(x => x.requestId === q.requestId).forEach(x => x.selected = false);
        q.selected = true;
        SELECTION_DECISIONS.unshift({ id: 'SEL-0' + (nextSelSeq++), requestId: q.requestId, quotationId: q.id, supplierId: q.supplierId, actor: currentUser, date: TODAY_ISO, rationale });
        logAudit('Selected Supplier', q.requestId, 'Selected ' + q.ref + ': ' + rationale);
        showBanner('Recorded supplier selection for ' + q.requestId + '.');
        closeModal('selection-decision-modal');
        refreshAll();
      });

      function openReviewRequestModal(id) {
        const r = getRequest(id);
        if (!r) return;
        document.getElementById('rrf-error').hidden = true;
        document.getElementById('review-request-form').reset();
        document.getElementById('rrf-id').value = r.id;
        document.getElementById('rrf-summary').textContent = r.id + ' · ' + r.title + ' (' + fmtINR(getRequestTotal(r)) + ') · Stage: ' + r.stage + ' · Requester: ' + r.requester;
        const stageSel = document.getElementById('rrf-stage');
        clearEl(stageSel);
        if (r.stage === 'Submitted' || r.stage === 'Department Review') {
          stageSel.appendChild(el('option', '', 'Pass Department Review → Financial Review')).value = 'Department Review';
        } else if (r.stage === 'Financial Review') {
          stageSel.appendChild(el('option', '', 'Pass Financial Review → Final Approval')).value = 'Financial Review';
        }
        stageSel.appendChild(el('option', '', 'Return to Draft for Revision')).value = 'Return';
        openModal('review-request-modal', 'rr-title');
      }
      document.getElementById('review-request-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('rrf-error');
        const r = getRequest(document.getElementById('rrf-id').value);
        const stage = document.getElementById('rrf-stage').value;
        const comments = document.getElementById('rrf-comments').value.trim();
        if (!r || !comments) { err.textContent = 'Review comments are required.'; err.hidden = false; return; }
        if (r.requester === currentUser) { err.textContent = 'Separation of duties: users cannot review their own requests.'; err.hidden = false; return; }
        if (stage === 'Department Review') {
          if (!['Submitted', 'Department Review'].includes(r.stage)) {
            err.textContent = 'Invalid stage sequence: request is at "' + r.stage + '" stage.'; err.hidden = false; return;
          }
          if (!['Department Reviewer', 'Executive Director'].includes(currentRole)) {
            err.textContent = 'Only Department Reviewer or Executive Director can pass Department Review.'; err.hidden = false; return;
          }
        } else if (stage === 'Financial Review') {
          if (r.stage !== 'Financial Review') {
            err.textContent = 'Invalid stage sequence: Department Review must be completed before Financial Review.'; err.hidden = false; return;
          }
          if (!['Financial Reviewer', 'Executive Director'].includes(currentRole)) {
            err.textContent = 'Only Financial Reviewer or Executive Director can pass Financial Review.'; err.hidden = false; return;
          }
        } else if (stage === 'Return') {
          if (!['Department Reviewer', 'Financial Reviewer', 'Executive Director'].includes(currentRole)) {
            err.textContent = 'Only a reviewer or Executive Director can return a request to Draft.'; err.hidden = false; return;
          }
        } else {
          err.textContent = 'Invalid review stage selected.'; err.hidden = false; return;
        }
        if (stage === 'Return') {
          r.status = 'Draft'; r.stage = 'Draft';
        } else {
          r.status = 'Under Review';
          r.stage = stage === 'Department Review' ? 'Financial Review' : 'Final Approval';
        }
        r.approvalHistory.push({ stage, actor: currentUser, decision: stage === 'Return' ? 'Returned' : 'Passed', time: formatStamp(), comments });
        logAudit('Reviewed Request', r.id, stage + ': ' + comments);
        showBanner('Updated review stage for ' + r.id + '.');
        closeModal('review-request-modal');
        refreshAll();
      });

      function openApproveRejectModal(id) {
        const r = getRequest(id);
        if (!r) return;
        document.getElementById('arf-error').hidden = true;
        document.getElementById('approve-reject-form').reset();
        document.getElementById('arf-id').value = r.id;
        document.getElementById('arf-summary').textContent = r.id + ' · ' + r.title + ' (' + fmtINR(getRequestTotal(r)) + ') · Stage: ' + r.stage;
        openModal('approve-reject-modal', 'ar-title');
      }
      document.getElementById('approve-reject-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('arf-error');
        const r = getRequest(document.getElementById('arf-id').value);
        const decision = document.getElementById('arf-decision').value;
        const comments = document.getElementById('arf-comments').value.trim();
        if (!r || !comments) { err.textContent = 'Comments are required.'; err.hidden = false; return; }
        if (currentRole !== 'Executive Director') { err.textContent = 'Only Executive Director can provide final approval or rejection.'; err.hidden = false; return; }
        if (r.requester === currentUser) { err.textContent = 'Separation of duties: cannot approve own request.'; err.hidden = false; return; }
        if (r.stage !== 'Final Approval') { err.textContent = 'Request must complete Department and Financial Review before Final Approval.'; err.hidden = false; return; }
        r.status = decision;
        r.approvalHistory.push({ stage: 'Final Approval', actor: currentUser, decision, time: formatStamp(), comments });
        logAudit(decision + ' Request', r.id, comments);
        showBanner(decision + ' request ' + r.id + '.');
        closeModal('approve-reject-modal');
        refreshAll();
      });

      document.getElementById('open-create-po-btn').addEventListener('click', () => {
        document.getElementById('cpof-error').hidden = true;
        document.getElementById('create-po-form').reset();
        const rSel = document.getElementById('cpof-req'); clearEl(rSel);
        const approved = REQUESTS.filter(r => r.status === 'Approved');
        if (!approved.length) rSel.appendChild(el('option', '', 'No Approved Requests Available')).value = '';
        approved.forEach(r => rSel.appendChild(el('option', '', r.id + ' — ' + r.title + ' (Max ' + fmtINR(getRequestTotal(r)) + ')')).value = r.id);
        const sSel = document.getElementById('cpof-sup'); clearEl(sSel);
        SUPPLIERS.filter(s => s.status === 'Active').forEach(s => sSel.appendChild(el('option', '', s.id + ' — ' + s.name)).value = s.id);
        document.getElementById('cpof-deliv').value = daysOffsetISO(14);
        openModal('create-po-modal', 'cpo-title');
      });
      document.getElementById('create-po-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('cpof-error');
        if (!['Executive Director', 'Financial Reviewer'].includes(currentRole)) {
          err.textContent = 'Only Executive Director or Financial Reviewer can issue purchase orders.'; err.hidden = false; return;
        }
        const reqId = document.getElementById('cpof-req').value;
        const r = getRequest(reqId);
        const supId = document.getElementById('cpof-sup').value;
        const subtotal = Number(document.getElementById('cpof-sub').value);
        const tax = Number(document.getElementById('cpof-tax').value);
        const expectedDelivery = document.getElementById('cpof-deliv').value;
        if (!r || r.status !== 'Approved' || !getSupplier(supId) || !Number.isFinite(subtotal) || subtotal <= 0 || !Number.isFinite(tax) || tax < 0 || !isValidISODate(expectedDelivery)) {
          err.textContent = 'Only Approved requests with valid supplier and positive amounts can be converted to PO.'; err.hidden = false; return;
        }
        const approvedTotal = getRequestTotal(r);
        if (subtotal > approvedTotal * 1.15) {
          err.textContent = 'Order subtotal exceeds approved request estimate (' + fmtINR(approvedTotal) + ') without documented revision.'; err.hidden = false; return;
        }
        const orderedQty = r.items.reduce((s, it) => s + it.qty, 0) || 1;
        const npo = {
          id: 'PO-2026-0' + (nextPoSeq++), requestId: reqId, supplierId: supId, orderedQty,
          subtotal, tax, total: subtotal + tax,
          address: document.getElementById('cpof-addr').value.trim(), expectedDelivery,
          terms: document.getElementById('cpof-terms').value.trim(), status: 'Issued', approver: currentUser
        };
        PURCHASE_ORDERS.unshift(npo);
        r.status = 'Converted to Purchase Order';
        logAudit('Created PO', npo.id, 'Converted ' + reqId + ' to ' + npo.id + ' (' + fmtINR(npo.total) + ')');
        showBanner('Created Purchase Order ' + npo.id + ' (Simulated — not sent to supplier).');
        closeModal('create-po-modal');
        refreshAll();
      });

      function openEditPOModal(id) {
        const po = getPO(id);
        if (!po) return;
        document.getElementById('epof-id').value = po.id;
        document.getElementById('epof-status').value = po.status === 'Partially Delivered' ? 'Issued' : po.status;
        document.getElementById('epof-deliv').value = po.expectedDelivery;
        document.getElementById('epof-terms').value = po.terms;
        openModal('edit-po-modal', 'epo-title');
      }
      document.getElementById('edit-po-form').addEventListener('submit', e => {
        e.preventDefault();
        const po = getPO(document.getElementById('epof-id').value);
        if (!po) return;
        po.status = document.getElementById('epof-status').value;
        po.expectedDelivery = document.getElementById('epof-deliv').value;
        po.terms = document.getElementById('epof-terms').value.trim();
        logAudit('Updated PO', po.id, 'Updated PO status to ' + po.status);
        showBanner('Updated ' + po.id + '.');
        closeModal('edit-po-modal');
        refreshAll();
      });

      function openPOPreviewModal(id) {
        const po = getPO(id);
        if (!po) return;
        const sup = getSupplier(po.supplierId);
        const body = document.getElementById('pop-body');
        clearEl(body);
        body.appendChild(el('div', 'p-3 rounded-lg bg-light-tertiary-container text-light-on-tertiary-container text-label-sm', 'Simulated Printable PO Preview — This order has not been transmitted to an external supplier.'));
        body.appendChild(el('div', 'font-headline text-headline-sm text-light-primary', po.id + ' · ' + (sup ? sup.name : po.supplierId)));
        body.appendChild(el('div', '', 'Linked Request: ' + po.requestId + ' · Approver: ' + po.approver));
        body.appendChild(el('div', '', 'Ordered Qty: ' + po.orderedQty + ' · Subtotal: ' + fmtINR(po.subtotal) + ' · Tax: ' + fmtINR(po.tax) + ' · Total: ' + fmtINR(po.total)));
        body.appendChild(el('div', '', 'Delivery Address: ' + po.address + ' · Expected: ' + po.expectedDelivery));
        body.appendChild(el('div', '', 'Payment Terms: ' + po.terms + ' · Status: ' + po.status));
        openModal('po-preview-modal', 'pop-title');
      }

      document.getElementById('open-record-delivery-btn').addEventListener('click', () => {
        document.getElementById('rdf-error').hidden = true;
        document.getElementById('record-delivery-form').reset();
        const sel = document.getElementById('rdf-po'); clearEl(sel);
        PURCHASE_ORDERS.filter(p => !['Delivered', 'Closed', 'Cancelled'].includes(p.status)).forEach(p => {
          const rem = p.orderedQty - getPOReceivedQty(p.id);
          sel.appendChild(el('option', '', p.id + ' (Remaining: ' + rem + ' of ' + p.orderedQty + ')')).value = p.id;
        });
        document.getElementById('rdf-date').value = TODAY_ISO;
        openModal('record-delivery-modal', 'rd-title');
      });
      document.getElementById('record-delivery-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('rdf-error');
        const po = getPO(document.getElementById('rdf-po').value);
        const qty = Number(document.getElementById('rdf-qty').value);
        const damaged = Number(document.getElementById('rdf-damaged').value);
        const actualDate = document.getElementById('rdf-date').value;
        if (!po || !Number.isFinite(qty) || qty <= 0 || !Number.isFinite(damaged) || damaged < 0 || !isValidISODate(actualDate)) {
          err.textContent = 'Provide valid PO, positive received quantity, and date.'; err.hidden = false; return;
        }
        if (!['Issued', 'Supplier Acknowledged', 'Partially Delivered'].includes(po.status)) {
          err.textContent = 'Deliveries can only be recorded for Issued, Acknowledged, or Partially Delivered purchase orders.'; err.hidden = false; return;
        }
        if (damaged > qty) {
          err.textContent = 'Damaged or missing quantity cannot exceed received quantity.'; err.hidden = false; return;
        }
        const already = getPOReceivedQty(po.id);
        if (already + qty > po.orderedQty) {
          err.textContent = 'Received quantity exceeds ordered quantity (' + (po.orderedQty - already) + ' remaining). Log a discrepancy instead.'; err.hidden = false; return;
        }
        const nd = {
          id: 'DEL-0' + (nextDelSeq++), poId: po.id, expectedDate: po.expectedDelivery, actualDate,
          ref: document.getElementById('rdf-ref').value.trim(), receivedQty: qty, damagedQty: damaged,
          condition: document.getElementById('rdf-cond').value, receivedBy: currentUser,
          notes: document.getElementById('rdf-notes').value.trim(), evidenceRef: document.getElementById('rdf-ev').value.trim(),
          confirmed: false
        };
        DELIVERIES.unshift(nd);
        const newTotal = already + qty;
        po.status = newTotal >= po.orderedQty ? 'Delivered' : 'Partially Delivered';
        logAudit('Recorded Delivery', nd.id, 'Logged ' + qty + ' units for ' + po.id + ' (' + po.status + ').');
        showBanner('Recorded delivery ' + nd.id + '. PO status: ' + po.status + '.');
        closeModal('record-delivery-modal');
        refreshAll();
      });

      function openConfirmReceiptModal(id) {
        const d = DELIVERIES.find(x => x.id === id);
        if (!d) return;
        document.getElementById('grf-error').hidden = true;
        document.getElementById('confirm-receipt-form').reset();
        document.getElementById('grf-id').value = d.id;
        document.getElementById('grf-summary').textContent = d.id + ' (' + d.poId + ') · Qty: ' + d.receivedQty + ' · Ref: ' + d.ref;
        openModal('confirm-receipt-modal', 'gr-title');
      }
      document.getElementById('confirm-receipt-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('grf-error');
        if (!['Executive Director', 'Department Reviewer', 'Financial Reviewer'].includes(currentRole)) {
          err.textContent = 'Only Executive Director, Department Reviewer, or Financial Reviewer can confirm goods receipt.'; err.hidden = false; return;
        }
        const d = DELIVERIES.find(x => x.id === document.getElementById('grf-id').value);
        if (!d) { err.textContent = 'Delivery record not found.'; err.hidden = false; return; }
        if (d.confirmed) { err.textContent = 'Goods receipt for ' + d.id + ' has already been confirmed.'; err.hidden = false; return; }
        d.confirmed = true;
        d.notes += ' | Confirmed: ' + document.getElementById('grf-note').value.trim();
        logAudit('Confirmed Goods Receipt', d.id, 'Confirmed procurement receipt for ' + d.poId);
        showBanner('Confirmed goods receipt ' + d.id + '.');
        closeModal('confirm-receipt-modal');
        refreshAll();
      });

      document.getElementById('open-discrepancy-btn').addEventListener('click', () => {
        document.getElementById('ddf-error').hidden = true;
        document.getElementById('discrepancy-form').reset();
        const sel = document.getElementById('ddf-po'); clearEl(sel);
        PURCHASE_ORDERS.forEach(p => sel.appendChild(el('option', '', p.id + ' — ' + (getSupplier(p.supplierId)?.name || p.supplierId))).value = p.id);
        openModal('discrepancy-modal', 'dd-title');
      });
      document.getElementById('discrepancy-form').addEventListener('submit', e => {
        e.preventDefault();
        const po = getPO(document.getElementById('ddf-po').value);
        const detail = document.getElementById('ddf-detail').value.trim();
        if (!po || !detail) return;
        const nd = { id: 'DSC-0' + (nextDscSeq++), poId: po.id, supplierId: po.supplierId, type: document.getElementById('ddf-type').value, detail, date: TODAY_ISO, status: 'Open' };
        DISCREPANCIES.unshift(nd);
        logAudit('Reported Discrepancy', nd.id, po.id + ' (' + nd.type + '): ' + detail);
        showBanner('Logged delivery discrepancy ' + nd.id + '.');
        closeModal('discrepancy-modal');
        refreshAll();
      });

      document.getElementById('open-record-invoice-btn').addEventListener('click', () => {
        document.getElementById('invf-error').hidden = true;
        document.getElementById('invoice-form').reset();
        const sel = document.getElementById('invf-po'); clearEl(sel);
        PURCHASE_ORDERS.filter(p => p.status !== 'Cancelled').forEach(p => sel.appendChild(el('option', '', p.id + ' — ' + fmtINR(p.total))).value = p.id);
        document.getElementById('invf-date').value = TODAY_ISO;
        openModal('invoice-modal', 'invm-title');
      });
      document.getElementById('invoice-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('invf-error');
        const po = getPO(document.getElementById('invf-po').value);
        const ref = document.getElementById('invf-ref').value.trim();
        const date = document.getElementById('invf-date').value;
        const amount = Number(document.getElementById('invf-amt').value);
        const tax = Number(document.getElementById('invf-tax').value);
        if (!po || !ref || !isValidISODate(date) || !Number.isFinite(amount) || amount <= 0 || !Number.isFinite(tax) || tax < 0) {
          err.textContent = 'Provide valid PO, invoice reference, date, and positive amount.'; err.hidden = false; return;
        }
        if (INVOICES.some(i => i.id.toLowerCase() === ref.toLowerCase())) {
          err.textContent = 'Duplicate invoice reference "' + ref + '" already exists. Duplicate invoices cannot be recorded.'; err.hidden = false; return;
        }
        const recQty = getPOReceivedQty(po.id);
        const amtDiff = amount !== po.total;
        const taxDiff = tax !== po.tax;
        const pendingDeliv = recQty < po.orderedQty;
        const mismatch = amtDiff || taxDiff || pendingDeliv;
        let reconText = 'Matched - Ready for Finance';
        if (amtDiff && taxDiff) reconText = 'Amount & Tax Difference';
        else if (amtDiff) reconText = 'Price Difference';
        else if (taxDiff) reconText = 'Tax Difference (PO ' + fmtINR(po.tax) + ' vs Inv ' + fmtINR(tax) + ')';
        else if (pendingDeliv) reconText = 'Pending Full Delivery';
        const inv = {
          id: ref, supplierId: po.supplierId, poId: po.id, date, amount, tax,
          status: mismatch ? 'Discrepancy Flagged' : 'Verified - Ready for Finance',
          reconciliation: reconText,
          notes: 'Recorded in Procurement.'
        };
        INVOICES.unshift(inv);
        logAudit('Recorded Invoice', inv.id, 'Linked to ' + po.id + ' (' + inv.reconciliation + ').');
        showBanner('Recorded invoice ' + inv.id + ' (' + inv.status + ').');
        closeModal('invoice-modal');
        refreshAll();
      });

      function openReconcileModal(id) {
        const inv = INVOICES.find(x => x.id === id);
        if (!inv) return;
        document.getElementById('recf-id').value = inv.id;
        document.getElementById('recf-summary').textContent = inv.id + ' · ' + inv.poId + ' · ' + fmtINR(inv.amount) + ' (' + inv.reconciliation + ')';
        openModal('reconcile-invoice-modal', 'rec-title');
      }
      document.getElementById('reconcile-invoice-form').addEventListener('submit', e => {
        e.preventDefault();
        const inv = INVOICES.find(x => x.id === document.getElementById('recf-id').value);
        if (!inv) return;
        const outcome = document.getElementById('recf-status').value;
        inv.reconciliation = outcome;
        inv.status = outcome === 'Matched - Ready for Finance' ? 'Verified - Ready for Finance' : 'Discrepancy Flagged';
        inv.notes = document.getElementById('recf-notes').value.trim();
        logAudit('Reconciled Invoice', inv.id, outcome + ': ' + inv.notes);
        showBanner('Updated reconciliation for ' + inv.id + '.');
        closeModal('reconcile-invoice-modal');
        refreshAll();
      });

      document.getElementById('open-schedule-sup-review-btn').addEventListener('click', () => {
        document.getElementById('srvf-error').hidden = true;
        document.getElementById('supplier-review-form').reset();
        const sel = document.getElementById('srvf-sup'); clearEl(sel);
        SUPPLIERS.forEach(s => sel.appendChild(el('option', '', s.id + ' — ' + s.name)).value = s.id);
        document.getElementById('srvf-date').value = daysOffsetISO(10);
        openModal('supplier-review-modal', 'srvm-title');
      });
      document.getElementById('supplier-review-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('srvf-error');
        if (!['Executive Director', 'Financial Reviewer', 'Department Reviewer'].includes(currentRole)) {
          err.textContent = 'Only Executive Director, Financial Reviewer, or Department Reviewer can schedule supplier reviews.'; err.hidden = false; return;
        }
        const supId = document.getElementById('srvf-sup').value;
        const date = document.getElementById('srvf-date').value;
        const focus = document.getElementById('srvf-focus').value.trim();
        if (!getSupplier(supId) || !isValidISODate(date) || date < TODAY_ISO || !focus) {
          err.textContent = 'Select supplier, future/today date, and review focus.'; err.hidden = false; return;
        }
        SUPPLIER_REVIEWS.unshift({ id: 'SRV-0' + (nextSrvSeq++), supplierId: supId, date, focus });
        logAudit('Scheduled Supplier Review', supId, 'Scheduled review on ' + date + ': ' + focus);
        showBanner('Scheduled supplier review for ' + supId + '.');
        closeModal('supplier-review-modal');
        refreshAll();
      });

      function buildReportCSV() {
        const esc = v => '"' + String(v ?? '').replace(/"/g, '""') + '"';
        const header = ['Request ID', 'Title', 'Department', 'Project', 'Requester', 'Status', 'Estimated INR', 'Required By'];
        const rows = REQUESTS.map(r => [r.id, r.title, r.dept, getProject(r.projectId)?.name || r.projectId, r.requester, r.status, getRequestTotal(r), r.requiredBy]);
        return [header, ...rows].map(row => row.map(esc).join(',')).join('\n');
      }
      function openReportPreview() {
        const body = document.getElementById('repm-body');
        clearEl(body);
        document.getElementById('repm-csv-wrap').hidden = true;
        body.appendChild(el('div', 'p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant', 'Summary: ' + REQUESTS.length + ' Requests · ' + PURCHASE_ORDERS.length + ' Purchase Orders · ' + DELIVERIES.length + ' Deliveries · ' + INVOICES.length + ' Invoices (Demo Data).'));
        REQUESTS.forEach(r => body.appendChild(el('div', 'text-body-sm', r.id + ' · ' + r.title + ' [' + r.status + '] — ' + fmtINR(getRequestTotal(r)))));
        openModal('report-preview-modal', 'repm-title');
      }
      document.getElementById('open-report-preview-btn').addEventListener('click', openReportPreview);
      document.getElementById('open-report-preview-btn-2').addEventListener('click', openReportPreview);
      document.getElementById('sim-export-csv-btn').addEventListener('click', () => {
        const csv = buildReportCSV();
        document.getElementById('repm-csv-text').value = csv;
        document.getElementById('repm-csv-wrap').hidden = false;
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          navigator.clipboard.writeText(csv).catch(() => {});
        }
        showBanner('Generated RFC-4180 CSV output (' + REQUESTS.length + ' rows) in Report Preview.');
      });

      function openHistoryModal() {
        const body = document.getElementById('hm-body');
        clearEl(body);
        AUDIT_LOG.forEach(a => body.appendChild(el('div', 'p-2.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant', a.time + ' · ' + a.actor + ' · ' + a.action + ' (' + a.record + ') — ' + a.detail)));
        openModal('history-modal', 'hm-title');
      }
      document.getElementById('open-history-modal-btn').addEventListener('click', openHistoryModal);
      document.getElementById('open-history-modal-btn-2').addEventListener('click', openHistoryModal);

      document.getElementById('cfm-ok').addEventListener('click', () => {
        const fn = pendingConfirmFn; pendingConfirmFn = null;
        closeModal('confirm-modal');
        if (fn) fn();
      });

      // --- Header, Sidebar, Filters & Role Switcher ---
      document.getElementById('dismiss-banner-btn').addEventListener('click', () => document.getElementById('status-banner').hidden = true);
      document.getElementById('mark-all-read-btn').addEventListener('click', () => { NOTIFICATIONS.forEach(n => n.read = true); renderNotificationsAndAudit(); });

      document.getElementById('demo-role-select').addEventListener('change', e => {
        currentRole = e.target.value;
        const names = { 'Executive Director': 'Ananya Sharma', 'Financial Reviewer': 'Vikram Kulkarni', 'Department Reviewer': 'Rohan Mehta', 'Programme Coordinator': 'Meera Nair' };
        currentUser = names[currentRole] || 'Ananya Sharma';
        const initials = currentUser.split(' ').map(w => w[0]).join('').slice(0, 2);
        document.getElementById('sidebar-role-label').textContent = currentRole + ' · Demo';
        document.getElementById('sidebar-user-name').textContent = currentUser;
        document.getElementById('header-user-name').textContent = currentUser;
        document.getElementById('sidebar-avatar').textContent = initials;
        document.getElementById('header-avatar').textContent = initials;
        document.getElementById('hero-role-pill').textContent = 'Role: ' + currentRole;
        showBanner('Switched simulated role to ' + currentUser + ' (' + currentRole + ').');
      });

      ['req-search', 'header-search-input', 'req-filter-status', 'req-filter-priority', 'req-filter-dept', 'req-filter-from', 'req-sort'].forEach(id => {
        document.getElementById(id).addEventListener('input', () => { state.reqPage = 1; renderRequests(); });
        document.getElementById(id).addEventListener('change', () => { state.reqPage = 1; renderRequests(); });
      });
      document.getElementById('req-reset-filters').addEventListener('click', () => {
        document.getElementById('req-search').value = '';
        document.getElementById('header-search-input').value = '';
        document.getElementById('req-filter-status').value = 'ALL';
        document.getElementById('req-filter-priority').value = 'ALL';
        document.getElementById('req-filter-dept').value = 'ALL';
        document.getElementById('req-filter-from').value = '';
        state.reqPage = 1;
        renderRequests();
      });
      document.getElementById('req-prev-page').addEventListener('click', () => { if (state.reqPage > 1) { state.reqPage--; renderRequests(); } });
      document.getElementById('req-next-page').addEventListener('click', () => { state.reqPage++; renderRequests(); });

      ['sup-search', 'sup-filter-category', 'sup-filter-status'].forEach(id => {
        document.getElementById(id).addEventListener('input', renderSuppliers);
        document.getElementById(id).addEventListener('change', renderSuppliers);
      });
      document.getElementById('quote-req-select').addEventListener('change', renderQuotations);
      ['rep-filter-dept', 'rep-filter-status'].forEach(id => document.getElementById(id).addEventListener('change', renderReports));

      ['month', 'week', 'agenda'].forEach(v => {
        document.getElementById('cal-view-' + v).addEventListener('click', () => {
          state.calView = v;
          ['month', 'week', 'agenda'].forEach(k => {
            document.getElementById('cal-view-' + k).className = k === v ? 'px-3 py-1 rounded-full font-label text-label-sm bg-light-primary text-light-on-primary' : 'px-3 py-1 rounded-full font-label text-label-sm text-light-on-surface-variant';
          });
          renderCalendar();
        });
      });
      document.getElementById('cal-prev-btn').addEventListener('click', () => { state.calDate.setMonth(state.calDate.getMonth() - 1); renderCalendar(); });
      document.getElementById('cal-next-btn').addEventListener('click', () => { state.calDate.setMonth(state.calDate.getMonth() + 1); renderCalendar(); });

      // Sidebar & Dropdown Toggles
      const sidebar = document.getElementById('admin-sidebar');
      const backdrop = document.getElementById('sidebar-backdrop');
      document.getElementById('open-sidebar-btn').addEventListener('click', () => { sidebar.classList.remove('-translate-x-full'); backdrop.hidden = false; });
      document.getElementById('close-sidebar-btn').addEventListener('click', () => { sidebar.classList.add('-translate-x-full'); backdrop.hidden = true; });
      backdrop.addEventListener('click', () => { sidebar.classList.add('-translate-x-full'); backdrop.hidden = true; });
      document.getElementById('collapse-sidebar-btn').addEventListener('click', () => { sidebar.classList.toggle('lg:hidden'); });

      document.getElementById('notif-menu-btn').addEventListener('click', () => {
        const d = document.getElementById('notif-dropdown');
        d.hidden = !d.hidden;
        document.getElementById('account-dropdown').hidden = true;
      });
      document.getElementById('account-menu-btn').addEventListener('click', () => {
        const d = document.getElementById('account-dropdown');
        d.hidden = !d.hidden;
        document.getElementById('notif-dropdown').hidden = true;
      });

      function refreshAll() {
        populateSelects();
        renderOverview();
        renderRequests();
        renderSuppliers();
        renderQuotations();
        renderApprovals();
        renderPOs();
        renderDeliveries();
        renderInvoices();
        renderSupplierPerformance();
        renderCalendar();
        renderReports();
        renderNotificationsAndAudit();
      }
      refreshAll();
    })();
  