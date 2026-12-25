   (function () {
      'use strict';

      const now = new Date();
      const CURRENT_YEAR = now.getFullYear();
      document.getElementById('footer-year').textContent = String(CURRENT_YEAR);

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

      let nextBenSeq = 109;
      let nextHhSeq = 205;
      let nextAsmSeq = 305;
      let nextAsstSeq = 406;
      let nextFuSeq = 505;

      // --- Fictional Sample Datasets ---
      const HOUSEHOLDS = [
        { id: 'HH-201', representative: 'Savitri Pawar', location: 'Khed Shivapur, Pune', needs: 'Food & Nutrition, Educational Support', status: 'Active' },
        { id: 'HH-202', representative: 'Ramesh Jadhav', location: 'Wai Cluster, Satara', needs: 'Healthcare Assistance, Livelihood Support', status: 'Active' },
        { id: 'HH-203', representative: 'Lakshmi More', location: 'Shivajinagar, Pune', needs: 'Educational Support', status: 'Monitoring' },
        { id: 'HH-204', representative: 'Ganesh Bhosale', location: 'Nashik Road, Nashik', needs: 'Emergency Relief, Food & Nutrition', status: 'Active' }
      ];

      const BENEFICIARIES = [
        { id: 'BEN-101', name: 'Savitri Pawar', protectedId: 'Protected Case #101', age: 34, gender: 'Female', contact: '+91-98***412', preferredComm: 'In-person Field Visit', householdId: 'HH-201', locality: 'Khed Shivapur', district: 'Pune', state: 'Maharashtra', address: 'Ward 4, Near Anganwadi Centre', need: 'Food & Nutrition', addNeeds: 'Maternal nutrition', livelihood: 'Seasonal farm labour', education: 'Primary', accessibility: 'None', regDate: daysOffsetISO(-42), caseworker: 'Ananya Deshmukh', verification: 'Verified (Internal)', status: 'Active', consentStatus: 'Informed Consent Recorded', consentDate: daysOffsetISO(-42), notes: 'Enrolled in monthly nutrition ration programme.' },
        { id: 'BEN-102', name: 'Aarti Pawar', protectedId: 'Protected Case #102', age: 12, gender: 'Female', contact: 'Via HH-201 Rep', preferredComm: 'Household Representative', householdId: 'HH-201', locality: 'Khed Shivapur', district: 'Pune', state: 'Maharashtra', address: 'Ward 4, Near Anganwadi Centre', need: 'Educational Support', addNeeds: 'Bilingual STEM workbook', livelihood: 'Student', education: 'Grade 7', accessibility: 'None', regDate: daysOffsetISO(-40), caseworker: 'Meera Nair', verification: 'Verified (Internal)', status: 'Active', consentStatus: 'Guardian Consent Recorded', consentDate: daysOffsetISO(-40), notes: 'Attending evening study centre.' },
        { id: 'BEN-103', name: 'Ramesh Jadhav', protectedId: 'Protected Case #103', age: 58, gender: 'Male', contact: '+91-97***809', preferredComm: 'Phone Call', householdId: 'HH-202', locality: 'Wai Cluster', district: 'Satara', state: 'Maharashtra', address: 'Panchayat Lane 2', need: 'Healthcare Assistance', addNeeds: 'Hypertension follow-up', livelihood: 'Smallholder artisan', education: 'Secondary', accessibility: 'Mobility support', regDate: daysOffsetISO(-28), caseworker: 'Ananya Deshmukh', verification: 'Verified (Internal)', status: 'Active', consentStatus: 'Informed Consent Recorded', consentDate: daysOffsetISO(-28), notes: 'Referred to mobile health screening camp.' },
        { id: 'BEN-104', name: 'Kavita Jadhav', protectedId: 'Protected Case #104', age: 29, gender: 'Female', contact: '+91-99***225', preferredComm: 'SMS / Community Notice', householdId: 'HH-202', locality: 'Wai Cluster', district: 'Satara', state: 'Maharashtra', address: 'Panchayat Lane 2', need: 'Livelihood Support', addNeeds: 'Tailoring machine training', livelihood: 'Self-employed aspirant', education: 'High School', accessibility: 'None', regDate: daysOffsetISO(-21), caseworker: 'Vikram Kulkarni', verification: 'Pending Review', status: 'Active', consentStatus: 'Informed Consent Recorded', consentDate: daysOffsetISO(-21), notes: 'Awaiting skill batch slot.' },
        { id: 'BEN-105', name: 'Lakshmi More', protectedId: 'Protected Case #105', age: 41, gender: 'Female', contact: '+91-96***771', preferredComm: 'Phone Call', householdId: 'HH-203', locality: 'Shivajinagar', district: 'Pune', state: 'Maharashtra', address: 'Basti Sector B', need: 'Educational Support', addNeeds: 'Digital literacy tablet loan', livelihood: 'Domestic worker', education: 'Primary', accessibility: 'None', regDate: daysOffsetISO(-18), caseworker: 'Meera Nair', verification: 'Verified (Internal)', status: 'Active', consentStatus: 'Informed Consent Recorded', consentDate: daysOffsetISO(-18), notes: 'Son enrolled in STEM bridge workshop.' },
        { id: 'BEN-106', name: 'Ganesh Bhosale', protectedId: 'Protected Case #106', age: 47, gender: 'Male', contact: '+91-95***604', preferredComm: 'In-person Field Visit', householdId: 'HH-204', locality: 'Nashik Road', district: 'Nashik', state: 'Maharashtra', address: 'Camp Colony, Block C', need: 'Emergency Relief', addNeeds: 'Dry grain & tarpaulin', livelihood: 'Daily wage worker', education: 'Primary', accessibility: 'None', regDate: daysOffsetISO(-6), caseworker: 'Priya Sharma', verification: 'Pending Review', status: 'Active', consentStatus: 'Pending Written Consent', consentDate: daysOffsetISO(-6), notes: 'Displaced due to seasonal flooding.' },
        { id: 'BEN-107', name: 'Sunita Shinde', protectedId: 'Protected Case #107', age: 63, gender: 'Female', contact: 'No phone', preferredComm: 'In-person Field Visit', householdId: '', locality: 'Aundh', district: 'Pune', state: 'Maharashtra', address: 'Riverbank Settlement', need: 'Healthcare Assistance', addNeeds: 'Cataract check-up', livelihood: 'Retired', education: 'None', accessibility: 'Low vision', regDate: daysOffsetISO(-75), caseworker: 'Ananya Deshmukh', verification: 'Verified (Internal)', status: 'Graduated', consentStatus: 'Informed Consent Recorded', consentDate: daysOffsetISO(-75), notes: 'Completed medical camp referral.' },
        { id: 'BEN-108', name: 'Manoj Kale', protectedId: 'Protected Case #108', age: 31, gender: 'Male', contact: '+91-94***518', preferredComm: 'Phone Call', householdId: 'HH-204', locality: 'Nashik Road', district: 'Nashik', state: 'Maharashtra', address: 'Camp Colony, Block C', need: 'Financial Assistance', addNeeds: 'Micro-grant guidance', livelihood: 'Vendor', education: 'Secondary', accessibility: 'None', regDate: daysOffsetISO(-12), caseworker: 'Vikram Kulkarni', verification: 'Unverified (Demo)', status: 'Inactive', consentStatus: 'Informed Consent Recorded', consentDate: daysOffsetISO(-12), notes: 'Temporarily relocated for work.' }
      ];

      const ASSESSMENTS = [
        { id: 'ASM-301', targetId: 'BEN-101', targetLabel: 'BEN-101 · HH-201', date: daysOffsetISO(-38), caseworker: 'Ananya Deshmukh', primaryNeeds: 'Maternal nutrition & grain pack', priority: 'High', status: 'Completed', recommended: 'Food & Nutrition monthly kit', nextReview: daysOffsetISO(22) },
        { id: 'ASM-302', targetId: 'BEN-103', targetLabel: 'BEN-103 · HH-202', date: daysOffsetISO(-25), caseworker: 'Ananya Deshmukh', primaryNeeds: 'Blood pressure screening & meds', priority: 'High', status: 'Completed', recommended: 'Healthcare Assistance camp voucher', nextReview: daysOffsetISO(14) },
        { id: 'ASM-303', targetId: 'BEN-104', targetLabel: 'BEN-104 · HH-202', date: daysOffsetISO(-10), caseworker: 'Vikram Kulkarni', primaryNeeds: 'Tailoring livelihood toolkit', priority: 'Medium', status: 'In Progress', recommended: 'Livelihood Support starter kit', nextReview: daysOffsetISO(10) },
        { id: 'ASM-304', targetId: 'BEN-106', targetLabel: 'BEN-106 · HH-204', date: daysOffsetISO(-4), caseworker: 'Priya Sharma', primaryNeeds: 'Urgent shelter & dry rations', priority: 'Critical', status: 'Pending', recommended: 'Emergency Relief family pack', nextReview: daysOffsetISO(3) }
      ];

      const ASSISTANCE_RECORDS = [
        { id: 'AST-401', targetId: 'BEN-101', targetLabel: 'BEN-101 (HH-201)', category: 'Food & Nutrition', project: 'Rural Maternal Health Drive', desc: 'Monthly dry grain & iron nutrition kit', date: daysOffsetISO(-15), qty: '2 kits', status: 'Delivered', recordedBy: 'Ananya Deshmukh' },
        { id: 'AST-402', targetId: 'BEN-102', targetLabel: 'BEN-102 (HH-201)', category: 'Educational Support', project: 'Digital Learning Centres', desc: 'Bilingual STEM workbook & study lamp', date: daysOffsetISO(-12), qty: '1 set', status: 'Delivered', recordedBy: 'Meera Nair' },
        { id: 'AST-403', targetId: 'BEN-103', targetLabel: 'BEN-103 (HH-202)', category: 'Healthcare Assistance', project: 'Rural Maternal Health Drive', desc: 'Primary health camp screening & mobility aid', date: daysOffsetISO(-5), qty: '1 aid', status: 'Dispatched', recordedBy: 'Ananya Deshmukh' },
        { id: 'AST-404', targetId: 'BEN-104', targetLabel: 'BEN-104 (HH-202)', category: 'Livelihood Support', project: 'Youth STEM & Career Bridge', desc: 'Tailoring training stipend voucher', date: TODAY_ISO, qty: '₹3,500', status: 'Approved', recordedBy: 'Vikram Kulkarni' },
        { id: 'AST-405', targetId: 'BEN-106', targetLabel: 'BEN-106 (HH-204)', category: 'Emergency Relief', project: 'Clean Water Access', desc: 'Emergency ration & water filtration pack', date: TODAY_ISO, qty: '1 family pack', status: 'Recommended', recordedBy: 'Priya Sharma' }
      ];

      const FOLLOWUPS = [
        { id: 'FU-501', beneficiaryId: 'BEN-101', caseworker: 'Ananya Deshmukh', date: TODAY_ISO, purpose: 'Nutrition adherence & weight check', priority: 'High', status: 'Due', notes: 'Visit Ward 4 Anganwadi at 10:30.' },
        { id: 'FU-502', beneficiaryId: 'BEN-106', caseworker: 'Priya Sharma', date: daysOffsetISO(1), purpose: 'Verify shelter stability & relief need', priority: 'Critical', status: 'Upcoming', notes: 'Coordinate with Nashik depot.' },
        { id: 'FU-503', beneficiaryId: 'BEN-103', caseworker: 'Ananya Deshmukh', date: daysOffsetISO(-3), purpose: 'Post-camp blood pressure review', priority: 'High', status: 'Missed', notes: 'Reschedule phone check-in.' },
        { id: 'FU-504', beneficiaryId: 'BEN-102', caseworker: 'Meera Nair', date: daysOffsetISO(-10), purpose: 'School attendance & kit feedback', priority: 'Medium', status: 'Completed', notes: 'Attending 95% of evening classes.' }
      ];

      const ACCESS_LOG = [
        { time: formatStamp(), actor: 'Rohan Mehta (Admin)', target: 'Directory Overview', action: 'Loaded masked beneficiary directory (Demo).' }
      ];

      const ACTIVITIES = [
        { time: formatStamp(), text: 'Loaded Beneficiary & Community Management workspace (Demo Preview).' },
        { time: daysOffsetISO(-4) + ' 15:20', text: 'Needs assessment ASM-304 logged for BEN-106 (Critical priority).' },
        { time: daysOffsetISO(-6) + ' 11:10', text: 'Beneficiary BEN-106 registered under household HH-204.' },
        { time: daysOffsetISO(-12) + ' 16:40', text: 'Assistance AST-402 confirmed Delivered to BEN-102 (HH-201).' }
      ];

      const state = {
        search: '',
        needFilter: 'all',
        verifFilter: 'all',
        statusFilter: 'all',
        sortBy: 'date-desc',
        pageSize: 5,
        page: 1,
        revealNames: false,
        asstStatusFilter: 'all'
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
        ACTIVITIES.unshift({ time: formatStamp(), text: text });
        renderActivity();
      }
      function logAccess(target, action) {
        ACCESS_LOG.unshift({ time: formatStamp(), actor: 'Rohan Mehta (Admin)', target: target, action: action });
      }
      function displayBenName(b) {
        return state.revealNames ? b.name : b.protectedId;
      }

      // --- Filter & Sort Beneficiaries ---
      function getFilteredBeneficiaries() {
        const q = state.search.trim().toLowerCase();
        return BENEFICIARIES.filter(b => {
          if (state.needFilter !== 'all' && b.need !== state.needFilter) return false;
          if (state.verifFilter !== 'all' && b.verification !== state.verifFilter) return false;
          if (state.statusFilter !== 'all' && b.status !== state.statusFilter) return false;
          if (q) {
            const hay = [b.id, b.name, b.protectedId, b.householdId, b.locality, b.district].join(' ').toLowerCase();
            if (!hay.includes(q)) return false;
          }
          return true;
        }).sort((a, b) => {
          if (state.sortBy === 'date-asc') return a.regDate.localeCompare(b.regDate);
          if (state.sortBy === 'name-asc') return a.name.localeCompare(b.name);
          if (state.sortBy === 'name-desc') return b.name.localeCompare(a.name);
          return b.regDate.localeCompare(a.regDate);
        });
      }

      // --- 1. Render 6 KPI Cards (Reconciled) ---
      function renderKPIs() {
        const activeCount = BENEFICIARIES.filter(b => b.status === 'Active').length;
        const pendingAssessments = ASSESSMENTS.filter(a => a.status !== 'Completed').length;
        const deliveredAssist = ASSISTANCE_RECORDS.filter(a => a.status === 'Delivered').length;
        const dueFollowups = FOLLOWUPS.filter(f => f.status === 'Due' || f.status === 'Upcoming' || f.status === 'Missed').length;

        const kpis = [
          { label: 'Total Registered Beneficiaries', value: String(BENEFICIARIES.length), sub: 'Protected NGO records', icon: 'diversity_3' },
          { label: 'Active Beneficiaries', value: String(activeCount), sub: 'Currently receiving support', icon: 'person_check' },
          { label: 'Households Registered', value: String(HOUSEHOLDS.length), sub: 'Linked family units', icon: 'home_work' },
          { label: 'Pending Assessments', value: String(pendingAssessments), sub: 'Pending or in progress', icon: 'assignment_late' },
          { label: 'Assistance Provided', value: String(deliveredAssist), sub: 'Confirmed delivered only', icon: 'volunteer_activism' },
          { label: 'Follow-ups Due', value: String(dueFollowups), sub: 'Due, upcoming & missed', icon: 'event_repeat' }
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

      // --- 2. Render Beneficiary Directory ---
      function renderDirectory() {
        const filtered = getFilteredBeneficiaries();
        const totalPages = Math.max(1, Math.ceil(filtered.length / state.pageSize));
        if (state.page > totalPages) state.page = totalPages;
        const startIdx = (state.page - 1) * state.pageSize;
        const pageRows = filtered.slice(startIdx, startIdx + state.pageSize);

        document.getElementById('dir-pagination-summary').textContent = 'Showing ' + (filtered.length ? (startIdx + 1) + '–' + (startIdx + pageRows.length) : '0') + ' of ' + filtered.length;
        document.getElementById('dir-page-indicator').textContent = 'Page ' + state.page + ' / ' + totalPages;
        document.getElementById('dir-prev-btn').disabled = state.page <= 1;
        document.getElementById('dir-next-btn').disabled = state.page >= totalPages;

        const tbody = document.getElementById('beneficiaries-table-body');
        clearEl(tbody);

        if (!pageRows.length) {
          const tr = el('tr');
          const td = el('td', 'py-8 px-4 text-center text-light-on-surface-variant', 'No beneficiary records match the current search or filters.');
          td.colSpan = 9;
          tr.appendChild(td);
          tbody.appendChild(tr);
          return;
        }

        pageRows.forEach(b => {
          const tr = el('tr', 'hover:bg-light-surface-container-low/60');
          tr.appendChild(el('td', 'py-3 px-3 font-mono text-label-sm tabular-nums text-light-on-surface', b.id));

          const tdName = el('td', 'py-3 px-3');
          tdName.appendChild(el('div', 'font-label text-label-md text-light-on-surface', displayBenName(b)));
          tdName.appendChild(el('div', 'font-body text-label-sm text-light-on-surface-variant', 'Age ' + b.age + ' · ' + b.caseworker));
          tr.appendChild(tdName);

          tr.appendChild(el('td', 'py-3 px-3 font-mono text-label-sm text-light-on-surface-variant', b.householdId || 'Standalone'));
          tr.appendChild(el('td', 'py-3 px-3 text-light-on-surface', b.locality + ', ' + b.district));
          tr.appendChild(el('td', 'py-3 px-3 text-light-on-surface', b.need));
          tr.appendChild(el('td', 'py-3 px-3 font-mono text-label-sm tabular-nums text-light-on-surface-variant', b.regDate));

          const tdVer = el('td', 'py-3 px-3');
          const verCls = b.verification === 'Verified (Internal)' ? 'bg-light-primary-container text-light-on-primary-container' : (b.verification === 'Pending Review' ? 'bg-light-tertiary-container text-light-on-tertiary-container' : 'bg-light-surface-container-high text-light-on-surface');
          tdVer.appendChild(el('span', 'inline-flex px-2 py-0.5 rounded-full font-label text-label-sm ' + verCls, b.verification));
          tr.appendChild(tdVer);

          const tdSt = el('td', 'py-3 px-3');
          const stCls = b.status === 'Active' ? 'bg-light-secondary-container text-light-on-secondary-container' : (b.status === 'Graduated' ? 'bg-light-primary-container text-light-on-primary-container' : 'bg-light-surface-container-high text-light-on-surface-variant');
          tdSt.appendChild(el('span', 'inline-flex px-2 py-0.5 rounded-full font-label text-label-sm ' + stCls, b.status));
          tr.appendChild(tdSt);

          const tdAct = el('td', 'py-3 px-3 text-right');
          const wrap = el('div', 'inline-flex flex-wrap justify-end gap-1');
          function mkBtn(label, cls, fn) {
            const btn = el('button', 'px-2 py-1 rounded-full font-label text-label-sm ' + cls, label);
            btn.type = 'button';
            btn.addEventListener('click', fn);
            return btn;
          }
          wrap.appendChild(mkBtn('View Profile', 'border border-light-outline-variant text-light-primary hover:bg-light-surface-container', () => openBeneficiaryProfile(b)));
          wrap.appendChild(mkBtn('Edit Profile', 'border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container', () => openBeneficiaryForm(b)));
          wrap.appendChild(mkBtn('Assistance', 'border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container', () => openBeneficiaryProfile(b, 'assistance')));
          wrap.appendChild(mkBtn('Follow-up', 'border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container', () => openFollowupModal(b.id)));
          wrap.appendChild(mkBtn('Status', 'bg-light-secondary-container text-light-on-secondary-container', () => openStatusModal(b)));
          tdAct.appendChild(wrap);
          tr.appendChild(tdAct);
          tbody.appendChild(tr);
        });
      }

      // --- 3. Render Households ---
      function renderHouseholds() {
        const grid = document.getElementById('households-grid');
        clearEl(grid);
        HOUSEHOLDS.forEach(h => {
          const members = BENEFICIARIES.filter(b => b.householdId === h.id);
          const asstCount = ASSISTANCE_RECORDS.filter(a => members.some(m => m.id === a.targetId) || a.targetId === h.id).length;

          const card = el('article', 'h-full p-gutter-md rounded-xl bg-light-surface-container-low border border-light-outline-variant flex flex-col justify-between gap-3');
          const top = el('div', 'flex flex-col gap-1.5');
          const head = el('div', 'flex items-center justify-between gap-2');
          head.appendChild(el('span', 'font-mono text-label-sm text-light-primary', h.id));
          head.appendChild(el('span', 'px-2 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm', h.status));
          top.appendChild(head);
          top.appendChild(el('h3', 'font-headline text-title-lg text-light-on-surface', h.representative));
          top.appendChild(el('p', 'font-body text-body-sm text-light-on-surface-variant', h.location));
          top.appendChild(el('p', 'font-body text-label-sm text-light-on-surface', 'Needs: ' + h.needs));
          top.appendChild(el('p', 'font-mono text-label-sm tabular-nums text-light-on-surface-variant', members.length + ' registered members · ' + asstCount + ' assistance records'));

          const actions = el('div', 'pt-2 border-t border-light-outline-variant flex flex-wrap gap-1.5');
          function hBtn(label, cls, fn) {
            const b = el('button', 'px-2.5 py-1 rounded-full font-label text-label-sm ' + cls, label);
            b.type = 'button';
            b.addEventListener('click', fn);
            return b;
          }
          actions.appendChild(hBtn('View Household', 'border border-light-outline-variant text-light-primary', () => openHouseholdDetail(h)));
          actions.appendChild(hBtn('Add Member', 'bg-light-primary text-light-on-primary', () => openBeneficiaryForm(null, h.id)));
          actions.appendChild(hBtn('Edit', 'border border-light-outline-variant text-light-on-surface', () => openHouseholdForm(h)));
          actions.appendChild(hBtn('Assistance', 'border border-light-outline-variant text-light-on-surface', () => openHouseholdDetail(h, true)));

          card.appendChild(top);
          card.appendChild(actions);
          grid.appendChild(card);
        });
      }

      // --- 4. Render Assessments ---
      function renderAssessments() {
        const tbody = document.getElementById('assessments-table-body');
        clearEl(tbody);
        if (!ASSESSMENTS.length) {
          const tr = el('tr');
          const td = el('td', 'py-6 px-3 text-center text-light-on-surface-variant', 'No needs assessments recorded.');
          td.colSpan = 4;
          tr.appendChild(td);
          tbody.appendChild(tr);
          return;
        }
        ASSESSMENTS.forEach(a => {
          const tr = el('tr');
          const td1 = el('td', 'py-2.5 px-3');
          td1.appendChild(el('div', 'font-mono text-label-sm text-light-on-surface', a.id + ' · ' + a.targetLabel));
          td1.appendChild(el('div', 'font-body text-label-sm text-light-on-surface-variant', a.date + ' · ' + a.caseworker));
          tr.appendChild(td1);

          const td2 = el('td', 'py-2.5 px-3');
          td2.appendChild(el('div', 'text-light-on-surface', a.primaryNeeds));
          td2.appendChild(el('div', 'text-label-sm text-light-on-surface-variant', 'Rec: ' + a.recommended + ' · Review: ' + a.nextReview));
          tr.appendChild(td2);

          const td3 = el('td', 'py-2.5 px-3');
          const priCls = a.priority === 'Critical' ? 'bg-light-error-container text-light-on-error-container' : (a.priority === 'High' ? 'bg-light-tertiary-container text-light-on-tertiary-container' : 'bg-light-secondary-container text-light-on-secondary-container');
          td3.appendChild(el('span', 'inline-flex px-2 py-0.5 rounded-full font-label text-label-sm mr-1 ' + priCls, a.priority));
          td3.appendChild(el('span', 'font-label text-label-sm text-light-on-surface', a.status));
          tr.appendChild(td3);

          const tdAct = el('td', 'py-2.5 px-3 text-right');
          const wrap = el('div', 'inline-flex flex-wrap justify-end gap-1');
          function aBtn(label, fn) {
            const b = el('button', 'px-2 py-0.5 rounded-full border border-light-outline-variant font-label text-label-sm hover:bg-light-surface-container', label);
            b.type = 'button';
            b.addEventListener('click', fn);
            return b;
          }
          wrap.appendChild(aBtn('Edit', () => openAssessmentModal(a)));
          if (a.status !== 'Completed') {
            wrap.appendChild(aBtn('Complete', () => {
              a.status = 'Completed';
              logActivity('Needs assessment ' + a.id + ' marked Completed. Assistance requires separate approval.');
              refreshAll();
            }));
          } else {
            wrap.appendChild(aBtn('Reassess', () => openAssessmentModal(a, true)));
          }
          tdAct.appendChild(wrap);
          tr.appendChild(tdAct);
          tbody.appendChild(tr);
        });
      }

      // --- 5. Render Follow-ups ---
      function renderFollowups() {
        const tbody = document.getElementById('followups-table-body');
        clearEl(tbody);
        if (!FOLLOWUPS.length) {
          const tr = el('tr');
          const td = el('td', 'py-6 px-3 text-center text-light-on-surface-variant', 'No follow-ups scheduled.');
          td.colSpan = 4;
          tr.appendChild(td);
          tbody.appendChild(tr);
          return;
        }
        FOLLOWUPS.forEach(f => {
          const b = BENEFICIARIES.find(x => x.id === f.beneficiaryId);
          const tr = el('tr');
          const td1 = el('td', 'py-2.5 px-3');
          td1.appendChild(el('div', 'font-mono text-label-sm text-light-on-surface', f.id + ' · ' + (b ? displayBenName(b) : f.beneficiaryId)));
          td1.appendChild(el('div', 'font-body text-label-sm text-light-on-surface-variant', f.caseworker + ' · ' + f.priority));
          tr.appendChild(td1);

          const td2 = el('td', 'py-2.5 px-3');
          td2.appendChild(el('div', 'font-mono text-label-sm text-light-on-surface', f.date));
          td2.appendChild(el('div', 'text-label-sm text-light-on-surface-variant', f.purpose + ' — ' + f.notes));
          tr.appendChild(td2);

          const stCls = f.status === 'Completed' ? 'bg-light-primary-container text-light-on-primary-container' : (f.status === 'Missed' ? 'bg-light-error-container text-light-on-error-container' : (f.status === 'Due' ? 'bg-light-tertiary-container text-light-on-tertiary-container' : 'bg-light-secondary-container text-light-on-secondary-container'));
          const td3 = el('td', 'py-2.5 px-3');
          td3.appendChild(el('span', 'inline-flex px-2 py-0.5 rounded-full font-label text-label-sm ' + stCls, f.status));
          tr.appendChild(td3);

          const tdAct = el('td', 'py-2.5 px-3 text-right');
          const wrap = el('div', 'inline-flex flex-wrap justify-end gap-1');
          function fBtn(label, fn) {
            const btn = el('button', 'px-2 py-0.5 rounded-full border border-light-outline-variant font-label text-label-sm hover:bg-light-surface-container', label);
            btn.type = 'button';
            btn.addEventListener('click', fn);
            return btn;
          }
          if (f.status !== 'Completed') {
            wrap.appendChild(fBtn('Reschedule', () => openFollowupRescheduleModal(f)));
            wrap.appendChild(fBtn('Complete', () => openFollowupOutcomeModal(f)));
          } else {
            wrap.appendChild(fBtn('Outcome Note', () => openFollowupOutcomeModal(f)));
          }
          tdAct.appendChild(wrap);
          tr.appendChild(tdAct);
          tbody.appendChild(tr);
        });
      }

      // --- 6. Render Assistance & Support History ---
      function renderAssistance() {
        const tbody = document.getElementById('assistance-table-body');
        clearEl(tbody);
        const rows = ASSISTANCE_RECORDS.filter(r => state.asstStatusFilter === 'all' || r.status === state.asstStatusFilter);
        if (!rows.length) {
          const tr = el('tr');
          const td = el('td', 'py-6 px-3 text-center text-light-on-surface-variant', 'No assistance records in this delivery stage.');
          td.colSpan = 7;
          tr.appendChild(td);
          tbody.appendChild(tr);
          return;
        }
        const badgeMap = {
          Recommended: 'bg-light-surface-container-high text-light-on-surface',
          Approved: 'bg-light-tertiary-container text-light-on-tertiary-container',
          Dispatched: 'bg-light-secondary-container text-light-on-secondary-container',
          Delivered: 'bg-light-primary-container text-light-on-primary-container'
        };
        rows.forEach(r => {
          const tr = el('tr');
          tr.appendChild(el('td', 'py-2.5 px-3 font-mono text-label-sm text-light-on-surface', r.id));
          tr.appendChild(el('td', 'py-2.5 px-3 text-light-on-surface', r.targetLabel));

          const tdCat = el('td', 'py-2.5 px-3');
          tdCat.appendChild(el('div', 'font-label text-label-sm text-light-on-surface', r.category));
          tdCat.appendChild(el('div', 'text-label-sm text-light-on-surface-variant', r.project));
          tr.appendChild(tdCat);

          const tdDesc = el('td', 'py-2.5 px-3');
          tdDesc.appendChild(el('div', 'text-light-on-surface', r.desc));
          tdDesc.appendChild(el('div', 'font-mono text-label-sm text-light-on-surface-variant', r.qty));
          tr.appendChild(tdDesc);

          const tdDate = el('td', 'py-2.5 px-3');
          tdDate.appendChild(el('div', 'font-mono text-label-sm tabular-nums text-light-on-surface', r.date));
          tdDate.appendChild(el('div', 'text-label-sm text-light-on-surface-variant', r.recordedBy));
          tr.appendChild(tdDate);

          const tdSt = el('td', 'py-2.5 px-3');
          tdSt.appendChild(el('span', 'inline-flex px-2.5 py-0.5 rounded-full font-label text-label-sm ' + (badgeMap[r.status] || ''), r.status));
          tr.appendChild(tdSt);

          const tdAct = el('td', 'py-2.5 px-3 text-right');
          const wrap = el('div', 'inline-flex flex-wrap justify-end gap-1');
          function wBtn(label, cls, fn) {
            const b = el('button', 'px-2.5 py-1 rounded-full font-label text-label-sm ' + cls, label);
            b.type = 'button';
            b.addEventListener('click', fn);
            return b;
          }
          if (r.status === 'Recommended') {
            wrap.appendChild(wBtn('Approve', 'border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container', () => {
              r.status = 'Approved';
              logActivity('Assistance ' + r.id + ' approved for ' + r.targetLabel + '.');
              refreshAll();
            }));
          } else if (r.status === 'Approved') {
            wrap.appendChild(wBtn('Dispatch', 'border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container', () => {
              r.status = 'Dispatched';
              logActivity('Assistance ' + r.id + ' marked Dispatched.');
              refreshAll();
            }));
          } else if (r.status === 'Dispatched') {
            wrap.appendChild(wBtn('Confirm Delivery', 'bg-light-primary text-light-on-primary', () => {
              confirmAction('Confirm physical delivery of "' + r.desc + '" (' + r.id + ') to ' + r.targetLabel + '?', () => {
                r.status = 'Delivered';
                r.date = TODAY_ISO;
                logActivity('Assistance ' + r.id + ' confirmed Delivered to ' + r.targetLabel + '.');
                refreshAll();
              });
            }));
          } else {
            wrap.appendChild(el('span', 'font-label text-label-sm text-light-primary', 'Confirmed'));
          }
          tdAct.appendChild(wrap);
          tr.appendChild(tdAct);
          tbody.appendChild(tr);
        });
      }

      // --- 7. Render Community Overview (100% Derived) ---
      function renderCommunityOverview() {
        const grid = document.getElementById('community-charts-grid');
        clearEl(grid);

        function countMap(items, keyFn) {
          const map = {};
          items.forEach(item => {
            const k = keyFn(item);
            map[k] = (map[k] || 0) + 1;
          });
          return Object.entries(map).sort((a, b) => b[1] - a[1]);
        }

        function buildChartCard(title, entries, total, barCls) {
          const card = el('article', 'h-full p-gutter-md rounded-xl bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-3');
          card.appendChild(el('h3', 'font-headline text-title-lg text-light-on-surface', title));
          const list = el('div', 'flex flex-col gap-2.5');
          entries.slice(0, 5).forEach(([label, count]) => {
            const pct = total ? Math.round((count / total) * 100) : 0;
            const row = el('div', 'flex flex-col gap-1');
            const head = el('div', 'flex justify-between font-label text-label-sm');
            head.appendChild(el('span', 'text-light-on-surface', label));
            head.appendChild(el('span', 'font-mono tabular-nums text-light-on-surface-variant', count + ' (' + pct + '%)'));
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

        grid.appendChild(buildChartCard('Beneficiaries by Locality', countMap(BENEFICIARIES, b => b.locality), BENEFICIARIES.length, 'bg-light-primary'));
        grid.appendChild(buildChartCard('Most Common Needs', countMap(BENEFICIARIES, b => b.need), BENEFICIARIES.length, 'bg-light-secondary'));
        grid.appendChild(buildChartCard('Assistance Categories', countMap(ASSISTANCE_RECORDS, a => a.category), ASSISTANCE_RECORDS.length, 'bg-accent'));
        grid.appendChild(buildChartCard('Follow-up Completion', countMap(FOLLOWUPS, f => f.status), FOLLOWUPS.length, 'bg-light-primary'));
      }

      // --- 8. Render Activity Timeline ---
      function renderActivity() {
        const list = document.getElementById('activity-timeline');
        clearEl(list);
        ACTIVITIES.slice(0, 10).forEach(a => {
          const row = el('div', 'py-2.5 flex flex-wrap items-center justify-between gap-2');
          row.appendChild(el('span', 'font-body text-body-sm text-light-on-surface', a.text));
          row.appendChild(el('span', 'font-mono text-label-sm tabular-nums text-light-on-surface-variant', a.time));
          list.appendChild(row);
        });
      }

      // --- Accessible Modals & Focus Trap ---
      let lastFocused = null;
      let activeModal = null;
      function getFocusable(c) {
        return Array.from(c.querySelectorAll('a[href], button:not([disabled]), select:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'))
          .filter(x => !x.hasAttribute('hidden') && x.offsetParent !== null);
      }
      function openModal(id, focusId) {
        if (activeModal && activeModal !== id) closeModal(activeModal);
        lastFocused = document.activeElement;
        activeModal = id;
        const m = document.getElementById(id);
        m.hidden = false;
        (document.getElementById(focusId) || m).focus();
      }
      function closeModal(id) {
        const m = document.getElementById(id);
        if (!m || m.hidden) return;
        m.hidden = true;
        if (activeModal === id) activeModal = null;
        if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
      }
      document.querySelectorAll('[data-close-modal]').forEach(b => b.addEventListener('click', () => closeModal(b.getAttribute('data-close-modal'))));
      ['beneficiary-form-modal', 'household-form-modal', 'workflow-modal', 'detail-modal'].forEach(id => {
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

      // --- Add / Edit Beneficiary ---
      function populateHouseholdSelect(selectedId) {
        const sel = document.getElementById('ben-hh');
        clearEl(sel);
        const none = el('option', '', 'Standalone (No Household)');
        none.value = '';
        sel.appendChild(none);
        HOUSEHOLDS.forEach(h => {
          const o = el('option', '', h.id + ' · ' + h.representative);
          o.value = h.id;
          if (h.id === selectedId) o.selected = true;
          sel.appendChild(o);
        });
      }

      function openBeneficiaryForm(b, presetHouseholdId) {
        document.getElementById('ben-form-error').hidden = true;
        document.getElementById('ben-form-title').textContent = b ? 'Edit Beneficiary (' + b.id + ')' : 'Add Beneficiary';
        document.getElementById('ben-edit-id').value = b ? b.id : '';
        document.getElementById('ben-name').value = b ? b.name : '';
        document.getElementById('ben-age').value = b ? b.age : '';
        document.getElementById('ben-gender').value = b ? b.gender : 'Prefer not to say';
        document.getElementById('ben-contact').value = b ? b.contact : '';
        document.getElementById('ben-comm').value = b ? b.preferredComm : 'In-person Field Visit';
        document.getElementById('ben-consent').value = b ? b.consentStatus : 'Informed Consent Recorded';
        populateHouseholdSelect(b ? b.householdId : (presetHouseholdId || ''));
        document.getElementById('ben-locality').value = b ? b.locality : '';
        document.getElementById('ben-district').value = b ? b.district : 'Pune';
        document.getElementById('ben-state').value = b ? b.state : 'Maharashtra';
        document.getElementById('ben-address').value = b ? b.address : '';
        document.getElementById('ben-need').value = b ? b.need : 'Educational Support';
        document.getElementById('ben-add-needs').value = b ? b.addNeeds : '';
        document.getElementById('ben-livelihood').value = b ? b.livelihood : '';
        document.getElementById('ben-education').value = b ? b.education : '';
        document.getElementById('ben-access').value = b ? b.accessibility : '';
        document.getElementById('ben-regdate').value = b ? b.regDate : TODAY_ISO;
        document.getElementById('ben-caseworker').value = b ? b.caseworker : 'Ananya Deshmukh';
        document.getElementById('ben-verif').value = b ? b.verification : 'Pending Review';
        document.getElementById('ben-notes').value = b ? b.notes : '';
        openModal('beneficiary-form-modal', 'ben-form-title');
      }

      document.getElementById('open-add-beneficiary-btn').addEventListener('click', () => openBeneficiaryForm(null));
      document.getElementById('beneficiary-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('ben-form-error');
        const id = document.getElementById('ben-edit-id').value;
        const name = document.getElementById('ben-name').value.trim();
        const ageRaw = document.getElementById('ben-age').value.trim();
        const age = Number(ageRaw);
        const contact = document.getElementById('ben-contact').value.trim();
        const householdId = document.getElementById('ben-hh').value;
        const locality = document.getElementById('ben-locality').value.trim();
        const district = document.getElementById('ben-district').value.trim();
        const stateVal = document.getElementById('ben-state').value.trim();
        const regDate = document.getElementById('ben-regdate').value;

        if (!name || !locality || !district || !stateVal || !regDate) {
          err.textContent = 'Please complete all required personal, location, and registration fields.';
          err.hidden = false;
          return;
        }
        if (ageRaw === '' || !Number.isFinite(age) || !Number.isInteger(age) || age < 0 || age > 120) {
          err.textContent = 'Enter a valid age between 0 and 120.';
          err.hidden = false;
          return;
        }
        if (regDate > TODAY_ISO) {
          err.textContent = 'Registration date cannot be in the future.';
          err.hidden = false;
          return;
        }
        if (contact && contact !== 'No phone' && !contact.startsWith('Via ') && !/^(\+?\d[\d\s\-*]{6,16}|[^\s@]+@[^\s@]+\.[^\s@]+)$/.test(contact)) {
          err.textContent = 'Enter a valid phone number or email format for contact information.';
          err.hidden = false;
          return;
        }
        const duplicate = BENEFICIARIES.some(b => b.id !== id && b.name.toLowerCase() === name.toLowerCase() && b.householdId === householdId && b.locality.toLowerCase() === locality.toLowerCase());
        if (duplicate) {
          err.textContent = 'A beneficiary with the same name, household, and locality already exists.';
          err.hidden = false;
          return;
        }
        err.hidden = true;

        const newConsentStatus = document.getElementById('ben-consent').value;
        const payload = {
          name, age,
          gender: document.getElementById('ben-gender').value,
          contact: contact || 'Not provided',
          preferredComm: document.getElementById('ben-comm').value,
          consentStatus: newConsentStatus,
          householdId, locality, district, state: stateVal,
          address: document.getElementById('ben-address').value.trim() || 'Restricted field note',
          need: document.getElementById('ben-need').value,
          addNeeds: document.getElementById('ben-add-needs').value.trim() || 'None',
          livelihood: document.getElementById('ben-livelihood').value.trim() || 'Not specified',
          education: document.getElementById('ben-education').value.trim() || 'Not specified',
          accessibility: document.getElementById('ben-access').value.trim() || 'None',
          regDate,
          caseworker: document.getElementById('ben-caseworker').value,
          verification: document.getElementById('ben-verif').value,
          notes: document.getElementById('ben-notes').value.trim()
        };

        if (id) {
          const target = BENEFICIARIES.find(b => b.id === id);
          const prevConsentStatus = target.consentStatus;
          const preservedConsentDate = target.consentDate;
          Object.assign(target, payload, {
            consentDate: prevConsentStatus !== newConsentStatus ? TODAY_ISO : preservedConsentDate
          });
          logActivity('Beneficiary profile ' + id + ' updated.');
          if (prevConsentStatus !== newConsentStatus) {
            logActivity('Consent status for ' + id + ' changed from "' + prevConsentStatus + '" to "' + newConsentStatus + '" (recorded ' + TODAY_ISO + ').');
          }
          showBanner('Updated beneficiary ' + id + '.');
        } else {
          const newId = 'BEN-' + (nextBenSeq++);
          BENEFICIARIES.unshift(Object.assign({ id: newId, protectedId: 'Protected Case #' + newId.slice(4), status: 'Active', consentDate: TODAY_ISO }, payload));
          logActivity('Beneficiary ' + newId + ' registered (' + payload.locality + ').');
          showBanner('Registered new beneficiary ' + newId + '.');
        }
        closeModal('beneficiary-form-modal');
        refreshAll();
      });

      // --- Add / Edit Household ---
      function openHouseholdForm(h) {
        document.getElementById('hh-form-error').hidden = true;
        document.getElementById('hh-form-title').textContent = h ? 'Edit Household (' + h.id + ')' : 'Add Household';
        document.getElementById('hh-edit-id').value = h ? h.id : '';
        document.getElementById('hh-rep').value = h ? h.representative : '';
        document.getElementById('hh-location').value = h ? h.location : '';
        document.getElementById('hh-needs').value = h ? h.needs : '';
        document.getElementById('hh-status').value = h ? h.status : 'Active';
        openModal('household-form-modal', 'hh-form-title');
      }
      document.getElementById('open-add-household-btn').addEventListener('click', () => openHouseholdForm(null));
      document.getElementById('hh-add-btn-inline').addEventListener('click', () => openHouseholdForm(null));
      document.getElementById('household-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('hh-form-error');
        const id = document.getElementById('hh-edit-id').value;
        const rep = document.getElementById('hh-rep').value.trim();
        const location = document.getElementById('hh-location').value.trim();
        const needs = document.getElementById('hh-needs').value.trim();
        const status = document.getElementById('hh-status').value;
        if (!rep || !location || !needs) {
          err.textContent = 'Complete representative, location, and identified needs.';
          err.hidden = false;
          return;
        }
        err.hidden = true;
        if (id) {
          const item = HOUSEHOLDS.find(h => h.id === id);
          Object.assign(item, { representative: rep, location, needs, status });
          logActivity('Household ' + id + ' updated.');
        } else {
          const newId = 'HH-' + (nextHhSeq++);
          HOUSEHOLDS.unshift({ id: newId, representative: rep, location, needs, status });
          logActivity('Household ' + newId + ' created (' + location + ').');
        }
        closeModal('household-form-modal');
        refreshAll();
      });

      // --- Dynamic Workflow Modal Helpers ---
      let wfSubmitHandler = null;
      function openWorkflowModal(title, submitLabel, buildFieldsFn, onSubmitFn) {
        document.getElementById('wf-modal-title').textContent = title;
        document.getElementById('wf-submit-btn').textContent = submitLabel;
        document.getElementById('wf-form-error').hidden = true;
        const fields = document.getElementById('wf-fields');
        clearEl(fields);
        buildFieldsFn(fields);
        wfSubmitHandler = onSubmitFn;
        openModal('workflow-modal', 'wf-modal-title');
      }
      document.getElementById('workflow-form').addEventListener('submit', e => {
        e.preventDefault();
        if (wfSubmitHandler) wfSubmitHandler();
      });

      function addField(parent, id, label, type, value, options) {
        const wrap = el('div');
        const lbl = el('label', 'block font-label text-label-sm text-light-on-surface-variant mb-1', label);
        lbl.setAttribute('for', id);
        wrap.appendChild(lbl);
        let inp;
        if (type === 'select') {
          inp = el('select', 'w-full rounded-lg border-light-outline-variant bg-light-surface-container-low text-body-sm');
          options.forEach(opt => {
            const o = el('option', '', opt.label || opt);
            o.value = opt.value !== undefined ? opt.value : opt;
            if (o.value === value) o.selected = true;
            inp.appendChild(o);
          });
        } else {
          inp = el('input', 'w-full rounded-lg border-light-outline-variant bg-light-surface-container-low text-body-sm');
          inp.type = type;
          inp.value = value || '';
        }
        inp.id = id;
        wrap.appendChild(inp);
        parent.appendChild(wrap);
        return inp;
      }

      // Assessment Modal
      function openAssessmentModal(a, isReassess) {
        const title = a ? (isReassess ? 'Schedule Reassessment (' + a.id + ')' : 'Edit Assessment (' + a.id + ')') : 'Create Needs Assessment';
        openWorkflowModal(title, 'Save Assessment', fields => {
          const benOpts = BENEFICIARIES.map(b => ({ value: b.id, label: b.id + ' · ' + b.name }));
          addField(fields, 'wf-asm-ben', 'Beneficiary *', 'select', a ? a.targetId : BENEFICIARIES[0].id, benOpts);
          addField(fields, 'wf-asm-needs', 'Primary Needs *', 'text', a ? a.primaryNeeds : '');
          addField(fields, 'wf-asm-rec', 'Recommended Assistance *', 'text', a ? a.recommended : '');
          addField(fields, 'wf-asm-pri', 'Priority Level', 'select', a ? a.priority : 'Medium', ['Low', 'Medium', 'High', 'Critical']);
          addField(fields, 'wf-asm-stat', 'Assessment Status', 'select', isReassess ? 'In Progress' : (a ? a.status : 'Pending'), ['Pending', 'In Progress', 'Completed']);
          addField(fields, 'wf-asm-rev', 'Next Review Date *', 'date', a ? a.nextReview : daysOffsetISO(14));
        }, () => {
          const err = document.getElementById('wf-form-error');
          const benId = document.getElementById('wf-asm-ben').value;
          const needs = document.getElementById('wf-asm-needs').value.trim();
          const rec = document.getElementById('wf-asm-rec').value.trim();
          const pri = document.getElementById('wf-asm-pri').value;
          const stat = document.getElementById('wf-asm-stat').value;
          const rev = document.getElementById('wf-asm-rev').value;
          if (!needs || !rec || !rev) {
            err.textContent = 'Complete primary needs, recommended assistance, and review date.';
            err.hidden = false;
            return;
          }
          const b = BENEFICIARIES.find(x => x.id === benId);
          const label = benId + (b && b.householdId ? ' · ' + b.householdId : '');
          if (a) {
            Object.assign(a, { targetId: benId, targetLabel: label, primaryNeeds: needs, recommended: rec, priority: pri, status: stat, nextReview: rev });
            logActivity('Assessment ' + a.id + ' updated (' + stat + ').');
          } else {
            const newId = 'ASM-' + (nextAsmSeq++);
            ASSESSMENTS.unshift({ id: newId, targetId: benId, targetLabel: label, date: TODAY_ISO, caseworker: b ? b.caseworker : 'Ananya Deshmukh', primaryNeeds: needs, priority: pri, status: stat, recommended: rec, nextReview: rev });
            logActivity('Assessment ' + newId + ' created for ' + label + '.');
          }
          closeModal('workflow-modal');
          refreshAll();
        });
      }
      document.getElementById('open-create-assessment-btn').addEventListener('click', () => openAssessmentModal(null));

      // Follow-up Modals
      function openFollowupModal(presetBenId) {
        openWorkflowModal('Schedule Follow-up', 'Schedule Follow-up', fields => {
          const benOpts = BENEFICIARIES.map(b => ({ value: b.id, label: b.id + ' · ' + b.name }));
          addField(fields, 'wf-fu-ben', 'Beneficiary *', 'select', presetBenId || BENEFICIARIES[0].id, benOpts);
          addField(fields, 'wf-fu-cw', 'Assigned Caseworker', 'select', 'Ananya Deshmukh', ['Ananya Deshmukh', 'Meera Nair', 'Vikram Kulkarni', 'Priya Sharma']);
          addField(fields, 'wf-fu-date', 'Scheduled Date *', 'date', daysOffsetISO(3));
          addField(fields, 'wf-fu-purp', 'Follow-up Purpose *', 'text', '');
          addField(fields, 'wf-fu-pri', 'Priority', 'select', 'Medium', ['Low', 'Medium', 'High', 'Critical']);
          addField(fields, 'wf-fu-notes', 'Notes & Next Action', 'text', '');
        }, () => {
          const err = document.getElementById('wf-form-error');
          const benId = document.getElementById('wf-fu-ben').value;
          const cw = document.getElementById('wf-fu-cw').value;
          const date = document.getElementById('wf-fu-date').value;
          const purp = document.getElementById('wf-fu-purp').value.trim();
          const pri = document.getElementById('wf-fu-pri').value;
          const notes = document.getElementById('wf-fu-notes').value.trim();
          if (!date || !purp) {
            err.textContent = 'Enter scheduled date and follow-up purpose.';
            err.hidden = false;
            return;
          }
          const newId = 'FU-' + (nextFuSeq++);
          FOLLOWUPS.unshift({ id: newId, beneficiaryId: benId, caseworker: cw, date, purpose: purp, priority: pri, status: date === TODAY_ISO ? 'Due' : 'Upcoming', notes: notes || 'Scheduled via admin portal.' });
          logActivity('Follow-up ' + newId + ' scheduled for ' + benId + ' on ' + date + '.');
          closeModal('workflow-modal');
          refreshAll();
        });
      }
      document.getElementById('open-schedule-followup-btn').addEventListener('click', () => openFollowupModal(null));

      function openFollowupRescheduleModal(f) {
        openWorkflowModal('Reschedule Follow-up (' + f.id + ')', 'Save New Date', fields => {
          addField(fields, 'wf-fur-date', 'New Scheduled Date *', 'date', daysOffsetISO(2));
          addField(fields, 'wf-fur-notes', 'Reason / Next Action', 'text', f.notes);
        }, () => {
          const d = document.getElementById('wf-fur-date').value;
          if (!d) return;
          f.date = d;
          f.status = d === TODAY_ISO ? 'Due' : 'Upcoming';
          f.notes = document.getElementById('wf-fur-notes').value.trim() || f.notes;
          logActivity('Follow-up ' + f.id + ' rescheduled to ' + d + '.');
          closeModal('workflow-modal');
          refreshAll();
        });
      }

      function openFollowupOutcomeModal(f) {
        openWorkflowModal('Record Follow-up Outcome (' + f.id + ')', 'Save Completed Outcome', fields => {
          addField(fields, 'wf-fuo-notes', 'Outcome & Next Action *', 'text', f.notes);
        }, () => {
          const err = document.getElementById('wf-form-error');
          const notes = document.getElementById('wf-fuo-notes').value.trim();
          if (!notes) {
            err.textContent = 'Enter outcome notes before completing.';
            err.hidden = false;
            return;
          }
          f.notes = notes;
          f.status = 'Completed';
          logActivity('Follow-up ' + f.id + ' completed with outcome recorded.');
          closeModal('workflow-modal');
          refreshAll();
        });
      }

      // Record Assistance Modal
      document.getElementById('open-record-assistance-btn').addEventListener('click', () => {
        openWorkflowModal('Record Assistance Support', 'Record Assistance', fields => {
          const benOpts = BENEFICIARIES.map(b => ({ value: b.id, label: b.id + ' · ' + b.name }));
          addField(fields, 'wf-as-ben', 'Beneficiary *', 'select', BENEFICIARIES[0].id, benOpts);
          addField(fields, 'wf-as-cat', 'Category', 'select', 'Educational Support', ['Educational Support', 'Healthcare Assistance', 'Food & Nutrition', 'Financial Assistance', 'Livelihood Support', 'Emergency Relief', 'Other Support']);
          addField(fields, 'wf-as-proj', 'Linked NGO Project', 'select', 'Digital Learning Centres', ['Digital Learning Centres', 'Rural Maternal Health Drive', 'Clean Water Access', 'Youth STEM & Career Bridge']);
          addField(fields, 'wf-as-desc', 'Description *', 'text', '');
          addField(fields, 'wf-as-qty', 'Quantity / Value *', 'text', '');
          addField(fields, 'wf-as-stage', 'Initial Stage', 'select', 'Recommended', ['Recommended', 'Approved', 'Dispatched']);
        }, () => {
          const err = document.getElementById('wf-form-error');
          const benId = document.getElementById('wf-as-ben').value;
          const cat = document.getElementById('wf-as-cat').value;
          const proj = document.getElementById('wf-as-proj').value;
          const desc = document.getElementById('wf-as-desc').value.trim();
          const qty = document.getElementById('wf-as-qty').value.trim();
          const stage = document.getElementById('wf-as-stage').value;
          if (!desc || !qty) {
            err.textContent = 'Provide assistance description and quantity/value.';
            err.hidden = false;
            return;
          }
          const b = BENEFICIARIES.find(x => x.id === benId);
          const newId = 'AST-' + (nextAsstSeq++);
          ASSISTANCE_RECORDS.unshift({ id: newId, targetId: benId, targetLabel: benId + (b && b.householdId ? ' (' + b.householdId + ')' : ''), category: cat, project: proj, desc, date: TODAY_ISO, qty, status: stage, recordedBy: 'Rohan Mehta' });
          logActivity('Assistance ' + newId + ' recorded as ' + stage + ' for ' + benId + '.');
          closeModal('workflow-modal');
          refreshAll();
        });
      });

      // Update Beneficiary Status Modal
      function openStatusModal(b) {
        openWorkflowModal('Update Status (' + b.id + ')', 'Update Status', fields => {
          addField(fields, 'wf-st-verif', 'Verification Status', 'select', b.verification, ['Pending Review', 'Verified (Internal)', 'Unverified (Demo)']);
          addField(fields, 'wf-st-ben', 'Beneficiary Status', 'select', b.status, ['Active', 'Inactive', 'Graduated']);
        }, () => {
          b.verification = document.getElementById('wf-st-verif').value;
          b.status = document.getElementById('wf-st-ben').value;
          logActivity('Beneficiary ' + b.id + ' status updated to ' + b.status + ' (' + b.verification + ').');
          closeModal('workflow-modal');
          refreshAll();
        });
      }

      // --- Tabbed Beneficiary Profile Detail Modal ---
      function openBeneficiaryProfile(b, initialTab) {
        logAccess(b.id, 'Opened restricted beneficiary profile');
        let sensitiveRevealed = false;
        let activeTab = initialTab || 'personal';

        document.getElementById('detail-modal-eyebrow').textContent = b.id + ' · Restricted NGO Record';
        document.getElementById('detail-modal-title').textContent = b.protectedId;

        function renderProfileContent() {
          const body = document.getElementById('detail-modal-body');
          clearEl(body);

          const privacyBar = el('div', 'p-2.5 rounded-lg bg-light-tertiary-container text-light-on-tertiary-container flex flex-wrap items-center justify-between gap-2');
          privacyBar.appendChild(el('span', 'font-label text-label-sm', 'Privacy Guard: Sensitive identity & address hidden by default.'));
          const revBtn = el('button', 'px-2.5 py-1 rounded-full bg-light-surface-container-lowest text-light-on-surface font-label text-label-sm border border-light-outline-variant', sensitiveRevealed ? 'Hide Sensitive Fields' : 'Reveal Sensitive Fields');
          revBtn.type = 'button';
          revBtn.addEventListener('click', () => {
            sensitiveRevealed = !sensitiveRevealed;
            if (sensitiveRevealed) logAccess(b.id, 'Revealed sensitive fields (staff session)');
            renderProfileContent();
          });
          privacyBar.appendChild(revBtn);
          body.appendChild(privacyBar);

          const tabs = [
            { id: 'personal', label: 'Personal' },
            { id: 'household', label: 'Household' },
            { id: 'assessment', label: 'Assessment' },
            { id: 'assistance', label: 'Assistance' },
            { id: 'followups', label: 'Follow-ups' },
            { id: 'notes', label: 'Notes & Access' }
          ];
          const tabBar = el('div', 'flex flex-wrap gap-1 border-b border-light-outline-variant pb-2');
          tabs.forEach(t => {
            const tb = el('button', 'px-2.5 py-1 rounded-full font-label text-label-sm ' + (activeTab === t.id ? 'bg-light-primary text-light-on-primary' : 'bg-light-surface-container-low text-light-on-surface'), t.label);
            tb.type = 'button';
            tb.addEventListener('click', () => { activeTab = t.id; renderProfileContent(); });
            tabBar.appendChild(tb);
          });
          body.appendChild(tabBar);

          const panel = el('div', 'flex flex-col gap-2');
          function kv(k, v) {
            const p = el('p');
            p.appendChild(el('strong', 'text-light-on-surface', k + ': '));
            p.appendChild(el('span', 'text-light-on-surface-variant', v));
            panel.appendChild(p);
          }

          if (activeTab === 'personal') {
            kv('Full Name', sensitiveRevealed ? b.name : b.protectedId + ' (Masked)');
            kv('Age & Gender', b.age + ' yrs · ' + b.gender);
            kv('Contact', sensitiveRevealed ? b.contact : 'Masked (Reveal for staff)');
            kv('Preferred Communication', b.preferredComm);
            kv('Consent', b.consentStatus + ' (' + b.consentDate + ')');
            kv('Verification', b.verification + ' (Demo review only)');
          } else if (activeTab === 'household') {
            const hh = HOUSEHOLDS.find(h => h.id === b.householdId);
            kv('Household ID', b.householdId || 'Standalone');
            kv('Representative', hh ? hh.representative : 'N/A');
            kv('Locality / District / State', b.locality + ', ' + b.district + ', ' + b.state);
            kv('Address Note', sensitiveRevealed ? b.address : 'Restricted — click Reveal to inspect');
          } else if (activeTab === 'assessment') {
            const list = ASSESSMENTS.filter(a => a.targetId === b.id);
            kv('Primary Requirement', b.need);
            kv('Additional Needs', b.addNeeds);
            kv('Livelihood / Education', b.livelihood + ' · ' + b.education);
            kv('Accessibility', b.accessibility);
            if (!list.length) kv('Assessments', 'No formal assessments logged yet.');
            list.forEach(a => kv(a.id, a.primaryNeeds + ' (' + a.priority + ' · ' + a.status + ')'));
          } else if (activeTab === 'assistance') {
            const list = ASSISTANCE_RECORDS.filter(a => a.targetId === b.id);
            if (!list.length) kv('Assistance History', 'No assistance records logged yet.');
            list.forEach(a => kv(a.id + ' (' + a.status + ')', a.category + ': ' + a.desc + ' · ' + a.qty + ' (' + a.date + ')'));
          } else if (activeTab === 'followups') {
            const list = FOLLOWUPS.filter(f => f.beneficiaryId === b.id);
            if (!list.length) kv('Follow-ups', 'No follow-ups scheduled.');
            list.forEach(f => kv(f.id + ' (' + f.status + ')', f.date + ' — ' + f.purpose + ' (' + f.notes + ')'));
          } else {
            kv('Assigned Caseworker', b.caseworker);
            kv('Internal Notes', b.notes || 'None');
            kv('Recent Access Log', '');
            ACCESS_LOG.filter(l => l.target === b.id || l.target === 'Directory Overview').slice(0, 4).forEach(l => {
              panel.appendChild(el('p', 'font-mono text-label-sm text-light-on-surface-variant', l.time + ' · ' + l.actor + ' — ' + l.action));
            });
          }
          body.appendChild(panel);
        }

        renderProfileContent();
        const foot = document.getElementById('detail-modal-footer');
        clearEl(foot);
        const closeB = el('button', 'px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md', 'Close');
        closeB.type = 'button';
        closeB.addEventListener('click', () => closeModal('detail-modal'));
        foot.appendChild(closeB);
        openModal('detail-modal', 'detail-modal-title');
      }

      // --- Household Detail Modal ---
      function openHouseholdDetail(h, focusAssistance) {
        const members = BENEFICIARIES.filter(b => b.householdId === h.id);
        const assts = ASSISTANCE_RECORDS.filter(a => members.some(m => m.id === a.targetId) || a.targetId === h.id);
        document.getElementById('detail-modal-eyebrow').textContent = h.id + ' · ' + h.status;
        document.getElementById('detail-modal-title').textContent = 'Household: ' + h.representative;
        const body = document.getElementById('detail-modal-body');
        clearEl(body);
        body.appendChild(el('p', '', 'Location: ' + h.location));
        body.appendChild(el('p', '', 'Identified Needs: ' + h.needs));
        body.appendChild(el('p', 'font-label text-label-md pt-2', 'Registered Members (' + members.length + ')'));
        if (!members.length) body.appendChild(el('p', 'text-light-on-surface-variant', 'No members linked yet.'));
        members.forEach(m => body.appendChild(el('p', 'font-mono text-label-sm text-light-on-surface-variant', m.id + ' · ' + displayBenName(m) + ' (' + m.need + ')')));
        body.appendChild(el('p', 'font-label text-label-md pt-2', (focusAssistance ? 'Assistance History (' : 'Linked Assistance (') + assts.length + ')'));
        if (!assts.length) body.appendChild(el('p', 'text-light-on-surface-variant', 'No assistance records linked.'));
        assts.forEach(a => body.appendChild(el('p', 'font-mono text-label-sm text-light-on-surface-variant', a.id + ' · ' + a.desc + ' (' + a.status + ')')));

        const foot = document.getElementById('detail-modal-footer');
        clearEl(foot);
        const closeB = el('button', 'px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md', 'Close');
        closeB.type = 'button';
        closeB.addEventListener('click', () => closeModal('detail-modal'));
        foot.appendChild(closeB);
        openModal('detail-modal', 'detail-modal-title');
      }

      // --- Export Records Preview Modal (Privacy-Redacted Demo) ---
      document.getElementById('export-records-btn').addEventListener('click', () => {
        document.getElementById('detail-modal-eyebrow').textContent = 'Privacy-Redacted Export Preview';
        document.getElementById('detail-modal-title').textContent = 'Export Records (Demo Preview)';
        const body = document.getElementById('detail-modal-body');
        clearEl(body);
        body.appendChild(el('p', '', 'In production, authorised NGO administrators export encrypted, privacy-redacted summaries. Personal identifiers and restricted addresses are excluded from summary exports.'));
        const pre = el('pre', 'p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant font-mono text-label-sm overflow-x-auto');
        const lines = ['BeneficiaryID,HouseholdID,Locality,PrimaryNeed,Verification,Status'];
        getFilteredBeneficiaries().forEach(b => {
          lines.push([b.id, b.householdId || 'Standalone', b.locality, b.need, b.verification, b.status].join(','));
        });
        pre.textContent = lines.join('\n');
        body.appendChild(pre);
        const foot = document.getElementById('detail-modal-footer');
        clearEl(foot);
        const closeB = el('button', 'px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md', 'Close Preview');
        closeB.type = 'button';
        closeB.addEventListener('click', () => closeModal('detail-modal'));
        foot.appendChild(closeB);
        openModal('detail-modal', 'detail-modal-title');
      });

      function confirmAction(message, onConfirm) {
        document.getElementById('detail-modal-eyebrow').textContent = 'Confirm Action';
        document.getElementById('detail-modal-title').textContent = 'Please Confirm';
        const body = document.getElementById('detail-modal-body');
        clearEl(body);
        body.appendChild(el('p', '', message));
        const foot = document.getElementById('detail-modal-footer');
        clearEl(foot);
        const cancelB = el('button', 'px-4 py-2 rounded-full border border-light-outline-variant font-label text-label-md', 'Cancel');
        cancelB.type = 'button';
        cancelB.addEventListener('click', () => closeModal('detail-modal'));
        const okB = el('button', 'px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md', 'Confirm');
        okB.type = 'button';
        okB.addEventListener('click', () => { closeModal('detail-modal'); onConfirm(); });
        foot.appendChild(cancelB);
        foot.appendChild(okB);
        openModal('detail-modal', 'detail-modal-title');
      }

      // --- Listeners & Refresh ---
      function refreshAll() {
        renderKPIs();
        renderDirectory();
        renderHouseholds();
        renderAssessments();
        renderFollowups();
        renderAssistance();
        renderCommunityOverview();
        renderActivity();
      }

      document.getElementById('header-search-input').addEventListener('input', e => {
        state.search = e.target.value; state.page = 1;
        document.getElementById('dir-search').value = state.search;
        renderDirectory();
      });
      document.getElementById('dir-search').addEventListener('input', e => {
        state.search = e.target.value; state.page = 1;
        document.getElementById('header-search-input').value = state.search;
        renderDirectory();
      });
      document.getElementById('dir-need-filter').addEventListener('change', e => { state.needFilter = e.target.value; state.page = 1; renderDirectory(); });
      document.getElementById('dir-verif-filter').addEventListener('change', e => { state.verifFilter = e.target.value; state.page = 1; renderDirectory(); });
      document.getElementById('dir-status-filter').addEventListener('change', e => { state.statusFilter = e.target.value; state.page = 1; renderDirectory(); });
      document.getElementById('dir-sort').addEventListener('change', e => { state.sortBy = e.target.value; renderDirectory(); });
      document.getElementById('dir-page-size').addEventListener('change', e => { state.pageSize = Number(e.target.value); state.page = 1; renderDirectory(); });
      document.getElementById('dir-prev-btn').addEventListener('click', () => { if (state.page > 1) { state.page--; renderDirectory(); } });
      document.getElementById('dir-next-btn').addEventListener('click', () => { state.page++; renderDirectory(); });

      document.getElementById('reset-dir-filters-btn').addEventListener('click', () => {
        state.search = ''; state.needFilter = 'all'; state.verifFilter = 'all'; state.statusFilter = 'all'; state.sortBy = 'date-desc'; state.page = 1;
        document.getElementById('dir-search').value = '';
        document.getElementById('header-search-input').value = '';
        document.getElementById('dir-need-filter').value = 'all';
        document.getElementById('dir-verif-filter').value = 'all';
        document.getElementById('dir-status-filter').value = 'all';
        document.getElementById('dir-sort').value = 'date-desc';
        renderDirectory();
      });

      document.getElementById('toggle-identity-mask-btn').addEventListener('click', () => {
        state.revealNames = !state.revealNames;
        const btn = document.getElementById('toggle-identity-mask-btn');
        btn.setAttribute('aria-pressed', String(state.revealNames));
        btn.querySelector('span:last-child').textContent = state.revealNames ? 'Mask Identities' : 'Show Names (Staff)';
        logAccess('Directory', state.revealNames ? 'Unmasked names in directory' : 'Masked names in directory');
        renderDirectory();
      });

      document.querySelectorAll('.asst-pill').forEach(btn => {
        btn.addEventListener('click', () => {
          state.asstStatusFilter = btn.getAttribute('data-asst-status');
          document.querySelectorAll('.asst-pill').forEach(b => {
            const active = b === btn;
            b.className = active ? 'asst-pill px-2.5 py-1 rounded-full font-label text-label-sm bg-light-primary text-light-on-primary' : 'asst-pill px-2.5 py-1 rounded-full font-label text-label-sm border border-light-outline-variant bg-light-surface-container-low text-light-on-surface';
            b.setAttribute('aria-pressed', String(active));
          });
          renderAssistance();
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

      refreshAll();
    })();
