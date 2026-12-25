(function () {
  'use strict';

  // Sidebar & Header Controls
  var sidebar = document.getElementById('admin-sidebar');
  var backdrop = document.getElementById('sidebar-backdrop');
  var openBtn = document.getElementById('open-sidebar-btn');
  var closeBtn = document.getElementById('close-sidebar-btn');
  var collapseBtn = document.getElementById('collapse-sidebar-btn');

  function openSidebar() {
    sidebar.classList.remove('-translate-x-full');
    backdrop.removeAttribute('hidden');
  }

  function closeSidebar() {
    sidebar.classList.add('-translate-x-full');
    backdrop.setAttribute('hidden', '');
  }

  openBtn.addEventListener('click', openSidebar);
  closeBtn.addEventListener('click', closeSidebar);
  backdrop.addEventListener('click', closeSidebar);

  collapseBtn.addEventListener('click', function () {
    sidebar.classList.toggle('lg:hidden');
  });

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

    banner.className =
      'mx-gutter-lg md:mx-10 mt-4 p-3.5 rounded-xl border flex items-center justify-between gap-3 ' +
      (
        isError
          ? 'bg-light-error-container text-light-on-error-container border-light-error'
          : 'bg-light-secondary-container text-light-on-secondary-container border-light-outline-variant'
      );

    bannerIcon.textContent = isError ? 'error' : 'check_circle';

    bannerIcon.className =
      'material-symbols-outlined text-title-md shrink-0 ' +
      (isError ? 'text-light-error' : 'text-light-primary');

    banner.removeAttribute('hidden');

    if (bannerTimer) {
      clearTimeout(bannerTimer);
    }

    bannerTimer = setTimeout(function () {
      banner.setAttribute('hidden', '');
    }, 5000);
  }

  document.getElementById('close-status-banner').addEventListener('click', function () {
    banner.setAttribute('hidden', '');

    if (bannerTimer) {
      clearTimeout(bannerTimer);
      bannerTimer = null;
    }
  });

  // Escape dynamic values before inserting them into HTML.
  function escapeHTML(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (char) {
      var entities = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      };

      return entities[char];
    });
  }

  // Sample Inventory State
  var resources = [
    {
      id: 'RES-01',
      name: 'Bilingual STEM Learning Kits',
      category: 'Educational Materials',
      desc: 'Grade 5–8 science & numeracy activity kits.',
      qty: 340,
      damagedQty: 6,
      distributed: 210,
      minThreshold: 80,
      unit: 'Kits',
      location: 'Pune Central Store — Bay A',
      condition: 'New',
      updated: '2026-12-14',
      source: 'Sahyadri CSR In-Kind Grant',
      projects: ['Digital Learning Initiative', 'Rural Education Development'],
      movements: [
        '+150 Kits received (10 Dec 2026)',
        '-40 Kits distributed to Mulshi Schools (14 Dec 2026)',
        '-6 Kits marked damaged in transit'
      ]
    },
    {
      id: 'RES-02',
      name: 'Fortified Dry Ration Packs',
      category: 'Food Supplies',
      desc: '5kg grain, pulses, and fortified oil packs.',
      qty: 280,
      damagedQty: 4,
      distributed: 185,
      minThreshold: 100,
      unit: 'Packs',
      location: 'Nashik Field Depot',
      condition: 'Good',
      updated: '2026-12-12',
      source: 'Direct Procurement',
      projects: ['Community Health Support'],
      movements: [
        '+200 Packs received (02 Dec 2026)',
        '-65 Packs distributed to Igatpuri families (12 Dec 2026)'
      ]
    },
    {
      id: 'RES-03',
      name: 'Refurbished Classroom Tablets',
      category: 'Equipment',
      desc: '10-inch Android learning tablets with offline lessons.',
      qty: 95,
      damagedQty: 3,
      distributed: 60,
      minThreshold: 30,
      unit: 'Devices',
      location: 'Pune Central Store — Vault 2',
      condition: 'Good',
      updated: '2026-12-15',
      source: 'TechPartner Hardware Donation',
      projects: ['Digital Learning Initiative'],
      movements: [
        '+50 Devices received (05 Dec 2026)',
        '-25 Devices issued to Baramati Centre (15 Dec 2026)'
      ]
    },
    {
      id: 'RES-04',
      name: 'First-Aid & Maternal Kits',
      category: 'Medical Supplies',
      desc: 'Sterile bandages, thermometer, ORS, and prenatal supplements.',
      qty: 12,
      damagedQty: 2,
      distributed: 78,
      minThreshold: 25,
      unit: 'Kits',
      location: 'Satara Health Clinic Room',
      condition: 'Good',
      updated: '2026-12-16',
      source: 'MedCare Foundation',
      projects: ['Community Health Support'],
      movements: [
        '+40 Kits received (20 Nov 2026)',
        '-28 Kits issued to mobile clinic (16 Dec 2026)',
        '-2 Kits marked expired'
      ]
    },
    {
      id: 'RES-05',
      name: 'Sanitary Hygiene Packs',
      category: 'Hygiene Products',
      desc: 'Monthly menstrual hygiene and soap kits.',
      qty: 18,
      damagedQty: 0,
      distributed: 62,
      minThreshold: 40,
      unit: 'Packs',
      location: 'Pune Central Store — Bay C',
      condition: 'New',
      updated: '2026-12-11',
      source: 'Civic Donors Drive',
      projects: ["Women's Skill Development", 'Community Health Support'],
      movements: [
        '+80 Packs received (15 Nov 2026)',
        '-62 Packs distributed to adolescent workshops'
      ]
    },
    {
      id: 'RES-06',
      name: 'Winter School Sweaters',
      category: 'Clothing',
      desc: 'Assorted youth sizes (ages 8–14).',
      qty: 285,
      damagedQty: 0,
      distributed: 20,
      minThreshold: 50,
      unit: 'Garments',
      location: 'Nagpur Regional Store',
      condition: 'New',
      updated: '2026-12-09',
      source: 'Winter Warmth Appeal',
      projects: ['Rural Education Development'],
      movements: [
        '+305 Garments received (01 Dec 2026)',
        '-20 Garments distributed to Wardha School'
      ]
    },
    {
      id: 'RES-07',
      name: 'Solar Study Lamps',
      category: 'Other',
      desc: 'Rechargeable LED study lamps for off-grid households.',
      qty: 15,
      damagedQty: 1,
      distributed: 0,
      minThreshold: 20,
      unit: 'Lamps',
      location: 'Pune Central Store — Bay B',
      condition: 'Fair',
      updated: '2026-12-08',
      source: 'CleanEnergy CSR',
      projects: ['Rural Education Development'],
      movements: [
        '+16 Lamps received (08 Dec 2026)',
        '-1 Lamp marked damaged'
      ]
    }
  ];

  var distributions = [
    {
      resourceId: 'RES-03',
      resName: 'Refurbished Classroom Tablets',
      qty: 25,
      destination: 'Baramati Learning Centre',
      project: 'Digital Learning Initiative',
      date: '2026-12-15',
      member: 'Rohan Mehta',
      notes: 'Signed handover by school principal.'
    },
    {
      resourceId: 'RES-01',
      resName: 'Bilingual STEM Learning Kits',
      qty: 40,
      destination: 'Mulshi Block Schools',
      project: 'Rural Education Development',
      date: '2026-12-14',
      member: 'Meera Nair',
      notes: 'Term 2 cohort distribution.'
    },
    {
      resourceId: 'RES-04',
      resName: 'First-Aid & Maternal Kits',
      qty: 28,
      destination: 'Satara Mobile Clinic',
      project: 'Community Health Support',
      date: '2026-12-16',
      member: 'Kavita Menon',
      notes: 'Monthly clinic replenishment.'
    },
    {
      resourceId: 'RES-02',
      resName: 'Fortified Dry Ration Packs',
      qty: 65,
      destination: 'Igatpuri Tribal Hamlets',
      project: 'Community Health Support',
      date: '2026-12-12',
      member: 'Rohan Mehta',
      notes: 'Winter nutrition drive.'
    },
    {
      resourceId: 'RES-06',
      resName: 'Winter School Sweaters',
      qty: 20,
      destination: 'Wardha ZP School',
      project: 'Rural Education Development',
      date: '2026-12-09',
      member: 'Ananya Deshmukh',
      notes: 'Early winter distribution.'
    },
    {
      resourceId: 'RES-05',
      resName: 'Sanitary Hygiene Packs',
      qty: 62,
      destination: 'Bhor Adolescent Workshops',
      project: "Women's Skill Development",
      date: '2026-11-28',
      member: 'Meera Nair',
      notes: '3-month school kit allocation.'
    },
    {
      resourceId: 'RES-04',
      resName: 'First-Aid & Maternal Kits',
      qty: 50,
      destination: 'Wai Primary Health Centres',
      project: 'Community Health Support',
      date: '2026-11-24',
      member: 'Kavita Menon',
      notes: 'Q4 maternal health batch.'
    },
    {
      resourceId: 'RES-02',
      resName: 'Fortified Dry Ration Packs',
      qty: 120,
      destination: 'Trimbakeshwar Relief Camp',
      project: 'Community Health Support',
      date: '2026-11-18',
      member: 'Rohan Mehta',
      notes: 'November community ration drive.'
    },
    {
      resourceId: 'RES-03',
      resName: 'Refurbished Classroom Tablets',
      qty: 35,
      destination: 'Junnar Digital Lab',
      project: 'Digital Learning Initiative',
      date: '2026-11-12',
      member: 'Rohan Mehta',
      notes: 'Lab setup handover.'
    },
    {
      resourceId: 'RES-01',
      resName: 'Bilingual STEM Learning Kits',
      qty: 170,
      destination: 'Pune Rural Cluster Schools',
      project: 'Rural Education Development',
      date: '2026-10-22',
      member: 'Meera Nair',
      notes: 'Term 1 school kit distribution.'
    }
  ];

  var monthlyFlow = [
    { key: '2026-07', label: 'Jul', incoming: 210, outgoing: 145 },
    { key: '2026-08', label: 'Aug', incoming: 265, outgoing: 185 },
    { key: '2026-09', label: 'Sep', incoming: 180, outgoing: 220 },
    { key: '2026-10', label: 'Oct', incoming: 310, outgoing: 175 },
    { key: '2026-11', label: 'Nov', incoming: 340, outgoing: 245 },
    { key: '2026-12', label: 'Dec', incoming: 380, outgoing: 290 }
  ];

  var requests = [
    {
      id: 'REQ-304',
      resourceId: 'RES-01',
      resourceName: 'Bilingual STEM Learning Kits',
      qty: 50,
      dept: 'Rural Education Development',
      date: '2026-12-16',
      priority: 'High',
      status: 'Pending'
    },
    {
      id: 'REQ-303',
      resourceId: 'RES-04',
      resourceName: 'First-Aid & Maternal Kits',
      qty: 10,
      dept: 'Community Health Support',
      date: '2026-12-15',
      priority: 'Urgent',
      status: 'Pending'
    },
    {
      id: 'REQ-301',
      resourceId: 'RES-06',
      resourceName: 'Winter School Sweaters',
      qty: 45,
      dept: 'Rural Education Development',
      date: '2026-12-10',
      priority: 'Medium',
      status: 'Approved'
    },
    {
      id: 'REQ-298',
      resourceId: 'RES-03',
      resourceName: 'Refurbished Classroom Tablets',
      qty: 25,
      dept: 'Digital Learning Initiative',
      date: '2026-12-06',
      priority: 'High',
      status: 'Fulfilled'
    }
  ];

  var auditLog = [
    {
      action: 'Distribution recorded: 28 Kits of First-Aid & Maternal Kits to Satara Mobile Clinic',
      user: 'Kavita Menon',
      date: '16 Dec 2026, 15:30:00'
    },
    {
      action: 'Resource request REQ-304 submitted for 50 Bilingual STEM Learning Kits',
      user: 'Rohan Mehta',
      date: '16 Dec 2026, 11:15:00'
    },
    {
      action: 'Stock adjusted: First-Aid & Maternal Kits (-2 Kits marked expired)',
      user: 'Rohan Mehta',
      date: '14 Dec 2026, 10:05:00'
    }
  ];

  var activeStockResourceId = null;
  var editingResourceId = null;
  var activeFulfillingRequestId = null;

  function syncDistributedTotals() {
    resources.forEach(function (r) {
      r.distributed = distributions.reduce(function (sum, d) {
        return d.resourceId === r.id ? sum + d.qty : sum;
      }, 0);
    });
  }

  // Keep monthly analytics accurate for dates outside the initial range.
  function recordMonthlyFlow(dateStr, flowType, qty) {
    var ym = (dateStr || '2026-12-17').slice(0, 7);

    if (!/^\d{4}-\d{2}$/.test(ym)) {
      ym = '2026-12';
    }

    var target = monthlyFlow.find(function (m) {
      return m.key === ym;
    });

    if (!target) {
      var parts = ym.split('-');
      var monthIndex = Number(parts[1]) - 1;

      if (monthIndex < 0 || monthIndex > 11) {
        return;
      }

      var label = new Date(Number(parts[0]), monthIndex, 1)
        .toLocaleString('en-IN', { month: 'short' });

      target = {
        key: ym,
        label: label,
        incoming: 0,
        outgoing: 0
      };

      monthlyFlow.push(target);
      monthlyFlow.sort(function (a, b) {
        return a.key.localeCompare(b.key);
      });
    }

    if (flowType === 'incoming') {
      target.incoming += qty;
    } else {
      target.outgoing += qty;
    }
  }

  function formatAuditTimestamp(d) {
    var months = [
      'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
      'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
    ];

    var day = String(d.getDate()).padStart(2, '0');
    var mon = months[d.getMonth()];
    var yr = d.getFullYear();
    var hh = String(d.getHours()).padStart(2, '0');
    var mm = String(d.getMinutes()).padStart(2, '0');
    var ss = String(d.getSeconds()).padStart(2, '0');

    return day + ' ' + mon + ' ' + yr + ', ' + hh + ':' + mm + ':' + ss;
  }

  function getAvailabilityStatus(r) {
    if (r.qty <= 0) return 'Out of Stock';
    if (r.qty <= r.minThreshold) return 'Low Stock';
    return 'In Stock';
  }

  function badgeClass(val) {
    if (
      val === 'In Stock' ||
      val === 'Approved' ||
      val === 'Fulfilled' ||
      val === 'New' ||
      val === 'Good'
    ) {
      return 'bg-light-primary-container text-light-on-primary-container';
    }

    if (
      val === 'Low Stock' ||
      val === 'Pending' ||
      val === 'Medium' ||
      val === 'Fair'
    ) {
      return 'bg-light-tertiary-container text-light-on-tertiary-container';
    }

    if (
      val === 'Out of Stock' ||
      val === 'Rejected' ||
      val === 'Urgent' ||
      val === 'High'
    ) {
      return 'bg-light-error-container text-light-on-error-container';
    }

    return 'bg-light-surface-container-high text-light-on-surface-variant';
  }

  function addAudit(action) {
    auditLog.unshift({
      action: action,
      user: 'Rohan Mehta (Operations)',
      date: formatAuditTimestamp(new Date())
    });

    renderAudit();
  }

  function updateKPIs() {
    syncDistributedTotals();

    var totalTypes = resources.length;
    var availUnits = resources.reduce(function (s, r) {
      return s + r.qty;
    }, 0);

    var distUnits = resources.reduce(function (s, r) {
      return s + r.distributed;
    }, 0);

    var pendingReqs = requests.filter(function (q) {
      return q.status === 'Pending';
    }).length;

    var lowStock = resources.filter(function (r) {
      return r.qty <= r.minThreshold;
    }).length;

    document.getElementById('kpi-total-types').textContent = String(totalTypes);
    document.getElementById('kpi-available-units').textContent =
      availUnits.toLocaleString('en-IN');
    document.getElementById('kpi-distributed').textContent =
      distUnits.toLocaleString('en-IN');
    document.getElementById('kpi-pending-req').textContent = String(pendingReqs);
    document.getElementById('kpi-low-stock').textContent = String(lowStock);
  }

  function renderLowStockAlerts() {
    var container = document.getElementById('low-stock-list');
    container.textContent = '';

    var lows = resources.filter(function (r) {
      return r.qty <= r.minThreshold;
    });

    if (lows.length === 0) {
      var p = document.createElement('p');
      p.className =
        'font-body text-body-sm text-light-on-surface-variant md:col-span-3';
      p.textContent =
        'All tracked resources are currently above their minimum stock thresholds.';
      container.appendChild(p);
      return;
    }

    lows.forEach(function (r) {
      var card = document.createElement('div');

      card.className =
        'h-full p-gutter-md rounded-xl bg-light-error-container/35 border border-light-error/40 flex flex-col justify-between gap-3';

      var st = r.qty === 0 ? 'Out of Stock' : 'Low Stock';

      card.innerHTML =
        '<div class="flex items-start justify-between gap-2">' +
          '<div>' +
            '<h3 class="font-label text-label-lg text-light-on-surface">' +
              escapeHTML(r.name) +
            '</h3>' +
            '<p class="font-body text-label-sm text-light-on-surface-variant">' +
              escapeHTML(r.location) +
            '</p>' +
          '</div>' +
          '<span class="px-2 py-0.5 rounded-full font-label text-label-sm bg-light-error-container text-light-on-error-container shrink-0">' +
            st +
          '</span>' +
        '</div>' +
        '<div class="flex items-center justify-between font-mono text-label-md">' +
          '<span class="text-light-error tabular-nums">' +
            escapeHTML(r.qty) + ' ' + escapeHTML(r.unit) + ' avail.' +
          '</span>' +
          '<span class="text-light-on-surface-variant tabular-nums">' +
            'Min: ' + escapeHTML(r.minThreshold) +
          '</span>' +
        '</div>';

      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className =
        'w-full px-3.5 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm hover:opacity-95';
      btn.textContent = 'Record Incoming Stock';

      btn.addEventListener('click', function () {
        openStockModal(r.id, 'incoming');
      });

      card.appendChild(btn);
      container.appendChild(card);
    });
  }

  function renderInventory() {
    var q = document.getElementById('inv-search').value.trim().toLowerCase();
    var cat = document.getElementById('inv-cat-filter').value;
    var avail = document.getElementById('inv-avail-filter').value;
    var cond = document.getElementById('inv-cond-filter').value;

    var filtered = resources.filter(function (r) {
      var st = getAvailabilityStatus(r);

      if (cat !== 'all' && r.category !== cat) return false;
      if (avail !== 'all' && st !== avail) return false;

      if (cond === 'Has Damaged/Expired' && r.damagedQty <= 0) {
        return false;
      }

      if (cond !== 'all' && cond !== 'Has Damaged/Expired' && r.condition !== cond) {
        return false;
      }

      var searchable = (
        r.name + ' ' + r.location + ' ' + r.category
      ).toLowerCase();

      if (q && searchable.indexOf(q) === -1) return false;

      return true;
    });

    var tbody = document.getElementById('inventory-tbody');
    tbody.textContent = '';

    filtered.forEach(function (r) {
      var st = getAvailabilityStatus(r);
      var tr = document.createElement('tr');

      tr.className = 'hover:bg-light-surface-container-low';

      tr.innerHTML =
        '<td class="py-3 px-3">' +
          '<p class="font-label text-label-md text-light-on-surface">' +
            escapeHTML(r.name) +
          '</p>' +
          (
            r.damagedQty > 0
              ? '<p class="font-body text-label-sm text-light-error">' +
                  escapeHTML(r.damagedQty) +
                  ' damaged/expired (excluded)</p>'
              : ''
          ) +
        '</td>' +
        '<td class="py-3 px-3 font-body text-body-sm text-light-on-surface">' +
          escapeHTML(r.category) +
        '</td>' +
        '<td class="py-3 px-3 text-right font-mono text-label-md text-light-primary tabular-nums">' +
          escapeHTML(r.qty) +
        '</td>' +
        '<td class="py-3 px-3 font-body text-body-sm text-light-on-surface-variant">' +
          escapeHTML(r.unit) +
        '</td>' +
        '<td class="py-3 px-3 font-body text-body-sm text-light-on-surface-variant">' +
          escapeHTML(r.location) +
        '</td>' +
        '<td class="py-3 px-3">' +
          '<span class="px-2 py-0.5 rounded-full font-label text-label-sm whitespace-nowrap ' +
            badgeClass(r.condition) + '">' +
            escapeHTML(r.condition) +
          '</span>' +
        '</td>' +
        '<td class="py-3 px-3 font-mono text-label-sm text-light-on-surface-variant tabular-nums whitespace-nowrap">' +
          escapeHTML(r.updated) +
        '</td>' +
        '<td class="py-3 px-3">' +
          '<span class="px-2.5 py-0.5 rounded-full font-label text-label-sm whitespace-nowrap ' +
            badgeClass(st) + '">' +
            escapeHTML(st) +
          '</span>' +
        '</td>';

      var tdAct = document.createElement('td');
      tdAct.className = 'py-3 px-3 text-right whitespace-nowrap';

      var detBtn = document.createElement('button');
      detBtn.type = 'button';
      detBtn.className =
        'font-label text-label-sm text-light-primary hover:underline mr-2.5';
      detBtn.textContent = 'Details';
      detBtn.addEventListener('click', function () {
        openResourceDetails(r);
      });

      var editBtn = document.createElement('button');
      editBtn.type = 'button';
      editBtn.className =
        'font-label text-label-sm text-light-on-surface hover:text-light-primary mr-2.5';
      editBtn.textContent = 'Edit';
      editBtn.addEventListener('click', function () {
        openEditModal(r);
      });

      var adjBtn = document.createElement('button');
      adjBtn.type = 'button';
      adjBtn.className =
        'font-label text-label-sm text-light-on-surface hover:text-light-primary';
      adjBtn.textContent = 'Adjust Stock';
      adjBtn.addEventListener('click', function () {
        openStockModal(r.id, 'incoming');
      });

      tdAct.appendChild(detBtn);
      tdAct.appendChild(editBtn);
      tdAct.appendChild(adjBtn);

      tr.appendChild(tdAct);
      tbody.appendChild(tr);
    });
  }

  function renderDistributions() {
    var tbody = document.getElementById('distribution-tbody');
    tbody.textContent = '';

    distributions.forEach(function (d) {
      var tr = document.createElement('tr');
      tr.className = 'hover:bg-light-surface-container-low';

      tr.innerHTML =
        '<td class="py-3 px-3 font-label text-label-md text-light-on-surface">' +
          escapeHTML(d.resName) +
        '</td>' +
        '<td class="py-3 px-3 text-right font-mono text-label-md text-light-primary tabular-nums">' +
          escapeHTML(d.qty) +
        '</td>' +
        '<td class="py-3 px-3 font-body text-body-sm text-light-on-surface">' +
          escapeHTML(d.destination) +
        '</td>' +
        '<td class="py-3 px-3 font-body text-body-sm text-light-on-surface-variant">' +
          escapeHTML(d.project) +
        '</td>' +
        '<td class="py-3 px-3 font-mono text-label-sm text-light-on-surface-variant tabular-nums whitespace-nowrap">' +
          escapeHTML(d.date) +
        '</td>' +
        '<td class="py-3 px-3 font-body text-body-sm text-light-on-surface whitespace-nowrap">' +
          escapeHTML(d.member) +
        '</td>' +
        '<td class="py-3 px-3 font-body text-label-sm text-light-on-surface-variant">' +
          escapeHTML(d.notes) +
        '</td>';

      tbody.appendChild(tr);
    });
  }

  function renderRequests() {
    var tbody = document.getElementById('requests-tbody');
    tbody.textContent = '';

    requests.forEach(function (req) {
      var tr = document.createElement('tr');
      tr.className = 'hover:bg-light-surface-container-low';

      tr.innerHTML =
        '<td class="py-3 px-3 font-mono text-label-md text-light-on-surface whitespace-nowrap">' +
          escapeHTML(req.id) +
        '</td>' +
        '<td class="py-3 px-3 font-label text-label-md text-light-on-surface">' +
          escapeHTML(req.resourceName) +
        '</td>' +
        '<td class="py-3 px-3 text-right font-mono text-label-md text-light-on-surface tabular-nums">' +
          escapeHTML(req.qty) +
        '</td>' +
        '<td class="py-3 px-3 font-body text-body-sm text-light-on-surface-variant">' +
          escapeHTML(req.dept) +
        '</td>' +
        '<td class="py-3 px-3 font-mono text-label-sm text-light-on-surface-variant tabular-nums whitespace-nowrap">' +
          escapeHTML(req.date) +
        '</td>' +
        '<td class="py-3 px-3">' +
          '<span class="px-2 py-0.5 rounded-full font-label text-label-sm whitespace-nowrap ' +
            badgeClass(req.priority) + '">' +
            escapeHTML(req.priority) +
          '</span>' +
        '</td>' +
        '<td class="py-3 px-3">' +
          '<span class="px-2.5 py-0.5 rounded-full font-label text-label-sm whitespace-nowrap ' +
            badgeClass(req.status) + '">' +
            escapeHTML(req.status) +
          '</span>' +
        '</td>';

      var tdAct = document.createElement('td');
      tdAct.className = 'py-3 px-3 text-right whitespace-nowrap';

      if (req.status === 'Pending') {
        var appBtn = document.createElement('button');
        appBtn.type = 'button';
        appBtn.className =
          'font-label text-label-sm text-light-primary hover:underline mr-2.5';
        appBtn.textContent = 'Approve';

        appBtn.addEventListener('click', function () {
          req.status = 'Approved';

          renderRequests();
          updateKPIs();

          addAudit(
            'Approved resource request ' + req.id +
            ' (' + req.qty + ' of ' + req.resourceName +
            ') — stock unchanged until distribution.'
          );

          showBanner(
            'Request ' + req.id +
            ' approved. Record a distribution to fulfill and deduct stock.',
            false
          );
        });

        var rejBtn = document.createElement('button');
        rejBtn.type = 'button';
        rejBtn.className =
          'font-label text-label-sm text-light-error hover:underline';
        rejBtn.textContent = 'Reject';

        rejBtn.addEventListener('click', function () {
          req.status = 'Rejected';

          renderRequests();
          updateKPIs();

          addAudit(
            'Rejected resource request ' + req.id +
            ' (' + req.resourceName + ').'
          );

          showBanner('Request ' + req.id + ' marked Rejected.', false);
        });

        tdAct.appendChild(appBtn);
        tdAct.appendChild(rejBtn);
      } else if (req.status === 'Approved') {
        var fulBtn = document.createElement('button');
        fulBtn.type = 'button';
        fulBtn.className =
          'font-label text-label-sm text-light-primary hover:underline';
        fulBtn.textContent = 'Fulfill via Distribution';

        fulBtn.addEventListener('click', function () {
          openDistModalForRequest(req);
        });

        tdAct.appendChild(fulBtn);
      } else {
        var doneSpan = document.createElement('span');
        doneSpan.className =
          'font-label text-label-sm text-light-on-surface-variant';
        doneSpan.textContent = 'Closed';

        tdAct.appendChild(doneSpan);
      }

      tr.appendChild(tdAct);
      tbody.appendChild(tr);
    });
  }

  function renderCharts() {
    syncDistributedTotals();

    // 1. Category Distribution
    var catMap = {};

    resources.forEach(function (r) {
      catMap[r.category] = (catMap[r.category] || 0) + r.qty;
    });

    var totalQty = Math.max(
      1,
      resources.reduce(function (s, r) {
        return s + r.qty;
      }, 0)
    );

    var catEl = document.getElementById('chart-cat-dist');
    catEl.textContent = '';

    Object.keys(catMap).forEach(function (cat) {
      var pct = Math.round((catMap[cat] / totalQty) * 100);
      var row = document.createElement('div');

      row.innerHTML =
        '<div class="flex justify-between font-label text-label-sm mb-1">' +
          '<span>' + escapeHTML(cat) + '</span>' +
          '<span class="font-mono tabular-nums">' +
            escapeHTML(catMap[cat]) + ' (' + pct + '%)' +
          '</span>' +
        '</div>' +
        '<div class="h-2 rounded-full bg-light-surface-container-high overflow-hidden">' +
          '<div class="h-full bg-light-primary rounded-full" style="width:' +
            pct + '%"></div>' +
        '</div>';

      catEl.appendChild(row);
    });

    // 2. Available vs Distributed
    var avDistEl = document.getElementById('chart-avail-dist');
    avDistEl.textContent = '';

    resources.slice(0, 5).forEach(function (r) {
      var sum = Math.max(1, r.qty + r.distributed);
      var avPct = Math.round((r.qty / sum) * 100);
      var row = document.createElement('div');

      row.innerHTML =
        '<div class="flex justify-between font-label text-label-sm mb-1">' +
          '<span>' + escapeHTML(r.name) + '</span>' +
          '<span class="font-mono tabular-nums">' +
            escapeHTML(r.qty) + ' avail / ' +
            escapeHTML(r.distributed) + ' dist' +
          '</span>' +
        '</div>' +
        '<div class="h-2 rounded-full bg-accent/40 overflow-hidden">' +
          '<div class="h-full bg-light-primary rounded-full" style="width:' +
            avPct + '%"></div>' +
        '</div>';

      avDistEl.appendChild(row);
    });

    // 3. Monthly Incoming vs Outgoing Stock
    var monthlyEl = document.getElementById('chart-monthly-flow');
    var monthlyCap = document.getElementById('chart-monthly-caption');

    monthlyEl.textContent = '';

    var maxMonthly = 1;
    var peakMonth = monthlyFlow[0];

    monthlyFlow.forEach(function (m) {
      if (m.incoming > maxMonthly) maxMonthly = m.incoming;
      if (m.outgoing > maxMonthly) maxMonthly = m.outgoing;

      if (m.incoming >= peakMonth.incoming) {
        peakMonth = m;
      }
    });

    monthlyFlow.forEach(function (m) {
      var inPct = Math.max(4, Math.round((m.incoming / maxMonthly) * 100));
      var outPct = Math.max(4, Math.round((m.outgoing / maxMonthly) * 100));

      var col = document.createElement('div');
      col.className =
        'flex flex-col items-center gap-1 h-full justify-end';

      col.title =
        m.label + ': ' + m.incoming +
        ' incoming, ' + m.outgoing + ' outgoing';

      col.innerHTML =
        '<div class="flex items-end gap-1 h-28">' +
          '<div class="w-3.5 bg-light-primary rounded-t transition-all duration-300" style="height:' +
            inPct + '%"></div>' +
          '<div class="w-3.5 bg-accent rounded-t transition-all duration-300" style="height:' +
            outPct + '%"></div>' +
        '</div>' +
        '<span class="font-mono text-label-sm text-light-on-surface-variant">' +
          escapeHTML(m.label) +
        '</span>';

      monthlyEl.appendChild(col);
    });

    if (peakMonth) {
      monthlyCap.textContent =
        peakMonth.label + ' shows highest intake (' +
        peakMonth.incoming.toLocaleString('en-IN') +
        ' units incoming, ' +
        peakMonth.outgoing.toLocaleString('en-IN') +
        ' outgoing).';
    }

    // 4. Top Distributed
    var topEl = document.getElementById('chart-top-dist');
    topEl.textContent = '';

    var sorted = resources.slice()
      .sort(function (a, b) {
        return b.distributed - a.distributed;
      })
      .slice(0, 5);

    var maxD = Math.max(
      1,
      sorted[0] ? sorted[0].distributed : 1
    );

    sorted.forEach(function (r) {
      var pct = Math.round((r.distributed / maxD) * 100);
      var row = document.createElement('div');

      row.innerHTML =
        '<div class="flex justify-between font-label text-label-sm mb-1">' +
          '<span>' + escapeHTML(r.name) + '</span>' +
          '<span class="font-mono tabular-nums">' +
            escapeHTML(r.distributed) + ' ' + escapeHTML(r.unit) +
          '</span>' +
        '</div>' +
        '<div class="h-2 rounded-full bg-light-surface-container-high overflow-hidden">' +
          '<div class="h-full bg-accent rounded-full" style="width:' +
            pct + '%"></div>' +
        '</div>';

      topEl.appendChild(row);
    });
  }

  function renderAudit() {
    var list = document.getElementById('inventory-audit-list');
    list.textContent = '';

    auditLog.slice(0, 8).forEach(function (a) {
      var row = document.createElement('div');

      row.className =
        'py-2.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-1';

      var left = document.createElement('div');

      var p = document.createElement('p');
      p.className = 'font-body text-body-sm text-light-on-surface';
      p.textContent = a.action;

      var u = document.createElement('p');
      u.className = 'font-label text-label-sm text-light-on-surface-variant';
      u.textContent = 'Actor: ' + a.user;

      left.appendChild(p);
      left.appendChild(u);

      var dt = document.createElement('span');
      dt.className =
        'font-mono text-label-sm text-light-on-surface-variant tabular-nums shrink-0';
      dt.textContent = a.date;

      row.appendChild(left);
      row.appendChild(dt);
      list.appendChild(row);
    });
  }

  function populateDistributeSelect() {
    var sel = document.getElementById('dist-resource');
    sel.textContent = '';

    resources.forEach(function (r) {
      var opt = document.createElement('option');
      opt.value = r.id;
      opt.textContent =
        r.name + ' (' + r.qty + ' ' + r.unit + ' avail.)';

      sel.appendChild(opt);
    });
  }

  function refreshAll() {
    updateKPIs();
    renderLowStockAlerts();
    renderInventory();
    renderDistributions();
    renderRequests();
    renderCharts();
    renderAudit();
    populateDistributeSelect();
  }

  // Modals & Focus Trap
  var addModal = document.getElementById('add-resource-modal');
  var stockModal = document.getElementById('stock-modal');
  var distModal = document.getElementById('distribute-modal');
  var detailModal = document.getElementById('detail-modal');

  var lastFocused = null;

  function getFocusable(container) {
    return Array.prototype.slice.call(
      container.querySelectorAll(
        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    );
  }

  function openAddModal() {
    lastFocused = document.activeElement;
    editingResourceId = null;

    document.getElementById('add-resource-form').reset();
    document.getElementById('res-threshold').value = '20';
    document.getElementById('res-date').value = '2026-12-17';

    document.getElementById('resource-modal-badge').textContent =
      'Inventory · Demo';

    document.getElementById('add-resource-title').textContent =
      'Add New Resource';

    document.getElementById('resource-submit-btn').textContent =
      'Add Resource';

    document.getElementById('res-qty').removeAttribute('disabled');
    document.getElementById('err-add-res').setAttribute('hidden', '');

    addModal.removeAttribute('hidden');
    document.getElementById('res-name').focus();
  }

  function openEditModal(r) {
    lastFocused = document.activeElement;
    editingResourceId = r.id;

    document.getElementById('resource-modal-badge').textContent =
      'Edit Resource · ' + r.id;

    document.getElementById('add-resource-title').textContent =
      'Edit Resource Details';

    document.getElementById('resource-submit-btn').textContent =
      'Save Changes';

    document.getElementById('res-name').value = r.name;
    document.getElementById('res-category').value = r.category;
    document.getElementById('res-desc').value = r.desc;
    document.getElementById('res-qty').value = r.qty;
    document.getElementById('res-qty').setAttribute('disabled', '');
    document.getElementById('res-unit').value = r.unit;
    document.getElementById('res-threshold').value = r.minThreshold;
    document.getElementById('res-location').value = r.location;
    document.getElementById('res-condition').value = r.condition;
    document.getElementById('res-date').value = r.updated;
    document.getElementById('res-source').value = r.source;

    document.getElementById('err-add-res').setAttribute('hidden', '');

    addModal.removeAttribute('hidden');
    document.getElementById('res-name').focus();
  }

  function closeAddModal() {
    addModal.setAttribute('hidden', '');
    editingResourceId = null;

    document.getElementById('res-qty').removeAttribute('disabled');

    if (lastFocused && document.contains(lastFocused)) {
      lastFocused.focus();
    }

    lastFocused = null;
  }

  function openStockModal(resId, mode) {
    lastFocused = document.activeElement;
    activeStockResourceId = resId;

    var res = resources.find(function (r) {
      return r.id === resId;
    });

    if (!res) return;

    document.getElementById('stock-form').reset();

    document.getElementById('stock-res-name').textContent = res.name;
    document.getElementById('stock-res-avail').textContent =
      res.qty + ' ' + res.unit + ' usable';

    document.getElementById('stock-action-type').value =
      mode || 'incoming';

    document.getElementById('err-stock').setAttribute('hidden', '');

    stockModal.removeAttribute('hidden');
    document.getElementById('stock-qty').focus();
  }

  function closeStockModal() {
    stockModal.setAttribute('hidden', '');
    activeStockResourceId = null;

    if (lastFocused && document.contains(lastFocused)) {
      lastFocused.focus();
    }

    lastFocused = null;
  }

  function openDistModal() {
    lastFocused = document.activeElement;
    activeFulfillingRequestId = null;

    var resourceSelect = document.getElementById('dist-resource');
    var quantityInput = document.getElementById('dist-qty');

    resourceSelect.removeAttribute('disabled');
    quantityInput.removeAttribute('disabled');

    populateDistributeSelect();

    document.getElementById('distribute-form').reset();
    document.getElementById('dist-date').value = '2026-12-17';
    document.getElementById('dist-member').value = 'Rohan Mehta';

    document.getElementById('err-dist').setAttribute('hidden', '');

    distModal.removeAttribute('hidden');
    resourceSelect.focus();
  }

  function openDistModalForRequest(req) {
    if (!req || req.status !== 'Approved') {
      showBanner('This request is no longer available for fulfillment.', true);
      return;
    }

    var requestedResource = resources.find(function (r) {
      return r.id === req.resourceId;
    });

    if (!requestedResource) {
      showBanner('The requested resource could not be found.', true);
      return;
    }

    if (requestedResource.qty < req.qty) {
      showBanner(
        'Insufficient stock. ' + req.qty + ' units are required, but only ' +
        requestedResource.qty + ' are available.',
        true
      );
      return;
    }

    lastFocused = document.activeElement;
    activeFulfillingRequestId = req.id;

    populateDistributeSelect();

    document.getElementById('distribute-form').reset();

    var resourceSelect = document.getElementById('dist-resource');
    var quantityInput = document.getElementById('dist-qty');

    resourceSelect.value = req.resourceId;
    quantityInput.value = req.qty;

    // Lock the resource and quantity for request fulfillment.
    resourceSelect.setAttribute('disabled', '');
    quantityInput.setAttribute('disabled', '');

    document.getElementById('dist-date').value = '2026-12-17';
    document.getElementById('dist-project').value = req.dept;
    document.getElementById('dist-member').value = 'Rohan Mehta';
    document.getElementById('dist-notes').value =
      'Fulfilling approved request ' + req.id + '.';

    document.getElementById('err-dist').setAttribute('hidden', '');

    distModal.removeAttribute('hidden');
    document.getElementById('dist-destination').focus();
  }

  function closeDistModal() {
    distModal.setAttribute('hidden', '');

    activeFulfillingRequestId = null;

    document.getElementById('dist-resource').removeAttribute('disabled');
    document.getElementById('dist-qty').removeAttribute('disabled');

    if (lastFocused && document.contains(lastFocused)) {
      lastFocused.focus();
    }

    lastFocused = null;
  }

  function openResourceDetails(r) {
    lastFocused = document.activeElement;

    syncDistributedTotals();

    document.getElementById('detail-modal-badge').textContent =
      r.category + ' · Demo';

    document.getElementById('detail-modal-title').textContent = r.name;

    var body = document.getElementById('detail-modal-body');
    body.textContent = '';

    [
      ['Description: ', r.desc],
      [
        'Usable Stock: ',
        r.qty + ' ' + r.unit + ' (Min Threshold: ' + r.minThreshold + ')'
      ],
      [
        'Damaged / Expired (Excluded): ',
        r.damagedQty + ' ' + r.unit
      ],
      ['Total Distributed: ', r.distributed + ' ' + r.unit],
      ['Storage Location: ', r.location],
      ['Source: ', r.source],
      [
        'Related Projects: ',
        r.projects.length ? r.projects.join(', ') : 'General Operations'
      ]
    ].forEach(function (pair) {
      var p = document.createElement('p');
      var b = document.createElement('strong');

      b.textContent = pair[0];

      p.appendChild(b);
      p.appendChild(document.createTextNode(pair[1]));
      body.appendChild(p);
    });

    var hTitle = document.createElement('p');
    hTitle.className =
      'font-label text-label-md text-light-on-surface mt-2';
    hTitle.textContent = 'Stock Movements & Adjustments';

    body.appendChild(hTitle);

    var ul = document.createElement('ul');
    ul.className = 'list-disc pl-5 flex flex-col gap-1';

    r.movements.forEach(function (m) {
      var li = document.createElement('li');
      li.textContent = m;
      ul.appendChild(li);
    });

    body.appendChild(ul);

    document.getElementById('detail-modal-confirm').setAttribute('hidden', '');

    detailModal.removeAttribute('hidden');
    document.getElementById('detail-modal-title').focus();
  }

  function closeDetailModal() {
    detailModal.setAttribute('hidden', '');

    if (lastFocused && document.contains(lastFocused)) {
      lastFocused.focus();
    }

    lastFocused = null;
  }

  // Form Submissions

  // Add or edit resource
  document.getElementById('add-resource-form').addEventListener('submit', function (e) {
    e.preventDefault();

    var name = document.getElementById('res-name').value.trim();
    var cat = document.getElementById('res-category').value;
    var desc =
      document.getElementById('res-desc').value.trim() ||
      'Internal NGO supply item.';

    var qty = Number(document.getElementById('res-qty').value);
    var unit = document.getElementById('res-unit').value.trim();
    var threshold = Number(document.getElementById('res-threshold').value);
    var loc = document.getElementById('res-location').value.trim();
    var cond = document.getElementById('res-condition').value;
    var dt =
      document.getElementById('res-date').value || '2026-12-17';

    var src = document.getElementById('res-source').value.trim();
    var errEl = document.getElementById('err-add-res');

    if (
      name.length < 2 ||
      unit.length < 1 ||
      loc.length < 2 ||
      src.length < 2
    ) {
      errEl.textContent =
        'Resource name, unit, storage location, and source are required.';
      errEl.removeAttribute('hidden');
      return;
    }

    if (
      !Number.isFinite(threshold) ||
      threshold < 0 ||
      (!editingResourceId && (!Number.isFinite(qty) || qty < 0))
    ) {
      errEl.textContent =
        'Quantity and minimum threshold must be 0 or greater.';
      errEl.removeAttribute('hidden');
      return;
    }

    errEl.setAttribute('hidden', '');

    if (editingResourceId) {
      var target = resources.find(function (r) {
        return r.id === editingResourceId;
      });

      if (target) {
        target.name = name;
        target.category = cat;
        target.desc = desc;
        target.unit = unit;
        target.minThreshold = threshold;
        target.location = loc;
        target.condition = cond;
        target.updated = dt;
        target.source = src;

        distributions.forEach(function (d) {
          if (d.resourceId === target.id) {
            d.resName = name;
          }
        });

        requests.forEach(function (q) {
          if (q.resourceId === target.id) {
            q.resourceName = name;
          }
        });

        target.movements.unshift('Details updated (' + dt + ')');

        addAudit(
          'Edited resource "' + name + '" (' + target.id + ') details.'
        );

        document.getElementById('add-resource-form').reset();
        closeAddModal();
        refreshAll();

        showBanner(
          'Updated "' + name + '" details in local inventory preview.',
          false
        );
      }

      return;
    }

    var nextNumber = resources.reduce(function (max, r) {
      var match = r.id.match(/^RES-(\d+)$/);
      return match ? Math.max(max, Number(match[1])) : max;
    }, 0) + 1;

    var newRes = {
      id: 'RES-' + String(nextNumber).padStart(2, '0'),
      name: name,
      category: cat,
      desc: desc,
      qty: qty,
      damagedQty: 0,
      distributed: 0,
      minThreshold: threshold,
      unit: unit,
      location: loc,
      condition: cond,
      updated: dt,
      source: src,
      projects: [],
      movements: [
        '+' + qty + ' ' + unit + ' initial stock (' + dt + ')'
      ]
    };

    resources.unshift(newRes);

    if (qty > 0) {
      recordMonthlyFlow(dt, 'incoming', qty);
    }

    addAudit(
      'Created resource "' + name + '" (' + qty + ' ' + unit + ').'
    );

    document.getElementById('add-resource-form').reset();

    closeAddModal();
    refreshAll();

    showBanner(
      'Added "' + name + '" to local inventory preview.',
      false
    );
  });

  // Stock adjustment
  document.getElementById('stock-form').addEventListener('submit', function (e) {
    e.preventDefault();

    var res = resources.find(function (r) {
      return r.id === activeStockResourceId;
    });

    if (!res) return;

    var mode = document.getElementById('stock-action-type').value;
    var qty = Number(document.getElementById('stock-qty').value);
    var reason = document.getElementById('stock-reason').value.trim();
    var errEl = document.getElementById('err-stock');

    if (!Number.isFinite(qty) || qty <= 0) {
      errEl.textContent =
        'Adjustment quantity must be greater than 0.';
      errEl.removeAttribute('hidden');
      return;
    }

    if (reason.length < 3) {
      errEl.textContent =
        'A mandatory reason is required for every stock adjustment.';
      errEl.removeAttribute('hidden');
      return;
    }

    if (
      mode !== 'incoming' &&
      mode !== 'deduct' &&
      mode !== 'damaged'
    ) {
      errEl.textContent = 'Please select a valid stock adjustment type.';
      errEl.removeAttribute('hidden');
      return;
    }

    if (
      (mode === 'deduct' || mode === 'damaged') &&
      qty > res.qty
    ) {
      errEl.textContent =
        'Cannot deduct ' + qty + ' ' + res.unit +
        '; only ' + res.qty + ' usable stock available.';

      errEl.removeAttribute('hidden');
      return;
    }

    errEl.setAttribute('hidden', '');

    if (mode === 'incoming') {
      res.qty += qty;

      recordMonthlyFlow('2026-12-17', 'incoming', qty);

      res.movements.unshift(
        '+' + qty + ' ' + res.unit + ' incoming (' + reason + ')'
      );

      addAudit(
        'Stock received: +' + qty + ' ' + res.unit +
        ' of ' + res.name + ' (' + reason + ').'
      );
    } else if (mode === 'deduct') {
      res.qty -= qty;

      recordMonthlyFlow('2026-12-17', 'outgoing', qty);

      res.movements.unshift(
        '-' + qty + ' ' + res.unit + ' adjusted (' + reason + ')'
      );

      addAudit(
        'Quantity adjusted: -' + qty + ' ' + res.unit +
        ' of ' + res.name + ' (' + reason + ').'
      );
    } else {
      res.qty -= qty;
      res.damagedQty += qty;

      recordMonthlyFlow('2026-12-17', 'outgoing', qty);

      res.movements.unshift(
        '-' + qty + ' ' + res.unit +
        ' marked damaged/expired (' + reason + ')'
      );

      addAudit(
        'Marked ' + qty + ' ' + res.unit +
        ' of ' + res.name +
        ' as damaged/expired (' + reason + ').'
      );
    }

    res.updated = '2026-12-17';

    document.getElementById('stock-form').reset();

    closeStockModal();
    refreshAll();

    showBanner(
      'Updated stock for ' + res.name + ' in local preview.',
      false
    );
  });

  // Distribution
  document.getElementById('distribute-form').addEventListener('submit', function (e) {
    e.preventDefault();

    var resId = document.getElementById('dist-resource').value;
    var qty = Number(document.getElementById('dist-qty').value);

    var dt =
      document.getElementById('dist-date').value || '2026-12-17';

    var dest =
      document.getElementById('dist-destination').value.trim();

    var proj = document.getElementById('dist-project').value;

    var member =
      document.getElementById('dist-member').value.trim();

    var notes =
      document.getElementById('dist-notes').value.trim() ||
      'Recorded in demo ledger.';

    var errEl = document.getElementById('err-dist');

    var res = resources.find(function (r) {
      return r.id === resId;
    });

    if (!res) {
      errEl.textContent = 'Please select a valid resource.';
      errEl.removeAttribute('hidden');
      return;
    }

    // Recheck the approved request before fulfillment.
    var fulfillingRequest = null;

    if (activeFulfillingRequestId) {
      fulfillingRequest = requests.find(function (q) {
        return q.id === activeFulfillingRequestId;
      });

      if (
        !fulfillingRequest ||
        fulfillingRequest.status !== 'Approved'
      ) {
        errEl.textContent =
          'This request is no longer approved for fulfillment.';
        errEl.removeAttribute('hidden');
        return;
      }

      if (res.id !== fulfillingRequest.resourceId) {
        errEl.textContent =
          'The selected resource does not match the approved request.';
        errEl.removeAttribute('hidden');
        return;
      }

      if (qty !== fulfillingRequest.qty) {
        errEl.textContent =
          'The distribution quantity must match the approved request quantity (' +
          fulfillingRequest.qty + ').';

        errEl.removeAttribute('hidden');
        return;
      }
    }

    if (!Number.isFinite(qty) || qty <= 0) {
      errEl.textContent =
        'Distribution quantity must be greater than 0.';
      errEl.removeAttribute('hidden');
      return;
    }

    if (qty > res.qty) {
      errEl.textContent =
        'Cannot distribute ' + qty + ' ' + res.unit +
        '; only ' + res.qty + ' usable stock available.';

      errEl.removeAttribute('hidden');
      return;
    }

    if (dest.length < 2 || member.length < 2) {
      errEl.textContent =
        'Destination and responsible team member are required.';
      errEl.removeAttribute('hidden');
      return;
    }

    errEl.setAttribute('hidden', '');

    res.qty -= qty;
    res.updated = dt;

    res.movements.unshift(
      '-' + qty + ' ' + res.unit +
      ' distributed to ' + dest + ' (' + dt + ')'
    );

    distributions.unshift({
      resourceId: res.id,
      resName: res.name,
      qty: qty,
      destination: dest,
      project: proj,
      date: dt,
      member: member,
      notes: notes
    });

    recordMonthlyFlow(dt, 'outgoing', qty);

    if (fulfillingRequest) {
      fulfillingRequest.status = 'Fulfilled';

      addAudit(
        'Fulfilled request ' + fulfillingRequest.id +
        ' via distribution of ' + qty + ' ' + res.unit +
        ' of ' + res.name + ' to ' + dest + '.'
      );
    } else {
      addAudit(
        'Distributed ' + qty + ' ' + res.unit +
        ' of ' + res.name + ' to ' + dest + ' (' + proj + ').'
      );
    }

    document.getElementById('distribute-form').reset();

    closeDistModal();
    refreshAll();

    showBanner(
      'Recorded distribution of ' + qty + ' ' +
      res.unit + ' of ' + res.name + '.',
      false
    );
  });

  // Listeners
  document.getElementById('open-add-resource-btn').addEventListener(
    'click',
    openAddModal
  );

  document.getElementById('open-add-resource-btn-2').addEventListener(
    'click',
    openAddModal
  );

  document.getElementById('add-resource-close').addEventListener(
    'click',
    closeAddModal
  );

  document.getElementById('add-resource-cancel').addEventListener(
    'click',
    closeAddModal
  );

  addModal.addEventListener('click', function (e) {
    if (e.target === addModal) {
      closeAddModal();
    }
  });

  document.getElementById('stock-modal-close').addEventListener(
    'click',
    closeStockModal
  );

  document.getElementById('stock-cancel-btn').addEventListener(
    'click',
    closeStockModal
  );

  stockModal.addEventListener('click', function (e) {
    if (e.target === stockModal) {
      closeStockModal();
    }
  });

  document.getElementById('open-distribute-btn').addEventListener(
    'click',
    openDistModal
  );

  document.getElementById('open-distribute-btn-2').addEventListener(
    'click',
    openDistModal
  );

  document.getElementById('distribute-modal-close').addEventListener(
    'click',
    closeDistModal
  );

  document.getElementById('distribute-cancel-btn').addEventListener(
    'click',
    closeDistModal
  );

  distModal.addEventListener('click', function (e) {
    if (e.target === distModal) {
      closeDistModal();
    }
  });

  document.getElementById('detail-modal-close').addEventListener(
    'click',
    closeDetailModal
  );

  document.getElementById('detail-modal-cancel').addEventListener(
    'click',
    closeDetailModal
  );

  detailModal.addEventListener('click', function (e) {
    if (e.target === detailModal) {
      closeDetailModal();
    }
  });

  ['inv-search', 'inv-cat-filter', 'inv-avail-filter', 'inv-cond-filter']
    .forEach(function (id) {
      var control = document.getElementById(id);

      control.addEventListener('input', renderInventory);
      control.addEventListener('change', renderInventory);
    });

  // Keyboard Focus Trap & Escape
  document.addEventListener('keydown', function (e) {
    var activeModal =
      !addModal.hasAttribute('hidden')
        ? addModal
        : (
            !stockModal.hasAttribute('hidden')
              ? stockModal
              : (
                  !distModal.hasAttribute('hidden')
                    ? distModal
                    : (
                        !detailModal.hasAttribute('hidden')
                          ? detailModal
                          : null
                      )
                  )
          );

    if (activeModal) {
      if (e.key === 'Escape') {
        e.preventDefault();

        if (activeModal === addModal) {
          closeAddModal();
        } else if (activeModal === stockModal) {
          closeStockModal();
        } else if (activeModal === distModal) {
          closeDistModal();
        } else {
          closeDetailModal();
        }

        return;
      }

      if (e.key === 'Tab') {
        var focusable = getFocusable(activeModal);

        if (focusable.length === 0) return;

        var first = focusable[0];
        var last = focusable[focusable.length - 1];

        if (e.shiftKey) {
          if (
            document.activeElement === first ||
            !activeModal.contains(document.activeElement)
          ) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (
            document.activeElement === last ||
            !activeModal.contains(document.activeElement)
          ) {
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

  // Initial rendering
  refreshAll();

})();