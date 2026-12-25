
(function () {
  'use strict';

  function getEl(id) {
    return document.getElementById(id);
  }

  function on(id, event, handler) {
    var el = getEl(id);
    if (el) el.addEventListener(event, handler);
    return el;
  }

  function escapeHTML(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(msg) {
    var container = getEl('toast-container');
    if (!container) {
      console.warn('Toast container #toast-container was not found.');
      return;
    }

    var el = document.createElement('div');
    el.className = 'px-4 py-3 rounded-lg border border-light-primary bg-light-primary text-light-on-primary shadow-lg font-label text-label-md flex items-center gap-2';
    el.innerHTML =
      '<span class="material-symbols-outlined text-title-md" aria-hidden="true">check_circle</span>' +
      '<span>' + escapeHTML(msg) + '</span>';

    container.appendChild(el);

    window.setTimeout(function () {
      if (el.parentNode) el.remove();
    }, 3400);
  }

  function setText(id, value) {
    var el = getEl(id);
    if (el) el.textContent = value;
  }

  function setHTML(id, value) {
    var el = getEl(id);
    if (el) el.innerHTML = value;
  }

  function setHidden(id, hidden) {
    var el = getEl(id);
    if (el) el.hidden = hidden;
  }

  function getValue(id, fallback) {
    var el = getEl(id);
    return el ? el.value : (fallback == null ? '' : fallback);
  }

  function closestFromTarget(target, selector) {
    if (!target) return null;

    var el = target.nodeType === 1 ? target : target.parentElement;
    return el && typeof el.closest === 'function'
      ? el.closest(selector)
      : null;
  }

  // Accessible Modal Management
  var activeModal = null;
  var lastFocusedEl = null;

  function getModalFocusable(modal) {
    if (!modal) return [];

    return Array.prototype.slice.call(
      modal.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    ).filter(function (el) {
      return el.offsetParent !== null && !el.hidden;
    });
  }

  function openModal(id) {
    var modal = getEl(id);
    if (!modal) return;

    if (activeModal && activeModal !== modal) {
      activeModal.hidden = true;
    }

    if (!activeModal) {
      lastFocusedEl = document.activeElement;
    }

    modal.hidden = false;
    activeModal = modal;

    var focusables = getModalFocusable(modal);

    if (focusables.length) {
      focusables[0].focus();
    } else {
      modal.setAttribute('tabindex', '-1');
      modal.focus();
    }
  }

  function closeModal(id) {
    var modal = getEl(id);
    if (!modal) return;

    modal.hidden = true;

    if (activeModal === modal) {
      activeModal = null;

      if (
        lastFocusedEl &&
        typeof lastFocusedEl.focus === 'function' &&
        document.contains(lastFocusedEl)
      ) {
        lastFocusedEl.focus();
      }

      lastFocusedEl = null;
    }
  }

  document.querySelectorAll('[data-close-modal]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      closeModal(btn.getAttribute('data-close-modal'));
    });
  });

  document.querySelectorAll('[role="dialog"][aria-modal="true"]').forEach(function (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeModal(modal.id);
    });
  });

  document.addEventListener('keydown', function (e) {
    if (!activeModal || activeModal.hidden) return;

    if (e.key === 'Escape') {
      e.preventDefault();
      closeModal(activeModal.id);
      return;
    }

    if (e.key === 'Tab') {
      var focusables = getModalFocusable(activeModal);

      if (!focusables.length) {
        e.preventDefault();
        activeModal.focus();
        return;
      }

      var first = focusables[0];
      var last = focusables[focusables.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  // Demo State
  var ngoApplications = [
    {
      id: 'APP-401',
      name: 'Gramin Swasthya Trust',
      sector: 'Rural Healthcare',
      regNumber: 'UK/2018/0194821',
      contactEmail: 'compliance@graminswasthya.org',
      regDate: '2026-12-18',
      location: 'Almora, Uttarakhand',
      docs: '12A, 80G, Trust Deed, Audit FY25',
      status: 'Pending Review'
    },
    {
      id: 'APP-402',
      name: 'Narmada Shiksha Samiti',
      sector: 'Primary Education',
      regNumber: 'MP/2016/0041290',
      contactEmail: 'admin@narmadashiksha.org',
      regDate: '2026-12-17',
      location: 'Jabalpur, Madhya Pradesh',
      docs: 'Society Reg, CSR-1, PAN, Board List',
      status: 'Pending Review'
    },
    {
      id: 'APP-403',
      name: 'Kaveri Clean Water Collective',
      sector: 'WASH & Sanitation',
      regNumber: 'KA/2020/0318842',
      contactEmail: 'ops@kavericwc.org',
      regDate: '2026-12-15',
      location: 'Mysuru, Karnataka',
      docs: '12A, 80G, FCRA Renewal',
      status: 'Info Requested'
    },
    {
      id: 'APP-404',
      name: 'Sundarban Relief Alliance',
      sector: 'Disaster Resilience',
      regNumber: 'WB/2015/0089412',
      contactEmail: 'governance@sundarbanrelief.org',
      regDate: '2026-12-14',
      location: 'South 24 Parganas, WB',
      docs: 'Trust Deed, Darpan ID, 80G',
      status: 'Pending Review'
    },
    {
      id: 'APP-405',
      name: 'Vidya Setu Foundation',
      sector: 'Digital Literacy',
      regNumber: 'UK/2014/0011240',
      contactEmail: 'director@vidyasetu.org',
      regDate: '2026-12-01',
      location: 'Chamoli, Uttarakhand',
      docs: 'All Statutory Filings Complete',
      status: 'Approved'
    }
  ];

  var transactions = [
    {
      id: 'TXN-98421',
      ngo: 'Vidya Setu Foundation',
      amount: '₹2,50,000',
      method: 'NEFT / Corporate CSR',
      time: '10 mins ago',
      status: 'Successful'
    },
    {
      id: 'TXN-98420',
      ngo: 'CleanWater Initiative',
      amount: '₹45,000',
      method: 'UPI Autopay',
      time: '28 mins ago',
      status: 'Successful'
    },
    {
      id: 'TXN-98419',
      ngo: 'Gramin Swasthya Trust',
      amount: '₹18,500',
      method: 'Card Gateway',
      time: '1 hour ago',
      status: 'Pending'
    },
    {
      id: 'TXN-98418',
      ngo: 'Arogya Rural Care',
      amount: '₹12,000',
      method: 'NetBanking',
      time: '2 hours ago',
      status: 'Failed'
    },
    {
      id: 'TXN-98417',
      ngo: 'Sahara Youth Guild',
      amount: '₹5,000',
      method: 'UPI',
      time: '4 hours ago',
      status: 'Refunded'
    }
  ];

  var activities = [
    { type: 'NGO', title: 'New NGO registration submitted: Gramin Swasthya Trust', time: '14 mins ago' },
    { type: 'Donation', title: 'CSR donation ₹2,50,000 settled to Vidya Setu Foundation', time: '26 mins ago' },
    { type: 'Concern', title: 'Transparency concern flagged on TXN-98418 for review', time: '1 hour ago' },
    { type: 'Project', title: 'Approved project milestone: Digital Learning Fellowship', time: '2 hours ago' },
    { type: 'User', title: '148 new volunteer & donor accounts registered today', time: '3 hours ago' },
    { type: 'Admin', title: 'Super Admin updated statutory verification checklist', time: '5 hours ago' }
  ];

  var auditTrail = [
    {
      category: 'System',
      actor: 'Vikramaditya Sen',
      action: 'Updated CSR-1 verification rulebook (Demo)',
      time: 'Today, 11:20 AM'
    },
    {
      category: 'Security',
      actor: 'System Policy Engine',
      action: 'Blocked 3 repeated failed login attempts (Demo)',
      time: 'Today, 09:45 AM'
    },
    {
      category: 'Verification',
      actor: 'Vikramaditya Sen',
      action: 'Approved Vidya Setu Foundation annual audit badge',
      time: 'Yesterday, 06:10 PM'
    }
  ];

  var activeSessions = [
    { id: 'SES-101', user: 'V. Sen (You)', device: 'Chrome · New Delhi', current: true },
    { id: 'SES-102', user: 'A. Nair (Reviewer)', device: 'Firefox · Bengaluru', current: false }
  ];

  var notifications = [
    { title: '3 NGO applications awaiting Super Admin review', time: '10m ago', read: false },
    { title: '2 low-severity security alerts in demo log', time: '1h ago', read: false },
    { title: 'Weekly platform settlement summary ready (Demo)', time: '3h ago', read: false }
  ];

  var GROWTH_SERIES = {
    '6M': {
      labels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      users: [42, 49, 58, 64, 73, 86],
      ngos: [18, 22, 25, 29, 34, 41],
      donations: [180, 210, 245, 290, 340, 395],
      volunteers: [310, 340, 390, 420, 465, 512]
    },
    '12M': {
      labels: ['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Dec'],
      users: [24, 31, 38, 42, 58, 86],
      ngos: [10, 13, 16, 18, 25, 41],
      donations: [110, 135, 160, 180, 245, 395],
      volunteers: [190, 230, 275, 310, 390, 512]
    },
    'YTD': {
      labels: ['Q1', 'Q2', 'Q3', 'Q4'],
      users: [92, 128, 164, 223],
      ngos: [36, 48, 65, 104],
      donations: [380, 510, 635, 1025],
      volunteers: [240, 320, 410, 512]
    }
  };

  var selectedTimeframe = '6M';
  var selectedNgoAppId = null;
  var currentQuickAction = null;
  var pendingDecision = null;

  function getSearchQuery() {
    var desktop = getValue('global-search-input', '');
    var mobile = getValue('mobile-search-input', '');
    return String(desktop || mobile || '').trim().toLowerCase();
  }

  // KPI Cards
  function renderKPIs() {
    var pendingCount = ngoApplications.filter(function (a) {
      return a.status === 'Pending Review' || a.status === 'Info Requested';
    }).length;

    var approvedCount = ngoApplications.filter(function (a) {
      return a.status === 'Approved';
    }).length;

    setText('sidebar-pending-ngos', pendingCount);

    var container = getEl('kpi-grid');
    if (!container) return;

    var kpis = [
      { title: 'Total Registered NGOs', value: String(640 + approvedCount), trend: '+12.1% this quarter', icon: 'apartment', tone: 'primary' },
      { title: 'Verified NGOs', value: String(518 + approvedCount), trend: '81% verification rate', icon: 'verified', tone: 'primary' },
      { title: 'Pending Verifications', value: String(pendingCount), trend: 'Action required in queue', icon: 'pending_actions', tone: 'accent' },
      { title: 'Registered Donors', value: '18,420', trend: '+16.4% vs prior period', icon: 'volunteer_activism', tone: 'secondary' },
      { title: 'Active Volunteers', value: '6,840', trend: '+15.8% active monthly', icon: 'diversity_3', tone: 'primary' },
      { title: 'Donations Processed', value: '₹18.42 Cr', trend: '+22.6% YoY volume', icon: 'payments', tone: 'accent' },
      { title: 'Active Projects', value: '418', trend: 'Across 24 states', icon: 'folder_open', tone: 'secondary' },
      { title: 'Platform Users', value: '27,910', trend: '+18.4% total accounts', icon: 'groups', tone: 'primary' }
    ];

    container.innerHTML = kpis.map(function (k) {
      var iconWrap = k.tone === 'accent'
        ? 'bg-light-tertiary-container text-light-on-tertiary-container'
        : k.tone === 'secondary'
          ? 'bg-light-secondary-container text-light-on-secondary-container'
          : 'bg-light-primary-container text-light-on-primary-container';

      return '<article class="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-4 shadow-[0_4px_20px_rgba(27,67,50,0.06)] flex flex-col justify-between gap-2.5 h-full">'
        + '<div class="flex items-center justify-between gap-2">'
        + '<span class="font-label text-label-sm text-light-on-surface-variant">' + escapeHTML(k.title) + '</span>'
        + '<span class="w-8 h-8 rounded-lg ' + iconWrap + ' flex items-center justify-center shrink-0"><span class="material-symbols-outlined text-title-md" aria-hidden="true">' + escapeHTML(k.icon) + '</span></span>'
        + '</div>'
        + '<div>'
        + '<p class="font-headline text-headline-lg text-light-on-surface tabular-nums" data-design-text-token="headline-lg">' + escapeHTML(k.value) + '</p>'
        + '<p class="font-body text-label-sm text-light-primary">' + escapeHTML(k.trend) + '</p>'
        + '</div>'
        + '</article>';
    }).join('');
  }

  // Status Badges
  function statusBadge(val) {
    var map = {
      'Approved': 'bg-light-primary-container text-light-on-primary-container',
      'Successful': 'bg-light-primary-container text-light-on-primary-container',
      'Pending Review': 'bg-light-tertiary-container text-light-on-tertiary-container border border-accent',
      'Info Requested': 'bg-light-secondary-container text-light-on-secondary-container',
      'Pending': 'bg-light-tertiary-container text-light-on-tertiary-container',
      'Rejected': 'bg-light-error-container text-light-on-error-container',
      'Failed': 'bg-light-error-container text-light-on-error-container',
      'Refunded': 'bg-light-surface-container text-light-on-surface-variant'
    };

    var cls = map[val] || 'bg-light-surface-container text-light-on-surface';

    return '<span class="inline-flex items-center px-2.5 py-0.5 rounded-full font-label text-label-sm whitespace-nowrap ' + cls + '">'
      + escapeHTML(val) + '</span>';
  }

  // NGO Applications
  function renderNgoApplications() {
    var tbody = getEl('ngo-verif-tbody');
    var empty = getEl('ngo-verif-empty');

    if (!tbody || !empty) return;

    var filter = getValue('ngo-verif-filter', 'ALL');
    var query = getSearchQuery();

    var rows = ngoApplications.filter(function (a) {
      if (filter !== 'ALL' && a.status !== filter) return false;

      var searchable = [
        a.name,
        a.location,
        a.docs,
        a.status,
        a.id
      ].join(' ').toLowerCase();

      if (query && searchable.indexOf(query) === -1) return false;

      return true;
    });

    if (!rows.length) {
      tbody.innerHTML = '';
      empty.hidden = false;
      return;
    }

    empty.hidden = true;

    tbody.innerHTML = rows.map(function (a) {
      return '<tr class="hover:bg-light-surface-container-low/60">'
        + '<td class="py-3 px-3 font-label text-label-md text-light-on-surface">' + escapeHTML(a.name) + '</td>'
        + '<td class="py-3 px-3 font-mono text-label-sm tabular-nums whitespace-nowrap">' + escapeHTML(a.regDate) + '</td>'
        + '<td class="py-3 px-3 text-light-on-surface-variant">' + escapeHTML(a.location) + '</td>'
        + '<td class="py-3 px-3 text-light-on-surface-variant">' + escapeHTML(a.docs) + '</td>'
        + '<td class="py-3 px-3">' + statusBadge(a.status) + '</td>'
        + '<td class="py-3 px-3 text-right whitespace-nowrap">'
        + '<button type="button" data-review-ngo="' + escapeHTML(a.id) + '" class="px-3.5 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm hover:bg-light-on-primary-container">Review</button>'
        + '</td>'
        + '</tr>';
    }).join('');
  }

  // Growth Charts
  function renderMiniBarSVG(svgId, labels, values, color) {
    var svg = getEl(svgId);
    if (!svg || !Array.isArray(values) || !values.length) return;

    var max = Math.max.apply(null, values) || 1;
    var w = 320;
    var left = 12;
    var bottom = 116;
    var chartHeight = 96;
    var slot = (w - left * 2) / values.length;
    var barWidth = Math.min(28, slot * 0.55);

    svg.innerHTML = values.map(function (v, i) {
      var barHeight = (v / max) * chartHeight;
      var x = left + i * slot + (slot - barWidth) / 2;
      var y = bottom - barHeight;

      return '<rect x="' + x + '" y="' + y + '" width="' + barWidth + '" height="' + barHeight + '" rx="4" fill="' + color + '"><title>'
        + escapeHTML(labels[i]) + ': ' + v + '</title></rect>'
        + '<text x="' + (x + barWidth / 2) + '" y="133" text-anchor="middle" fill="#414844" font-size="10" font-family="Lato, sans-serif">'
        + escapeHTML(labels[i]) + '</text>';
    }).join('');
  }

  function renderMiniLineSVG(svgId, labels, values, color) {
    var svg = getEl(svgId);
    if (!svg || !Array.isArray(values) || !values.length) return;

    var max = Math.max.apply(null, values) || 1;
    var left = 18;
    var right = 302;
    var bottom = 114;
    var chartHeight = 92;
    var step = (right - left) / (values.length - 1 || 1);

    var points = values.map(function (v, i) {
      return {
        x: left + i * step,
        y: bottom - (v / max) * chartHeight,
        v: v,
        label: labels[i]
      };
    });

    var pathD = points.map(function (p, i) {
      return (i === 0 ? 'M' : 'L') + p.x.toFixed(1) + ',' + p.y.toFixed(1);
    }).join(' ');

    var dots = points.map(function (p) {
      return '<circle cx="' + p.x + '" cy="' + p.y + '" r="4" fill="' + color + '"><title>'
        + escapeHTML(p.label) + ': ' + p.v + '</title></circle>'
        + '<text x="' + p.x + '" y="133" text-anchor="middle" fill="#414844" font-size="10" font-family="Lato, sans-serif">'
        + escapeHTML(p.label) + '</text>';
    }).join('');

    svg.innerHTML =
      '<path d="' + pathD + '" fill="none" stroke="' + color + '" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />'
      + dots;
  }

  function renderGrowthCharts() {
    var series = GROWTH_SERIES[selectedTimeframe];
    if (!series) return;

    renderMiniLineSVG('chart-users', series.labels, series.users, '#1B4332');
    renderMiniBarSVG('chart-ngos', series.labels, series.ngos, '#3F665C');
    renderMiniBarSVG('chart-donations', series.labels, series.donations, '#D6A337');
    renderMiniLineSVG('chart-volunteers', series.labels, series.volunteers, '#1B4332');

    function pairText(labels, values, unit) {
      return labels.map(function (label, i) {
        return label + ': ' + values[i] + (unit ? ' ' + unit : '');
      }).join(' · ');
    }

    setText(
      'summary-chart-users',
      'Timeframe ' + selectedTimeframe + ' — ' + pairText(series.labels, series.users, 'new accounts')
    );

    setText(
      'summary-chart-ngos',
      'Timeframe ' + selectedTimeframe + ' — ' + pairText(series.labels, series.ngos, 'verified NGOs')
    );

    setText(
      'summary-chart-donations',
      'Timeframe ' + selectedTimeframe + ' — ' + pairText(series.labels, series.donations, '₹ Lakhs')
    );

    setText(
      'summary-chart-volunteers',
      'Timeframe ' + selectedTimeframe + ' — ' + pairText(series.labels, series.volunteers, 'active volunteers')
    );

    var sectors = [
      { name: 'Education & Literacy', pct: 34 },
      { name: 'Healthcare & Clinics', pct: 26 },
      { name: 'Food & Nutrition', pct: 19 },
      { name: 'Clean Water & WASH', pct: 13 },
      { name: 'Emergency Relief', pct: 8 }
    ];

    var projectBars = getEl('chart-projects-bars');

    if (projectBars) {
      projectBars.innerHTML = sectors.map(function (sec) {
        return '<div class="space-y-1">'
          + '<div class="flex justify-between text-label-sm"><span>' + escapeHTML(sec.name) + '</span><span class="font-mono tabular-nums">' + sec.pct + '%</span></div>'
          + '<div class="w-full h-2 rounded-full bg-light-surface-container-low overflow-hidden"><div class="h-full rounded-full bg-light-primary" style="width:' + sec.pct + '%"></div></div>'
          + '</div>';
      }).join('');
    }

    setText(
      'summary-chart-projects',
      sectors.map(function (sec) {
        return sec.name + ': ' + sec.pct + '%';
      }).join(' · ')
    );

    var regions = [
      { name: 'North India (UK, UP, DL)', pct: 38 },
      { name: 'West India (MH, GJ, RJ)', pct: 24 },
      { name: 'South India (KA, TN, KL)', pct: 22 },
      { name: 'East & North-East', pct: 16 }
    ];

    var geoBars = getEl('chart-geo-bars');

    if (geoBars) {
      geoBars.innerHTML = regions.map(function (region) {
        return '<div class="space-y-1">'
          + '<div class="flex justify-between text-label-sm"><span>' + escapeHTML(region.name) + '</span><span class="font-mono tabular-nums">' + region.pct + '%</span></div>'
          + '<div class="w-full h-2 rounded-full bg-light-surface-container-low overflow-hidden"><div class="h-full rounded-full bg-accent" style="width:' + region.pct + '%"></div></div>'
          + '</div>';
      }).join('');
    }

    setText(
      'summary-chart-geo',
      regions.map(function (region) {
        return region.name + ': ' + region.pct + '%';
      }).join(' · ')
    );
  }

  // Financial Oversight
  function parseINR(str) {
    var cleaned = String(str || '').replace(/[^0-9.]/g, '');
    return parseFloat(cleaned) || 0;
  }

  function formatINR(num) {
    return '₹' + Math.round(num).toLocaleString('en-IN');
  }

  function renderFinancialSummary() {
    var successful = 0;
    var pending = 0;
    var failed = 0;
    var refunded = 0;
    var successfulAmount = 0;

    transactions.forEach(function (transaction) {
      if (transaction.status === 'Successful') {
        successful += 1;
        successfulAmount += parseINR(transaction.amount);
      } else if (transaction.status === 'Pending') {
        pending += 1;
      } else if (transaction.status === 'Failed') {
        failed += 1;
      } else if (transaction.status === 'Refunded') {
        refunded += 1;
      }
    });

    var total = transactions.length;
    var rate = total
      ? ((successful / total) * 100).toFixed(1) + '%'
      : '0.0%';

    setText('fin-successful-amount', formatINR(successfulAmount));
    setText('fin-successful-count', successful);
    setText('fin-pending-count', pending);
    setText('fin-failed-count', failed);
    setText('fin-refunded-count', refunded);
    setText('fin-settlement-rate', rate);
  }

  function renderTransactions() {
    renderFinancialSummary();

    var tbody = getEl('txn-tbody');
    var empty = getEl('txn-empty');

    if (!tbody || !empty) return;

    var filter = getValue('txn-status-filter', 'ALL');
    var query = getSearchQuery();

    var rows = transactions.filter(function (transaction) {
      if (filter !== 'ALL' && transaction.status !== filter) return false;

      var searchable = [
        transaction.id,
        transaction.ngo,
        transaction.method,
        transaction.status
      ].join(' ').toLowerCase();

      if (query && searchable.indexOf(query) === -1) return false;

      return true;
    });

    setText(
      'txn-dataset-meta',
      'Showing ' + rows.length + ' of ' + transactions.length + ' recent sample records'
    );

    if (!rows.length) {
      tbody.innerHTML = '';
      empty.hidden = false;
      return;
    }

    empty.hidden = true;

    tbody.innerHTML = rows.map(function (transaction) {
      return '<tr class="hover:bg-light-surface-container-low/60">'
        + '<td class="py-3 px-3 font-mono text-label-sm text-light-primary">' + escapeHTML(transaction.id) + '</td>'
        + '<td class="py-3 px-3 font-label text-label-md text-light-on-surface">' + escapeHTML(transaction.ngo) + '</td>'
        + '<td class="py-3 px-3 font-mono text-label-md tabular-nums">' + escapeHTML(transaction.amount) + '</td>'
        + '<td class="py-3 px-3 text-light-on-surface-variant">' + escapeHTML(transaction.method) + '</td>'
        + '<td class="py-3 px-3 text-light-on-surface-variant whitespace-nowrap">' + escapeHTML(transaction.time) + '</td>'
        + '<td class="py-3 px-3">' + statusBadge(transaction.status) + '</td>'
        + '</tr>';
    }).join('');
  }

  // Activity, Audit and Sessions
  function renderActivityAndAudit() {
    var activityList = getEl('platform-activity-list');
    var auditList = getEl('admin-audit-list');
    var sessionsList = getEl('active-sessions-list');

    var filter = getValue('activity-type-filter', 'ALL');
    var query = getSearchQuery();

    var rows = activities.filter(function (activity) {
      if (filter !== 'ALL' && activity.type !== filter) return false;
      if (query && activity.title.toLowerCase().indexOf(query) === -1) return false;
      return true;
    });

    if (activityList) {
      activityList.innerHTML = rows.length
        ? rows.map(function (activity) {
          return '<div class="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-3 flex items-center justify-between gap-3">'
            + '<div class="min-w-0"><p class="font-label text-label-md text-light-on-surface text-balance">' + escapeHTML(activity.title) + '</p>'
            + '<p class="text-label-sm text-light-on-surface-variant">' + escapeHTML(activity.type) + ' · ' + escapeHTML(activity.time) + '</p></div>'
            + '</div>';
        }).join('')
        : '<p class="py-4 text-center text-body-sm text-light-on-surface-variant">No activity items match this filter.</p>';
    }

    var auditFilter = getValue('audit-category-filter', 'ALL');

    var auditRows = auditTrail.filter(function (item) {
      return auditFilter === 'ALL' || item.category === auditFilter;
    });

    if (auditList) {
      auditList.innerHTML = auditRows.length
        ? auditRows.slice(0, 5).map(function (item) {
          return '<div class="flex items-start justify-between gap-2 py-1.5 border-b border-light-outline-variant/60 last:border-b-0">'
            + '<span class="text-light-on-surface"><strong>' + escapeHTML(item.actor) + ':</strong> ' + escapeHTML(item.action) + '</span>'
            + '<span class="font-mono text-label-sm text-light-on-surface-variant shrink-0">' + escapeHTML(item.time) + '</span>'
            + '</div>';
        }).join('')
        : '<p class="py-2 text-label-sm text-light-on-surface-variant">No sample audit events in this category.</p>';
    }

    if (sessionsList) {
      sessionsList.innerHTML = activeSessions.map(function (session) {
        return '<div class="flex items-center justify-between gap-2">'
          + '<div class="min-w-0"><p class="text-light-on-surface font-label truncate">' + escapeHTML(session.user) + '</p>'
          + '<p class="text-light-on-surface-variant truncate">' + escapeHTML(session.device) + '</p></div>'
          + (session.current
            ? '<span class="px-2 py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container font-mono shrink-0">Active</span>'
            : '<button type="button" data-revoke-session="' + escapeHTML(session.id) + '" class="px-2 py-0.5 rounded-full border border-light-outline-variant text-light-error hover:bg-light-error-container font-label shrink-0">Revoke</button>')
          + '</div>';
      }).join('');
    }
  }

  // Notifications
  function renderNotifications() {
    var unread = notifications.filter(function (notification) {
      return !notification.read;
    }).length;

    var badge = getEl('topbar-notif-badge');

    if (badge) {
      badge.textContent = unread;
      badge.hidden = unread === 0;
    }

    var list = getEl('notif-dropdown-list');

    if (list) {
      list.innerHTML = notifications.map(function (notification) {
        return '<div class="p-2 rounded-lg ' + (notification.read
          ? 'bg-light-surface-container-low'
          : 'bg-light-tertiary-container/60') + '">'
          + '<p class="font-label text-label-sm text-light-on-surface">' + escapeHTML(notification.title) + '</p>'
          + '<p class="text-label-sm text-light-on-surface-variant">' + escapeHTML(notification.time) + '</p>'
          + '</div>';
      }).join('');
    }
  }

  function renderAll() {
    renderKPIs();
    renderNgoApplications();
    renderGrowthCharts();
    renderTransactions();
    renderActivityAndAudit();
    renderNotifications();
  }

  // NGO Review Modal
  function resetNgoReviewConfirm() {
    pendingDecision = null;
    setHidden('mnr-confirm-box', true);
    setHidden('mnr-action-row', false);
    setHidden('mnr-error', true);
    setText('mnr-error', '');
  }

  var ngoTable = getEl('ngo-verif-tbody');

  if (ngoTable) {
    ngoTable.addEventListener('click', function (e) {
      var btn = closestFromTarget(e.target, '[data-review-ngo]');
      if (!btn) return;

      var app = ngoApplications.find(function (application) {
        return application.id === btn.getAttribute('data-review-ngo');
      });

      if (!app) return;

      selectedNgoAppId = app.id;
      resetNgoReviewConfirm();

      setHTML(
        'mnr-body',
        '<div class="flex items-center justify-between gap-2"><span class="font-mono text-label-sm text-light-primary">Application '
        + escapeHTML(app.id) + '</span>' + statusBadge(app.status) + '</div>'
        + '<p class="font-headline text-headline-sm text-light-on-surface">' + escapeHTML(app.name) + '</p>'
        + '<div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-label-sm text-light-on-surface-variant bg-light-surface-container-low rounded-lg p-3 border border-light-outline-variant">'
        + '<p><strong class="text-light-on-surface">Sector:</strong> ' + escapeHTML(app.sector) + '</p>'
        + '<p><strong class="text-light-on-surface">Reg. No:</strong> ' + escapeHTML(app.regNumber) + '</p>'
        + '<p><strong class="text-light-on-surface">Applied:</strong> ' + escapeHTML(app.regDate) + '</p>'
        + '<p><strong class="text-light-on-surface">Location:</strong> ' + escapeHTML(app.location) + '</p>'
        + '<p class="sm:col-span-2"><strong class="text-light-on-surface">Contact:</strong> ' + escapeHTML(app.contactEmail) + '</p>'
        + '</div>'
        + '<p><strong>Submitted Documents:</strong> ' + escapeHTML(app.docs) + '</p>'
      );

      setText(
        'mnr-doc-frame',
        'Illustrative Document Bundle for ' + app.name + ' (' + app.id + '): ' + app.docs
        + ' — Checksums and statutory PDFs are simulated in this prototype.'
      );

      var notes = getEl('mnr-notes');
      if (notes) notes.value = '';

      openModal('modal-ngo-review');
    });
  }

  function applyVerificationDecision(newStatus, label) {
    var app = ngoApplications.find(function (application) {
      return application.id === selectedNgoAppId;
    });

    if (!app) return;

    var notes = getValue('mnr-notes', '').trim();

    app.status = newStatus;

    var noteSuffix = notes ? ' · Note: "' + notes + '"' : '';

    activities.unshift({
      type: 'NGO',
      title: label + ': ' + app.name + ' (' + app.id + ', Prototype)',
      time: 'Just now'
    });

    auditTrail.unshift({
      category: 'Verification',
      actor: 'Vikramaditya Sen',
      action: label + ' — ' + app.name + ' (' + app.id + ')' + noteSuffix + ' (Prototype)',
      time: 'Just now'
    });

    closeModal('modal-ngo-review');
    renderAll();

    showToast(
      'Prototype verification updated: ' + app.name + ' marked as ' + newStatus + '.'
    );
  }

  function requestDecisionConfirm(newStatus, label) {
    var app = ngoApplications.find(function (application) {
      return application.id === selectedNgoAppId;
    });

    if (!app) return;

    var notes = getValue('mnr-notes', '').trim();
    var errorEl = getEl('mnr-error');

    if (newStatus === 'Rejected' && !notes) {
      if (errorEl) {
        errorEl.textContent = 'Please enter a rejection reason in Reviewer Notes before rejecting this application.';
        errorEl.hidden = false;
      }

      var notesEl = getEl('mnr-notes');
      if (notesEl) notesEl.focus();
      return;
    }

    if (newStatus === 'Info Requested' && notes.length < 5) {
      if (errorEl) {
        errorEl.textContent = 'Please enter meaningful Reviewer Notes explaining the additional information required.';
        errorEl.hidden = false;
      }

      var reviewerNotes = getEl('mnr-notes');
      if (reviewerNotes) reviewerNotes.focus();
      return;
    }

    if (errorEl) errorEl.hidden = true;

    pendingDecision = {
      newStatus: newStatus,
      label: label
    };

    setText(
      'mnr-confirm-text',
      'Confirm prototype decision: ' + label + ' (' + app.name + ', ' + app.id + ')?'
    );

    setHidden('mnr-action-row', true);
    setHidden('mnr-confirm-box', false);

    var confirmButton = getEl('mnr-confirm-exec');
    if (confirmButton) confirmButton.focus();
  }

  on('mnr-approve-btn', 'click', function () {
    requestDecisionConfirm('Approved', 'Approve NGO');
  });

  on('mnr-reject-btn', 'click', function () {
    requestDecisionConfirm('Rejected', 'Reject NGO');
  });

  on('mnr-info-btn', 'click', function () {
    requestDecisionConfirm('Info Requested', 'Request Information');
  });

  on('mnr-confirm-cancel', 'click', resetNgoReviewConfirm);

  on('mnr-confirm-exec', 'click', function () {
    if (!pendingDecision) return;

    var decision = pendingDecision;
    resetNgoReviewConfirm();

    applyVerificationDecision(decision.newStatus, decision.label);
  });

  // Quick Actions
  function handleQuickAction(action) {
    currentQuickAction = action;

    if (action === 'verify') {
      var verificationSection = getEl('ngo-verification-section');
      if (verificationSection) {
        verificationSection.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }

    if (action === 'audit') {
      var securitySection = getEl('security-health-section');
      if (securitySection) {
        securitySection.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }

    var meta = {
      report: {
        title: 'Generate Platform Report (Demo)',
        body: 'Select scope: Consolidated FY 2025–26 NGOs, donations, and verification metrics. Prototype action only — no live export file is generated.'
      },
      announcement: {
        title: 'Manage Platform Announcements (Demo)',
        body: 'Draft a platform-wide notice for NGO Administrators and Volunteers. Prototype action only.'
      },
      users: {
        title: 'User Access & Role Governance (Demo)',
        body: '27,910 illustrative accounts across Donors, Volunteers, NGO Members, and NGO Admins.'
      },
      flagged: {
        title: 'Review Flagged Content (Demo)',
        body: '1 flagged transaction note (TXN-98418) and 0 flagged NGO profiles currently in the demo queue.'
      }
    }[action];

    if (!meta) return;

    setText('mqa-title', meta.title);
    setHTML('mqa-body', '<p class="text-light-on-surface-variant">' + escapeHTML(meta.body) + '</p>');

    openModal('modal-quick-action');
  }

  document.querySelectorAll('[data-quick-action]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      setHidden('quick-actions-dropdown', true);
      handleQuickAction(btn.getAttribute('data-quick-action'));
    });
  });

  on('mqa-confirm-btn', 'click', function () {
    closeModal('modal-quick-action');
    showToast('Prototype admin action completed (' + (currentQuickAction || 'demo') + ').');
  });

  // Filters and Search
  ['global-search-input', 'mobile-search-input'].forEach(function (id) {
    on(id, 'input', function () {
      renderNgoApplications();
      renderTransactions();
      renderActivityAndAudit();
    });
  });

  on('ngo-verif-filter', 'change', renderNgoApplications);
  on('txn-status-filter', 'change', renderTransactions);

  on('txn-reset-filter-btn', 'click', function () {
    var filter = getEl('txn-status-filter');
    var desktopSearch = getEl('global-search-input');
    var mobileSearch = getEl('mobile-search-input');

    if (filter) filter.value = 'ALL';
    if (desktopSearch) desktopSearch.value = '';
    if (mobileSearch) mobileSearch.value = '';

    renderNgoApplications();
    renderTransactions();
    renderActivityAndAudit();
  });

  on('activity-type-filter', 'change', renderActivityAndAudit);
  on('audit-category-filter', 'change', renderActivityAndAudit);

  // Revoke Demo Sessions
  on('active-sessions-list', 'click', function (e) {
    var btn = closestFromTarget(e.target, '[data-revoke-session]');
    if (!btn) return;

    var sessionId = btn.getAttribute('data-revoke-session');

    activeSessions = activeSessions.filter(function (session) {
      return session.id !== sessionId;
    });

    auditTrail.unshift({
      category: 'Security',
      actor: 'Vikramaditya Sen',
      action: 'Revoked demo session ' + sessionId + ' (Prototype)',
      time: 'Just now'
    });

    renderActivityAndAudit();
    showToast('Demo session ' + sessionId + ' revoked (Prototype).');
  });

  // Growth Timeframe Buttons
  document.querySelectorAll('.tf-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var timeframe = btn.getAttribute('data-tf');

      if (!Object.prototype.hasOwnProperty.call(GROWTH_SERIES, timeframe)) {
        return;
      }

      selectedTimeframe = timeframe;

      document.querySelectorAll('.tf-btn').forEach(function (button) {
        var active = button === btn;

        button.setAttribute('aria-pressed', String(active));

        button.className = active
          ? 'tf-btn px-3.5 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm'
          : 'tf-btn px-3.5 py-1.5 rounded-full text-light-on-surface-variant font-label text-label-sm hover:text-light-primary';
      });

      renderGrowthCharts();
    });
  });

  // Sidebar Controls
  var sidebar = getEl('super-sidebar');
  var backdrop = getEl('sidebar-backdrop');

  on('open-sidebar-btn', 'click', function () {
    if (!sidebar || !backdrop) return;

    sidebar.classList.remove('-translate-x-full');
    backdrop.hidden = false;
  });

  on('close-sidebar-btn', 'click', function () {
    if (!sidebar || !backdrop) return;

    sidebar.classList.add('-translate-x-full');
    backdrop.hidden = true;
  });

  if (backdrop) {
    backdrop.addEventListener('click', function () {
      if (!sidebar) return;

      sidebar.classList.add('-translate-x-full');
      backdrop.hidden = true;
    });
  }

  on('collapse-sidebar-btn', 'click', function () {
    if (!sidebar) return;

    var hidden = sidebar.classList.toggle('lg:hidden');

    var button = getEl('collapse-sidebar-btn');
    if (button) {
      button.setAttribute('aria-expanded', String(!hidden));
    }
  });

  // Sidebar Navigation
  document.querySelectorAll('.sa-nav-link').forEach(function (link) {
    link.addEventListener('click', function (e) {
      document.querySelectorAll('.sa-nav-link').forEach(function (item) {
        item.className = 'sa-nav-link flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-primary font-label text-label-md transition-colors';
        item.removeAttribute('aria-current');
      });

      link.className = 'sa-nav-link flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-light-primary-container text-light-on-primary-container font-label text-label-md';
      link.setAttribute('aria-current', 'page');

      if (window.innerWidth < 1024 && sidebar && backdrop) {
        sidebar.classList.add('-translate-x-full');
        backdrop.hidden = true;
      }

      var placeholderModule = link.getAttribute('data-module-placeholder');

      if (placeholderModule) {
        e.preventDefault();

        currentQuickAction = placeholderModule;

        setText(
          'mqa-title',
          placeholderModule + ' (Prototype Placeholder)'
        );

        setHTML(
          'mqa-body',
          '<div class="space-y-2">'
          + '<span class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-light-tertiary-container text-light-on-tertiary-container font-label text-label-sm">Dedicated Module Placeholder</span>'
          + '<p class="text-light-on-surface-variant">The full <strong>' + escapeHTML(placeholderModule) + '</strong> management workspace is represented as a prototype destination from this Super Admin Overview. Key summary metrics remain visible on the main dashboard.</p>'
          + '</div>'
        );

        openModal('modal-quick-action');
      }
    });
  });

  // Header Dropdowns
  var qaBtn = getEl('quick-actions-btn');
  var qaDrop = getEl('quick-actions-dropdown');
  var notifBtn = getEl('notif-toggle-btn');
  var notifDrop = getEl('notif-dropdown');
  var acctBtn = getEl('account-menu-btn');
  var acctDrop = getEl('account-dropdown');

  if (qaBtn && qaDrop) {
    qaBtn.addEventListener('click', function (e) {
      e.stopPropagation();

      if (notifDrop) notifDrop.hidden = true;
      if (acctDrop) acctDrop.hidden = true;

      qaDrop.hidden = !qaDrop.hidden;
      qaBtn.setAttribute('aria-expanded', String(!qaDrop.hidden));
    });
  }

  if (notifBtn && notifDrop) {
    notifBtn.addEventListener('click', function (e) {
      e.stopPropagation();

      if (qaDrop) qaDrop.hidden = true;
      if (acctDrop) acctDrop.hidden = true;

      notifDrop.hidden = !notifDrop.hidden;
      notifBtn.setAttribute('aria-expanded', String(!notifDrop.hidden));
    });
  }

  if (acctBtn && acctDrop) {
    acctBtn.addEventListener('click', function (e) {
      e.stopPropagation();

      if (qaDrop) qaDrop.hidden = true;
      if (notifDrop) notifDrop.hidden = true;

      acctDrop.hidden = !acctDrop.hidden;
      acctBtn.setAttribute('aria-expanded', String(!acctDrop.hidden));
    });
  }

  document.addEventListener('click', function (e) {
    if (qaDrop && qaBtn && !qaDrop.contains(e.target) && !qaBtn.contains(e.target)) {
      qaDrop.hidden = true;
      qaBtn.setAttribute('aria-expanded', 'false');
    }

    if (notifDrop && notifBtn && !notifDrop.contains(e.target) && !notifBtn.contains(e.target)) {
      notifDrop.hidden = true;
      notifBtn.setAttribute('aria-expanded', 'false');
    }

    if (acctDrop && acctBtn && !acctDrop.contains(e.target) && !acctBtn.contains(e.target)) {
      acctDrop.hidden = true;
      acctBtn.setAttribute('aria-expanded', 'false');
    }
  });

  // Mark Notifications as Read
  on('mark-notifs-read-btn', 'click', function () {
    notifications.forEach(function (notification) {
      notification.read = true;
    });

    renderNotifications();
    showToast('All platform notifications marked as read.');
  });

  // Initial Dashboard Render
  renderAll();

})();
