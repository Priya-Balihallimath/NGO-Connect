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
        const current = new Date();
        return toISODate(current) + ' ' + String(current.getHours()).padStart(2, '0') + ':' + String(current.getMinutes()).padStart(2, '0');
      }
      const TODAY_ISO = toISODate(now);

      let nextEventSeq = 107;
      let nextVolSeq = 205;
      let nextCampSeq = 6;

      // --- Sample Datasets ---
      const EVENTS = [
        { id: 'EVT-101', title: 'Community Health Awareness Camp', desc: 'Preventive screenings and maternal nutrition counselling.', category: 'Health & Wellness', date: daysOffsetISO(4), start: '09:00', end: '14:00', venue: 'Panchayat Hall', address: 'Khed Shivapur, Pune', capacity: 80, coordinator: 'Ananya Deshmukh', skills: 'First Aid, Triage', volNeeded: 8, deadline: daysOffsetISO(2), contact: 'health@vidyasetu.org', visibility: 'Public', status: 'Upcoming', resourcesUsed: '120 First-Aid Kits', outcomeVerified: false, outcome: { achievements: 'Scheduled for 4 rural wards (Sample)', challenges: 'Transport coordination', feedback: 'Pending completion', lessons: 'Confirm medical kits 48h prior', followUp: 'Assign 2 more triage volunteers' } },
        { id: 'EVT-102', title: 'Digital Literacy Workshop', desc: 'Hands-on tablet & safe internet orientation for youth.', category: 'Education & Literacy', date: TODAY_ISO, start: '10:30', end: '16:00', venue: 'Vidya Setu Learning Hub', address: 'Shivajinagar, Pune', capacity: 45, coordinator: 'Meera Nair', skills: 'Teaching & STEM', volNeeded: 6, deadline: daysOffsetISO(-1), contact: 'digital@vidyasetu.org', visibility: 'Public', status: 'Ongoing', resourcesUsed: '30 Refurbished Tablets', outcomeVerified: false, outcome: { achievements: 'Morning batch running at 93% attendance (Sample)', challenges: 'Backup hotspot needed', feedback: 'High student engagement', lessons: 'Pre-load offline modules', followUp: 'Collect post-session quiz' } },
        { id: 'EVT-103', title: 'Rural Education Outreach', desc: 'Back-to-school kit distribution and parent counselling.', category: 'Education & Literacy', date: daysOffsetISO(11), start: '09:30', end: '13:30', venue: 'Zilla Parishad School', address: 'Wai Cluster, Satara', capacity: 120, coordinator: 'Meera Nair', skills: 'Teaching, Crowd Support', volNeeded: 10, deadline: daysOffsetISO(8), contact: 'outreach@vidyasetu.org', visibility: 'Public', status: 'Upcoming', resourcesUsed: '110 Numeracy Kits', outcomeVerified: false, outcome: { achievements: 'Pending event date', challenges: 'None reported', feedback: 'N/A', lessons: 'N/A', followUp: 'Confirm school principal sign-off' } },
        { id: 'EVT-104', title: 'Environmental Awareness Drive', desc: 'Watershed clean-up and native sapling plantation.', category: 'Environment', date: daysOffsetISO(-8), start: '07:30', end: '11:30', venue: 'Mula Riverbank', address: 'Aundh, Pune', capacity: 90, coordinator: 'Vikram Kulkarni', skills: 'Field Logistics', volNeeded: 8, deadline: daysOffsetISO(-10), contact: 'eco@vidyasetu.org', visibility: 'Public', status: 'Completed', resourcesUsed: '150 Saplings, Gloves', outcomeVerified: false, outcome: { achievements: 'Sample claim: 148 saplings planted with 84 participants', challenges: 'Early morning water tanker delay', feedback: '4.8/5 community rating (Sample)', lessons: 'Stage tools the evening before', followUp: '30-day sapling survival audit' } },
        { id: 'EVT-105', title: 'Blood Donation Camp', desc: 'Voluntary blood drive with accredited hospital blood bank.', category: 'Health & Wellness', date: daysOffsetISO(18), start: '08:30', end: '15:00', venue: 'Community Civic Centre', address: 'Kothrud, Pune', capacity: 100, coordinator: 'Ananya Deshmukh', skills: 'Healthcare Support', volNeeded: 12, deadline: daysOffsetISO(15), contact: 'blooddrive@vidyasetu.org', visibility: 'Public', status: 'Upcoming', resourcesUsed: 'Sterile Donor Kits', outcomeVerified: false, outcome: { achievements: 'Hospital MOU signed (Sample)', challenges: 'Donor pre-screening awareness', feedback: 'Pending', lessons: 'N/A', followUp: 'Send eligibility checklist' } },
        { id: 'EVT-106', title: 'Community Food Distribution', desc: 'Dry grain & nutrition pack drive for migrant families.', category: 'Community Relief', date: daysOffsetISO(24), start: '10:00', end: '14:00', venue: 'Relief Depot B', address: 'Nashik Road, Nashik', capacity: 150, coordinator: 'Priya Sharma', skills: 'Distribution, Logistics', volNeeded: 14, deadline: daysOffsetISO(20), contact: 'relief@vidyasetu.org', visibility: 'Invite-Only', status: 'Draft', resourcesUsed: '150 Ration Sacks', outcomeVerified: false, outcome: { achievements: 'Draft inventory earmarked (Sample)', challenges: 'Awaiting ward list confirmation', feedback: 'Pending', lessons: 'N/A', followUp: 'Publish after depot check' } }
      ];

      const REGISTRATIONS = [
        { id: 'REG-501', eventId: 'EVT-101', name: 'Kiran Deshmukh', date: daysOffsetISO(-3), contact: 'k***@example.org · +91-98***210', status: 'Confirmed', attendance: 'Unmarked' },
        { id: 'REG-502', eventId: 'EVT-101', name: 'Pooja Sawant', date: daysOffsetISO(-2), contact: 'p***@example.org · +91-97***441', status: 'Pending', attendance: 'Unmarked' },
        { id: 'REG-503', eventId: 'EVT-101', name: 'Manish Verma', date: daysOffsetISO(-1), contact: 'm***@example.org · +91-99***812', status: 'Waitlisted', attendance: 'Unmarked' },
        { id: 'REG-504', eventId: 'EVT-102', name: 'Aditi Joshi', date: daysOffsetISO(-5), contact: 'a***@example.org · +91-91***305', status: 'Confirmed', attendance: 'Present' },
        { id: 'REG-505', eventId: 'EVT-102', name: 'Suresh More', date: daysOffsetISO(-4), contact: 's***@example.org · +91-96***118', status: 'Confirmed', attendance: 'Present' },
        { id: 'REG-506', eventId: 'EVT-104', name: 'Nandini Rao', date: daysOffsetISO(-14), contact: 'n***@example.org · +91-95***774', status: 'Confirmed', attendance: 'Present' },
        { id: 'REG-507', eventId: 'EVT-104', name: 'Deepak Shinde', date: daysOffsetISO(-12), contact: 'd***@example.org · +91-94***609', status: 'Cancelled', attendance: 'Absent' }
      ];

      const VOLUNTEER_ASSIGNMENTS = [
        { id: 'VA-201', eventId: 'EVT-101', name: 'Sneha Patil', role: 'Triage & Screening Desk', slot: '08:30–14:00', contact: 's***@vidyasetu.org', status: 'Confirmed', attendance: 'Unmarked' },
        { id: 'VA-202', eventId: 'EVT-101', name: 'Aarav Joshi', role: 'Registration & Queue Lead', slot: '08:30–14:00', contact: 'a***@vidyasetu.org', status: 'Assigned', attendance: 'Unmarked' },
        { id: 'VA-203', eventId: 'EVT-102', name: 'Riya Gokhale', role: 'Tablet Setup & Lab Support', slot: '10:00–16:00', contact: 'r***@vidyasetu.org', status: 'Checked In', attendance: 'Attended' },
        { id: 'VA-204', eventId: 'EVT-104', name: 'Kabir Deshpande', role: 'Sapling Logistics', slot: '07:00–11:30', contact: 'k***@vidyasetu.org', status: 'Completed', attendance: 'Attended' }
      ];

      const CAMPAIGNS = [
        { id: 'CMP-01', name: 'Support Rural Education', objective: 'Fund bilingual STEM workbooks and evening study kits for 12 rural schools.', start: daysOffsetISO(-45), end: daysOffsetISO(25), target: 500000, confirmed: 390000, pending: 25000, contributors: 142, project: 'Digital Learning Centres', status: 'Active' },
        { id: 'CMP-02', name: 'Winter Relief Campaign', objective: 'Provide insulated blankets and thermal kits to high-altitude hamlets.', start: daysOffsetISO(-30), end: daysOffsetISO(12), target: 350000, confirmed: 273000, pending: 18000, contributors: 96, project: 'Rural Maternal Health Drive', status: 'Active' },
        { id: 'CMP-03', name: 'Community Health Initiative', objective: 'Equip mobile maternal and primary screening camps across Satara.', start: daysOffsetISO(-60), end: daysOffsetISO(35), target: 600000, confirmed: 420000, pending: 30000, contributors: 118, project: 'Rural Maternal Health Drive', status: 'Active' },
        { id: 'CMP-04', name: 'Clean Water Awareness Campaign', objective: 'Community water testing kits and school filtration maintenance.', start: daysOffsetISO(-90), end: daysOffsetISO(-5), target: 400000, confirmed: 400000, pending: 0, contributors: 164, project: 'Clean Water Access', status: 'Completed' },
        { id: 'CMP-05', name: 'Digital Learning Access Drive', objective: 'Refurbished classroom tablets and offline curriculum servers.', start: daysOffsetISO(-20), end: daysOffsetISO(45), target: 450000, confirmed: 195000, pending: 15000, contributors: 64, project: 'Youth STEM & Career Bridge', status: 'Paused' }
      ];

      const ACTIVITIES = [
        { time: formatStamp(), text: 'Loaded Events & Campaigns Management workspace (Demo Preview).' },
        { time: daysOffsetISO(-1) + ' 17:15', text: 'Volunteer Riya Gokhale assigned to Digital Literacy Workshop.' },
        { time: daysOffsetISO(-2) + ' 14:30', text: 'Registration REG-501 confirmed for Community Health Awareness Camp.' },
        { time: daysOffsetISO(-5) + ' 11:00', text: 'Clean Water Awareness Campaign marked Completed (100% verified target).' }
      ];

      const state = {
        search: '',
        dateFilter: 'all',
        statusFilter: 'all',
        categoryFilter: 'all',
        sortBy: 'date-asc',
        selectedEventId: 'EVT-101',
        regStatusFilter: 'all',
        outcomeEventId: 'EVT-104',
        calView: 'month',
        calDate: new Date(now.getFullYear(), now.getMonth(), now.getDate())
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

      // --- Filtered Views ---
      function getFilteredEvents() {
        const q = state.search.trim().toLowerCase();
        const monthPrefix = TODAY_ISO.slice(0, 7);
        return EVENTS.filter(ev => {
          if (state.statusFilter !== 'all' && ev.status !== state.statusFilter) return false;
          if (state.categoryFilter !== 'all' && ev.category !== state.categoryFilter) return false;
          if (state.dateFilter === 'upcoming' && ev.date < TODAY_ISO) return false;
          if (state.dateFilter === 'past' && ev.date >= TODAY_ISO) return false;
          if (state.dateFilter === 'this-month' && !ev.date.startsWith(monthPrefix)) return false;
          if (q && !(ev.title.toLowerCase().includes(q) || ev.coordinator.toLowerCase().includes(q) || ev.address.toLowerCase().includes(q))) return false;
          return true;
        }).sort((a, b) => {
          if (state.sortBy === 'date-desc') return b.date.localeCompare(a.date);
          if (state.sortBy === 'name-asc') return a.title.localeCompare(b.title);
          if (state.sortBy === 'part-desc') {
            const ra = REGISTRATIONS.filter(r => r.eventId === a.id && r.status === 'Confirmed').length;
            const rb = REGISTRATIONS.filter(r => r.eventId === b.id && r.status === 'Confirmed').length;
            return rb - ra;
          }
          return a.date.localeCompare(b.date);
        });
      }

      function getFilteredCampaigns() {
        const q = state.search.trim().toLowerCase();
        return CAMPAIGNS.filter(c => !q || c.name.toLowerCase().includes(q) || c.project.toLowerCase().includes(q));
      }

      // --- Render KPIs (reconciled with live arrays) ---
      function renderKPIs() {
        const evs = getFilteredEvents();
        const camps = getFilteredCampaigns();
        const totalReg = REGISTRATIONS.filter(r => r.status !== 'Cancelled').length;
        const totalVolAssign = VOLUNTEER_ASSIGNMENTS.length;
        const totalTarget = camps.reduce((s, c) => s + c.target, 0);
        const totalRaised = camps.reduce((s, c) => s + c.confirmed, 0);
        const campPct = totalTarget ? Math.round((totalRaised / totalTarget) * 100) : 0;

        const kpis = [
          { label: 'Total Events', value: String(evs.length), sub: 'In current filter scope', icon: 'event' },
          { label: 'Upcoming Events', value: String(evs.filter(e => e.status === 'Upcoming').length), sub: 'Scheduled & published', icon: 'event_upcoming' },
          { label: 'Ongoing Events', value: String(evs.filter(e => e.status === 'Ongoing').length), sub: 'Active today', icon: 'sensors' },
          { label: 'Completed Events', value: String(evs.filter(e => e.status === 'Completed').length), sub: 'Outcomes logged', icon: 'event_available' },
          { label: 'Active Campaigns', value: String(camps.filter(c => c.status === 'Active').length), sub: 'Verified institutional flow', icon: 'campaign' },
          { label: 'Total Registrations', value: String(totalReg), sub: 'Confirmed, pending & waitlist', icon: 'how_to_reg' },
          { label: 'Volunteer Participation', value: String(totalVolAssign), sub: 'Assigned event shifts', icon: 'volunteer_activism' },
          { label: 'Campaign Progress', value: campPct + '%', sub: '₹' + (totalRaised / 100000).toFixed(1) + 'L / ₹' + (totalTarget / 100000).toFixed(1) + 'L confirmed', icon: 'trending_up' }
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

      // --- Render Events Table ---
      function renderEventsTable() {
        const tbody = document.getElementById('events-table-body');
        clearEl(tbody);
        const rows = getFilteredEvents();
        if (!rows.length) {
          const tr = el('tr');
          const td = el('td', 'py-8 px-4 text-center text-light-on-surface-variant', 'No events match the selected filters.');
          td.colSpan = 7;
          tr.appendChild(td);
          tbody.appendChild(tr);
          return;
        }

        const badgeMap = {
          Upcoming: 'bg-light-primary-container text-light-on-primary-container',
          Ongoing: 'bg-light-tertiary-container text-light-on-tertiary-container',
          Completed: 'bg-light-secondary-container text-light-on-secondary-container',
          Cancelled: 'bg-light-error-container text-light-on-error-container',
          Draft: 'bg-light-surface-container-high text-light-on-surface'
        };

        rows.forEach(ev => {
          const confirmedReg = REGISTRATIONS.filter(r => r.eventId === ev.id && r.status === 'Confirmed').length;
          const assignedVol = VOLUNTEER_ASSIGNMENTS.filter(v => v.eventId === ev.id).length;

          const tr = el('tr', 'hover:bg-light-surface-container-low/60');
          const td1 = el('td', 'py-3 px-4');
          td1.appendChild(el('div', 'font-label text-label-md text-light-on-surface', ev.title));
          td1.appendChild(el('div', 'font-body text-label-sm text-light-on-surface-variant', ev.category));
          tr.appendChild(td1);

          const td2 = el('td', 'py-3 px-4 font-mono text-label-sm tabular-nums');
          td2.appendChild(el('div', 'text-light-on-surface', ev.date));
          td2.appendChild(el('div', 'text-light-on-surface-variant', ev.start + ' – ' + ev.end));
          tr.appendChild(td2);

          const td3 = el('td', 'py-3 px-4');
          td3.appendChild(el('div', 'text-light-on-surface', ev.venue));
          td3.appendChild(el('div', 'text-label-sm text-light-on-surface-variant', ev.coordinator));
          tr.appendChild(td3);

          tr.appendChild(el('td', 'py-3 px-4 text-right font-mono text-label-sm tabular-nums', confirmedReg + ' / ' + ev.capacity));
          tr.appendChild(el('td', 'py-3 px-4 text-right font-mono text-label-sm tabular-nums', assignedVol + ' / ' + ev.volNeeded));

          const tdSt = el('td', 'py-3 px-4');
          tdSt.appendChild(el('span', 'inline-flex px-2.5 py-0.5 rounded-full font-label text-label-sm ' + (badgeMap[ev.status] || ''), ev.status));
          tr.appendChild(tdSt);

          const tdAct = el('td', 'py-3 px-4 text-right');
          const wrap = el('div', 'inline-flex flex-wrap justify-end gap-1');

          function mkBtn(label, cls, fn) {
            const b = el('button', 'px-2 py-1 rounded-full font-label text-label-sm ' + cls, label);
            b.type = 'button';
            b.addEventListener('click', fn);
            return b;
          }

          wrap.appendChild(mkBtn('View', 'border border-light-outline-variant text-light-primary hover:bg-light-surface-container', () => openEventDetail(ev)));
          wrap.appendChild(mkBtn('Edit', 'border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container', () => openEventForm(ev)));
          wrap.appendChild(mkBtn('Registrations', 'border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container', () => {
            state.selectedEventId = ev.id;
            document.getElementById('reg-event-select').value = ev.id;
            renderRegistrations();
            renderVolunteers();
            document.getElementById('registration-management').scrollIntoView({ behavior: 'smooth' });
          }));
          wrap.appendChild(mkBtn('Volunteers', 'border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container', () => {
            state.selectedEventId = ev.id;
            document.getElementById('reg-event-select').value = ev.id;
            renderRegistrations();
            renderVolunteers();
            document.getElementById('volunteer-coordination').scrollIntoView({ behavior: 'smooth' });
          }));
          if (ev.status !== 'Completed' && ev.status !== 'Cancelled') {
            wrap.appendChild(mkBtn('Complete', 'bg-light-primary text-light-on-primary', () => confirmAction('Mark "' + ev.title + '" as Completed?', () => {
              ev.status = 'Completed';
              logActivity('Event "' + ev.title + '" marked Completed.');
              refreshAll();
            })));
            wrap.appendChild(mkBtn('Cancel', 'bg-light-error-container text-light-on-error-container', () => confirmAction('Cancel event "' + ev.title + '"?', () => {
              ev.status = 'Cancelled';
              logActivity('Event "' + ev.title + '" cancelled.');
              refreshAll();
            })));
          }
          tdAct.appendChild(wrap);
          tr.appendChild(tdAct);
          tbody.appendChild(tr);
        });
      }

      // --- Populate Event Selectors ---
      function syncEventSelectors() {
        const regSel = document.getElementById('reg-event-select');
        const outSel = document.getElementById('outcome-event-select');
        clearEl(regSel);
        clearEl(outSel);
        EVENTS.forEach(ev => {
          const o1 = el('option', '', ev.title + ' (' + ev.date + ')');
          o1.value = ev.id;
          if (ev.id === state.selectedEventId) o1.selected = true;
          regSel.appendChild(o1);

          const o2 = el('option', '', ev.title + ' (' + ev.status + ')');
          o2.value = ev.id;
          if (ev.id === state.outcomeEventId) o2.selected = true;
          outSel.appendChild(o2);
        });
      }

      // --- Render Registrations ---
      function renderRegistrations() {
        const ev = EVENTS.find(e => e.id === state.selectedEventId) || EVENTS[0];
        const allForEv = REGISTRATIONS.filter(r => r.eventId === ev.id);
        const confirmedCount = allForEv.filter(r => r.status === 'Confirmed').length;
        document.getElementById('reg-capacity-badge').textContent = confirmedCount + ' / ' + ev.capacity + ' confirmed';

        const filtered = allForEv.filter(r => state.regStatusFilter === 'all' || r.status === state.regStatusFilter);
        const tbody = document.getElementById('registrations-table-body');
        clearEl(tbody);

        if (!filtered.length) {
          const tr = el('tr');
          const td = el('td', 'py-6 px-3 text-center text-light-on-surface-variant', 'No registrations for this event/status.');
          td.colSpan = 4;
          tr.appendChild(td);
          tbody.appendChild(tr);
          return;
        }

        filtered.forEach(r => {
          const tr = el('tr');
          const td1 = el('td', 'py-2.5 px-3');
          td1.appendChild(el('div', 'font-label text-label-sm text-light-on-surface', r.name + ' (' + r.id + ')'));
          td1.appendChild(el('div', 'font-mono text-label-sm text-light-on-surface-variant', r.contact));
          tr.appendChild(td1);

          tr.appendChild(el('td', 'py-2.5 px-3 font-label text-label-sm', r.status));
          tr.appendChild(el('td', 'py-2.5 px-3 font-label text-label-sm', r.attendance));

          const tdAct = el('td', 'py-2.5 px-3 text-right');
          const wrap = el('div', 'inline-flex flex-wrap justify-end gap-1');

          function actBtn(label, fn) {
            const b = el('button', 'px-2 py-0.5 rounded-full border border-light-outline-variant font-label text-label-sm hover:bg-light-surface-container', label);
            b.type = 'button';
            b.addEventListener('click', fn);
            return b;
          }

          if (r.status === 'Pending' || r.status === 'Waitlisted') {
            wrap.appendChild(actBtn('Confirm', () => {
              if (r.status === 'Cancelled') {
                showBanner('Cancelled registrations cannot be confirmed.');
                return;
              }
              const liveConfirmedCount = REGISTRATIONS.filter(item => item.eventId === ev.id && item.status === 'Confirmed').length;
              if (liveConfirmedCount >= ev.capacity) {
                showBanner('Event "' + ev.title + '" is at full capacity (' + ev.capacity + '). Participant remains ' + r.status + '.');
                return;
              }
              r.status = 'Confirmed';
              logActivity('Registration ' + r.id + ' (' + r.name + ') confirmed for "' + ev.title + '".');
              refreshAll();
            }));
          }
          if (r.status === 'Pending' || r.status === 'Confirmed') {
            wrap.appendChild(actBtn('Waitlist', () => {
              if (r.status === 'Cancelled') {
                showBanner('Cancelled registrations cannot be waitlisted.');
                return;
              }
              r.status = 'Waitlisted';
              r.attendance = 'Unmarked';
              logActivity('Registration ' + r.id + ' moved to Waitlist.');
              refreshAll();
            }));
          }
          if (r.status !== 'Cancelled') {
            wrap.appendChild(actBtn('Cancel', () => {
              r.status = 'Cancelled';
              r.attendance = 'Unmarked';
              logActivity('Registration ' + r.id + ' cancelled.');
              refreshAll();
            }));
          }
          if (r.status === 'Confirmed') {
            wrap.appendChild(actBtn(r.attendance === 'Present' ? 'Mark Absent' : 'Mark Present', () => {
              r.attendance = r.attendance === 'Present' ? 'Absent' : 'Present';
              renderRegistrations();
              renderOutcomes();
            }));
          }
          tdAct.appendChild(wrap);
          tr.appendChild(tdAct);
          tbody.appendChild(tr);
        });
      }

      // --- Render Volunteers ---
      function renderVolunteers() {
        const ev = EVENTS.find(e => e.id === state.selectedEventId) || EVENTS[0];
        const list = VOLUNTEER_ASSIGNMENTS.filter(v => v.eventId === ev.id);
        document.getElementById('vol-slot-badge').textContent = list.length + ' / ' + ev.volNeeded + ' assigned';

        const tbody = document.getElementById('volunteers-table-body');
        clearEl(tbody);
        if (!list.length) {
          const tr = el('tr');
          const td = el('td', 'py-6 px-3 text-center text-light-on-surface-variant', 'No volunteers assigned to this event yet.');
          td.colSpan = 4;
          tr.appendChild(td);
          tbody.appendChild(tr);
          return;
        }

        list.forEach(v => {
          const tr = el('tr');
          const td1 = el('td', 'py-2.5 px-3');
          td1.appendChild(el('div', 'font-label text-label-sm text-light-on-surface', v.name));
          td1.appendChild(el('div', 'font-mono text-label-sm text-light-on-surface-variant', v.slot + ' · ' + v.contact));
          tr.appendChild(td1);
          tr.appendChild(el('td', 'py-2.5 px-3 text-light-on-surface', v.role));
          tr.appendChild(el('td', 'py-2.5 px-3 font-label text-label-sm', v.status + ' (' + v.attendance + ')'));

          const tdAct = el('td', 'py-2.5 px-3 text-right');
          const wrap = el('div', 'inline-flex flex-wrap justify-end gap-1');

          if (v.status === 'Assigned') {
            const confirmVolBtn = el('button', 'px-2 py-0.5 rounded-full border border-light-outline-variant font-label text-label-sm hover:bg-light-surface-container', 'Confirm');
            confirmVolBtn.type = 'button';
            confirmVolBtn.addEventListener('click', () => {
              v.status = 'Confirmed';
              logActivity('Volunteer ' + v.name + ' confirmed for "' + ev.title + '".');
              refreshAll();
            });
            wrap.appendChild(confirmVolBtn);
          } else if ((v.status === 'Confirmed' || v.status === 'Checked In') && v.attendance !== 'Attended') {
            const nextBtn = el('button', 'px-2 py-0.5 rounded-full border border-light-outline-variant font-label text-label-sm hover:bg-light-surface-container', 'Mark Attended');
            nextBtn.type = 'button';
            nextBtn.addEventListener('click', () => {
              if (v.status === 'Cancelled' || v.status === 'Assigned') {
                showBanner('Only confirmed or checked-in volunteers can be marked attended.');
                return;
              }
              if (v.attendance === 'Attended' || v.status === 'Completed') {
                showBanner('Attendance has already been recorded for ' + v.name + '.');
                return;
              }
              v.attendance = 'Attended';
              v.status = 'Completed';
              logActivity('Volunteer ' + v.name + ' marked Attended for "' + ev.title + '".');
              refreshAll();
            });
            wrap.appendChild(nextBtn);
          }

          const rmBtn = el('button', 'px-2 py-0.5 rounded-full bg-light-error-container text-light-on-error-container font-label text-label-sm', 'Remove');
          rmBtn.type = 'button';
          rmBtn.addEventListener('click', () => {
            const idx = VOLUNTEER_ASSIGNMENTS.indexOf(v);
            if (idx >= 0) VOLUNTEER_ASSIGNMENTS.splice(idx, 1);
            logActivity('Volunteer ' + v.name + ' removed from "' + ev.title + '".');
            refreshAll();
          });

          wrap.appendChild(rmBtn);
          tdAct.appendChild(wrap);
          tr.appendChild(tdAct);
          tbody.appendChild(tr);
        });
      }

      document.getElementById('assign-vol-form').addEventListener('submit', e => {
        e.preventDefault();
        const ev = EVENTS.find(item => item.id === state.selectedEventId) || EVENTS[0];
        const name = document.getElementById('assign-vol-name').value;
        const role = document.getElementById('assign-vol-role').value.trim();
        if (!role) return;
        const duplicate = VOLUNTEER_ASSIGNMENTS.some(v => v.eventId === ev.id && v.name === name && v.status !== 'Cancelled');
        if (duplicate) {
          showBanner('Volunteer "' + name + '" is already assigned to "' + ev.title + '".');
          return;
        }
        VOLUNTEER_ASSIGNMENTS.unshift({
          id: 'VA-' + (nextVolSeq++),
          eventId: ev.id,
          name: name,
          role: role,
          slot: ev.start + '–' + ev.end,
          contact: name[0].toLowerCase() + '***@vidyasetu.org',
          status: 'Assigned',
          attendance: 'Unmarked'
        });
        document.getElementById('assign-vol-role').value = '';
        logActivity('Volunteer ' + name + ' assigned to "' + ev.title + '" (' + role + '). Hours not auto-credited.');
        refreshAll();
      });

      // --- Render Campaigns ---
      function renderCampaigns() {
        const grid = document.getElementById('campaigns-grid');
        clearEl(grid);
        const rows = getFilteredCampaigns();
        if (!rows.length) {
          grid.appendChild(el('p', 'col-span-full text-center py-6 text-light-on-surface-variant', 'No campaigns match the search filter.'));
          return;
        }
        rows.forEach(c => {
          const pct = Math.min(100, Math.round((c.confirmed / c.target) * 100));
          const card = el('article', 'h-full p-gutter-md rounded-xl bg-light-surface-container-low border border-light-outline-variant flex flex-col justify-between gap-3');
          const top = el('div', 'flex flex-col gap-1.5');
          const head = el('div', 'flex items-center justify-between gap-2');
          head.appendChild(el('span', 'font-label text-label-sm text-light-secondary', c.project));
          const stCls = c.status === 'Active' ? 'bg-light-primary-container text-light-on-primary-container' : (c.status === 'Completed' ? 'bg-light-secondary-container text-light-on-secondary-container' : 'bg-light-tertiary-container text-light-on-tertiary-container');
          head.appendChild(el('span', 'px-2 py-0.5 rounded-full font-label text-label-sm ' + stCls, c.status));
          top.appendChild(head);
          top.appendChild(el('h3', 'font-headline text-title-lg text-light-on-surface', c.name));
          top.appendChild(el('p', 'font-body text-body-sm text-light-on-surface-variant', c.objective));

          const prog = el('div', 'flex flex-col gap-1');
          const pHead = el('div', 'flex justify-between font-mono text-label-sm tabular-nums');
          pHead.appendChild(el('span', 'text-light-on-surface', 'Raised: ₹' + c.confirmed.toLocaleString()));
          pHead.appendChild(el('span', 'text-light-on-surface-variant', pct + '% of ₹' + c.target.toLocaleString()));
          const barBg = el('div', 'w-full h-2 rounded-full bg-light-surface-container-high overflow-hidden');
          const barFill = el('div', 'h-full rounded-full bg-light-primary');
          barFill.style.width = pct + '%';
          barBg.appendChild(barFill);
          prog.appendChild(pHead);
          prog.appendChild(barBg);
          prog.appendChild(el('span', 'font-mono text-label-sm text-light-on-surface-variant', 'Pending payments: ₹' + c.pending.toLocaleString() + ' · ' + c.contributors + ' contributors'));
          top.appendChild(prog);

          const actions = el('div', 'pt-2 border-t border-light-outline-variant flex flex-wrap gap-1.5');
          function cBtn(label, cls, fn) {
            const b = el('button', 'px-2.5 py-1 rounded-full font-label text-label-sm ' + cls, label);
            b.type = 'button';
            b.addEventListener('click', fn);
            return b;
          }
          actions.appendChild(cBtn('Details', 'border border-light-outline-variant text-light-primary', () => openCampaignDetail(c)));
          actions.appendChild(cBtn('Edit', 'border border-light-outline-variant text-light-on-surface', () => openCampaignForm(c)));
          if (c.status === 'Active') {
            actions.appendChild(cBtn('Pause', 'bg-light-tertiary-container text-light-on-tertiary-container', () => {
              c.status = 'Paused';
              logActivity('Campaign "' + c.name + '" paused.');
              refreshAll();
            }));
          } else if (c.status === 'Paused') {
            actions.appendChild(cBtn('Resume', 'bg-light-primary text-light-on-primary', () => {
              c.status = 'Active';
              logActivity('Campaign "' + c.name + '" resumed.');
              refreshAll();
            }));
          }
          if (c.status !== 'Completed') {
            actions.appendChild(cBtn('Close', 'border border-light-outline-variant text-light-on-surface', () => {
              const msg = c.end > TODAY_ISO
                ? 'Campaign "' + c.name + '" is scheduled until ' + c.end + '. Close and mark as Completed early?'
                : 'Mark campaign "' + c.name + '" as Completed?';
              confirmAction(msg, () => {
                c.status = 'Completed';
                logActivity('Campaign "' + c.name + '" closed as Completed' + (c.end > TODAY_ISO ? ' (early closure).' : '.'));
                refreshAll();
              });
            }));
          }

          card.appendChild(top);
          card.appendChild(actions);
          grid.appendChild(card);
        });
      }

      // --- Render Calendar ---
      function renderCalendar() {
        const grid = document.getElementById('calendar-grid');
        clearEl(grid);
        const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
        const shortMonths = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

        ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].forEach(d => {
          grid.appendChild(el('div', 'text-center font-label text-label-sm text-light-on-surface-variant py-1', d));
        });

        const dayDates = [];
        if (state.calView === 'week') {
          const weekStart = new Date(state.calDate.getFullYear(), state.calDate.getMonth(), state.calDate.getDate() - state.calDate.getDay());
          const weekEnd = new Date(weekStart.getFullYear(), weekStart.getMonth(), weekStart.getDate() + 6);
          document.getElementById('calendar-period-label').textContent =
            shortMonths[weekStart.getMonth()] + ' ' + weekStart.getDate() + ' – ' +
            shortMonths[weekEnd.getMonth()] + ' ' + weekEnd.getDate() + ', ' + weekEnd.getFullYear() + ' · Weekly View';
          for (let i = 0; i < 7; i++) {
            dayDates.push(new Date(weekStart.getFullYear(), weekStart.getMonth(), weekStart.getDate() + i));
          }
        } else {
          const y = state.calDate.getFullYear();
          const m = state.calDate.getMonth();
          document.getElementById('calendar-period-label').textContent = monthNames[m] + ' ' + y + ' · Monthly View';
          const firstDay = new Date(y, m, 1).getDay();
          const daysInMonth = new Date(y, m + 1, 0).getDate();
          for (let i = 0; i < firstDay; i++) grid.appendChild(el('div', 'min-h-[68px] rounded-lg bg-light-surface-container-low/40'));
          for (let day = 1; day <= daysInMonth; day++) dayDates.push(new Date(y, m, day));
        }

        dayDates.forEach(dObj => {
          const iso = toISODate(dObj);
          const cell = el('div', 'min-h-[68px] p-1.5 rounded-lg border ' + (iso === TODAY_ISO ? 'border-light-primary bg-light-primary-container/30' : 'border-light-outline-variant bg-light-surface-container-low') + ' flex flex-col gap-1');
          cell.appendChild(el('span', 'font-mono text-label-sm tabular-nums text-light-on-surface', String(dObj.getDate())));

          EVENTS.filter(e => e.date === iso).forEach(ev => {
            const b = el('button', 'text-left px-1.5 py-0.5 rounded bg-light-primary text-light-on-primary font-label text-label-sm truncate', ev.title);
            b.type = 'button';
            b.addEventListener('click', () => openEventDetail(ev));
            cell.appendChild(b);
          });
          EVENTS.filter(e => e.deadline === iso).forEach(ev => {
            cell.appendChild(el('span', 'px-1.5 py-0.5 rounded bg-light-secondary text-light-on-secondary font-label text-label-sm truncate', 'Reg Due: ' + ev.title));
          });
          CAMPAIGNS.filter(c => c.end === iso).forEach(c => {
            cell.appendChild(el('span', 'px-1.5 py-0.5 rounded bg-accent text-on-accent font-label text-label-sm truncate', 'Camp Due: ' + c.name));
          });
          grid.appendChild(cell);
        });
      }

      // --- Render Outcomes ---
      function renderOutcomes() {
        const ev = EVENTS.find(e => e.id === state.outcomeEventId) || EVENTS[0];
        const confirmed = REGISTRATIONS.filter(r => r.eventId === ev.id && r.status === 'Confirmed').length;
        const present = REGISTRATIONS.filter(r => r.eventId === ev.id && r.attendance === 'Present').length;
        const vols = VOLUNTEER_ASSIGNMENTS.filter(v => v.eventId === ev.id).length;

        const badge = document.getElementById('outcome-verified-badge');
        badge.textContent = ev.outcomeVerified ? 'Verified Outcome' : 'Sample Demo Data';
        badge.className = ev.outcomeVerified
          ? 'px-2.5 py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm'
          : 'px-2.5 py-0.5 rounded-full bg-light-tertiary-container text-light-on-tertiary-container font-label text-label-sm';

        const strip = document.getElementById('outcome-metrics-strip');
        clearEl(strip);
        [
          { k: 'Expected / Confirmed', v: ev.capacity + ' / ' + confirmed },
          { k: 'Logged Attendance (In-App)', v: String(present) + (ev.outcomeVerified ? ' (Verified)' : ' (Unverified Demo)') },
          { k: 'Volunteers Assigned', v: vols + ' / ' + ev.volNeeded },
          { k: 'Resources Used', v: ev.resourcesUsed || 'None logged' }
        ].forEach(item => {
          const box = el('div', 'p-2.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant');
          box.appendChild(el('div', 'font-label text-label-sm text-light-on-surface-variant', item.k));
          box.appendChild(el('div', 'font-label text-label-md text-light-on-surface tabular-nums', item.v));
          strip.appendChild(box);
        });

        document.getElementById('out-achievements').value = ev.outcome.achievements;
        document.getElementById('out-challenges').value = ev.outcome.challenges;
        document.getElementById('out-feedback').value = ev.outcome.feedback;
        document.getElementById('out-lessons').value = ev.outcome.lessons;
        document.getElementById('out-followup').value = ev.outcome.followUp;
        document.getElementById('out-verified-check').checked = Boolean(ev.outcomeVerified);
      }

      document.getElementById('outcome-notes-form').addEventListener('submit', e => {
        e.preventDefault();
        const ev = EVENTS.find(item => item.id === state.outcomeEventId) || EVENTS[0];
        ev.outcomeVerified = document.getElementById('out-verified-check').checked;
        ev.outcome = {
          achievements: document.getElementById('out-achievements').value.trim(),
          challenges: document.getElementById('out-challenges').value.trim(),
          feedback: document.getElementById('out-feedback').value.trim(),
          lessons: document.getElementById('out-lessons').value.trim(),
          followUp: document.getElementById('out-followup').value.trim()
        };
        renderOutcomes();
        logActivity('Outcome notes ' + (ev.outcomeVerified ? 'verified' : 'saved as draft') + ' for "' + ev.title + '".');
        showBanner('Outcome notes ' + (ev.outcomeVerified ? 'marked verified' : 'saved as unverified demo notes') + ' for "' + ev.title + '".');
      });

      // --- Render Activity History ---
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

      // --- Accessible Modals with Focus Trap ---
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
      ['event-form-modal', 'campaign-form-modal', 'detail-modal'].forEach(id => {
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

      // --- Event Create / Edit ---
      function openEventForm(ev) {
        document.getElementById('ev-form-error').hidden = true;
        document.getElementById('event-form-title').textContent = ev ? 'Edit Event' : 'Create Event';
        document.getElementById('ev-edit-id').value = ev ? ev.id : '';
        document.getElementById('ev-title').value = ev ? ev.title : '';
        document.getElementById('ev-desc').value = ev ? ev.desc : '';
        document.getElementById('ev-cat').value = ev ? ev.category : 'Health & Wellness';
        document.getElementById('ev-date').value = ev ? ev.date : daysOffsetISO(7);
        document.getElementById('ev-start').value = ev ? ev.start : '09:00';
        document.getElementById('ev-end').value = ev ? ev.end : '13:00';
        document.getElementById('ev-venue').value = ev ? ev.venue : '';
        document.getElementById('ev-address').value = ev ? ev.address : '';
        document.getElementById('ev-capacity').value = ev ? ev.capacity : 60;
        document.getElementById('ev-coord').value = ev ? ev.coordinator : 'Meera Nair';
        document.getElementById('ev-skills').value = ev ? ev.skills : '';
        document.getElementById('ev-vol-needed').value = ev ? ev.volNeeded : 6;
        document.getElementById('ev-deadline').value = ev ? ev.deadline : daysOffsetISO(5);
        document.getElementById('ev-contact').value = ev ? ev.contact : 'events@vidyasetu.org';
        document.getElementById('ev-visibility').value = ev ? ev.visibility : 'Public';
        document.getElementById('ev-historical').checked = false;
        openModal('event-form-modal', 'event-form-title');
      }

      function saveEvent(publishStatus) {
        const err = document.getElementById('ev-form-error');
        const id = document.getElementById('ev-edit-id').value;
        const title = document.getElementById('ev-title').value.trim();
        const desc = document.getElementById('ev-desc').value.trim();
        const date = document.getElementById('ev-date').value;
        const start = document.getElementById('ev-start').value;
        const end = document.getElementById('ev-end').value;
        const venue = document.getElementById('ev-venue').value.trim();
        const address = document.getElementById('ev-address').value.trim();
        const capRaw = document.getElementById('ev-capacity').value.trim();
        const cap = Number(capRaw);
        const coord = document.getElementById('ev-coord').value.trim();
        const volNeededRaw = document.getElementById('ev-vol-needed').value.trim();
        const volNeeded = Number(volNeededRaw);
        const deadline = document.getElementById('ev-deadline').value;
        const contact = document.getElementById('ev-contact').value.trim();
        const historical = document.getElementById('ev-historical').checked;

        if (!title || !desc || !date || !start || !end || !venue || !address || !coord || !deadline || !contact) {
          err.textContent = 'Please complete all required fields.';
          err.hidden = false;
          return;
        }
        if (end <= start) {
          err.textContent = 'End time must be later than start time.';
          err.hidden = false;
          return;
        }
        if (deadline > date) {
          err.textContent = 'Registration deadline cannot be after the event date.';
          err.hidden = false;
          return;
        }
        if (capRaw === '' || !Number.isFinite(cap) || !Number.isInteger(cap) || cap <= 0) {
          err.textContent = 'Maximum participant capacity must be a positive whole number.';
          err.hidden = false;
          return;
        }
        if (volNeededRaw === '' || !Number.isFinite(volNeeded) || !Number.isInteger(volNeeded) || volNeeded < 0) {
          err.textContent = 'Volunteers needed must be a non-negative whole number.';
          err.hidden = false;
          return;
        }
        if (!id && !historical && date < TODAY_ISO) {
          err.textContent = 'Past dates cannot be used unless creating a historical record.';
          err.hidden = false;
          return;
        }
        err.hidden = true;

        const payload = {
          title, desc,
          category: document.getElementById('ev-cat').value,
          date, start, end, venue, address,
          capacity: cap,
          coordinator: coord,
          skills: document.getElementById('ev-skills').value.trim(),
          volNeeded: volNeeded,
          deadline, contact,
          visibility: document.getElementById('ev-visibility').value,
          status: publishStatus
        };

        if (id) {
          const target = EVENTS.find(e => e.id === id);
          Object.assign(target, payload);
          logActivity('Event "' + title + '" updated (' + publishStatus + ').');
        } else {
          EVENTS.unshift(Object.assign({ id: 'EVT-' + (nextEventSeq++), resourcesUsed: 'TBD', outcomeVerified: false, outcome: { achievements: 'Pending', challenges: 'None', feedback: 'Pending', lessons: 'N/A', followUp: 'N/A' } }, payload));
          logActivity('Event "' + title + '" created (' + publishStatus + ').');
        }
        closeModal('event-form-modal');
        refreshAll();
      }

      document.getElementById('open-create-event-btn').addEventListener('click', () => openEventForm(null));
      document.getElementById('ev-save-draft-btn').addEventListener('click', () => saveEvent('Draft'));
      document.getElementById('event-form').addEventListener('submit', e => { e.preventDefault(); saveEvent('Upcoming'); });

      // --- Campaign Create / Edit ---
      function openCampaignForm(c) {
        document.getElementById('camp-form-error').hidden = true;
        document.getElementById('campaign-form-title').textContent = c ? 'Edit Campaign' : 'Create Campaign';
        document.getElementById('camp-edit-id').value = c ? c.id : '';
        document.getElementById('camp-name').value = c ? c.name : '';
        document.getElementById('camp-obj').value = c ? c.objective : '';
        document.getElementById('camp-start').value = c ? c.start : TODAY_ISO;
        document.getElementById('camp-end').value = c ? c.end : daysOffsetISO(30);
        document.getElementById('camp-target').value = c ? c.target : 300000;
        document.getElementById('camp-project').value = c ? c.project : 'Digital Learning Centres';
        document.getElementById('camp-historical').checked = false;
        openModal('campaign-form-modal', 'campaign-form-title');
      }

      document.getElementById('open-create-campaign-btn').addEventListener('click', () => openCampaignForm(null));
      document.getElementById('campaign-form').addEventListener('submit', e => {
        e.preventDefault();
        const err = document.getElementById('camp-form-error');
        const id = document.getElementById('camp-edit-id').value;
        const name = document.getElementById('camp-name').value.trim();
        const objective = document.getElementById('camp-obj').value.trim();
        const start = document.getElementById('camp-start').value;
        const end = document.getElementById('camp-end').value;
        const targetRaw = document.getElementById('camp-target').value.trim();
        const target = Number(targetRaw);
        const project = document.getElementById('camp-project').value;
        const historical = document.getElementById('camp-historical').checked;

        if (!name || !objective || !start || !end) {
          err.textContent = 'Please complete all required campaign fields.';
          err.hidden = false;
          return;
        }
        if (end < start) {
          err.textContent = 'Campaign end date cannot be before start date.';
          err.hidden = false;
          return;
        }
        if (!id && !historical && start < TODAY_ISO) {
          err.textContent = 'New campaigns cannot start in the past unless creating a historical record.';
          err.hidden = false;
          return;
        }
        if (targetRaw === '' || !Number.isFinite(target) || target < 1000) {
          err.textContent = 'Target amount must be at least ₹1,000.';
          err.hidden = false;
          return;
        }
        err.hidden = true;
        if (id) {
          const item = CAMPAIGNS.find(c => c.id === id);
          Object.assign(item, { name, objective, start, end, target, project });
          logActivity('Campaign "' + name + '" updated.');
        } else {
          CAMPAIGNS.unshift({ id: 'CMP-' + String(nextCampSeq++).padStart(2, '0'), name, objective, start, end, target, confirmed: 0, pending: 0, contributors: 0, project, status: 'Active' });
          logActivity('Campaign "' + name + '" launched.');
        }
        closeModal('campaign-form-modal');
        refreshAll();
      });

      // --- Detail & Confirmation Modals ---
      function openEventDetail(ev) {
        document.getElementById('detail-modal-eyebrow').textContent = ev.category + ' · ' + ev.status;
        document.getElementById('detail-modal-title').textContent = ev.title;
        const body = document.getElementById('detail-modal-body');
        clearEl(body);
        [
          ['Description', ev.desc],
          ['Schedule', ev.date + ' · ' + ev.start + ' – ' + ev.end],
          ['Venue', ev.venue + ' (' + ev.address + ')'],
          ['Coordinator', ev.coordinator + ' · ' + ev.contact],
          ['Capacity & Deadline', ev.capacity + ' participants · Reg due ' + ev.deadline],
          ['Volunteer Needs', ev.volNeeded + ' volunteers (' + (ev.skills || 'General') + ')']
        ].forEach(([k, v]) => {
          const p = el('p');
          p.appendChild(el('strong', 'text-light-on-surface', k + ': '));
          p.appendChild(el('span', 'text-light-on-surface-variant', v));
          body.appendChild(p);
        });
        const foot = document.getElementById('detail-modal-footer');
        clearEl(foot);
        const closeB = el('button', 'px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md', 'Close');
        closeB.type = 'button';
        closeB.addEventListener('click', () => closeModal('detail-modal'));
        foot.appendChild(closeB);
        openModal('detail-modal', 'detail-modal-title');
      }

      function openCampaignDetail(c) {
        document.getElementById('detail-modal-eyebrow').textContent = c.project + ' · ' + c.status;
        document.getElementById('detail-modal-title').textContent = c.name;
        const body = document.getElementById('detail-modal-body');
        clearEl(body);
        [
          ['Objective', c.objective],
          ['Dates', c.start + ' to ' + c.end],
          ['Target Amount', '₹' + c.target.toLocaleString()],
          ['Confirmed Donations (Actual Raised)', '₹' + c.confirmed.toLocaleString()],
          ['Pending Payments (Excluded)', '₹' + c.pending.toLocaleString()],
          ['Contributors', String(c.contributors)]
        ].forEach(([k, v]) => {
          const p = el('p');
          p.appendChild(el('strong', 'text-light-on-surface', k + ': '));
          p.appendChild(el('span', 'text-light-on-surface-variant', v));
          body.appendChild(p);
        });
        const foot = document.getElementById('detail-modal-footer');
        clearEl(foot);
        const closeB = el('button', 'px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md', 'Close');
        closeB.type = 'button';
        closeB.addEventListener('click', () => closeModal('detail-modal'));
        foot.appendChild(closeB);
        openModal('detail-modal', 'detail-modal-title');
      }

      function confirmAction(message, onConfirm) {
        document.getElementById('detail-modal-eyebrow').textContent = 'Confirm Action';
        document.getElementById('detail-modal-title').textContent = 'Please Confirm';
        const body = document.getElementById('detail-modal-body');
        clearEl(body);
        body.appendChild(el('p', '', message));
        const foot = document.getElementById('detail-modal-footer');
        clearEl(foot);
        const cancelB = el('button', 'px-4 py-2 rounded-full border border-light-outline-variant font-label text-label-md', 'Keep As Is');
        cancelB.type = 'button';
        cancelB.addEventListener('click', () => closeModal('detail-modal'));
        const okB = el('button', 'px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md', 'Confirm');
        okB.type = 'button';
        okB.addEventListener('click', () => { closeModal('detail-modal'); onConfirm(); });
        foot.appendChild(cancelB);
        foot.appendChild(okB);
        openModal('detail-modal', 'detail-modal-title');
      }

      // --- Listeners ---
      function refreshAll() {
        syncEventSelectors();
        renderKPIs();
        renderEventsTable();
        renderRegistrations();
        renderVolunteers();
        renderCampaigns();
        renderCalendar();
        renderOutcomes();
        renderActivity();
      }

      document.getElementById('header-search-input').addEventListener('input', e => {
        state.search = e.target.value;
        document.getElementById('filter-search').value = state.search;
        refreshAll();
      });
      document.getElementById('filter-search').addEventListener('input', e => {
        state.search = e.target.value;
        document.getElementById('header-search-input').value = state.search;
        refreshAll();
      });
      document.getElementById('filter-date').addEventListener('change', e => { state.dateFilter = e.target.value; refreshAll(); });
      document.getElementById('filter-status').addEventListener('change', e => {
        state.statusFilter = e.target.value;
        document.querySelectorAll('.ev-pill').forEach(b => {
          const active = b.getAttribute('data-ev-status') === state.statusFilter;
          b.className = active ? 'ev-pill px-3 py-1 rounded-full font-label text-label-sm bg-light-primary text-light-on-primary' : 'ev-pill px-3 py-1 rounded-full font-label text-label-sm border border-light-outline-variant bg-light-surface-container-low text-light-on-surface';
          b.setAttribute('aria-pressed', String(active));
        });
        refreshAll();
      });
      document.getElementById('filter-category').addEventListener('change', e => { state.categoryFilter = e.target.value; refreshAll(); });
      document.getElementById('filter-sort').addEventListener('change', e => { state.sortBy = e.target.value; refreshAll(); });

      document.getElementById('reset-filters-btn').addEventListener('click', () => {
        state.search = ''; state.dateFilter = 'all'; state.statusFilter = 'all'; state.categoryFilter = 'all'; state.sortBy = 'date-asc';
        document.getElementById('filter-search').value = '';
        document.getElementById('header-search-input').value = '';
        document.getElementById('filter-date').value = 'all';
        document.getElementById('filter-status').value = 'all';
        document.getElementById('filter-category').value = 'all';
        document.getElementById('filter-sort').value = 'date-asc';
        document.querySelectorAll('.ev-pill').forEach(b => {
          const isAll = b.getAttribute('data-ev-status') === 'all';
          b.className = isAll ? 'ev-pill px-3 py-1 rounded-full font-label text-label-sm bg-light-primary text-light-on-primary' : 'ev-pill px-3 py-1 rounded-full font-label text-label-sm border border-light-outline-variant bg-light-surface-container-low text-light-on-surface';
          b.setAttribute('aria-pressed', String(isAll));
        });
        refreshAll();
      });

      document.querySelectorAll('.ev-pill').forEach(btn => {
        btn.addEventListener('click', () => {
          state.statusFilter = btn.getAttribute('data-ev-status');
          document.getElementById('filter-status').value = state.statusFilter;
          document.querySelectorAll('.ev-pill').forEach(b => {
            const active = b === btn;
            b.className = active ? 'ev-pill px-3 py-1 rounded-full font-label text-label-sm bg-light-primary text-light-on-primary' : 'ev-pill px-3 py-1 rounded-full font-label text-label-sm border border-light-outline-variant bg-light-surface-container-low text-light-on-surface';
            b.setAttribute('aria-pressed', String(active));
          });
          refreshAll();
        });
      });

      document.getElementById('reg-event-select').addEventListener('change', e => { state.selectedEventId = e.target.value; renderRegistrations(); renderVolunteers(); });
      document.getElementById('reg-status-filter').addEventListener('change', e => { state.regStatusFilter = e.target.value; renderRegistrations(); });
      document.getElementById('outcome-event-select').addEventListener('change', e => { state.outcomeEventId = e.target.value; renderOutcomes(); });

      document.querySelectorAll('.cal-view-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          state.calView = btn.getAttribute('data-cal-view');
          document.querySelectorAll('.cal-view-btn').forEach(b => {
            const active = b === btn;
            b.className = active ? 'cal-view-btn px-3 py-1 rounded-full font-label text-label-sm bg-light-primary text-light-on-primary' : 'cal-view-btn px-3 py-1 rounded-full font-label text-label-sm border border-light-outline-variant bg-light-surface-container-low text-light-on-surface';
            b.setAttribute('aria-pressed', String(active));
          });
          renderCalendar();
        });
      });
      document.getElementById('cal-prev-btn').addEventListener('click', () => {
        if (state.calView === 'week') state.calDate.setDate(state.calDate.getDate() - 7);
        else state.calDate.setMonth(state.calDate.getMonth() - 1);
        renderCalendar();
      });
      document.getElementById('cal-next-btn').addEventListener('click', () => {
        if (state.calView === 'week') state.calDate.setDate(state.calDate.getDate() + 7);
        else state.calDate.setMonth(state.calDate.getMonth() + 1);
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

