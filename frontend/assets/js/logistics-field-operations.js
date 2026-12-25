    (function () {
      'use strict';

      const STORAGE_KEY = 'ngoConnectLogisticsState_v1';

      function todayISO(offsetDays = 0) {
        const d = new Date();
        d.setDate(d.getDate() + offsetDays);
        const y = d.getFullYear();
        const m = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        return `${y}-${m}-${day}`;
      }

      function nowTimestamp() {
        const d = new Date();
        return `${todayISO()} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
      }

      function escapeHTML(str) {
        return String(str ?? '')
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;')
          .replace(/'/g, '&#39;');
      }

      function sanitizeCSVField(val) {
        let s = String(val ?? '');
        if (/^[=+\-@\t\r]/.test(s)) {
          s = "'" + s;
        }
        if (/[",\n\r]/.test(s)) {
          s = '"' + s.replace(/"/g, '""') + '"';
        }
        return s;
      }

      function createDefaultState() {
        return {
          role: 'Super Admin',
          deliveries: [
            {
              id: 'DEL-4001',
              name: 'Chamoli Winter Relief & Solar Kits',
              warehouse: 'Delhi Central Hub',
              destination: 'Chamoli Block Community Centre, UK',
              vehicleId: 'VEH-101',
              driver: 'Harish Chauhan',
              dispatchDate: todayISO(-2),
              expectedArrival: todayISO(0),
              status: 'In Transit',
              priority: 'Critical',
              cargo: 'Thermal Blankets, Solar Lanterns, Hygiene Kits',
              units: 480,
              cost: 28500,
              sealRef: 'GP-2026-4401',
              dispatchedBy: 'Rohan Mehta',
              dispatchTimestamp: `${todayISO(-2)} 06:30`,
              podRef: '',
              deliveryTimestamp: ''
            },
            {
              id: 'DEL-4002',
              name: 'Barmer Maternal Nutrition Dispatch',
              warehouse: 'Jaipur Regional Depot',
              destination: 'Barmer Rural Health Centre, RJ',
              vehicleId: 'VEH-102',
              driver: 'Suresh Bishnoi',
              dispatchDate: todayISO(-3),
              expectedArrival: todayISO(-1),
              status: 'Delayed',
              priority: 'High',
              cargo: 'Iron-Fortified Nutrition Packs, ORS Cartons',
              units: 320,
              cost: 19200,
              sealRef: 'GP-2026-4398',
              dispatchedBy: 'Pooja Rathore',
              dispatchTimestamp: `${todayISO(-3)} 07:15`,
              podRef: '',
              deliveryTimestamp: ''
            },
            {
              id: 'DEL-4003',
              name: 'Darbhanga School Learning Kits',
              warehouse: 'Patna Relief Warehouse',
              destination: 'Darbhanga Zilla Parishad School, BR',
              vehicleId: 'VEH-103',
              driver: 'Manoj Yadav',
              dispatchDate: todayISO(0),
              expectedArrival: todayISO(1),
              status: 'Pending Dispatch',
              priority: 'Normal',
              cargo: 'Primary School Workbooks, Slate & Stationery Packs',
              units: 600,
              cost: 15800,
              sealRef: '',
              dispatchedBy: '',
              dispatchTimestamp: '',
              podRef: '',
              deliveryTimestamp: ''
            },
            {
              id: 'DEL-4004',
              name: 'Majuli Flood Water Filtration Units',
              warehouse: 'Guwahati East Hub',
              destination: 'Majuli River Island Relief Camp, AS',
              vehicleId: 'VEH-104',
              driver: 'Pranjal Bora',
              dispatchDate: todayISO(-5),
              expectedArrival: todayISO(-3),
              status: 'Delivered',
              priority: 'Critical',
              cargo: 'Portable Biosand Water Filters, Chlorine Tablets',
              units: 250,
              cost: 31000,
              sealRef: 'GP-2026-4382',
              dispatchedBy: 'Ankur Kalita',
              dispatchTimestamp: `${todayISO(-5)} 05:45`,
              podRef: 'POD-MAJULI-4004.pdf',
              deliveryTimestamp: `${todayISO(-3)} 16:20`,
              actualDeliveryDate: todayISO(-3)
            },
            {
              id: 'DEL-4005',
              name: 'Kalahandi Mobile Clinic Medical Consumables',
              warehouse: 'Delhi Central Hub',
              destination: 'Bhawanipatna Primary Health Outpost, OD',
              vehicleId: 'VEH-105',
              driver: 'Deepak Nayak',
              dispatchDate: todayISO(-1),
              expectedArrival: todayISO(2),
              status: 'In Transit',
              priority: 'High',
              cargo: 'Diagnostic Strips, Sterile Dressing Kits, Vaccine Carriers',
              units: 390,
              cost: 26400,
              sealRef: 'GP-2026-4410',
              dispatchedBy: 'Rohan Mehta',
              dispatchTimestamp: `${todayISO(-1)} 08:00`,
              podRef: '',
              deliveryTimestamp: '',
              actualDeliveryDate: ''
            },
            {
              id: 'DEL-4006',
              name: 'Dausa Community Kitchen Grain Supply',
              warehouse: 'Jaipur Regional Depot',
              destination: 'Dausa Anganwadi Cluster, RJ',
              vehicleId: 'VEH-106',
              driver: 'Imran Khan',
              dispatchDate: todayISO(-4),
              expectedArrival: todayISO(-3),
              status: 'Delivered',
              priority: 'Normal',
              cargo: 'Fortified Rice Sacks, Pulses, Cooking Oil',
              units: 420,
              cost: 12500,
              sealRef: 'GP-2026-4389',
              dispatchedBy: 'Pooja Rathore',
              dispatchTimestamp: `${todayISO(-4)} 06:00`,
              podRef: 'POD-DAUSA-4006.pdf',
              deliveryTimestamp: `${todayISO(-3)} 13:10`,
              actualDeliveryDate: todayISO(-3)
            }
          ],
          distributions: [
            {
              id: 'DST-201',
              title: 'Chamoli Winter Blanket & Lantern Drive',
              location: 'Chamoli Block, Uttarakhand',
              beneficiaryGroup: '480 Mountain Households',
              item: 'Thermal Blankets & Solar Lanterns',
              plannedQty: 480,
              completedQty: 180,
              date: todayISO(1),
              team: 'Field Team Alpha (Meera Nair)',
              status: 'In Progress'
            },
            {
              id: 'DST-202',
              title: 'Barmer Maternal Nutrition Camp',
              location: 'Barmer Rural Cluster, Rajasthan',
              beneficiaryGroup: '320 Expectant & Nursing Mothers',
              item: 'Iron-Fortified Nutrition Packs',
              plannedQty: 320,
              completedQty: 0,
              date: todayISO(2),
              team: 'Field Team Bravo (Raghav Joshi)',
              status: 'Planned'
            },
            {
              id: 'DST-203',
              title: 'Majuli Clean Water Access Rollout',
              location: 'Majuli Island Camps, Assam',
              beneficiaryGroup: '250 Flood-Affected Families',
              item: 'Portable Biosand Water Filters',
              plannedQty: 250,
              completedQty: 250,
              date: todayISO(-2),
              team: 'Field Team North-East (Bikash Das)',
              status: 'Completed'
            }
          ],
          vehicles: [
            { id: 'VEH-101', type: '4x4 Mountain Relief Truck', reg: 'DL-01-GC-4421', driver: 'Harish Chauhan', capacity: '5.0 Tons', availability: 'Assigned', assignment: 'DEL-4001', maintenance: 'Operational' },
            { id: 'VEH-102', type: 'Insulated Cargo Van', reg: 'RJ-14-TD-7730', driver: 'Suresh Bishnoi', capacity: '3.0 Tons', availability: 'Assigned', assignment: 'DEL-4002', maintenance: 'Service Due' },
            { id: 'VEH-103', type: 'Medium Box Truck', reg: 'BR-01-PC-2190', driver: 'Manoj Yadav', capacity: '4.5 Tons', availability: 'Assigned', assignment: 'DEL-4003', maintenance: 'Operational' },
            { id: 'VEH-104', type: 'All-Terrain Utility Pickup', reg: 'AS-01-MK-9012', driver: 'Pranjal Bora', capacity: '2.5 Tons', availability: 'Available', assignment: 'Standby — Guwahati', maintenance: 'Operational' },
            { id: 'VEH-105', type: 'Cold-Chain Medical Van', reg: 'DL-01-MC-6615', driver: 'Deepak Nayak', capacity: '2.0 Tons', availability: 'Assigned', assignment: 'DEL-4005', maintenance: 'Operational' },
            { id: 'VEH-106', type: 'Heavy Logistics Carrier', reg: 'RJ-14-LC-3384', driver: 'Imran Khan', capacity: '7.5 Tons', availability: 'In Maintenance', assignment: 'Jaipur Workshop', maintenance: 'Under Repair' }
          ],
          fieldOps: [
            { id: 'FOP-301', name: 'Chamoli High-Altitude Relief', team: 'Field Team Alpha', coordinator: 'Meera Nair', location: 'Chamoli Block, UK', dates: `${todayISO(-1)} to ${todayISO(2)}`, progress: 45, issuesReported: 0, status: 'Active' },
            { id: 'FOP-302', name: 'Barmer Nutrition Outreach', team: 'Field Team Bravo', coordinator: 'Raghav Joshi', location: 'Barmer Cluster, RJ', dates: `${todayISO(0)} to ${todayISO(3)}`, progress: 20, issuesReported: 1, status: 'Active' },
            { id: 'FOP-303', name: 'Majuli Riverbank Water Setup', team: 'Field Team North-East', coordinator: 'Bikash Das', location: 'Majuli Island, AS', dates: `${todayISO(-4)} to ${todayISO(-2)}`, progress: 100, issuesReported: 0, status: 'Completed' }
          ],
          confirmations: [
            {
              id: 'CNF-901',
              deliveryId: 'DEL-4004',
              receivedBy: 'Nikhil Gogoi (Camp Lead)',
              org: 'Majuli River Island Relief Camp, AS',
              items: 'Portable Biosand Water Filters, Chlorine Tablets',
              qtyDispatched: 250,
              qtyReceived: 250,
              damaged: 0,
              shortage: 0,
              podRef: 'POD-MAJULI-4004.pdf',
              date: todayISO(-3),
              remarks: 'All 250 units received intact with unbroken warehouse seal.'
            },
            {
              id: 'CNF-902',
              deliveryId: 'DEL-4006',
              receivedBy: 'Kavita Sharma (Cluster Supervisor)',
              org: 'Dausa Anganwadi Cluster, RJ',
              items: 'Fortified Rice Sacks, Pulses, Cooking Oil',
              qtyDispatched: 420,
              qtyReceived: 416,
              damaged: 4,
              shortage: 0,
              podRef: 'POD-DAUSA-4006.pdf',
              date: todayISO(-3),
              remarks: '4 oil tins dented during unloading; replacement noted.'
            }
          ],
          issues: [
            {
              id: 'ISS-701',
              category: 'Route / Access Difficulty',
              related: 'DEL-4002 / VEH-102',
              description: 'Sandstorm closure on NH-68 near Pokhran delayed convoy by 14 hours.',
              priority: 'High',
              assignedTo: 'Vikram Kulkarni',
              status: 'Investigating'
            },
            {
              id: 'ISS-702',
              category: 'Vehicle Breakdown',
              related: 'VEH-106',
              description: 'Rear suspension leaf spring inspection required after Dausa grain run.',
              priority: 'Medium',
              assignedTo: 'Sandeep Verma',
              status: 'Open'
            },
            {
              id: 'ISS-703',
              category: 'Damaged Goods',
              related: 'DEL-4006',
              description: '4 cooking oil tins dented on arrival at Dausa Anganwadi Cluster.',
              priority: 'Low',
              assignedTo: 'Pooja Rathore',
              status: 'Resolved'
            }
          ],
          auditLog: [
            { user: 'Ananya Sharma (Super Admin)', action: 'Confirmed delivery receipt & POD', target: 'DEL-4004', timestamp: `${todayISO(-3)} 16:22`, status: 'Verified' },
            { user: 'Rohan Mehta (Warehouse Officer)', action: 'Dispatched cold-chain medical shipment', target: 'DEL-4005', timestamp: `${todayISO(-1)} 08:05`, status: 'In Transit' },
            { user: 'Vikram Kulkarni (Logistics Coordinator)', action: 'Logged NH-68 weather delay incident', target: 'ISS-701 / DEL-4002', timestamp: `${todayISO(-1)} 11:40`, status: 'Open' }
          ],
          selectedTrackingId: 'DEL-4001',
          currentPage: 1,
          pageSize: 5
        };
      }

      function loadState() {
        try {
          const raw = localStorage.getItem(STORAGE_KEY);
          if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed && Array.isArray(parsed.deliveries)) {
              return parsed;
            }
          }
        } catch (e) { /* ignore storage errors in sandboxed frames */ }
        return createDefaultState();
      }

      function saveState() {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch (e) { /* ignore */ }
      }

      let state = loadState();
      const READ_ONLY_ROLES = new Set(['Read-only Viewer', 'Auditor']);

      function canMutate() {
        return !READ_ONLY_ROLES.has(state.role);
      }

      function guardMutation(actionLabel) {
        if (!canMutate()) {
          showToast(`Permission denied: ${state.role} cannot ${actionLabel}.`, 'error');
          return false;
        }
        return true;
      }

      function addAudit(action, target, status = 'Completed') {
        state.auditLog.unshift({
          user: `Ananya Sharma (${state.role})`,
          action,
          target,
          timestamp: nowTimestamp(),
          status
        });
        if (state.auditLog.length > 40) state.auditLog.pop();
      }

      // Toast helper
      function showToast(message, type = 'success') {
        const container = document.getElementById('toast-container');
        const el = document.createElement('div');
        const bg = type === 'error'
          ? 'bg-light-error-container text-light-on-error-container border-light-error/30'
          : 'bg-light-primary text-light-on-primary border-light-primary';
        el.className = `px-4 py-3 rounded-lg border shadow-lg font-label text-label-md flex items-center gap-2 ${bg}`;
        el.innerHTML = `<span class="material-symbols-outlined text-title-md" aria-hidden="true">${type === 'error' ? 'error' : 'check_circle'}</span><span>${escapeHTML(message)}</span>`;
        container.appendChild(el);
        setTimeout(() => {
          el.remove();
        }, 3600);
      }

      // Modal & Focus Trap Manager
      let activeModal = null;
      let lastFocusedEl = null;

      function getFocusable(container) {
        return Array.from(container.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'));
      }

      function openModal(id) {
        const modal = document.getElementById(id);
        if (!modal) return;
        lastFocusedEl = document.activeElement;
        modal.hidden = false;
        activeModal = modal;
        const focusables = getFocusable(modal);
        if (focusables.length) focusables[0].focus();
      }

      function closeModal(id) {
        const modal = document.getElementById(id);
        if (!modal) return;
        modal.hidden = true;
        if (activeModal === modal) activeModal = null;
        if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
          lastFocusedEl.focus();
          lastFocusedEl = null;
        }
      }

      document.addEventListener('keydown', (e) => {
        if (!activeModal) return;
        if (e.key === 'Escape') {
          e.preventDefault();
          closeModal(activeModal.id);
          return;
        }
        if (e.key === 'Tab') {
          const focusables = getFocusable(activeModal);
          if (!focusables.length) return;
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      });

      document.querySelectorAll('[data-close-modal]').forEach((btn) => {
        btn.addEventListener('click', () => closeModal(btn.getAttribute('data-close-modal')));
      });

      // Confirmation dialog helper
      let pendingConfirmCallback = null;
      function requestConfirm(title, message, onConfirm) {
        document.getElementById('confirm-action-title').textContent = title;
        document.getElementById('confirm-action-message').textContent = message;
        pendingConfirmCallback = onConfirm;
        openModal('modal-confirm-action');
      }

      document.getElementById('confirm-action-cancel').addEventListener('click', () => {
        pendingConfirmCallback = null;
        closeModal('modal-confirm-action');
      });

      document.getElementById('confirm-action-proceed').addEventListener('click', () => {
        const cb = pendingConfirmCallback;
        pendingConfirmCallback = null;
        closeModal('modal-confirm-action');
        if (typeof cb === 'function') cb();
      });

      // Badge helpers
      function statusBadge(status) {
        const map = {
          'Pending Dispatch': 'bg-light-tertiary-container text-light-on-tertiary-container',
          'In Transit': 'bg-light-secondary-container text-light-on-secondary-container',
          'Delivered': 'bg-light-primary-container text-light-on-primary-container',
          'Partially Delivered': 'bg-light-tertiary-container text-light-on-tertiary-container',
          'Undelivered': 'bg-light-error-container text-light-on-error-container',
          'Delayed': 'bg-light-error-container text-light-on-error-container',
          'Cancelled': 'bg-light-surface-container-high text-light-on-surface-variant',
          'Planned': 'bg-light-tertiary-container text-light-on-tertiary-container',
          'In Progress': 'bg-light-secondary-container text-light-on-secondary-container',
          'Completed': 'bg-light-primary-container text-light-on-primary-container',
          'Active': 'bg-light-secondary-container text-light-on-secondary-container',
          'Available': 'bg-light-primary-container text-light-on-primary-container',
          'Assigned': 'bg-light-secondary-container text-light-on-secondary-container',
          'In Maintenance': 'bg-light-error-container text-light-on-error-container',
          'Operational': 'bg-light-primary-container text-light-on-primary-container',
          'Service Due': 'bg-light-tertiary-container text-light-on-tertiary-container',
          'Under Repair': 'bg-light-error-container text-light-on-error-container',
          'Open': 'bg-light-error-container text-light-on-error-container',
          'Investigating': 'bg-light-tertiary-container text-light-on-tertiary-container',
          'Resolved': 'bg-light-primary-container text-light-on-primary-container',
          'Verified': 'bg-light-primary-container text-light-on-primary-container'
        };
        const cls = map[status] || 'bg-light-surface-container text-light-on-surface';
        return `<span class="inline-flex items-center px-2.5 py-0.5 rounded-full font-label text-label-sm whitespace-nowrap ${cls}">${escapeHTML(status)}</span>`;
      }

      function priorityBadge(priority) {
        const map = {
          'Critical': 'bg-light-error text-light-on-error',
          'High': 'bg-light-tertiary-container text-light-on-tertiary-container',
          'Normal': 'bg-light-surface-container-high text-light-on-surface',
          'Medium': 'bg-light-secondary-container text-light-on-secondary-container',
          'Low': 'bg-light-surface-container text-light-on-surface-variant'
        };
        const cls = map[priority] || 'bg-light-surface-container text-light-on-surface';
        return `<span class="inline-flex items-center px-2 py-0.5 rounded-md font-label text-label-sm whitespace-nowrap ${cls}">${escapeHTML(priority)}</span>`;
      }

      function isActiveDeliveryStatus(status) {
        return status === 'Pending Dispatch' || status === 'In Transit' || status === 'Delayed';
      }

      function getActiveDeliveryForVehicle(vehId, excludeDeliveryId = null) {
        if (!vehId) return null;
        return state.deliveries.find(d =>
          d.id !== excludeDeliveryId &&
          isActiveDeliveryStatus(d.status) &&
          d.vehicleId === vehId
        ) || null;
      }

      function isVehicleGenuinelyAvailable(v, excludeDeliveryId = null) {
        if (!v) return false;
        return v.availability === 'Available' &&
          v.maintenance !== 'Under Repair' &&
          !getActiveDeliveryForVehicle(v.id, excludeDeliveryId);
      }

      // Render KPIs
      function renderKPIs() {
        const active = state.deliveries.filter(d => d.status === 'In Transit' || d.status === 'Delayed').length;
        const scheduledDist = state.distributions.filter(d => d.status === 'Planned' || d.status === 'In Progress').length;
        const completed = state.deliveries.filter(d => d.status === 'Delivered' || d.status === 'Partially Delivered').length;
        const delayed = state.deliveries.filter(d => d.status === 'Delayed').length;
        const pending = state.deliveries.filter(d => d.status === 'Pending Dispatch').length;
        const unitsInTransit = state.deliveries
          .filter(d => d.status === 'In Transit' || d.status === 'Delayed')
          .reduce((acc, d) => acc + (Number(d.units) || 0), 0);

        document.getElementById('kpi-active-deliveries').textContent = active;
        document.getElementById('kpi-scheduled-distributions').textContent = scheduledDist;
        document.getElementById('kpi-completed-deliveries').textContent = completed;
        document.getElementById('kpi-delayed-deliveries').textContent = delayed;
        document.getElementById('kpi-pending-dispatches').textContent = pending;
        document.getElementById('kpi-items-in-transit').textContent = unitsInTransit.toLocaleString('en-IN');

        // Notifications badge & dropdown
        const openIssues = state.issues.filter(i => i.status !== 'Resolved');
        const urgentCount = delayed + openIssues.length;
        document.getElementById('notif-badge').textContent = urgentCount;
        const notifList = document.getElementById('notif-dropdown-list');
        if (!urgentCount) {
          notifList.innerHTML = '<p class="text-body-sm text-light-on-surface-variant py-2">All corridors operating on schedule.</p>';
        } else {
          const items = [];
          state.deliveries.filter(d => d.status === 'Delayed').forEach(d => {
            items.push(`<div class="p-2 rounded-md bg-light-error-container/50 text-light-on-surface"><p class="font-label text-label-sm">${escapeHTML(d.id)} · Delayed</p><p class="text-label-sm text-light-on-surface-variant">${escapeHTML(d.name)}</p></div>`);
          });
          openIssues.forEach(i => {
            items.push(`<div class="p-2 rounded-md bg-light-tertiary-container/60 text-light-on-surface"><p class="font-label text-label-sm">${escapeHTML(i.id)} · ${escapeHTML(i.category)}</p><p class="text-label-sm text-light-on-surface-variant">${escapeHTML(i.description)}</p></div>`);
          });
          notifList.innerHTML = items.join('');
        }
      }

      // Render Deliveries Table
      function getFilteredDeliveries() {
        const q = (document.getElementById('delivery-search-input').value || document.getElementById('header-search-input').value || '').trim().toLowerCase();
        const statusF = document.getElementById('delivery-status-filter').value;
        const prioF = document.getElementById('delivery-priority-filter').value;
        const sortBy = document.getElementById('delivery-sort-select').value;

        let list = state.deliveries.filter(d => {
          if (statusF !== 'ALL' && d.status !== statusF) return false;
          if (prioF !== 'ALL' && d.priority !== prioF) return false;
          if (q) {
            const hay = `${d.id} ${d.name} ${d.warehouse} ${d.destination} ${d.driver} ${d.cargo}`.toLowerCase();
            if (!hay.includes(q)) return false;
          }
          return true;
        });

        const prioRank = { Critical: 4, High: 3, Normal: 2, Low: 1 };
        list.sort((a, b) => {
          if (sortBy === 'dispatch-asc') return a.dispatchDate.localeCompare(b.dispatchDate);
          if (sortBy === 'priority-desc') return (prioRank[b.priority] || 0) - (prioRank[a.priority] || 0);
          if (sortBy === 'name-asc') return a.name.localeCompare(b.name);
          return b.dispatchDate.localeCompare(a.dispatchDate);
        });
        return list;
      }

      function renderDeliveries() {
        const list = getFilteredDeliveries();
        const total = list.length;
        const totalPages = Math.max(1, Math.ceil(total / state.pageSize));
        if (state.currentPage > totalPages) state.currentPage = totalPages;
        const startIdx = (state.currentPage - 1) * state.pageSize;
        const pageItems = list.slice(startIdx, startIdx + state.pageSize);

        const tbody = document.getElementById('deliveries-tbody');
        const emptyEl = document.getElementById('deliveries-empty-state');

        if (!total) {
          tbody.innerHTML = '';
          emptyEl.hidden = false;
        } else {
          emptyEl.hidden = true;
          tbody.innerHTML = pageItems.map(d => {
            const assignBtn = d.status === 'Pending Dispatch'
              ? `<button type="button" data-action="assign-vehicle" data-id="${escapeHTML(d.id)}" class="px-2.5 py-1 rounded-md border border-light-outline-variant font-label text-label-sm hover:bg-light-surface-container">${d.vehicleId ? 'Reassign' : 'Assign'}</button>`
              : '';
            const dispatchBtn = d.status === 'Pending Dispatch'
              ? `<button type="button" data-action="dispatch" data-id="${escapeHTML(d.id)}" class="px-2.5 py-1 rounded-md bg-light-primary text-light-on-primary font-label text-label-sm hover:opacity-90">Dispatch</button>`
              : '';
            const confirmBtn = (d.status === 'In Transit' || d.status === 'Delayed')
              ? `<button type="button" data-action="confirm-delivery" data-id="${escapeHTML(d.id)}" class="px-2.5 py-1 rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-sm hover:opacity-90">Confirm POD</button>`
              : '';
            return `
              <tr class="hover:bg-light-surface-container-low/60 transition-colors">
                <td class="py-3 px-4 font-mono text-label-sm text-light-primary font-semibold whitespace-nowrap">${escapeHTML(d.id)}</td>
                <td class="py-3 px-4">
                  <p class="font-label text-label-md text-light-on-surface">${escapeHTML(d.name)}</p>
                  <p class="text-label-sm text-light-on-surface-variant">${escapeHTML(d.units)} units · ${escapeHTML(d.cargo)}</p>
                </td>
                <td class="py-3 px-4 text-light-on-surface-variant">${escapeHTML(d.warehouse)}</td>
                <td class="py-3 px-4 text-light-on-surface">${escapeHTML(d.destination)}</td>
                <td class="py-3 px-4">
                  <p class="text-light-on-surface">${escapeHTML(d.driver || 'Unassigned')}</p>
                  <p class="font-mono text-label-sm text-light-on-surface-variant">${escapeHTML(d.vehicleId || 'No vehicle')}</p>
                </td>
                <td class="py-3 px-4 font-mono text-label-sm tabular-nums whitespace-nowrap">${escapeHTML(d.dispatchDate)}</td>
                <td class="py-3 px-4 font-mono text-label-sm tabular-nums whitespace-nowrap">${escapeHTML(d.expectedArrival)}</td>
                <td class="py-3 px-4">${statusBadge(d.status)}</td>
                <td class="py-3 px-4">${priorityBadge(d.priority)}</td>
                <td class="py-3 px-4 text-right whitespace-nowrap">
                  <div class="inline-flex items-center gap-1.5">
                    ${assignBtn}
                    ${dispatchBtn}
                    ${confirmBtn}
                    <button type="button" data-action="track" data-id="${escapeHTML(d.id)}" class="px-2.5 py-1 rounded-md border border-light-outline-variant font-label text-label-sm hover:bg-light-surface-container">Track</button>
                    <button type="button" data-action="view" data-id="${escapeHTML(d.id)}" class="px-2.5 py-1 rounded-md border border-light-outline-variant font-label text-label-sm hover:bg-light-surface-container">Details</button>
                  </div>
                </td>
              </tr>
            `;
          }).join('');
        }

        const from = total ? startIdx + 1 : 0;
        const to = Math.min(startIdx + state.pageSize, total);
        document.getElementById('deliveries-pagination-info').textContent = `Showing ${from}–${to} of ${total} deliveries`;
        document.getElementById('deliveries-page-label').textContent = `Page ${state.currentPage} of ${totalPages}`;
        document.getElementById('deliveries-prev-btn').disabled = state.currentPage <= 1;
        document.getElementById('deliveries-next-btn').disabled = state.currentPage >= totalPages;
      }

      // Render Distribution Planning
      function renderDistributions() {
        const grid = document.getElementById('distributions-grid');
        grid.innerHTML = state.distributions.map(dist => {
          const pct = dist.plannedQty > 0 ? Math.min(100, Math.round((dist.completedQty / dist.plannedQty) * 100)) : 0;
          const completeBtn = dist.status !== 'Completed'
            ? `<button type="button" data-dist-complete="${escapeHTML(dist.id)}" class="px-3 py-1 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm hover:opacity-90">Record Completion</button>`
            : '';
          return `
            <article class="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-4 flex flex-col gap-3">
              <div class="flex items-start justify-between gap-2">
                <div>
                  <span class="font-mono text-label-sm text-light-primary">${escapeHTML(dist.id)}</span>
                  <h3 class="font-label text-label-lg text-light-on-surface">${escapeHTML(dist.title)}</h3>
                </div>
                ${statusBadge(dist.status)}
              </div>
              <div class="grid grid-cols-2 gap-2 text-label-sm text-light-on-surface-variant">
                <p><strong class="text-light-on-surface">Location:</strong> ${escapeHTML(dist.location)}</p>
                <p><strong class="text-light-on-surface">Date:</strong> <span class="font-mono tabular-nums">${escapeHTML(dist.date)}</span></p>
                <p><strong class="text-light-on-surface">Beneficiaries:</strong> ${escapeHTML(dist.beneficiaryGroup)}</p>
                <p><strong class="text-light-on-surface">Team:</strong> ${escapeHTML(dist.team)}</p>
              </div>
              <div class="space-y-1">
                <div class="flex items-center justify-between text-label-sm">
                  <span class="font-label text-light-on-surface">${escapeHTML(dist.item)}</span>
                  <span class="font-mono tabular-nums text-light-on-surface-variant">${dist.completedQty} / ${dist.plannedQty} (${pct}%)</span>
                </div>
                <div class="w-full h-2 rounded-full bg-light-surface-container-high overflow-hidden">
                  <div class="h-full bg-light-primary rounded-full" style="width: ${pct}%"></div>
                </div>
              </div>
              <div class="flex items-center justify-end gap-2 pt-1">
                ${completeBtn}
              </div>
            </article>
          `;
        }).join('');
      }

      // Render Transport Management
      function renderVehicles() {
        const tbody = document.getElementById('vehicles-tbody');
        tbody.innerHTML = state.vehicles.map(v => {
          const canAssign = isVehicleGenuinelyAvailable(v);
          return `
          <tr class="hover:bg-light-surface-container-low/60">
            <td class="py-2.5 px-3 font-mono text-label-sm text-light-primary font-semibold whitespace-nowrap">${escapeHTML(v.id)}</td>
            <td class="py-2.5 px-3">
              <p class="font-label text-label-md text-light-on-surface">${escapeHTML(v.type)}</p>
              <p class="font-mono text-label-sm text-light-on-surface-variant">${escapeHTML(v.reg)}</p>
            </td>
            <td class="py-2.5 px-3 text-light-on-surface">${escapeHTML(v.driver)}</td>
            <td class="py-2.5 px-3 font-mono text-label-sm tabular-nums whitespace-nowrap">${escapeHTML(v.capacity)}</td>
            <td class="py-2.5 px-3">
              <div class="flex flex-col gap-0.5">
                ${statusBadge(v.availability)}
                <span class="text-label-sm text-light-on-surface-variant">${escapeHTML(v.assignment)}</span>
              </div>
            </td>
            <td class="py-2.5 px-3">${statusBadge(v.maintenance)}</td>
            <td class="py-2.5 px-3 text-right whitespace-nowrap">
              <div class="inline-flex items-center gap-1">
                <button type="button" data-veh-assign="${escapeHTML(v.id)}" ${canAssign ? '' : 'disabled aria-disabled="true"'} class="px-2.5 py-1 rounded-md border border-light-outline-variant font-label text-label-sm ${canAssign ? 'hover:bg-light-surface-container' : 'opacity-40 cursor-not-allowed'}">Assign</button>
                <button type="button" data-veh-maint="${escapeHTML(v.id)}" class="px-2.5 py-1 rounded-md border border-light-outline-variant font-label text-label-sm hover:bg-light-surface-container">Maint.</button>
              </div>
            </td>
          </tr>
        `;
        }).join('');
      }

      // Render Field Operations
      function renderFieldOps() {
        const list = document.getElementById('field-ops-list');
        list.innerHTML = state.fieldOps.map(op => `
          <article class="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-3.5 flex flex-col gap-2">
            <div class="flex items-start justify-between gap-2">
              <div>
                <span class="font-mono text-label-sm text-light-primary">${escapeHTML(op.id)}</span>
                <h3 class="font-label text-label-md text-light-on-surface">${escapeHTML(op.name)}</h3>
              </div>
              ${statusBadge(op.status)}
            </div>
            <p class="text-label-sm text-light-on-surface-variant">${escapeHTML(op.team)} · Lead: <strong class="text-light-on-surface">${escapeHTML(op.coordinator)}</strong></p>
            <div class="flex flex-wrap items-center justify-between gap-2 text-label-sm text-light-on-surface-variant">
              <span>${escapeHTML(op.location)}</span>
              <span class="font-mono tabular-nums">${escapeHTML(op.dates)}</span>
            </div>
            <div class="flex items-center gap-2">
              <div class="flex-1 h-2 rounded-full bg-light-surface-container-high overflow-hidden">
                <div class="h-full bg-light-secondary rounded-full" style="width: ${op.progress}%"></div>
              </div>
              <span class="font-mono text-label-sm tabular-nums text-light-on-surface">${op.progress}%</span>
            </div>
          </article>
        `).join('');
      }

      // Render Delivery Tracking
      function renderTracking() {
        const select = document.getElementById('tracking-delivery-select');
        select.innerHTML = state.deliveries.map(d => `<option value="${escapeHTML(d.id)}" ${d.id === state.selectedTrackingId ? 'selected' : ''}>${escapeHTML(d.id)} — ${escapeHTML(d.name)}</option>`).join('');
        const d = state.deliveries.find(x => x.id === state.selectedTrackingId) || state.deliveries[0];
        const panel = document.getElementById('tracking-panel');
        if (!d) {
          panel.innerHTML = '<p class="text-body-sm text-light-on-surface-variant">No delivery selected.</p>';
          return;
        }

        const stepIdx = d.status === 'Pending Dispatch' ? 1
          : (d.status === 'In Transit' || d.status === 'Delayed') ? 3
          : (d.status === 'Delivered' || d.status === 'Partially Delivered') ? 5 : 1;

        const steps = [
          { label: 'Staged at Warehouse', done: stepIdx >= 1 },
          { label: 'Dispatch Confirmed', done: stepIdx >= 2 },
          { label: 'In Transit', done: stepIdx >= 3 },
          { label: 'Arrived at Destination', done: stepIdx >= 4 },
          { label: 'POD Verified', done: stepIdx >= 5 }
        ];

        panel.innerHTML = `
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span class="font-mono text-label-sm text-light-primary">${escapeHTML(d.id)}</span>
              <h3 class="font-label text-label-lg text-light-on-surface">${escapeHTML(d.name)}</h3>
            </div>
            ${statusBadge(d.status)}
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-label-sm text-light-on-surface-variant">
            <p><strong class="text-light-on-surface">Origin:</strong> ${escapeHTML(d.warehouse)}</p>
            <p><strong class="text-light-on-surface">Destination:</strong> ${escapeHTML(d.destination)}</p>
            <p><strong class="text-light-on-surface">Dispatch Conf.:</strong> ${escapeHTML(d.dispatchTimestamp || 'Awaiting gate pass')}</p>
            <p><strong class="text-light-on-surface">Est. Arrival:</strong> <span class="font-mono tabular-nums">${escapeHTML(d.expectedArrival)}</span></p>
            <p><strong class="text-light-on-surface">Delivery Conf.:</strong> ${escapeHTML(d.deliveryTimestamp || 'Pending arrival')}</p>
            <p><strong class="text-light-on-surface">POD Attachment:</strong> ${d.podRef ? `<span class="font-mono text-light-primary">${escapeHTML(d.podRef)}</span>` : 'Not uploaded yet'}</p>
          </div>
          <ol class="grid grid-cols-5 gap-2 pt-2">
            ${steps.map((s, idx) => `
              <li class="flex flex-col items-center text-center gap-1">
                <span class="w-7 h-7 rounded-full flex items-center justify-center font-label text-label-sm ${s.done ? 'bg-light-primary text-light-on-primary' : 'bg-light-surface-container-high text-light-on-surface-variant'}">${idx + 1}</span>
                <span class="text-label-sm leading-tight ${s.done ? 'text-light-on-surface font-label' : 'text-light-on-surface-variant'}">${escapeHTML(s.label)}</span>
              </li>
            `).join('')}
          </ol>
        `;
      }

      // Render Delivery Confirmation
      function renderConfirmations() {
        const list = document.getElementById('confirmations-list');
        list.innerHTML = state.confirmations.slice(0, 4).map(c => `
          <article class="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-3.5 flex flex-col gap-1.5">
            <div class="flex items-center justify-between gap-2">
              <span class="font-mono text-label-sm text-light-primary">${escapeHTML(c.deliveryId)} · ${escapeHTML(c.id)}</span>
              <span class="font-mono text-label-sm text-light-on-surface-variant tabular-nums">${escapeHTML(c.date)}</span>
            </div>
            <p class="font-label text-label-md text-light-on-surface">${escapeHTML(c.org)} — Received by ${escapeHTML(c.receivedBy)}</p>
            <p class="text-label-sm text-light-on-surface-variant">Dispatched: <strong class="tabular-nums">${c.qtyDispatched}</strong> · Intact: <strong class="tabular-nums">${c.qtyReceived}</strong> · Damaged: <strong class="tabular-nums ${c.damaged > 0 ? 'text-light-error' : ''}">${c.damaged || 0}</strong> · Shortage: <strong class="tabular-nums ${(c.shortage || 0) > 0 ? 'text-light-error' : ''}">${c.shortage || 0}</strong></p>
            <p class="text-label-sm text-light-on-surface-variant">POD: <span class="font-mono text-light-primary">${escapeHTML(c.podRef)}</span> — ${escapeHTML(c.remarks)}</p>
          </article>
        `).join('');
      }

      // Render Logistics Issues
      function renderIssues() {
        const filter = document.getElementById('issue-status-filter').value;
        const tbody = document.getElementById('issues-tbody');
        const rows = state.issues.filter(i => filter === 'ALL' || i.status === filter);
        tbody.innerHTML = rows.map(i => `
          <tr class="hover:bg-light-surface-container-low/60">
            <td class="py-2.5 px-3 font-mono text-label-sm text-light-primary font-semibold whitespace-nowrap">${escapeHTML(i.id)}</td>
            <td class="py-2.5 px-3 font-label text-label-md text-light-on-surface">${escapeHTML(i.category)}</td>
            <td class="py-2.5 px-3 font-mono text-label-sm text-light-on-surface-variant">${escapeHTML(i.related)}</td>
            <td class="py-2.5 px-3 text-light-on-surface max-w-xs">${escapeHTML(i.description)}</td>
            <td class="py-2.5 px-3">${priorityBadge(i.priority)}</td>
            <td class="py-2.5 px-3 text-light-on-surface">${escapeHTML(i.assignedTo)}</td>
            <td class="py-2.5 px-3">${statusBadge(i.status)}</td>
            <td class="py-2.5 px-3 text-right whitespace-nowrap">
              ${i.status !== 'Resolved'
                ? `<button type="button" data-issue-resolve="${escapeHTML(i.id)}" class="px-2.5 py-1 rounded-md bg-light-primary-container text-light-on-primary-container font-label text-label-sm hover:opacity-90">Resolve</button>`
                : `<span class="text-label-sm text-light-on-surface-variant">Closed</span>`
              }
            </td>
          </tr>
        `).join('');
      }

      // Render Reports & Analytics
      function renderAnalytics() {
        const wh = document.getElementById('analytics-warehouse-filter').value;
        const filtered = state.deliveries.filter(d => wh === 'ALL' || d.warehouse === wh);
        const eligible = filtered.filter(d => d.status !== 'Cancelled');
        const completedEligible = eligible.filter(d => d.status === 'Delivered' || d.status === 'Partially Delivered');
        const delayed = eligible.filter(d => d.status === 'Delayed').length;
        const completionRate = eligible.length ? Math.round((completedEligible.length / eligible.length) * 100) : 0;

        const withActualDates = completedEligible.filter(d => {
          const actualDate = d.actualDeliveryDate || (d.deliveryTimestamp ? d.deliveryTimestamp.split(' ')[0] : '');
          return Boolean(actualDate && d.expectedArrival);
        });
        const onTimeDelivered = withActualDates.filter(d => {
          const actualDate = d.actualDeliveryDate || d.deliveryTimestamp.split(' ')[0];
          return actualDate <= d.expectedArrival;
        }).length;
        const onTimeRate = withActualDates.length ? Math.round((onTimeDelivered / withActualDates.length) * 100) : 0;

        const totalUnits = eligible.reduce((a, d) => a + (Number(d.units) || 0), 0);
        const totalCost = eligible.reduce((a, d) => a + (Number(d.cost) || 0), 0);
        const assignedVehicles = state.vehicles.filter(v => v.availability === 'Assigned').length;
        const fleetUtil = Math.round((assignedVehicles / Math.max(1, state.vehicles.length)) * 100);

        document.getElementById('analytics-metrics-grid').innerHTML = `
          <div class="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-4">
            <p class="font-label text-label-sm text-light-on-surface-variant">Delivery Completion Rate</p>
            <p class="font-headline text-headline-lg text-light-primary tabular-nums mt-1">${completionRate}%</p>
            <p class="text-label-sm text-light-on-surface-variant mt-0.5">${completedEligible.length} of ${eligible.length} eligible deliveries</p>
          </div>
          <div class="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-4">
            <p class="font-label text-label-sm text-light-on-surface-variant">On-Time Delivery Rate</p>
            <p class="font-headline text-headline-lg text-light-on-surface tabular-nums mt-1">${onTimeRate}%</p>
            <p class="text-label-sm text-light-on-surface-variant mt-0.5">${onTimeDelivered} of ${withActualDates.length} delivered on/before ETA</p>
          </div>
          <div class="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-4">
            <p class="font-label text-label-sm text-light-on-surface-variant">Transport Fleet Utilization</p>
            <p class="font-headline text-headline-lg text-light-on-surface tabular-nums mt-1">${fleetUtil}%</p>
          </div>
          <div class="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-4">
            <p class="font-label text-label-sm text-light-on-surface-variant">Total Units Dispatched</p>
            <p class="font-headline text-headline-lg text-light-on-surface tabular-nums mt-1">${totalUnits.toLocaleString('en-IN')}</p>
          </div>
        `;

        const byWarehouse = {};
        eligible.forEach(d => {
          byWarehouse[d.warehouse] = (byWarehouse[d.warehouse] || 0) + (Number(d.units) || 0);
        });
        document.getElementById('location-summary-list').innerHTML = Object.entries(byWarehouse).map(([hub, units]) => `
          <div class="flex items-center justify-between text-body-sm">
            <span class="text-light-on-surface">${escapeHTML(hub)}</span>
            <span class="font-mono tabular-nums text-light-primary font-semibold">${units.toLocaleString('en-IN')} units</span>
          </div>
        `).join('') || '<p class="text-body-sm text-light-on-surface-variant">No dispatches for selected filter.</p>';

        document.getElementById('delay-cost-summary').innerHTML = `
          <div class="flex items-center justify-between text-body-sm">
            <span class="text-light-on-surface">Delayed Shipments</span>
            <span class="font-mono tabular-nums text-light-error font-semibold">${delayed}</span>
          </div>
          <div class="flex items-center justify-between text-body-sm">
            <span class="text-light-on-surface">Total Logistics &amp; Freight Spend</span>
            <span class="font-mono tabular-nums text-light-primary font-semibold">INR ${totalCost.toLocaleString('en-IN')}</span>
          </div>
          <div class="flex items-center justify-between text-body-sm">
            <span class="text-light-on-surface">Average Cost per Shipment</span>
            <span class="font-mono tabular-nums text-light-on-surface">INR ${eligible.length ? Math.round(totalCost / eligible.length).toLocaleString('en-IN') : 0}</span>
          </div>
        `;
      }

      // Render Audit Log
      function renderAuditLog() {
        document.getElementById('audit-count-pill').textContent = `${state.auditLog.length} events`;
        document.getElementById('audit-tbody').innerHTML = state.auditLog.slice(0, 12).map(a => `
          <tr class="hover:bg-light-surface-container-low/60">
            <td class="py-2.5 px-3 font-label text-label-md text-light-on-surface">${escapeHTML(a.user)}</td>
            <td class="py-2.5 px-3 text-light-on-surface">${escapeHTML(a.action)}</td>
            <td class="py-2.5 px-3 font-mono text-label-sm text-light-primary">${escapeHTML(a.target)}</td>
            <td class="py-2.5 px-3 font-mono text-label-sm text-light-on-surface-variant tabular-nums whitespace-nowrap">${escapeHTML(a.timestamp)}</td>
            <td class="py-2.5 px-3">${statusBadge(a.status)}</td>
          </tr>
        `).join('');
      }

      // Sync Role UI
      function renderRoleUI() {
        document.getElementById('demo-role-select').value = state.role;
        document.getElementById('sidebar-role-label').textContent = `${state.role} · Demo`;
        document.getElementById('hero-role-pill').textContent = `Role: ${state.role}`;
        document.getElementById('role-notice-banner').hidden = canMutate();
      }

      function renderAll() {
        renderRoleUI();
        renderKPIs();
        renderDeliveries();
        renderDistributions();
        renderVehicles();
        renderFieldOps();
        renderTracking();
        renderConfirmations();
        renderIssues();
        renderAnalytics();
        renderAuditLog();
      }

      // Populate dynamic form selects (strictly genuinely available vehicles)
      function populateVehicleSelect(selectId, allowUnassigned = false) {
        const el = document.getElementById(selectId);
        const available = state.vehicles.filter(v => isVehicleGenuinelyAvailable(v));
        const options = available.map(v => `<option value="${escapeHTML(v.id)}">${escapeHTML(v.id)} · ${escapeHTML(v.type)} (${escapeHTML(v.driver)})</option>`);
        if (allowUnassigned) {
          options.unshift('<option value="">Unassigned (Assign Later)</option>');
        } else if (!options.length) {
          options.push('<option value="" disabled selected>No available vehicles</option>');
        }
        el.innerHTML = options.join('');
      }

      function openCreateDeliveryModal() {
        if (!guardMutation('create deliveries')) return;
        populateVehicleSelect('cd-vehicle', true);
        document.getElementById('cd-dispatch-date').value = todayISO(0);
        document.getElementById('cd-expected-arrival').value = todayISO(2);
        document.getElementById('cd-error').hidden = true;
        openModal('modal-create-delivery');
      }

      function openScheduleDistModal() {
        if (!guardMutation('schedule distributions')) return;
        document.getElementById('sd-date').value = todayISO(2);
        document.getElementById('sd-error').hidden = true;
        openModal('modal-schedule-distribution');
      }

      function openConfirmDeliveryModal(preselectId) {
        if (!guardMutation('confirm deliveries')) return;
        const eligible = state.deliveries.filter(d => d.status === 'In Transit' || d.status === 'Delayed');
        const sel = document.getElementById('dc-delivery-id');
        if (!eligible.length) {
          showToast('No in-transit or delayed deliveries are awaiting confirmation.', 'error');
          return;
        }
        sel.innerHTML = eligible.map(d => `<option value="${escapeHTML(d.id)}" ${d.id === preselectId ? 'selected' : ''}>${escapeHTML(d.id)} — ${escapeHTML(d.name)}</option>`).join('');
        document.getElementById('dc-error').hidden = true;
        syncConfirmDeliveryFields();
        openModal('modal-confirm-delivery');
      }

      function syncConfirmDeliveryFields() {
        const id = document.getElementById('dc-delivery-id').value;
        const d = state.deliveries.find(x => x.id === id);
        if (!d) return;
        document.getElementById('dc-org').value = d.destination;
        document.getElementById('dc-items').value = d.cargo;
        document.getElementById('dc-qty-dispatched').value = d.units;
        document.getElementById('dc-qty-received').value = d.units;
        document.getElementById('dc-damaged').value = 0;
        document.getElementById('dc-shortage').value = 0;
        document.getElementById('dc-date').value = todayISO(0);
        document.getElementById('dc-pod').value = `POD-${d.id}-signed.pdf`;
      }

      document.getElementById('dc-delivery-id').addEventListener('change', syncConfirmDeliveryFields);

      // Export CSV
      function openExportCSVModal() {
        const headers = ['Delivery ID', 'Delivery Name', 'Source Warehouse', 'Destination', 'Driver', 'Vehicle ID', 'Dispatch Date', 'Expected Arrival', 'Actual Delivery Date', 'Status', 'Priority', 'Units', 'Cost (INR)'];
        const rows = state.deliveries.map(d => [
          d.id, d.name, d.warehouse, d.destination, d.driver, d.vehicleId, d.dispatchDate, d.expectedArrival, d.actualDeliveryDate || '', d.status, d.priority, d.units, d.cost
        ].map(sanitizeCSVField).join(','));
        const csv = [headers.map(sanitizeCSVField).join(','), ...rows].join('\r\n');
        document.getElementById('export-csv-textarea').value = csv;
        openModal('modal-export-csv');
      }

      document.getElementById('copy-csv-btn').addEventListener('click', () => {
        const ta = document.getElementById('export-csv-textarea');
        ta.select();
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(ta.value).then(() => showToast('CSV copied to clipboard.'));
        } else {
          document.execCommand('copy');
          showToast('CSV copied to clipboard.');
        }
      });

      // Header & Section Buttons
      document.getElementById('open-create-delivery-btn').addEventListener('click', openCreateDeliveryModal);
      document.getElementById('table-create-delivery-btn').addEventListener('click', openCreateDeliveryModal);
      document.getElementById('open-schedule-dist-btn').addEventListener('click', openScheduleDistModal);
      document.getElementById('section-schedule-dist-btn').addEventListener('click', openScheduleDistModal);
      document.getElementById('header-export-report-btn').addEventListener('click', openExportCSVModal);
      document.getElementById('export-csv-btn').addEventListener('click', openExportCSVModal);
      document.getElementById('open-confirm-delivery-btn').addEventListener('click', () => openConfirmDeliveryModal());
      document.getElementById('open-report-issue-btn').addEventListener('click', () => {
        if (!guardMutation('report logistics issues')) return;
        openModal('modal-report-issue');
      });
      document.getElementById('open-register-vehicle-btn').addEventListener('click', () => {
        if (!guardMutation('register vehicles')) return;
        openModal('modal-register-vehicle');
      });
      document.getElementById('open-assign-team-btn').addEventListener('click', () => {
        if (!guardMutation('assign field teams')) return;
        const sel = document.getElementById('at-op-id');
        sel.innerHTML = state.fieldOps.map(op => `<option value="${escapeHTML(op.id)}">${escapeHTML(op.id)} — ${escapeHTML(op.name)}</option>`).join('');
        openModal('modal-assign-team');
      });

      // Form Submissions
      document.getElementById('form-create-delivery').addEventListener('submit', (e) => {
        e.preventDefault();
        if (!guardMutation('create deliveries')) return;
        const err = document.getElementById('cd-error');
        err.hidden = true;
        const dispatchDate = document.getElementById('cd-dispatch-date').value;
        const expectedArrival = document.getElementById('cd-expected-arrival').value;
        if (expectedArrival < dispatchDate) {
          err.textContent = 'Expected arrival date cannot be earlier than dispatch date.';
          err.hidden = false;
          return;
        }
        const vehId = document.getElementById('cd-vehicle').value;
        let veh = null;
        if (vehId) {
          veh = state.vehicles.find(v => v.id === vehId);
          if (!isVehicleGenuinelyAvailable(veh)) {
            err.textContent = 'Selected vehicle is no longer available. Choose an available vehicle or leave unassigned.';
            err.hidden = false;
            return;
          }
        }
        const newId = `DEL-${4000 + state.deliveries.length + 1}`;
        if (veh) {
          veh.availability = 'Assigned';
          veh.assignment = newId;
        }
        state.deliveries.unshift({
          id: newId,
          name: document.getElementById('cd-name').value.trim(),
          warehouse: document.getElementById('cd-warehouse').value,
          destination: document.getElementById('cd-destination').value.trim(),
          vehicleId: veh ? veh.id : '',
          driver: veh ? veh.driver : 'Unassigned',
          dispatchDate,
          expectedArrival,
          status: 'Pending Dispatch',
          priority: document.getElementById('cd-priority').value,
          cargo: document.getElementById('cd-cargo').value.trim(),
          units: Number(document.getElementById('cd-units').value) || 0,
          cost: Number(document.getElementById('cd-cost').value) || 0,
          sealRef: '',
          dispatchedBy: '',
          dispatchTimestamp: '',
          podRef: '',
          deliveryTimestamp: '',
          actualDeliveryDate: ''
        });
        addAudit('Created new delivery manifest', newId, 'Pending Dispatch');
        saveState();
        renderAll();
        closeModal('modal-create-delivery');
        e.target.reset();
        showToast(`Delivery ${newId} created.`);
      });

      document.getElementById('form-schedule-distribution').addEventListener('submit', (e) => {
        e.preventDefault();
        if (!guardMutation('schedule distributions')) return;
        const newId = `DST-${200 + state.distributions.length + 1}`;
        state.distributions.unshift({
          id: newId,
          title: document.getElementById('sd-title').value.trim(),
          location: document.getElementById('sd-location').value.trim(),
          beneficiaryGroup: document.getElementById('sd-beneficiary').value.trim(),
          item: document.getElementById('sd-item').value.trim(),
          plannedQty: Number(document.getElementById('sd-qty').value) || 0,
          completedQty: 0,
          date: document.getElementById('sd-date').value,
          team: document.getElementById('sd-team').value,
          status: 'Planned'
        });
        addAudit('Scheduled community distribution plan', newId, 'Planned');
        saveState();
        renderAll();
        closeModal('modal-schedule-distribution');
        e.target.reset();
        showToast(`Distribution plan ${newId} scheduled.`);
      });

      document.getElementById('form-confirm-dispatch').addEventListener('submit', (e) => {
        e.preventDefault();
        if (!guardMutation('confirm dispatch')) return;
        const dpErr = document.getElementById('dp-error');
        dpErr.hidden = true;
        const id = document.getElementById('dp-delivery-id').value;
        const d = state.deliveries.find(x => x.id === id);
        if (!d || d.status !== 'Pending Dispatch') {
          dpErr.textContent = 'Only deliveries in Pending Dispatch status can be dispatched.';
          dpErr.hidden = false;
          return;
        }
        const v = d.vehicleId ? state.vehicles.find(x => x.id === d.vehicleId) : null;
        if (!v) {
          dpErr.textContent = 'Assign an available vehicle before confirming dispatch.';
          dpErr.hidden = false;
          return;
        }
        if (v.maintenance === 'Under Repair' || v.availability === 'In Maintenance') {
          dpErr.textContent = `Vehicle ${v.id} is in maintenance and cannot be dispatched.`;
          dpErr.hidden = false;
          return;
        }
        const conflictingDel = getActiveDeliveryForVehicle(v.id, d.id);
        if (conflictingDel || (v.availability === 'Assigned' && v.assignment !== d.id)) {
          dpErr.textContent = `Vehicle ${v.id} is assigned to another delivery (${conflictingDel ? conflictingDel.id : v.assignment}).`;
          dpErr.hidden = false;
          return;
        }

        d.status = 'In Transit';
        d.sealRef = document.getElementById('dp-seal').value.trim();
        d.dispatchedBy = document.getElementById('dp-officer').value.trim();
        d.dispatchTimestamp = nowTimestamp();
        v.availability = 'Assigned';
        v.assignment = d.id;
        addAudit('Confirmed warehouse dispatch', d.id, 'In Transit');
        saveState();
        renderAll();
        closeModal('modal-confirm-dispatch');
        showToast(`Delivery ${d.id} dispatched.`);
      });

      document.getElementById('form-confirm-delivery').addEventListener('submit', (e) => {
        e.preventDefault();
        if (!guardMutation('confirm delivery')) return;
        const err = document.getElementById('dc-error');
        err.hidden = true;
        const id = document.getElementById('dc-delivery-id').value;
        const d = state.deliveries.find(x => x.id === id);
        if (!d) return;
        const qtyDispatched = Number(document.getElementById('dc-qty-dispatched').value);
        const qtyReceived = Number(document.getElementById('dc-qty-received').value);
        const damaged = Number(document.getElementById('dc-damaged').value) || 0;
        const shortage = Number(document.getElementById('dc-shortage').value) || 0;
        if (qtyReceived < 0 || damaged < 0 || shortage < 0) {
          err.textContent = 'Quantities cannot be negative.';
          err.hidden = false;
          return;
        }
        if (qtyReceived + damaged + shortage !== qtyDispatched) {
          err.textContent = `Received (${qtyReceived}) + Damaged (${damaged}) + Shortage (${shortage}) must equal Dispatched (${qtyDispatched}).`;
          err.hidden = false;
          return;
        }

        const finalStatus = (qtyReceived === qtyDispatched && damaged === 0 && shortage === 0)
          ? 'Delivered'
          : (qtyReceived > 0 ? 'Partially Delivered' : 'Undelivered');

        const confirmDate = document.getElementById('dc-date').value;
        d.status = finalStatus;
        d.podRef = document.getElementById('dc-pod').value.trim();
        d.actualDeliveryDate = confirmDate;
        d.deliveryTimestamp = `${confirmDate} ${nowTimestamp().split(' ')[1]}`;
        if (d.vehicleId) {
          const v = state.vehicles.find(x => x.id === d.vehicleId);
          if (v && v.assignment === d.id) {
            v.availability = 'Available';
            v.assignment = 'Standby';
          }
        }
        state.confirmations.unshift({
          id: `CNF-${900 + state.confirmations.length + 1}`,
          deliveryId: d.id,
          receivedBy: document.getElementById('dc-received-by').value.trim(),
          org: document.getElementById('dc-org').value.trim(),
          items: document.getElementById('dc-items').value.trim(),
          qtyDispatched,
          qtyReceived,
          damaged,
          shortage,
          podRef: d.podRef,
          date: confirmDate,
          remarks: document.getElementById('dc-remarks').value.trim() || (finalStatus === 'Delivered' ? 'Delivered in good order.' : `Recorded ${damaged} damaged and ${shortage} missing units.`)
        });
        addAudit(`Verified proof of delivery (${finalStatus})`, d.id, finalStatus);
        saveState();
        renderAll();
        closeModal('modal-confirm-delivery');
        showToast(`Delivery ${d.id} marked ${finalStatus}.`);
      });

      document.getElementById('form-complete-distribution').addEventListener('submit', (e) => {
        e.preventDefault();
        if (!guardMutation('complete distribution plans')) return;
        const err = document.getElementById('cdist-error');
        err.hidden = true;
        const id = document.getElementById('cdist-id').value;
        const dist = state.distributions.find(x => x.id === id);
        if (!dist) return;
        const actualQty = Number(document.getElementById('cdist-actual-qty').value);
        if (!Number.isFinite(actualQty) || actualQty <= 0 || actualQty > dist.plannedQty) {
          err.textContent = `Actual distributed quantity must be between 1 and ${dist.plannedQty}.`;
          err.hidden = false;
          return;
        }
        const notes = document.getElementById('cdist-notes').value.trim();
        if (actualQty < dist.plannedQty && !notes) {
          err.textContent = 'Please provide verification notes explaining the variance from planned quantity.';
          err.hidden = false;
          return;
        }
        dist.completedQty = actualQty;
        dist.status = 'Completed';
        addAudit(`Recorded actual distribution (${actualQty}/${dist.plannedQty})`, dist.id, 'Completed');
        saveState();
        renderAll();
        closeModal('modal-complete-distribution');
        showToast(`Distribution ${dist.id} completed with ${actualQty} units recorded.`);
      });

      document.getElementById('form-report-issue').addEventListener('submit', (e) => {
        e.preventDefault();
        if (!guardMutation('report logistics issues')) return;
        const newId = `ISS-${700 + state.issues.length + 1}`;
        state.issues.unshift({
          id: newId,
          category: document.getElementById('ri-category').value,
          related: document.getElementById('ri-related').value.trim(),
          priority: document.getElementById('ri-priority').value,
          assignedTo: document.getElementById('ri-assigned').value.trim(),
          description: document.getElementById('ri-description').value.trim(),
          status: 'Open'
        });
        addAudit('Reported logistics incident', newId, 'Open');
        saveState();
        renderAll();
        closeModal('modal-report-issue');
        e.target.reset();
        showToast(`Incident ${newId} logged.`);
      });

      document.getElementById('form-register-vehicle').addEventListener('submit', (e) => {
        e.preventDefault();
        if (!guardMutation('register vehicles')) return;
        const newId = `VEH-${100 + state.vehicles.length + 1}`;
        state.vehicles.push({
          id: newId,
          type: document.getElementById('rv-type').value.trim(),
          reg: document.getElementById('rv-reg').value.trim(),
          driver: document.getElementById('rv-driver').value.trim(),
          capacity: document.getElementById('rv-capacity').value.trim(),
          availability: 'Available',
          assignment: 'Standby',
          maintenance: 'Operational'
        });
        addAudit('Registered new fleet vehicle', newId, 'Operational');
        saveState();
        renderAll();
        closeModal('modal-register-vehicle');
        e.target.reset();
        showToast(`Vehicle ${newId} registered.`);
      });

      document.getElementById('form-assign-vehicle').addEventListener('submit', (e) => {
        e.preventDefault();
        if (!guardMutation('assign vehicles')) return;
        const avErr = document.getElementById('av-error');
        avErr.hidden = true;
        const delId = document.getElementById('av-delivery-id').value;
        const vehId = document.getElementById('av-vehicle-id').value;
        const d = state.deliveries.find(x => x.id === delId);
        const v = state.vehicles.find(x => x.id === vehId);
        if (!d || !v) {
          avErr.textContent = 'Select both a valid delivery and an available vehicle.';
          avErr.hidden = false;
          return;
        }
        if (!isVehicleGenuinelyAvailable(v, d.id)) {
          avErr.textContent = `${v.id} is not available for assignment (${v.availability}, ${v.maintenance}).`;
          avErr.hidden = false;
          return;
        }
        // Release previously assigned vehicle on this delivery if reassigning
        if (d.vehicleId && d.vehicleId !== v.id) {
          const prevVeh = state.vehicles.find(x => x.id === d.vehicleId);
          if (prevVeh) {
            prevVeh.availability = 'Available';
            prevVeh.assignment = 'Standby';
          }
        }
        d.vehicleId = v.id;
        d.driver = v.driver;
        v.availability = 'Assigned';
        v.assignment = d.id;
        addAudit(`Assigned ${v.id} (${v.driver})`, d.id, 'Assigned');
        saveState();
        renderAll();
        closeModal('modal-assign-vehicle');
        showToast(`${v.id} assigned to ${d.id}.`);
      });

      document.getElementById('form-assign-team').addEventListener('submit', (e) => {
        e.preventDefault();
        if (!guardMutation('assign field teams')) return;
        const opId = document.getElementById('at-op-id').value;
        const op = state.fieldOps.find(x => x.id === opId);
        if (!op) return;
        op.team = document.getElementById('at-team-name').value;
        op.coordinator = document.getElementById('at-coordinator').value.trim();
        addAudit(`Assigned ${op.team} (${op.coordinator})`, op.id, 'Active');
        saveState();
        renderAll();
        closeModal('modal-assign-team');
        showToast(`Team assigned to ${op.id}.`);
      });

      // Delegated Click Handlers
      document.getElementById('deliveries-tbody').addEventListener('click', (e) => {
        const btn = e.target.closest('button[data-action]');
        if (!btn) return;
        const action = btn.getAttribute('data-action');
        const id = btn.getAttribute('data-id');
        const d = state.deliveries.find(x => x.id === id);
        if (!d) return;

        if (action === 'track') {
          state.selectedTrackingId = id;
          renderTracking();
          document.getElementById('delivery-tracking').scrollIntoView({ behavior: 'smooth' });
        } else if (action === 'view') {
          document.getElementById('view-delivery-body').innerHTML = `
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <p><strong>Delivery ID:</strong> <span class="font-mono">${escapeHTML(d.id)}</span></p>
              <p><strong>Status:</strong> ${statusBadge(d.status)}</p>
              <p><strong>Warehouse:</strong> ${escapeHTML(d.warehouse)}</p>
              <p><strong>Destination:</strong> ${escapeHTML(d.destination)}</p>
              <p><strong>Driver / Vehicle:</strong> ${escapeHTML(d.driver)} (${escapeHTML(d.vehicleId || 'None')})</p>
              <p><strong>Priority:</strong> ${priorityBadge(d.priority)}</p>
              <p><strong>Cargo:</strong> ${escapeHTML(d.cargo)} (${d.units} units)</p>
              <p><strong>Freight Cost:</strong> INR ${Number(d.cost || 0).toLocaleString('en-IN')}</p>
            </div>
          `;
          openModal('modal-view-delivery');
        } else if (action === 'assign-vehicle') {
          if (!guardMutation('assign vehicles')) return;
          const delSel = document.getElementById('av-delivery-id');
          const pending = state.deliveries.filter(x => isActiveDeliveryStatus(x.status));
          delSel.innerHTML = pending.map(x => `<option value="${escapeHTML(x.id)}" ${x.id === d.id ? 'selected' : ''}>${escapeHTML(x.id)} — ${escapeHTML(x.name)}</option>`).join('');
          populateVehicleSelect('av-vehicle-id');
          document.getElementById('av-error').hidden = true;
          openModal('modal-assign-vehicle');
        } else if (action === 'dispatch') {
          if (!guardMutation('confirm dispatch')) return;
          const v = d.vehicleId ? state.vehicles.find(x => x.id === d.vehicleId) : null;
          if (!v || v.maintenance === 'Under Repair' || v.availability === 'In Maintenance' || getActiveDeliveryForVehicle(v.id, d.id)) {
            showToast(`Cannot dispatch ${d.id}: assigned vehicle is unavailable or in maintenance.`, 'error');
            return;
          }
          document.getElementById('dp-delivery-id').value = d.id;
          document.getElementById('dp-summary').textContent = `${d.id}: ${d.name} (${d.units} units) from ${d.warehouse} to ${d.destination}`;
          document.getElementById('dp-seal').value = `GP-2026-${Math.floor(4400 + Math.random() * 500)}`;
          document.getElementById('dp-officer').value = 'Rohan Mehta';
          document.getElementById('dp-error').hidden = true;
          openModal('modal-confirm-dispatch');
        } else if (action === 'confirm-delivery') {
          openConfirmDeliveryModal(d.id);
        }
      });

      document.getElementById('distributions-grid').addEventListener('click', (e) => {
        const btn = e.target.closest('button[data-dist-complete]');
        if (!btn) return;
        if (!guardMutation('complete distribution plans')) return;
        const id = btn.getAttribute('data-dist-complete');
        const dist = state.distributions.find(x => x.id === id);
        if (!dist) return;
        document.getElementById('cdist-id').value = dist.id;
        document.getElementById('cdist-summary').textContent = `${dist.id}: ${dist.title} (${dist.item})`;
        document.getElementById('cdist-planned-qty').value = dist.plannedQty;
        document.getElementById('cdist-actual-qty').value = dist.completedQty > 0 ? dist.completedQty : '';
        document.getElementById('cdist-notes').value = '';
        document.getElementById('cdist-error').hidden = true;
        openModal('modal-complete-distribution');
      });

      document.getElementById('vehicles-tbody').addEventListener('click', (e) => {
        const assignBtn = e.target.closest('button[data-veh-assign]');
        if (assignBtn) {
          if (!guardMutation('assign vehicles')) return;
          const vehId = assignBtn.getAttribute('data-veh-assign');
          const v = state.vehicles.find(x => x.id === vehId);
          if (!isVehicleGenuinelyAvailable(v)) {
            showToast(`${vehId} is not available for assignment.`, 'error');
            return;
          }
          const delSel = document.getElementById('av-delivery-id');
          const pending = state.deliveries.filter(d => isActiveDeliveryStatus(d.status));
          delSel.innerHTML = pending.map(d => `<option value="${escapeHTML(d.id)}">${escapeHTML(d.id)} — ${escapeHTML(d.name)}</option>`).join('');
          populateVehicleSelect('av-vehicle-id');
          document.getElementById('av-vehicle-id').value = vehId;
          document.getElementById('av-error').hidden = true;
          openModal('modal-assign-vehicle');
          return;
        }
        const maintBtn = e.target.closest('button[data-veh-maint]');
        if (maintBtn) {
          if (!guardMutation('update vehicle maintenance')) return;
          const vehId = maintBtn.getAttribute('data-veh-maint');
          const v = state.vehicles.find(x => x.id === vehId);
          if (!v) return;
          const toRepair = v.maintenance !== 'Under Repair';
          if (toRepair) {
            const activeDel = getActiveDeliveryForVehicle(v.id);
            if (v.availability === 'Assigned' || activeDel) {
              showToast(`Cannot send ${v.id} to maintenance while assigned to active delivery ${activeDel ? activeDel.id : v.assignment}. Reassign the delivery first.`, 'error');
              return;
            }
          }
          requestConfirm('Update Vehicle Maintenance', `Set ${v.id} (${v.reg}) to ${toRepair ? 'Under Repair' : 'Operational'}?`, () => {
            v.maintenance = toRepair ? 'Under Repair' : 'Operational';
            v.availability = toRepair ? 'In Maintenance' : 'Available';
            v.assignment = toRepair ? 'Workshop' : 'Standby';
            addAudit(`Updated vehicle maintenance to ${v.maintenance}`, v.id, v.maintenance);
            saveState();
            renderAll();
            showToast(`${v.id} status updated.`);
          });
        }
      });

      document.getElementById('issues-tbody').addEventListener('click', (e) => {
        const btn = e.target.closest('button[data-issue-resolve]');
        if (!btn) return;
        if (!guardMutation('resolve logistics issues')) return;
        const id = btn.getAttribute('data-issue-resolve');
        const issue = state.issues.find(x => x.id === id);
        if (!issue) return;
        requestConfirm('Resolve Logistics Issue', `Mark incident ${issue.id} (${issue.category}) as Resolved?`, () => {
          issue.status = 'Resolved';
          addAudit('Resolved logistics incident', issue.id, 'Resolved');
          saveState();
          renderAll();
          showToast(`Incident ${issue.id} resolved.`);
        });
      });

      // Filters, Search, Pagination & Role Switcher
      ['delivery-search-input', 'header-search-input', 'delivery-status-filter', 'delivery-priority-filter', 'delivery-sort-select'].forEach(id => {
        document.getElementById(id).addEventListener('input', () => {
          state.currentPage = 1;
          renderDeliveries();
        });
      });

      document.getElementById('deliveries-prev-btn').addEventListener('click', () => {
        if (state.currentPage > 1) {
          state.currentPage -= 1;
          renderDeliveries();
        }
      });

      document.getElementById('deliveries-next-btn').addEventListener('click', () => {
        state.currentPage += 1;
        renderDeliveries();
      });

      document.getElementById('tracking-delivery-select').addEventListener('change', (e) => {
        state.selectedTrackingId = e.target.value;
        saveState();
        renderTracking();
      });

      document.getElementById('issue-status-filter').addEventListener('change', renderIssues);
      document.getElementById('analytics-warehouse-filter').addEventListener('change', renderAnalytics);

      document.getElementById('demo-role-select').addEventListener('change', (e) => {
        state.role = e.target.value;
        saveState();
        renderRoleUI();
        showToast(`Active role switched to ${state.role}.`);
      });

      document.getElementById('reset-demo-data-btn').addEventListener('click', () => {
        requestConfirm('Reset Demo Data', 'Restore all deliveries, distributions, fleet records, and audit logs to default Vidya Setu Foundation sample data?', () => {
          state = createDefaultState();
          saveState();
          renderAll();
          showToast('Demo data restored.');
        });
      });

      // Sidebar & Header Dropdowns
      const sidebar = document.getElementById('admin-sidebar');
      const backdrop = document.getElementById('sidebar-backdrop');
      document.getElementById('open-sidebar-btn').addEventListener('click', () => {
        sidebar.classList.remove('-translate-x-full');
        backdrop.hidden = false;
      });
      document.getElementById('close-sidebar-btn').addEventListener('click', () => {
        sidebar.classList.add('-translate-x-full');
        backdrop.hidden = true;
      });
      backdrop.addEventListener('click', () => {
        sidebar.classList.add('-translate-x-full');
        backdrop.hidden = true;
      });
      document.getElementById('collapse-sidebar-btn').addEventListener('click', () => {
        const isHidden = sidebar.classList.toggle('lg:hidden');
        document.getElementById('collapse-sidebar-btn').setAttribute('aria-expanded', String(!isHidden));
      });

      const notifBtn = document.getElementById('notif-menu-btn');
      const notifDrop = document.getElementById('notif-dropdown');
      const acctBtn = document.getElementById('account-menu-btn');
      const acctDrop = document.getElementById('account-dropdown');

      notifBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        acctDrop.hidden = true;
        notifDrop.hidden = !notifDrop.hidden;
        notifBtn.setAttribute('aria-expanded', String(!notifDrop.hidden));
      });

      acctBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        notifDrop.hidden = true;
        acctDrop.hidden = !acctDrop.hidden;
        acctBtn.setAttribute('aria-expanded', String(!acctDrop.hidden));
      });

      document.addEventListener('click', (e) => {
        if (!notifDrop.contains(e.target) && !notifBtn.contains(e.target)) notifDrop.hidden = true;
        if (!acctDrop.contains(e.target) && !acctBtn.contains(e.target)) acctDrop.hidden = true;
      });

      renderAll();
    })();
  