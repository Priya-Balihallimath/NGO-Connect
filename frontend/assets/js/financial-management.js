    (function () {
      // Sidebar & Header Controls
      var sidebar = document.getElementById('admin-sidebar');
      var backdrop = document.getElementById('sidebar-backdrop');
      var openBtn = document.getElementById('open-sidebar-btn');
      var closeBtn = document.getElementById('close-sidebar-btn');
      var collapseBtn = document.getElementById('collapse-sidebar-btn');

      function openSidebar() { sidebar.classList.remove('-translate-x-full'); backdrop.removeAttribute('hidden'); }
      function closeSidebar() { sidebar.classList.add('-translate-x-full'); backdrop.setAttribute('hidden', ''); }
      openBtn.addEventListener('click', openSidebar);
      closeBtn.addEventListener('click', closeSidebar);
      backdrop.addEventListener('click', closeSidebar);
      collapseBtn.addEventListener('click', function () { sidebar.classList.toggle('lg:hidden'); });

      var notifBtn = document.getElementById('notif-menu-btn');
      var notifDrop = document.getElementById('notif-dropdown');
      var accountBtn = document.getElementById('account-menu-btn');
      var accountDrop = document.getElementById('account-dropdown');

      notifBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        var show = notifDrop.hasAttribute('hidden');
        notifDrop.toggleAttribute('hidden', !show);
        notifBtn.setAttribute('aria-expanded', show ? 'true' : 'false');
        accountDrop.setAttribute('hidden', '');
        accountBtn.setAttribute('aria-expanded', 'false');
      });

      accountBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        var show = accountDrop.hasAttribute('hidden');
        accountDrop.toggleAttribute('hidden', !show);
        accountBtn.setAttribute('aria-expanded', show ? 'true' : 'false');
        notifDrop.setAttribute('hidden', '');
        notifBtn.setAttribute('aria-expanded', 'false');
      });

      document.addEventListener('click', function (e) {
        if (!notifDrop.contains(e.target) && !notifBtn.contains(e.target)) {
          notifDrop.setAttribute('hidden', '');
          notifBtn.setAttribute('aria-expanded', 'false');
        }
        if (!accountDrop.contains(e.target) && !accountBtn.contains(e.target)) {
          accountDrop.setAttribute('hidden', '');
          accountBtn.setAttribute('aria-expanded', 'false');
        }
      });

      // Status Banner
      var banner = document.getElementById('status-banner');
      var bannerIcon = document.getElementById('status-banner-icon');
      var bannerMsg = document.getElementById('status-banner-msg');
      var bannerTimer = null;
      function showBanner(msg, isError) {
        bannerMsg.textContent = msg;
        banner.className = 'mx-gutter-lg md:mx-10 mt-4 p-3.5 rounded-xl border flex items-center justify-between gap-3 ' + (
          isError ? 'bg-light-error-container text-light-on-error-container border-light-error' : 'bg-light-secondary-container text-light-on-secondary-container border-light-outline-variant'
        );
        bannerIcon.textContent = isError ? 'error' : 'check_circle';
        bannerIcon.className = 'material-symbols-outlined text-title-md shrink-0 ' + (isError ? 'text-light-error' : 'text-light-primary');
        banner.removeAttribute('hidden');
        if (bannerTimer) clearTimeout(bannerTimer);
        bannerTimer = setTimeout(function () { banner.setAttribute('hidden', ''); }, 5000);
      }
      document.getElementById('close-status-banner').addEventListener('click', function () { banner.setAttribute('hidden', ''); });

      function formatINR(num) {
        return '₹' + Math.round(num).toLocaleString('en-IN');
      }

      // Consistent Sample Data (Confirmed Received = 48,50,000; Allocated = 41,00,000; Spent = 29,40,000; Available = 19,10,000)
      var receipts = [
        { id: 'DON-2026-881', donor: 'Sahyadri Tech CSR Fund', project: 'Digital Learning Initiative', amount: 1450000, date: '2026-12-12', fy: 'FY 2026–27', payRef: 'NEFT-884120', status: 'Confirmed' },
        { id: 'DON-2026-874', donor: 'Deccan Philanthropy Trust', project: 'Rural Education Development', amount: 1100000, date: '2026-11-28', fy: 'FY 2026–27', payRef: 'RTGS-449012', status: 'Confirmed' },
        { id: 'DON-2026-869', donor: 'Aarav & Meera Endowment', project: 'Community Health Support', amount: 850000, date: '2026-11-15', fy: 'FY 2026–27', payRef: 'NEFT-771934', status: 'Confirmed' },
        { id: 'DON-2026-852', donor: 'Pune Civic Donors Circle', project: "Women's Skill Development", amount: 750000, date: '2026-10-19', fy: 'FY 2026–27', payRef: 'UPI-992014', status: 'Confirmed' },
        { id: 'DON-2026-841', donor: 'General Annual Appeal', project: 'General Unrestricted Pool', amount: 700000, date: '2026-09-22', fy: 'FY 2026–27', payRef: 'IMPS-330184', status: 'Confirmed' },
        { id: 'DON-2026-890', donor: 'Kalyani Foundation Grant', project: 'Clean Water Access Programme', amount: 450000, date: '2026-12-16', fy: 'FY 2026–27', payRef: 'PENDING-CLR', status: 'Pending' },
        { id: 'DON-2026-892', donor: 'Prototype Test Grant', project: 'Digital Learning Initiative', amount: 125000, date: '2026-12-17', fy: 'FY 2026–27', payRef: 'SIM-DEMO-01', status: 'Simulated' },
        { id: 'DON-2025-712', donor: 'Prior Year Annual Grant', project: 'Rural Education Development', amount: 900000, date: '2026-02-14', fy: 'FY 2025–26', payRef: 'NEFT-220194', status: 'Confirmed' }
      ];

      var projectAllocations = [
        { name: 'Digital Learning Initiative', received: 1450000, allocated: 1350000, spent: 920000 },
        { name: 'Rural Education Development', received: 1100000, allocated: 1050000, spent: 760000 },
        { name: 'Community Health Support', received: 850000, allocated: 850000, spent: 780000 },
        { name: "Women's Skill Development", received: 750000, allocated: 600000, spent: 340000 },
        { name: 'Clean Water Access Programme', received: 0, allocated: 150000, spent: 60000 },
        { name: 'Central Operations & Admin', received: 0, allocated: 100000, spent: 80000 }
      ];

      var budgets = [
        { id: 'BDG-01', unit: 'Digital Learning Initiative', approved: 1350000, spent: 920000 },
        { id: 'BDG-02', unit: 'Rural Education Development', approved: 1050000, spent: 760000 },
        { id: 'BDG-03', unit: 'Community Health Support', approved: 850000, spent: 780000 },
        { id: 'BDG-04', unit: "Women's Skill Development", approved: 600000, spent: 340000 },
        { id: 'BDG-05', unit: 'Clean Water Access Programme', approved: 150000, spent: 60000 },
        { id: 'BDG-06', unit: 'Central Operations & Admin', approved: 100000, spent: 80000 }
      ];

      var sourceFunds = {
        'General Unrestricted Pool': {
          available: 450000,
          allowedProjects: ['Digital Learning Initiative', 'Rural Education Development', 'Community Health Support', "Women's Skill Development", 'Clean Water Access Programme', 'Central Operations & Admin']
        },
        'Corporate CSR Grant': {
          available: 150000,
          allowedProjects: ['Digital Learning Initiative', 'Rural Education Development', "Women's Skill Development"]
        },
        'Foundation Endowment': {
          available: 150000,
          allowedProjects: ['Community Health Support', "Women's Skill Development", 'Clean Water Access Programme']
        }
      };

      var expenses = [
        { id: 'EXP-418', title: 'Solar Tablet Charging Kits', desc: '30 classroom solar charging stations', category: 'Equipment', project: 'Digital Learning Initiative', amount: 240000, date: '2026-12-14', fy: 'FY 2026–27', by: 'Rohan Mehta', vendor: 'Sahyadri EduTech', method: 'Bank Transfer (NEFT)', receipt: 'Attached (Demo)', status: 'Approved' },
        { id: 'EXP-417', title: 'Mobile Clinic Medical Kits', desc: 'Diagnostic consumables & first-aid kits', category: 'Healthcare', project: 'Community Health Support', amount: 185000, date: '2026-12-10', fy: 'FY 2026–27', by: 'Kavita Menon', vendor: 'MedCare Pune', method: 'Bank Transfer (NEFT)', receipt: 'Attached (Demo)', status: 'Approved' },
        { id: 'EXP-416', title: 'Bilingual STEM Workbooks', desc: 'Printed Marathi-English workbooks for 6 schools', category: 'Education Materials', project: 'Rural Education Development', amount: 112000, date: '2026-12-03', fy: 'FY 2026–27', by: 'Rohan Mehta', vendor: 'Akshar Print Works', method: 'UPI Corporate', receipt: 'Attached (Demo)', status: 'Approved' },
        { id: 'EXP-415', title: 'Tailoring Workshop Machines', desc: '12 sewing machines for community centre', category: 'Equipment', project: "Women's Skill Development", amount: 96000, date: '2026-11-26', fy: 'FY 2026–27', by: 'Meera Nair', vendor: 'Nari Udyog Tools', method: 'Cheque', receipt: 'Missing', status: 'Pending Approval' },
        { id: 'EXP-414', title: 'District Field Transport', desc: 'Quarterly school inspection vehicle hire', category: 'Transportation', project: 'Central Operations & Admin', amount: 42000, date: '2026-11-18', fy: 'FY 2026–27', by: 'Alex Rao', vendor: 'Deccan Mobility', method: 'UPI Corporate', receipt: 'Missing', status: 'Draft' }
      ];

      var reimbursements = [
        { id: 'RMB-209', by: 'Meera Nair', desc: 'Volunteer orientation refreshments & travel', amount: 6400, date: '2026-12-15', doc: 'Orientation_Bills.pdf', status: 'Pending Review' },
        { id: 'RMB-208', by: 'Rohan Mehta', desc: 'Rural school internet router replacement', amount: 4850, date: '2026-12-11', doc: 'Router_Invoice.jpg', status: 'Pending Review' },
        { id: 'RMB-205', by: 'Kavita Menon', desc: 'Audit filing courier & notarisation', amount: 2150, date: '2026-12-02', doc: 'Notary_Receipt.pdf', status: 'Approved' },
        { id: 'RMB-201', by: 'Alex Rao', desc: 'Stationery & printer toner refill', amount: 3900, date: '2026-11-24', doc: 'Office_Supply.pdf', status: 'Paid' },
        { id: 'RMB-198', by: 'Suresh Iyer', desc: 'Unverified cab claim without receipt', amount: 1800, date: '2026-11-14', doc: 'None', status: 'Rejected' }
      ];

      var auditLog = [
        { action: 'Reimbursement RMB-209 submitted by Meera Nair (₹6,400)', actor: 'Meera Nair', date: '15 Dec 2026, 17:20 IST' },
        { action: 'Expense EXP-418 approved for Digital Learning Initiative (₹2,40,000)', actor: 'Kavita Menon (Finance Manager)', date: '14 Dec 2026, 14:10 IST' },
        { action: 'Funds received DON-2026-881 confirmed from Sahyadri Tech CSR (₹14,50,000)', actor: 'Ananya Deshmukh (NGO Leader)', date: '12 Dec 2026, 11:05 IST' }
      ];

      var recPage = 1;
      var recPageSize = 4;
      var activeFY = 'FY 2026–27';
      var activeDateRange = 'all';

      function matchesGlobalDateRange(dateStr) {
        if (activeDateRange === 'all') return true;
        if (activeDateRange === 'q3') return dateStr >= '2026-10-01' && dateStr <= '2026-12-31';
        if (activeDateRange === 'q2') return dateStr >= '2026-07-01' && dateStr <= '2026-09-30';
        if (activeDateRange === '30d') return dateStr >= '2026-11-18' && dateStr <= '2026-12-31';
        return true;
      }

      function getTotals() {
        var confirmedReceived = receipts.reduce(function (sum, r) { return sum + (r.status === 'Confirmed' && r.fy === 'FY 2026–27' ? r.amount : 0); }, 0);
        var totalAllocated = projectAllocations.reduce(function (sum, p) { return sum + p.allocated; }, 0);
        var totalSpent = budgets.reduce(function (sum, b) { return sum + b.spent; }, 0);
        var availableBalance = confirmedReceived - totalSpent;
        var unallocated = confirmedReceived - totalAllocated;
        return {
          received: confirmedReceived,
          allocated: totalAllocated,
          spent: totalSpent,
          balance: availableBalance,
          unallocated: unallocated
        };
      }

      function updateAllocSourceDisplay() {
        var src = document.getElementById('alloc-source').value;
        var fund = sourceFunds[src];
        document.getElementById('alloc-available-label').textContent = 'Available in ' + src;
        document.getElementById('alloc-available-display').textContent = formatINR(fund ? fund.available : 0);
      }

      function updateKPIs() {
        var t = getTotals();
        document.getElementById('kpi-received').textContent = formatINR(t.received);
        document.getElementById('kpi-allocated').textContent = formatINR(t.allocated);
        document.getElementById('kpi-spent').textContent = formatINR(t.spent);
        document.getElementById('kpi-balance').textContent = formatINR(t.balance);
        document.getElementById('kpi-unallocated-note').textContent = 'Unallocated: ' + formatINR(Math.max(0, t.unallocated));
        var pct = t.received > 0 ? ((t.spent / t.received) * 100).toFixed(1) : '0.0';
        document.getElementById('kpi-spent-ratio').textContent = pct + '% of received';
        updateAllocSourceDisplay();
      }

      function statusBadge(status) {
        if (status === 'Confirmed' || status === 'Approved' || status === 'Paid' || status === 'On Track' || status === 'Healthy') {
          return 'bg-light-primary-container text-light-on-primary-container';
        }
        if (status === 'Pending' || status === 'Pending Review' || status === 'Pending Approval' || status === 'Approaching Limit' || status === 'Near Capacity') {
          return 'bg-light-tertiary-container text-light-on-tertiary-container';
        }
        if (status === 'Rejected' || status === 'Over Budget' || status === 'Missing') {
          return 'bg-light-error-container text-light-on-error-container';
        }
        return 'bg-light-surface-container-high text-light-on-surface-variant';
      }

      function renderReceipts() {
        var q = document.getElementById('rec-search').value.trim().toLowerCase();
        var proj = document.getElementById('rec-project-filter').value;
        var st = document.getElementById('rec-status-filter').value;
        var dt = document.getElementById('rec-date-filter').value;

        var filtered = receipts.filter(function (r) {
          if (r.fy !== activeFY) return false;
          if (!matchesGlobalDateRange(r.date)) return false;
          if (proj !== 'all' && r.project !== proj) return false;
          if (st !== 'all' && r.status !== st) return false;
          if (dt !== 'all' && r.date.indexOf(dt) !== 0) return false;
          if (q && (r.id + ' ' + r.donor + ' ' + r.payRef).toLowerCase().indexOf(q) === -1) return false;
          return true;
        });

        var totalPages = Math.max(1, Math.ceil(filtered.length / recPageSize));
        if (recPage > totalPages) recPage = totalPages;
        var start = (recPage - 1) * recPageSize;
        var pageItems = filtered.slice(start, start + recPageSize);

        var tbody = document.getElementById('receipts-tbody');
        tbody.textContent = '';

        if (pageItems.length === 0) {
          var trEmpty = document.createElement('tr');
          var tdEmpty = document.createElement('td');
          tdEmpty.colSpan = 8;
          tdEmpty.className = 'py-6 px-4 text-center font-body text-body-sm text-light-on-surface-variant';
          tdEmpty.textContent = 'No fund receipts match the selected financial year or filters.';
          trEmpty.appendChild(tdEmpty);
          tbody.appendChild(trEmpty);
        } else {
          pageItems.forEach(function (r) {
            var tr = document.createElement('tr');
            tr.className = 'hover:bg-light-surface-container-low';
            tr.innerHTML =
              '<td class="py-3 px-4 font-mono text-label-md text-light-on-surface">' + r.id + '</td>' +
              '<td class="py-3 px-4 font-label text-label-md text-light-on-surface">' + r.donor + '</td>' +
              '<td class="py-3 px-4 font-body text-body-sm text-light-on-surface-variant">' + r.project + '</td>' +
              '<td class="py-3 px-4 text-right font-mono text-label-md text-light-primary tabular-nums">' + formatINR(r.amount) + '</td>' +
              '<td class="py-3 px-4 font-mono text-label-sm text-light-on-surface-variant tabular-nums">' + r.date + '</td>' +
              '<td class="py-3 px-4 font-mono text-label-sm text-light-on-surface-variant">' + r.payRef + '</td>' +
              '<td class="py-3 px-4"><span class="px-2.5 py-0.5 rounded-full font-label text-label-sm ' + statusBadge(r.status) + '">' + r.status + '</span></td>';

            var tdAct = document.createElement('td');
            tdAct.className = 'py-3 px-4 text-right';
            var btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'font-label text-label-sm text-light-primary hover:underline';
            btn.textContent = 'View';
            btn.addEventListener('click', function () {
              var frag = document.createDocumentFragment();
              [
                ['Reference ID: ', r.id],
                ['Donor / Source: ', r.donor],
                ['Associated Project: ', r.project],
                ['Amount: ', formatINR(r.amount)],
                ['Date Received: ', r.date],
                ['Payment Reference: ', r.payRef],
                ['Verification Status: ', r.status + ' (Demo Data)']
              ].forEach(function (pair) {
                var p = document.createElement('p');
                var b = document.createElement('strong');
                b.textContent = pair[0];
                p.appendChild(b);
                p.appendChild(document.createTextNode(pair[1]));
                frag.appendChild(p);
              });
              openDetailModal('Receipt · Demo', 'Transaction ' + r.id, frag, null, null);
            });
            tdAct.appendChild(btn);
            tr.appendChild(tdAct);
            tbody.appendChild(tr);
          });
        }

        document.getElementById('rec-pagination-info').textContent = filtered.length
          ? 'Showing ' + (start + 1) + '–' + Math.min(start + recPageSize, filtered.length) + ' of ' + filtered.length + ' receipts'
          : '0 receipts';
        document.getElementById('rec-prev-btn').disabled = recPage <= 1;
        document.getElementById('rec-next-btn').disabled = recPage >= totalPages;
      }

      function renderAllocations() {
        var totals = getTotals();
        var tbody = document.getElementById('allocation-tbody');
        tbody.textContent = '';

        var chartBars = document.getElementById('chart-project-bars');
        chartBars.textContent = '';

        projectAllocations.forEach(function (p) {
          var rem = p.allocated - p.spent;
          var allocPct = totals.received > 0 ? ((p.allocated / totals.received) * 100).toFixed(1) : '0.0';
          var usedPct = p.allocated > 0 ? Math.round((p.spent / p.allocated) * 100) : 0;
          var st = usedPct >= 95 ? 'Fully Utilised' : (usedPct >= 80 ? 'Near Capacity' : 'Healthy');

          var tr = document.createElement('tr');
          tr.className = 'hover:bg-light-surface-container-low';
          tr.innerHTML =
            '<td class="py-3 px-4 font-label text-label-md text-light-on-surface">' + p.name + '</td>' +
            '<td class="py-3 px-4 text-right font-mono text-body-sm text-light-on-surface-variant tabular-nums">' + formatINR(p.received) + '</td>' +
            '<td class="py-3 px-4 text-right font-mono text-label-md text-light-primary tabular-nums">' + formatINR(p.allocated) + '</td>' +
            '<td class="py-3 px-4 text-right font-mono text-body-sm text-light-tertiary tabular-nums">' + formatINR(p.spent) + '</td>' +
            '<td class="py-3 px-4 text-right font-mono text-label-md text-light-on-surface tabular-nums">' + formatINR(rem) + '</td>' +
            '<td class="py-3 px-4 text-right font-mono text-label-sm text-light-on-surface-variant tabular-nums">' + allocPct + '%</td>' +
            '<td class="py-3 px-4"><span class="px-2.5 py-0.5 rounded-full font-label text-label-sm ' + statusBadge(st) + '">' + st + '</span></td>';
          tbody.appendChild(tr);

          var barRow = document.createElement('div');
          barRow.innerHTML =
            '<div class="flex justify-between font-label text-label-sm mb-1"><span>' + p.name + '</span><span class="font-mono tabular-nums">' + formatINR(p.spent) + ' / ' + formatINR(p.allocated) + '</span></div>' +
            '<div class="h-2 rounded-full bg-light-surface-container-high overflow-hidden"><div class="h-full bg-light-primary rounded-full" style="width:' + Math.min(100, usedPct) + '%"></div></div>';
          chartBars.appendChild(barRow);
        });

        var poolRow = document.createElement('tr');
        poolRow.className = 'bg-light-surface-container-low/70 border-t-2 border-light-outline-variant';
        poolRow.innerHTML =
          '<td class="py-3 px-4 font-label text-label-md text-light-on-surface-variant">General Unrestricted Pool (Unassigned Reserve)</td>' +
          '<td class="py-3 px-4 text-right font-mono text-label-md text-light-on-surface tabular-nums">₹7,00,000</td>' +
          '<td class="py-3 px-4 text-right font-mono text-body-sm text-light-on-surface-variant tabular-nums">₹0</td>' +
          '<td class="py-3 px-4 text-right font-mono text-body-sm text-light-on-surface-variant tabular-nums">₹0</td>' +
          '<td class="py-3 px-4 text-right font-mono text-label-sm text-light-primary tabular-nums">' + formatINR(sourceFunds['General Unrestricted Pool'].available) + ' avail.</td>' +
          '<td class="py-3 px-4 text-right font-mono text-label-sm text-light-on-surface-variant tabular-nums">—</td>' +
          '<td class="py-3 px-4"><span class="px-2.5 py-0.5 rounded-full font-label text-label-sm bg-light-secondary-container text-light-on-secondary-container">Reserve Pool</span></td>';
        tbody.appendChild(poolRow);
      }

      function renderBudgets() {
        var grid = document.getElementById('budgets-grid');
        grid.textContent = '';

        var chartBudgets = document.getElementById('chart-budget-bars');
        chartBudgets.textContent = '';

        var alerts = [];
        budgets.forEach(function (b) {
          var rem = b.approved - b.spent;
          var pct = b.approved > 0 ? Math.round((b.spent / b.approved) * 100) : 0;
          var st = pct > 100 ? 'Over Budget' : (pct >= 85 ? 'Approaching Limit' : 'On Track');
          if (pct >= 85) alerts.push(b.unit + ' (' + pct + '%)');

          var card = document.createElement('div');
          card.className = 'h-full p-gutter-md rounded-xl bg-light-surface-container-low border border-light-outline-variant flex flex-col justify-between gap-3';

          var top = document.createElement('div');
          top.className = 'flex items-start justify-between gap-2';
          top.innerHTML = '<div><h3 class="font-label text-label-lg text-light-on-surface">' + b.unit + '</h3><p class="font-mono text-label-sm text-light-on-surface-variant">' + b.id + '</p></div>' +
            '<span class="px-2.5 py-0.5 rounded-full font-label text-label-sm shrink-0 ' + statusBadge(st) + '">' + st + '</span>';

          var metrics = document.createElement('div');
          metrics.className = 'grid grid-cols-3 gap-2 text-left';
          metrics.innerHTML =
            '<div><span class="font-label text-label-sm text-light-on-surface-variant block">Approved</span><span class="font-mono text-label-md text-light-on-surface tabular-nums">' + formatINR(b.approved) + '</span></div>' +
            '<div><span class="font-label text-label-sm text-light-on-surface-variant block">Spent</span><span class="font-mono text-label-md text-light-tertiary tabular-nums">' + formatINR(b.spent) + '</span></div>' +
            '<div><span class="font-label text-label-sm text-light-on-surface-variant block">Remaining</span><span class="font-mono text-label-md ' + (rem < 0 ? 'text-light-error' : 'text-light-primary') + ' tabular-nums">' + formatINR(rem) + '</span></div>';

          var barWrap = document.createElement('div');
          barWrap.innerHTML =
            '<div class="flex justify-between font-label text-label-sm mb-1"><span>Utilisation</span><span class="font-mono tabular-nums">' + pct + '%</span></div>' +
            '<div class="h-2 rounded-full bg-light-surface-container-high overflow-hidden"><div class="h-full rounded-full ' + (pct > 100 ? 'bg-light-error' : (pct >= 85 ? 'bg-accent' : 'bg-light-primary')) + '" style="width:' + Math.min(100, pct) + '%"></div></div>';

          var actions = document.createElement('div');
          actions.className = 'pt-2 border-t border-light-outline-variant flex items-center justify-end gap-3';

          var viewBtn = document.createElement('button');
          viewBtn.type = 'button';
          viewBtn.className = 'font-label text-label-sm text-light-on-surface-variant hover:text-light-primary';
          viewBtn.textContent = 'View Details';
          viewBtn.addEventListener('click', function () {
            var frag = document.createDocumentFragment();
            [
              ['Budget ID: ', b.id],
              ['Project / Department: ', b.unit],
              ['Approved Budget: ', formatINR(b.approved)],
              ['Actual Expenditure: ', formatINR(b.spent)],
              ['Remaining Budget: ', formatINR(rem)],
              ['Utilisation: ', pct + '% (' + st + ')']
            ].forEach(function (pair) {
              var p = document.createElement('p');
              var strong = document.createElement('strong');
              strong.textContent = pair[0];
              p.appendChild(strong);
              p.appendChild(document.createTextNode(pair[1]));
              frag.appendChild(p);
            });
            openDetailModal('Budget · Demo', b.unit, frag, null, null);
          });

          var editBtn = document.createElement('button');
          editBtn.type = 'button';
          editBtn.className = 'font-label text-label-sm text-light-primary hover:underline';
          editBtn.textContent = 'Edit Budget';
          editBtn.addEventListener('click', function () { openBudgetEditor(b); });

          actions.appendChild(viewBtn);
          actions.appendChild(editBtn);

          card.appendChild(top);
          card.appendChild(metrics);
          card.appendChild(barWrap);
          card.appendChild(actions);
          grid.appendChild(card);

          var cbRow = document.createElement('div');
          cbRow.innerHTML =
            '<div class="flex justify-between font-label text-label-sm mb-1"><span>' + b.unit + '</span><span class="font-mono tabular-nums">' + pct + '%</span></div>' +
            '<div class="h-2 rounded-full bg-light-surface-container-high overflow-hidden"><div class="h-full rounded-full ' + (pct > 100 ? 'bg-light-error' : (pct >= 85 ? 'bg-accent' : 'bg-light-primary')) + '" style="width:' + Math.min(100, pct) + '%"></div></div>';
          chartBudgets.appendChild(cbRow);
        });

        var warnBox = document.getElementById('budget-warning-callout');
        if (alerts.length) {
          document.getElementById('budget-warning-text').textContent = 'Budget Threshold Warning: ' + alerts.join(', ') + ' — expenditure is approaching or exceeding the approved budget.';
          warnBox.removeAttribute('hidden');
        } else {
          warnBox.setAttribute('hidden', '');
        }
      }

      function renderExpenses() {
        var q = document.getElementById('exp-search').value.trim().toLowerCase();
        var cat = document.getElementById('exp-cat-filter').value;
        var proj = document.getElementById('exp-proj-filter').value;
        var st = document.getElementById('exp-status-filter').value;

        var filtered = expenses.filter(function (ex) {
          if (ex.fy !== activeFY) return false;
          if (!matchesGlobalDateRange(ex.date)) return false;
          if (cat !== 'all' && ex.category !== cat) return false;
          if (proj !== 'all' && ex.project !== proj) return false;
          if (st !== 'all' && ex.status !== st) return false;
          if (q && (ex.id + ' ' + ex.title + ' ' + ex.desc + ' ' + ex.vendor).toLowerCase().indexOf(q) === -1) return false;
          return true;
        });

        var tbody = document.getElementById('expenses-tbody');
        tbody.textContent = '';

        filtered.forEach(function (ex) {
          var tr = document.createElement('tr');
          tr.className = 'hover:bg-light-surface-container-low';
          tr.innerHTML =
            '<td class="py-3 px-4 font-mono text-label-md text-light-on-surface">' + ex.id + '</td>' +
            '<td class="py-3 px-4"><p class="font-label text-label-md text-light-on-surface">' + ex.title + '</p><p class="font-body text-label-sm text-light-on-surface-variant">' + ex.desc + '</p></td>' +
            '<td class="py-3 px-4 font-body text-body-sm text-light-on-surface">' + ex.category + '</td>' +
            '<td class="py-3 px-4 font-body text-body-sm text-light-on-surface-variant">' + ex.project + '</td>' +
            '<td class="py-3 px-4 text-right font-mono text-label-md text-light-on-surface tabular-nums">' + formatINR(ex.amount) + '</td>' +
            '<td class="py-3 px-4 font-mono text-label-sm text-light-on-surface-variant tabular-nums">' + ex.date + '</td>' +
            '<td class="py-3 px-4 font-body text-body-sm text-light-on-surface">' + ex.by + '</td>' +
            '<td class="py-3 px-4"><span class="px-2 py-0.5 rounded-full font-label text-label-sm ' + (ex.receipt === 'Missing' ? 'bg-light-error-container text-light-on-error-container' : 'bg-light-secondary-container text-light-on-secondary-container') + '">' + ex.receipt + '</span></td>' +
            '<td class="py-3 px-4"><span class="px-2.5 py-0.5 rounded-full font-label text-label-sm ' + statusBadge(ex.status) + '">' + ex.status + '</span></td>';

          var tdAct = document.createElement('td');
          tdAct.className = 'py-3 px-4 text-right';
          var vBtn = document.createElement('button');
          vBtn.type = 'button';
          vBtn.className = 'font-label text-label-sm text-light-primary hover:underline';
          vBtn.textContent = ex.status === 'Draft' ? 'Edit / View' : 'View';
          vBtn.addEventListener('click', function () {
            var frag = document.createDocumentFragment();
            [
              ['Expense ID: ', ex.id],
              ['Title: ', ex.title],
              ['Description: ', ex.desc],
              ['Category: ', ex.category],
              ['Project: ', ex.project],
              ['Amount: ', formatINR(ex.amount)],
              ['Vendor: ', ex.vendor],
              ['Payment Method: ', ex.method],
              ['Receipt Status: ', ex.receipt],
              ['Approval Status: ', ex.status]
            ].forEach(function (pair) {
              var p = document.createElement('p');
              var b = document.createElement('strong');
              b.textContent = pair[0];
              p.appendChild(b);
              p.appendChild(document.createTextNode(pair[1]));
              frag.appendChild(p);
            });
            if (ex.status === 'Draft') {
              openDetailModal('Draft Expense · Demo', ex.id + ' — ' + ex.title, frag, 'Submit for Approval', function () {
                ex.status = 'Pending Approval';
                ex.receipt = 'Attached (Demo)';
                renderExpenses();
                addAuditEntry('Draft expense ' + ex.id + ' submitted for approval (' + formatINR(ex.amount) + ').');
                showBanner('Expense ' + ex.id + ' submitted for approval.', false);
              });
            } else {
              openDetailModal('Expense Details · Demo', ex.id + ' — ' + ex.title, frag, null, null);
            }
          });
          tdAct.appendChild(vBtn);
          tr.appendChild(tdAct);
          tbody.appendChild(tr);
        });
      }

      function renderReimbursements() {
        var tbody = document.getElementById('reimbursements-tbody');
        tbody.textContent = '';
        reimbursements.forEach(function (r) {
          var tr = document.createElement('tr');
          tr.className = 'hover:bg-light-surface-container-low';
          tr.innerHTML =
            '<td class="py-3 px-4 font-mono text-label-md text-light-on-surface">' + r.id + '</td>' +
            '<td class="py-3 px-4 font-label text-label-md text-light-on-surface">' + r.by + '</td>' +
            '<td class="py-3 px-4 font-body text-body-sm text-light-on-surface-variant">' + r.desc + '</td>' +
            '<td class="py-3 px-4 text-right font-mono text-label-md text-light-on-surface tabular-nums">' + formatINR(r.amount) + '</td>' +
            '<td class="py-3 px-4 font-mono text-label-sm text-light-on-surface-variant tabular-nums">' + r.date + '</td>' +
            '<td class="py-3 px-4 font-body text-label-sm text-light-on-surface">' + r.doc + '</td>' +
            '<td class="py-3 px-4"><span class="px-2.5 py-0.5 rounded-full font-label text-label-sm ' + statusBadge(r.status) + '">' + r.status + '</span></td>';

          var tdAct = document.createElement('td');
          tdAct.className = 'py-3 px-4 text-right';
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'font-label text-label-sm text-light-primary hover:underline';
          btn.textContent = r.status === 'Pending Review' ? 'Review' : 'Details';
          btn.addEventListener('click', function () {
            var frag = document.createDocumentFragment();
            [
              ['Request ID: ', r.id],
              ['Submitted By: ', r.by],
              ['Description: ', r.desc],
              ['Amount Requested: ', formatINR(r.amount)],
              ['Submission Date: ', r.date],
              ['Supporting Document: ', r.doc],
              ['Current Status: ', r.status]
            ].forEach(function (pair) {
              var p = document.createElement('p');
              var b = document.createElement('strong');
              b.textContent = pair[0];
              p.appendChild(b);
              p.appendChild(document.createTextNode(pair[1]));
              frag.appendChild(p);
            });

            if (r.status === 'Pending Review') {
              var lbl = document.createElement('label');
              lbl.setAttribute('for', 'rmb-decision-select');
              lbl.className = 'font-label text-label-sm text-light-on-surface block mt-2';
              lbl.textContent = 'Review Decision';
              var sel = document.createElement('select');
              sel.id = 'rmb-decision-select';
              sel.className = 'w-full rounded-lg border-light-outline-variant bg-light-surface text-body-sm text-light-on-surface';
              ['Approved', 'Rejected'].forEach(function (optVal) {
                var opt = document.createElement('option');
                opt.value = optVal;
                opt.textContent = optVal;
                sel.appendChild(opt);
              });
              frag.appendChild(lbl);
              frag.appendChild(sel);

              openDetailModal('Reimbursement Review · Demo', 'Review ' + r.id, frag, 'Confirm Decision', function () {
                r.status = sel.value;
                renderReimbursements();
                addAuditEntry('Reimbursement ' + r.id + ' marked ' + r.status + ' (' + formatINR(r.amount) + ').');
                showBanner('Reimbursement ' + r.id + ' updated to ' + r.status + '.', false);
              });
            } else if (r.status === 'Approved') {
              openDetailModal('Reimbursement Payout · Demo', 'Mark ' + r.id + ' as Paid', frag, 'Mark as Paid', function () {
                r.status = 'Paid';
                renderReimbursements();
                addAuditEntry('Reimbursement ' + r.id + ' marked Paid (' + formatINR(r.amount) + ').');
                showBanner('Reimbursement ' + r.id + ' marked Paid in local preview.', false);
              });
            } else {
              openDetailModal('Reimbursement Details · Demo', 'Request ' + r.id, frag, null, null);
            }
          });
          tdAct.appendChild(btn);
          tr.appendChild(tdAct);
          tbody.appendChild(tr);
        });
      }

      function addAuditEntry(action) {
        auditLog.unshift({
          action: action,
          actor: 'Kavita Menon (Finance Manager)',
          date: '17 Dec 2026, 10:12 IST'
        });
        renderAuditLog();
      }

      function renderAuditLog() {
        var el = document.getElementById('finance-audit-list');
        el.textContent = '';
        auditLog.slice(0, 8).forEach(function (item) {
          var row = document.createElement('div');
          row.className = 'py-2.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-1';
          var left = document.createElement('div');
          var p = document.createElement('p');
          p.className = 'font-body text-body-sm text-light-on-surface';
          p.textContent = item.action;
          var act = document.createElement('p');
          act.className = 'font-label text-label-sm text-light-on-surface-variant';
          act.textContent = 'Actor: ' + item.actor;
          left.appendChild(p);
          left.appendChild(act);
          var dt = document.createElement('span');
          dt.className = 'font-mono text-label-sm text-light-on-surface-variant tabular-nums shrink-0';
          dt.textContent = item.date;
          row.appendChild(left);
          row.appendChild(dt);
          el.appendChild(row);
        });
      }

      // Modals & Focus Trap
      var allocateModal = document.getElementById('allocate-modal');
      var expenseModal = document.getElementById('expense-modal');
      var detailModal = document.getElementById('detail-modal');
      var lastFocused = null;
      var pendingDetailAction = null;

      function getFocusable(container) {
        return Array.prototype.slice.call(
          container.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')
        );
      }

      function openAllocateModal() {
        lastFocused = document.activeElement;
        updateKPIs();
        document.getElementById('err-alloc').setAttribute('hidden', '');
        allocateModal.removeAttribute('hidden');
        document.getElementById('alloc-project').focus();
      }
      function closeAllocateModal() {
        allocateModal.setAttribute('hidden', '');
        if (lastFocused && document.contains(lastFocused)) lastFocused.focus();
        lastFocused = null;
      }

      function openExpenseModal() {
        lastFocused = document.activeElement;
        document.getElementById('err-exp').setAttribute('hidden', '');
        document.getElementById('exp-overrun-box').setAttribute('hidden', '');
        document.getElementById('exp-overrun-confirm').checked = false;
        expenseModal.removeAttribute('hidden');
        document.getElementById('exp-title').focus();
      }
      function closeExpenseModal() {
        expenseModal.setAttribute('hidden', '');
        if (lastFocused && document.contains(lastFocused)) lastFocused.focus();
        lastFocused = null;
      }

      function openDetailModal(badge, title, frag, confirmLabel, onConfirm) {
        lastFocused = document.activeElement;
        document.getElementById('detail-modal-badge').textContent = badge;
        document.getElementById('detail-modal-title').textContent = title;
        var body = document.getElementById('detail-modal-body');
        body.textContent = '';
        body.appendChild(frag);
        var cBtn = document.getElementById('detail-modal-confirm');
        if (confirmLabel && typeof onConfirm === 'function') {
          cBtn.textContent = confirmLabel;
          cBtn.removeAttribute('hidden');
          pendingDetailAction = onConfirm;
        } else {
          cBtn.setAttribute('hidden', '');
          pendingDetailAction = null;
        }
        detailModal.removeAttribute('hidden');
        var firstField = body.querySelector('input, select, textarea');
        if (firstField) firstField.focus(); else document.getElementById('detail-modal-title').focus();
      }
      function closeDetailModal() {
        detailModal.setAttribute('hidden', '');
        pendingDetailAction = null;
        if (lastFocused && document.contains(lastFocused)) lastFocused.focus();
        lastFocused = null;
      }

      function openBudgetEditor(existing) {
        var isNew = !existing;
        var frag = document.createDocumentFragment();
        var ul = document.createElement('label');
        ul.setAttribute('for', 'bdg-unit-input');
        ul.className = 'font-label text-label-sm text-light-on-surface block';
        ul.textContent = 'Project or Department Name';
        var ui = document.createElement('input');
        ui.id = 'bdg-unit-input';
        ui.type = 'text';
        ui.value = existing ? existing.unit : '';
        ui.disabled = !isNew;
        ui.className = 'w-full rounded-lg border-light-outline-variant bg-light-surface text-body-sm text-light-on-surface';

        var al = document.createElement('label');
        al.setAttribute('for', 'bdg-amt-input');
        al.className = 'font-label text-label-sm text-light-on-surface block';
        al.textContent = 'Approved Budget (INR)';
        var ai = document.createElement('input');
        ai.id = 'bdg-amt-input';
        ai.type = 'number';
        ai.min = '1';
        ai.value = existing ? String(existing.approved) : '';
        ai.className = 'w-full rounded-lg border-light-outline-variant bg-light-surface text-body-sm text-light-on-surface font-mono';

        var bErr = document.createElement('p');
        bErr.className = 'font-body text-label-sm text-light-error';
        bErr.setAttribute('hidden', '');

        frag.appendChild(ul);
        frag.appendChild(ui);
        frag.appendChild(al);
        frag.appendChild(ai);
        frag.appendChild(bErr);

        openDetailModal('Budget Planning · Demo', isNew ? 'Create Budget' : 'Edit Budget — ' + existing.unit, frag, 'Save Budget', function () {
          var unitName = ui.value.trim();
          var amt = Number(ai.value);
          if (unitName.length < 2) {
            bErr.textContent = 'Project or department name is required.';
            bErr.removeAttribute('hidden');
            ui.focus();
            return false;
          }
          if (!Number.isFinite(amt) || amt <= 0) {
            bErr.textContent = 'Budget amount must be greater than ₹0.';
            bErr.removeAttribute('hidden');
            ai.focus();
            return false;
          }
          if (isNew) {
            if (budgets.some(function (b) { return b.unit.toLowerCase() === unitName.toLowerCase(); })) {
              bErr.textContent = 'A budget for "' + unitName + '" already exists.';
              bErr.removeAttribute('hidden');
              ui.focus();
              return false;
            }
            budgets.push({ id: 'BDG-0' + (budgets.length + 1), unit: unitName, approved: amt, spent: 0 });
            addAuditEntry('Created budget for ' + unitName + ' (' + formatINR(amt) + ').');
            showBanner('Budget created for ' + unitName + ' in local preview.', false);
          } else {
            if (amt < existing.spent) {
              bErr.textContent = 'Approved budget cannot be reduced below already-recorded expenditure (' + formatINR(existing.spent) + ').';
              bErr.removeAttribute('hidden');
              ai.focus();
              return false;
            }
            var prev = existing.approved;
            existing.approved = amt;
            addAuditEntry('Updated budget for ' + existing.unit + ' from ' + formatINR(prev) + ' to ' + formatINR(amt) + '.');
            showBanner('Updated budget for ' + existing.unit + '.', false);
          }
          renderBudgets();
          return true;
        });
      }

      // Form Submissions
      document.getElementById('alloc-source').addEventListener('change', updateAllocSourceDisplay);

      document.getElementById('allocate-form').addEventListener('submit', function (e) {
        e.preventDefault();
        var projName = document.getElementById('alloc-project').value;
        var amt = Number(document.getElementById('alloc-amount').value);
        var src = document.getElementById('alloc-source').value;
        var errEl = document.getElementById('err-alloc');
        var fund = sourceFunds[src];

        if (!Number.isFinite(amt) || amt <= 0) {
          errEl.textContent = 'Allocation amount must be greater than ₹0.';
          errEl.removeAttribute('hidden');
          return;
        }
        if (!fund || fund.allowedProjects.indexOf(projName) === -1) {
          errEl.textContent = src + ' cannot be allocated to ' + projName + '. Select an eligible project or use the General Unrestricted Pool.';
          errEl.removeAttribute('hidden');
          return;
        }
        if (amt > fund.available) {
          errEl.textContent = 'Allocation (' + formatINR(amt) + ') exceeds available balance in ' + src + ' (' + formatINR(fund.available) + ').';
          errEl.removeAttribute('hidden');
          return;
        }
        errEl.setAttribute('hidden', '');

        fund.available -= amt;
        projectAllocations.forEach(function (p) {
          if (p.name === projName) p.allocated += amt;
        });
        updateKPIs();
        renderAllocations();
        addAuditEntry('Allocated ' + formatINR(amt) + ' from ' + src + ' to ' + projName + '.');
        document.getElementById('allocate-form').reset();
        closeAllocateModal();
        showBanner('Allocated ' + formatINR(amt) + ' to ' + projName + ' (demo preview).', false);
      });

      document.getElementById('expense-form').addEventListener('submit', function (e) {
        e.preventDefault();
        var title = document.getElementById('exp-title').value.trim();
        var desc = document.getElementById('exp-desc').value.trim();
        var cat = document.getElementById('exp-category').value;
        var proj = document.getElementById('exp-project').value;
        var amt = Number(document.getElementById('exp-amount').value);
        var dt = document.getElementById('exp-date').value;
        var vendor = document.getElementById('exp-vendor').value.trim();
        var method = document.getElementById('exp-method').value;
        var fileIn = document.getElementById('exp-receipt-file');
        var errEl = document.getElementById('err-exp');
        var overrunBox = document.getElementById('exp-overrun-box');
        var overrunConfirm = document.getElementById('exp-overrun-confirm');

        if (title.length < 2 || desc.length < 2 || vendor.length < 2) {
          errEl.textContent = 'Expense title, description, and vendor/recipient are required.';
          errEl.removeAttribute('hidden');
          return;
        }
        if (!Number.isFinite(amt) || amt <= 0) {
          errEl.textContent = 'Expense amount must be greater than ₹0.';
          errEl.removeAttribute('hidden');
          return;
        }
        errEl.setAttribute('hidden', '');

        var matchedBudget = null;
        budgets.forEach(function (b) { if (b.unit === proj) matchedBudget = b; });
        var remBudget = matchedBudget ? (matchedBudget.approved - matchedBudget.spent) : Infinity;

        if (amt > remBudget && !overrunConfirm.checked) {
          document.getElementById('exp-overrun-msg').textContent = 'Warning: This expense (' + formatINR(amt) + ') exceeds the remaining approved budget for ' + proj + ' (' + formatINR(Math.max(0, remBudget)) + ').';
          overrunBox.removeAttribute('hidden');
          return;
        }

        var nextId = 'EXP-' + (419 + expenses.length);
        var approvalStatus = amt > remBudget ? 'Pending Approval' : 'Approved';
        expenses.unshift({
          id: nextId,
          title: title,
          desc: desc,
          category: cat,
          project: proj,
          amount: amt,
          date: dt || '2026-12-17',
          fy: 'FY 2026–27',
          by: 'Kavita Menon',
          vendor: vendor,
          method: method,
          receipt: (fileIn.files && fileIn.files[0]) ? 'Attached (Demo)' : 'Missing',
          status: approvalStatus
        });

        if (approvalStatus === 'Approved') {
          if (matchedBudget) matchedBudget.spent += amt;
          projectAllocations.forEach(function (p) { if (p.name === proj) p.spent += amt; });
        }

        updateKPIs();
        renderAllocations();
        renderBudgets();
        renderExpenses();
        addAuditEntry('Expense ' + nextId + ' recorded for ' + proj + ' (' + formatINR(amt) + ' · ' + approvalStatus + ').');
        document.getElementById('expense-form').reset();
        closeExpenseModal();
        showBanner('Expense ' + nextId + ' recorded (' + approvalStatus + ' — local preview).', false);
      });

      // Listeners
      document.getElementById('open-allocate-modal-btn').addEventListener('click', openAllocateModal);
      document.getElementById('allocate-modal-close').addEventListener('click', closeAllocateModal);
      document.getElementById('allocate-cancel-btn').addEventListener('click', closeAllocateModal);
      allocateModal.addEventListener('click', function (e) { if (e.target === allocateModal) closeAllocateModal(); });

      document.getElementById('open-expense-modal-btn').addEventListener('click', openExpenseModal);
      document.getElementById('open-expense-btn-2').addEventListener('click', openExpenseModal);
      document.getElementById('expense-modal-close').addEventListener('click', closeExpenseModal);
      document.getElementById('expense-cancel-btn').addEventListener('click', closeExpenseModal);
      expenseModal.addEventListener('click', function (e) { if (e.target === expenseModal) closeExpenseModal(); });

      document.getElementById('detail-modal-close').addEventListener('click', closeDetailModal);
      document.getElementById('detail-modal-cancel').addEventListener('click', closeDetailModal);
      document.getElementById('detail-modal-confirm').addEventListener('click', function () {
        if (typeof pendingDetailAction === 'function') {
          if (pendingDetailAction() === false) return;
        }
        closeDetailModal();
      });
      detailModal.addEventListener('click', function (e) { if (e.target === detailModal) closeDetailModal(); });

      document.getElementById('open-create-budget-btn').addEventListener('click', function () { openBudgetEditor(null); });

      ['rec-search', 'rec-project-filter', 'rec-status-filter', 'rec-date-filter'].forEach(function (id) {
        document.getElementById(id).addEventListener('input', function () { recPage = 1; renderReceipts(); });
        document.getElementById(id).addEventListener('change', function () { recPage = 1; renderReceipts(); });
      });
      document.getElementById('rec-prev-btn').addEventListener('click', function () { if (recPage > 1) { recPage--; renderReceipts(); } });
      document.getElementById('rec-next-btn').addEventListener('click', function () { recPage++; renderReceipts(); });

      ['exp-search', 'exp-cat-filter', 'exp-proj-filter', 'exp-status-filter'].forEach(function (id) {
        document.getElementById(id).addEventListener('input', renderExpenses);
        document.getElementById(id).addEventListener('change', renderExpenses);
      });

      document.getElementById('fy-select').addEventListener('change', function (e) {
        activeFY = e.target.value;
        recPage = 1;
        renderReceipts();
        renderExpenses();
        showBanner('Filtered receipts and expenses to ' + activeFY + ' (sample demonstration figures).', false);
      });
      document.getElementById('global-date-range').addEventListener('change', function (e) {
        activeDateRange = e.target.value;
        recPage = 1;
        renderReceipts();
        renderExpenses();
        showBanner('Filtered receipts and expenses to: ' + e.target.options[e.target.selectedIndex].text + '.', false);
      });

      document.getElementById('header-export-btn').addEventListener('click', function () {
        var t = getTotals();
        var frag = document.createDocumentFragment();
        var p = document.createElement('p');
        p.textContent = 'Demo Preview — Sample Data Only (' + activeFY + '):';
        frag.appendChild(p);
        [
          ['Total Confirmed Funds Received: ', formatINR(t.received)],
          ['Total Funds Allocated: ', formatINR(t.allocated)],
          ['Total Expenditure: ', formatINR(t.spent)],
          ['Available Net Balance: ', formatINR(t.balance)]
        ].forEach(function (pair) {
          var line = document.createElement('p');
          var b = document.createElement('strong');
          b.textContent = pair[0];
          line.appendChild(b);
          line.appendChild(document.createTextNode(pair[1]));
          frag.appendChild(line);
        });
        openDetailModal('Demo Preview · Sample Data Only', 'Financial Summary Export Preview', frag, null, null);
      });

      document.querySelectorAll('.export-report-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var repName = btn.getAttribute('data-report');
          var proj = document.getElementById('rep-proj-filter').value;
          var t = getTotals();
          var frag = document.createDocumentFragment();
          var intro = document.createElement('p');
          intro.textContent = 'Local Demo Preview — ' + repName + ' (' + activeFY + ' · ' + proj + '). Sample figures only.';
          frag.appendChild(intro);

          var box = document.createElement('div');
          box.className = 'p-3.5 rounded-xl bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-1.5';
          var rows = [];
          if (proj === 'All Projects') {
            rows = [
              ['Confirmed Funds Received: ', formatINR(t.received)],
              ['Total Funds Allocated: ', formatINR(t.allocated)],
              ['Total Recorded Expenditure: ', formatINR(t.spent)],
              ['Net Available Balance: ', formatINR(t.balance)]
            ];
          } else {
            var allocMatch = null;
            projectAllocations.forEach(function (p) { if (p.name === proj) allocMatch = p; });
            var bdgMatch = null;
            budgets.forEach(function (b) { if (b.unit === proj) bdgMatch = b; });
            rows = [
              ['Project: ', proj],
              ['Earmarked Funds Received: ', formatINR(allocMatch ? allocMatch.received : 0)],
              ['Allocated Funds: ', formatINR(allocMatch ? allocMatch.allocated : 0)],
              ['Approved Budget: ', formatINR(bdgMatch ? bdgMatch.approved : 0)],
              ['Actual Expenditure: ', formatINR(bdgMatch ? bdgMatch.spent : 0)]
            ];
          }
          rows.forEach(function (pair) {
            var r = document.createElement('p');
            var b = document.createElement('strong');
            b.textContent = pair[0];
            r.appendChild(b);
            r.appendChild(document.createTextNode(pair[1]));
            box.appendChild(r);
          });
          frag.appendChild(box);

          addAuditEntry('Generated demo report preview: ' + repName + ' (' + proj + ').');
          openDetailModal('Demo Preview · Sample Data Only', repName, frag, null, null);
        });
      });

      // Keyboard Focus Trap & Escape
      document.addEventListener('keydown', function (e) {
        var activeModal = !allocateModal.hasAttribute('hidden') ? allocateModal : (!expenseModal.hasAttribute('hidden') ? expenseModal : (!detailModal.hasAttribute('hidden') ? detailModal : null));
        if (activeModal) {
          if (e.key === 'Escape') {
            e.preventDefault();
            if (activeModal === allocateModal) closeAllocateModal();
            else if (activeModal === expenseModal) closeExpenseModal();
            else closeDetailModal();
            return;
          }
          if (e.key === 'Tab') {
            var focusable = getFocusable(activeModal);
            if (focusable.length === 0) return;
            var first = focusable[0];
            var last = focusable[focusable.length - 1];
            if (e.shiftKey) {
              if (document.activeElement === first || !activeModal.contains(document.activeElement)) {
                e.preventDefault();
                last.focus();
              }
            } else {
              if (document.activeElement === last || !activeModal.contains(document.activeElement)) {
                e.preventDefault();
                first.focus();
              }
            }
            return;
          }
        }
        if (e.key === 'Escape') {
          closeSidebar();
          notifDrop.setAttribute('hidden', '');
          notifBtn.setAttribute('aria-expanded', 'false');
          accountDrop.setAttribute('hidden', '');
          accountBtn.setAttribute('aria-expanded', 'false');
        }
      });

      updateKPIs();
      renderReceipts();
      renderAllocations();
      renderBudgets();
      renderExpenses();
      renderReimbursements();
      renderAuditLog();
    })();
