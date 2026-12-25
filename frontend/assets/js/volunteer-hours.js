(function () {
  'use strict';

  // Safe DOM helpers
  function getElement(id) {
    return document.getElementById(id);
  }

  function addListener(id, event, handler) {
    var element = getElement(id);
    if (element) element.addEventListener(event, handler);
    return element;
  }

  // Responsive Sidebar
  var sidebar = getElement('dashboard-sidebar');
  var backdrop = getElement('sidebar-backdrop');

  function openSidebar() {
    if (sidebar) sidebar.classList.remove('-translate-x-full');
    if (backdrop) backdrop.removeAttribute('hidden');
  }

  function closeSidebar() {
    if (sidebar) sidebar.classList.add('-translate-x-full');
    if (backdrop) backdrop.setAttribute('hidden', '');
  }

  addListener('open-sidebar-btn', 'click', openSidebar);
  addListener('close-sidebar-btn', 'click', closeSidebar);
  addListener('sidebar-backdrop', 'click', closeSidebar);

  addListener('collapse-sidebar-btn', 'click', function () {
    if (sidebar) sidebar.classList.toggle('lg:hidden');
  });

  // Account Dropdown
  var accountBtn = getElement('account-menu-btn');
  var accountDropdown = getElement('account-dropdown');

  if (accountBtn && accountDropdown) {
    accountBtn.addEventListener('click', function () {
      var isHidden = accountDropdown.hasAttribute('hidden');

      if (isHidden) {
        accountDropdown.removeAttribute('hidden');
        accountBtn.setAttribute('aria-expanded', 'true');
      } else {
        accountDropdown.setAttribute('hidden', '');
        accountBtn.setAttribute('aria-expanded', 'false');
      }
    });

    document.addEventListener('click', function (event) {
      if (
        !accountBtn.contains(event.target) &&
        !accountDropdown.contains(event.target)
      ) {
        accountDropdown.setAttribute('hidden', '');
        accountBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Toast Helper
  var toast = getElement('proto-toast');
  var toastMsg = getElement('proto-toast-msg');

  function showToast(message) {
    if (!toast || !toastMsg) return;
    toastMsg.textContent = message;
    toast.removeAttribute('hidden');
  }

  addListener('close-proto-toast', 'click', function () {
    if (toast) toast.setAttribute('hidden', '');
  });

  // Sample Hours Dataset
  var hoursRecords = [
    {
      id: 'hr-1',
      activity: 'Weekend STEM Mentoring',
      ngo: 'Vidya Setu Foundation',
      category: 'Education',
      date: '06 Dec 2026',
      dateISO: '2026-12-06',
      hours: 3.5,
      status: 'Verified',
      note: 'Verified by Meera Nair (Vidya Setu coordinator) after online session completion.'
    },
    {
      id: 'hr-2',
      activity: 'Digital Literacy Workshop Prep',
      ngo: 'Vidya Setu Foundation',
      category: 'Education',
      date: '13 Dec 2026',
      dateISO: '2026-12-13',
      hours: 4.0,
      status: 'Pending Verification',
      note: 'Submitted on 13 Dec 2026. Awaiting coordinator sign-off.'
    },
    {
      id: 'hr-3',
      activity: 'Preventive Hygiene Camp',
      ngo: 'Arogya Gramin Trust',
      category: 'Healthcare',
      date: '24 Nov 2026',
      dateISO: '2026-11-24',
      hours: 4.0,
      status: 'Verified',
      note: 'Attendance confirmed at Davangere Mobile Clinic.'
    },
    {
      id: 'hr-4',
      activity: 'Community Food Distribution',
      ngo: 'Seva Sadan Community Trust',
      category: 'Community Welfare',
      date: '15 Nov 2026',
      dateISO: '2026-11-15',
      hours: 5.0,
      status: 'Verified',
      note: 'Verified by Rohan Kulkarni for morning meal kit coordination.'
    },
    {
      id: 'hr-5',
      activity: 'Greenbelt Sapling Audit',
      ngo: 'Harit Kranti Collective',
      category: 'Environment',
      date: '02 Nov 2026',
      dateISO: '2026-11-02',
      hours: 2.5,
      status: 'Pending Verification',
      note: 'Awaiting GPS log reconciliation by Harit Kranti team.'
    },
    {
      id: 'hr-6',
      activity: 'Rural Learning Kit Packing',
      ngo: 'Vidya Setu Foundation',
      category: 'Education',
      date: '18 Oct 2026',
      dateISO: '2026-10-18',
      hours: 4.5,
      status: 'Verified',
      note: 'Verified by Vidya Setu warehouse coordinator.'
    },
    {
      id: 'hr-7',
      activity: 'Clean Water Awareness Drive',
      ngo: 'Harit Kranti Collective',
      category: 'Environment',
      date: '28 Sep 2026',
      dateISO: '2026-09-28',
      hours: 5.0,
      status: 'Verified',
      note: 'Verified by Ananya Deshmukh.'
    },
    {
      id: 'hr-8',
      activity: 'Annual Fair Setup Shift',
      ngo: 'Gramin Kaushal Kendra',
      category: 'Community Welfare',
      date: '12 Sep 2026',
      dateISO: '2026-09-12',
      hours: 4.0,
      status: 'Verified',
      note: 'Verified by Gramin Kaushal Kendra lead.'
    },
    {
      id: 'hr-9',
      activity: 'Watershed Survey Briefing',
      ngo: 'Harit Kranti Collective',
      category: 'Environment',
      date: '10 Dec 2026',
      dateISO: '2026-12-10',
      hours: 1.5,
      status: 'Rejected',
      note: 'Session was cancelled due to weather; duplicate entry declined by coordinator.'
    }
  ];

  // Sample Certificates Dataset
  var certificates = [
    {
      id: 'cert-1',
      ref: 'NGOC-DEMO-2026-0142',
      title: 'Digital Education & STEM Mentor',
      ngo: 'Vidya Setu Foundation',
      category: 'Education',
      issueDate: '10 Dec 2026',
      hours: 8.0,
      desc: 'In recognition of dedicated volunteer mentoring and learning kit preparation supporting rural high-school learners.'
    },
    {
      id: 'cert-2',
      ref: 'NGOC-DEMO-2026-0118',
      title: 'Community Health & Hygiene Outreach',
      ngo: 'Arogya Gramin Trust',
      category: 'Healthcare',
      issueDate: '28 Nov 2026',
      hours: 4.0,
      desc: 'For supporting preventive hygiene workshops and patient registration at the Davangere mobile clinic.'
    },
    {
      id: 'cert-3',
      ref: 'NGOC-DEMO-2026-0094',
      title: 'Environmental & Community Stewardship',
      ngo: 'Harit Kranti Collective',
      category: 'Environment',
      issueDate: '05 Oct 2026',
      hours: 5.0,
      desc: 'For active participation in the Clean Water Awareness Drive and community conservation outreach.'
    }
  ];

  // Analytics Datasets
  var analyticsData = {
    monthly: {
      title: 'Monthly Volunteering Hours (Sep – Dec 2026)',
      items: [
        { label: 'September 2026', hours: 9.0, max: 10 },
        { label: 'October 2026', hours: 4.5, max: 10 },
        { label: 'November 2026', hours: 11.5, max: 10 },
        { label: 'December 2026', hours: 7.5, max: 10 }
      ]
    },
    yearly: {
      title: 'Yearly Contribution Overview (2024 – 2026)',
      items: [
        { label: '2024 (Sample)', hours: 14.0, max: 40 },
        { label: '2025 (Sample)', hours: 28.5, max: 40 },
        { label: '2026 (YTD Demo)', hours: 32.5, max: 40 }
      ]
    },
    ngo: {
      title: 'Hours by Partner NGO',
      items: [
        { label: 'Vidya Setu Foundation', hours: 12.0, max: 15 },
        { label: 'Harit Kranti Collective', hours: 7.5, max: 15 },
        { label: 'Seva Sadan Community Trust', hours: 5.0, max: 15 },
        { label: 'Arogya Gramin Trust', hours: 4.0, max: 15 },
        { label: 'Gramin Kaushal Kendra', hours: 4.0, max: 15 }
      ]
    },
    category: {
      title: 'Hours by Activity Category',
      items: [
        { label: 'Education', hours: 12.0, max: 15 },
        { label: 'Community Welfare', hours: 9.0, max: 15 },
        { label: 'Environment', hours: 7.5, max: 15 },
        { label: 'Healthcare', hours: 4.0, max: 15 }
      ]
    }
  };

  var activeAnalytics = 'monthly';
  var activeHoursFilter = 'all';
  var currentPage = 1;
  var pageSize = 5;
  var previewEmptyHours = false;
  var previewEmptyCerts = false;

  // Overview Statistics
  function updateOverview() {
    var verifiedHrs = hoursRecords
      .filter(function (record) {
        return record.status === 'Verified';
      })
      .reduce(function (sum, record) {
        return sum + record.hours;
      }, 0);

    var pendingHrs = hoursRecords
      .filter(function (record) {
        return record.status === 'Pending Verification';
      })
      .reduce(function (sum, record) {
        return sum + record.hours;
      }, 0);

    var decHrs = hoursRecords
      .filter(function (record) {
        return (
          record.dateISO.indexOf('2026-12-') === 0 &&
          record.status !== 'Rejected'
        );
      })
      .reduce(function (sum, record) {
        return sum + record.hours;
      }, 0);

    var completedCount = hoursRecords.filter(function (record) {
      return record.status === 'Verified';
    }).length;

    var certCount = previewEmptyCerts ? 0 : certificates.length;

    function setText(id, value) {
      var element = getElement(id);
      if (element) element.textContent = value;
    }

    setText('header-verified-badge', verifiedHrs.toFixed(1) + ' hrs Verified');
    setText('header-pending-badge', pendingHrs.toFixed(1) + ' hrs Pending');
    setText('stat-verified-hours', verifiedHrs.toFixed(1) + ' hrs');
    setText('stat-month-hours', decHrs.toFixed(1) + ' hrs');
    setText('stat-completed-count', String(completedCount));
    setText('stat-certificates-count', String(certCount));

    var totalVP = verifiedHrs + pendingHrs;
    var vPct = totalVP > 0 ? Math.round((verifiedHrs / totalVP) * 100) : 0;
    var pPct = totalVP > 0 ? 100 - vPct : 0;

    setText('comp-verified-hrs', verifiedHrs.toFixed(1) + ' hrs (' + vPct + '%)');
    setText('comp-pending-hrs', pendingHrs.toFixed(1) + ' hrs (' + pPct + '%)');

    var verifiedBar = getElement('comp-verified-bar');
    var pendingBar = getElement('comp-pending-bar');

    if (verifiedBar) verifiedBar.style.width = vPct + '%';
    if (pendingBar) pendingBar.style.width = pPct + '%';
  }

  // Analytics Rendering
  function renderAnalytics() {
    var data = analyticsData[activeAnalytics] || analyticsData.monthly;
    var title = getElement('analytics-chart-title');
    var container = getElement('analytics-bars');

    if (!container) return;

    if (title) title.textContent = data.title;
    container.innerHTML = '';

    data.items.forEach(function (item) {
      var pct = item.max > 0
        ? Math.min(100, Math.round((item.hours / item.max) * 100))
        : 0;

      var row = document.createElement('div');
      row.className = 'flex flex-col gap-1';

      var top = document.createElement('div');
      top.className = 'flex items-center justify-between text-body-sm';

      var label = document.createElement('span');
      label.className = 'font-label text-light-on-surface';
      label.textContent = item.label;

      var value = document.createElement('span');
      value.className = 'font-mono tabular-nums text-light-primary font-bold';
      value.textContent = item.hours.toFixed(1) + ' hrs';

      top.appendChild(label);
      top.appendChild(value);

      var track = document.createElement('div');
      track.className = 'w-full h-2.5 rounded-full bg-light-surface-container overflow-hidden';

      var fill = document.createElement('div');
      fill.className = 'h-full rounded-full bg-light-primary';
      fill.style.width = pct + '%';

      track.appendChild(fill);
      row.appendChild(top);
      row.appendChild(track);
      container.appendChild(row);
    });
  }

  // Status Styling
  function getStatusClass(status) {
    if (status === 'Verified') {
      return 'bg-light-primary-container text-light-on-primary-container';
    }

    if (status === 'Pending Verification') {
      return 'bg-light-tertiary-container text-light-on-tertiary-container';
    }

    return 'bg-light-error-container text-light-on-error-container';
  }

  // Hours Table
  function renderHoursTable() {
    var searchInput = getElement('hours-search');
    var tbody = getElement('hours-tbody');
    var tableWrap = getElement('hours-table-wrap');
    var pagination = getElement('hours-pagination');
    var emptyBox = getElement('hours-empty');

    if (!tbody || !tableWrap || !pagination || !emptyBox) return;

    var query = searchInput ? searchInput.value.trim().toLowerCase() : '';

    var filtered = previewEmptyHours
      ? []
      : hoursRecords.filter(function (record) {
          var matchQuery =
            !query ||
            record.activity.toLowerCase().indexOf(query) !== -1 ||
            record.ngo.toLowerCase().indexOf(query) !== -1;

          var matchStatus =
            activeHoursFilter === 'all' ||
            record.status === activeHoursFilter;

          return matchQuery && matchStatus;
        });

    tbody.innerHTML = '';

    if (filtered.length === 0) {
      tableWrap.setAttribute('hidden', '');
      pagination.setAttribute('hidden', '');
      emptyBox.removeAttribute('hidden');

      var titleEl = getElement('hours-empty-title');
      var descEl = getElement('hours-empty-desc');

      if (activeHoursFilter === 'Pending Verification' && !previewEmptyHours) {
        if (titleEl) titleEl.textContent = 'No pending verification records';
        if (descEl) {
          descEl.textContent =
            'All of your submitted volunteer hours have already been reviewed by NGO coordinators.';
        }
      } else {
        if (titleEl) titleEl.textContent = 'No recorded volunteer hours';
        if (descEl) {
          descEl.textContent =
            'Completed shifts verified by NGO coordinators will appear here.';
        }
      }

      return;
    }

    emptyBox.setAttribute('hidden', '');
    tableWrap.removeAttribute('hidden');
    pagination.removeAttribute('hidden');

    var totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));

    if (currentPage > totalPages) currentPage = totalPages;
    if (currentPage < 1) currentPage = 1;

    var start = (currentPage - 1) * pageSize;
    var slice = filtered.slice(start, start + pageSize);

    var countLabel = getElement('hours-count-label');
    var prevBtn = getElement('hours-prev-page');
    var nextBtn = getElement('hours-next-page');

    if (countLabel) {
      countLabel.textContent =
        'Showing ' +
        (start + 1) +
        '–' +
        (start + slice.length) +
        ' of ' +
        filtered.length +
        ' sample records';
    }

    if (prevBtn) prevBtn.disabled = currentPage <= 1;
    if (nextBtn) nextBtn.disabled = currentPage >= totalPages;

    slice.forEach(function (record) {
      var tr = document.createElement('tr');
      tr.className = 'hover:bg-light-surface-container-low/60';

      var tdAct = document.createElement('td');
      tdAct.className = 'py-3.5 pr-4 font-bold text-light-on-surface';
      tdAct.textContent = record.activity;

      var tdNgo = document.createElement('td');
      tdNgo.className = 'py-3.5 px-4 text-light-primary';
      tdNgo.textContent = record.ngo;

      var tdDate = document.createElement('td');
      tdDate.className = 'py-3.5 px-4 text-light-on-surface-variant';
      tdDate.textContent = record.date;

      var tdHours = document.createElement('td');
      tdHours.className = 'py-3.5 px-4 font-mono tabular-nums text-light-on-surface';
      tdHours.textContent = record.hours.toFixed(1) + ' hrs';

      var tdStatus = document.createElement('td');
      tdStatus.className = 'py-3.5 px-4';

      var pill = document.createElement('span');
      pill.className =
        'inline-block px-2.5 py-0.5 rounded-full font-label text-label-sm ' +
        getStatusClass(record.status);
      pill.textContent = record.status;

      tdStatus.appendChild(pill);

      var tdAction = document.createElement('td');
      tdAction.className = 'py-3.5 pl-4 text-right';

      var button = document.createElement('button');
      button.type = 'button';
      button.className =
        'px-3 py-1 rounded-full border border-light-outline-variant font-label text-label-sm text-light-primary hover:bg-light-secondary-container';
      button.textContent = 'View Details';

      button.addEventListener('click', function () {
        openHoursDetailModal(record.id);
      });

      tdAction.appendChild(button);

      tr.appendChild(tdAct);
      tr.appendChild(tdNgo);
      tr.appendChild(tdDate);
      tr.appendChild(tdHours);
      tr.appendChild(tdStatus);
      tr.appendChild(tdAction);

      tbody.appendChild(tr);
    });
  }

  // Certificates
  function renderCertificates() {
    var grid = getElement('certs-grid');
    var empty = getElement('certs-empty');

    if (!grid || !empty) return;

    grid.innerHTML = '';

    if (previewEmptyCerts || certificates.length === 0) {
      grid.setAttribute('hidden', '');
      empty.removeAttribute('hidden');
      return;
    }

    empty.setAttribute('hidden', '');
    grid.removeAttribute('hidden');

    certificates.forEach(function (cert) {
      var card = document.createElement('article');
      card.className =
        'rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md';

      var top = document.createElement('div');
      top.className = 'flex flex-col gap-2.5';

      var badgeRow = document.createElement('div');
      badgeRow.className = 'flex items-center justify-between gap-2';

      var categoryBadge = document.createElement('span');
      categoryBadge.className =
        'px-2.5 py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm';
      categoryBadge.textContent = cert.category;

      var demoBadge = document.createElement('span');
      demoBadge.className =
        'px-2 py-0.5 rounded-full bg-light-tertiary-container text-light-on-tertiary-container font-label text-label-sm';
      demoBadge.textContent = 'Demo Data';

      badgeRow.appendChild(categoryBadge);
      badgeRow.appendChild(demoBadge);

      var title = document.createElement('h3');
      title.className = 'font-headline text-headline-sm text-light-on-surface';
      title.textContent = cert.title;

      var ngo = document.createElement('p');
      ngo.className = 'font-body text-body-sm font-bold text-light-primary';
      ngo.textContent = cert.ngo;

      var meta = document.createElement('div');
      meta.className =
        'flex flex-col gap-1 pt-2 border-t border-light-outline-variant text-body-sm text-light-on-surface-variant';

      var issueDate = document.createElement('span');
      issueDate.textContent = 'Issued: ' + cert.issueDate;

      var verifiedHours = document.createElement('span');
      verifiedHours.textContent =
        'Verified Hours: ' + cert.hours.toFixed(1) + ' hrs';

      var reference = document.createElement('span');
      reference.className = 'font-mono text-label-sm';
      reference.textContent = 'ID: ' + cert.ref;

      meta.appendChild(issueDate);
      meta.appendChild(verifiedHours);
      meta.appendChild(reference);

      top.appendChild(badgeRow);
      top.appendChild(title);
      top.appendChild(ngo);
      top.appendChild(meta);

      var actions = document.createElement('div');
      actions.className =
        'flex flex-wrap items-center justify-between gap-2 pt-2';

      var viewBtn = document.createElement('button');
      viewBtn.type = 'button';
      viewBtn.className =
        'px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:opacity-95';
      viewBtn.textContent = 'View Certificate';

      viewBtn.addEventListener('click', function () {
        openCertModal(cert.id);
      });

      var downloadBtn = document.createElement('button');
      downloadBtn.type = 'button';
      downloadBtn.className =
        'px-4 py-2 rounded-full border border-light-outline-variant bg-light-surface-container-low font-label text-label-md text-light-on-surface hover:bg-light-secondary-container';
      downloadBtn.textContent = 'Download PDF';

      downloadBtn.addEventListener('click', function () {
        showToast(
          'Demo Notice: PDF generation for "' +
            cert.title +
            '" (' +
            cert.ref +
            ') will be handled by the Flask backend.'
        );
      });

      actions.appendChild(viewBtn);
      actions.appendChild(downloadBtn);

      card.appendChild(top);
      card.appendChild(actions);
      grid.appendChild(card);
    });
  }

  // Hours Details Modal
  var lastModalTrigger = null;
  var activeHoursRec = null;
  var hdm = getElement('hours-detail-modal');

  function openHoursDetailModal(id) {
    var record = hoursRecords.find(function (item) {
      return item.id === id;
    });

    if (!record || !hdm) return;

    lastModalTrigger = document.activeElement;
    activeHoursRec = record;

    var fields = {
      'hdm-ngo': record.ngo,
      'hdm-title': record.activity,
      'hdm-date': record.date,
      'hdm-hours': record.hours.toFixed(1) + ' hrs',
      'hdm-category': record.category,
      'hdm-note': record.note
    };

    Object.keys(fields).forEach(function (id) {
      var element = getElement(id);
      if (element) element.textContent = fields[id];
    });

    var status = getElement('hdm-status');

    if (status) {
      status.className =
        'inline-block px-2.5 py-0.5 rounded-full font-label text-label-sm mt-0.5 ' +
        getStatusClass(record.status);
      status.textContent = record.status;
    }

    hdm.removeAttribute('hidden');

    var closeButton = getElement('close-hdm-btn');
    if (closeButton) closeButton.focus();
  }

  function closeHoursDetailModal() {
    if (hdm) hdm.setAttribute('hidden', '');

    if (lastModalTrigger && typeof lastModalTrigger.focus === 'function') {
      lastModalTrigger.focus();
      lastModalTrigger = null;
    }
  }

  addListener('close-hdm-btn', 'click', closeHoursDetailModal);
  addListener('hdm-close-btn', 'click', closeHoursDetailModal);

  addListener('hdm-concern-btn', 'click', function () {
    var activity = activeHoursRec
      ? activeHoursRec.activity
      : 'record';

    closeHoursDetailModal();

    showToast(
      'Simulated action: Review request for "' +
        activity +
        '" will be routed to the NGO coordinator.'
    );
  });

  // Certificate Modal
  var certModal = getElement('cert-modal');
  var activeCert = null;

  function openCertModal(id) {
    var cert = certificates.find(function (item) {
      return item.id === id;
    });

    if (!cert || !certModal) return;

    lastModalTrigger = document.activeElement;
    activeCert = cert;

    var fields = {
      'cm-title': cert.title,
      'cm-desc': cert.desc,
      'cm-ngo': cert.ngo,
      'cm-hours': cert.hours.toFixed(1) + ' hrs',
      'cm-date': cert.issueDate,
      'cm-ref': 'Ref: ' + cert.ref
    };

    Object.keys(fields).forEach(function (id) {
      var element = getElement(id);
      if (element) element.textContent = fields[id];
    });

    certModal.removeAttribute('hidden');

    var closeButton = getElement('close-cert-modal');
    if (closeButton) closeButton.focus();
  }

  function closeCertModal() {
    if (certModal) certModal.setAttribute('hidden', '');

    if (lastModalTrigger && typeof lastModalTrigger.focus === 'function') {
      lastModalTrigger.focus();
      lastModalTrigger = null;
    }
  }

  addListener('close-cert-modal', 'click', closeCertModal);
  addListener('cm-close-btn', 'click', closeCertModal);

  addListener('cm-download-btn', 'click', function () {
    if (!activeCert) return;

    showToast(
      'Demo Notice: PDF generation for "' +
        activeCert.title +
        '" (' +
        activeCert.ref +
        ') will be handled by the Flask backend.'
    );
  });

  // Escape Key Modal Handling
  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape') return;

    if (hdm && !hdm.hasAttribute('hidden')) {
      closeHoursDetailModal();
    } else if (certModal && !certModal.hasAttribute('hidden')) {
      closeCertModal();
    } else {
      closeSidebar();
    }
  });

  // Analytics Tabs
  document.querySelectorAll('.analytics-tab-btn').forEach(function (button) {
    button.addEventListener('click', function () {
      var selectedTab = button.getAttribute('data-analytics-tab');

      if (!analyticsData[selectedTab]) return;

      activeAnalytics = selectedTab;

      document.querySelectorAll('.analytics-tab-btn').forEach(function (tab) {
        tab.className =
          'analytics-tab-btn px-3.5 py-1 rounded-full font-label text-label-sm text-light-on-surface-variant hover:text-light-primary';
        tab.setAttribute('aria-selected', 'false');
      });

      button.className =
        'analytics-tab-btn px-3.5 py-1 rounded-full font-label text-label-sm bg-light-primary text-light-on-primary';

      button.setAttribute('aria-selected', 'true');

      renderAnalytics();
    });
  });

  // Hours Filters
  document.querySelectorAll('.hours-filter-btn').forEach(function (button) {
    button.addEventListener('click', function () {
      previewEmptyHours = false;

      var emptyToggle = getElement('toggle-empty-hours-btn');
      if (emptyToggle) emptyToggle.textContent = 'Preview Empty Hours';

      activeHoursFilter = button.getAttribute('data-hours-filter') || 'all';
      currentPage = 1;

      document.querySelectorAll('.hours-filter-btn').forEach(function (filter) {
        filter.className =
          'hours-filter-btn px-3.5 py-1.5 rounded-full font-label text-label-sm bg-light-surface-container-low text-light-on-surface-variant hover:text-light-primary';
        filter.setAttribute('aria-pressed', 'false');
      });

      button.className =
        'hours-filter-btn px-3.5 py-1.5 rounded-full font-label text-label-sm bg-light-primary text-light-on-primary';

      button.setAttribute('aria-pressed', 'true');

      renderHoursTable();
    });
  });

  // Search
  addListener('hours-search', 'input', function () {
    currentPage = 1;
    renderHoursTable();
  });

  // Pagination
  addListener('hours-prev-page', 'click', function () {
    if (currentPage > 1) {
      currentPage--;
      renderHoursTable();
    }
  });

  addListener('hours-next-page', 'click', function () {
    currentPage++;
    renderHoursTable();
  });

  // Reset Hours
  addListener('hours-reset-btn', 'click', function () {
    previewEmptyHours = false;

    var emptyToggle = getElement('toggle-empty-hours-btn');
    var searchInput = getElement('hours-search');

    if (emptyToggle) emptyToggle.textContent = 'Preview Empty Hours';
    if (searchInput) searchInput.value = '';

    activeHoursFilter = 'all';
    currentPage = 1;

    document.querySelectorAll('.hours-filter-btn').forEach(function (button) {
      var isAll = button.getAttribute('data-hours-filter') === 'all';

      button.className =
        'hours-filter-btn px-3.5 py-1.5 rounded-full font-label text-label-sm ' +
        (isAll
          ? 'bg-light-primary text-light-on-primary'
          : 'bg-light-surface-container-low text-light-on-surface-variant hover:text-light-primary');

      button.setAttribute('aria-pressed', isAll ? 'true' : 'false');
    });

    renderHoursTable();
  });

  // Empty Hours Preview
  addListener('toggle-empty-hours-btn', 'click', function () {
    previewEmptyHours = !previewEmptyHours;

    this.textContent = previewEmptyHours
      ? 'Show Sample Hours'
      : 'Preview Empty Hours';

    renderHoursTable();
  });

  // Empty Certificates Preview
  addListener('toggle-empty-certs-btn', 'click', function () {
    previewEmptyCerts = !previewEmptyCerts;

    this.textContent = previewEmptyCerts
      ? 'Show Sample Certificates'
      : 'Preview Empty Certificates';

    updateOverview();
    renderCertificates();
  });

  // Raise Concern
  addListener('raise-concern-btn', 'click', function () {
    showToast(
      'Simulated action: Select any activity in the table to raise a verification concern with its NGO coordinator.'
    );
  });

  // Dynamic Volunteer Identity
  function computeInitials(fullName) {
    var parts = String(fullName || '')
      .trim()
      .split(/\s+/)
      .filter(Boolean);

    if (parts.length === 0) return 'VA';

    if (parts.length === 1) {
      return parts[0].slice(0, 2).toUpperCase();
    }

    return (
      parts[0][0] + parts[parts.length - 1][0]
    ).toUpperCase();
  }

  function applyVolunteerIdentity(fullName) {
    var cleanName = String(fullName || '').trim() || 'Volunteer Account';
    var initials = computeInitials(cleanName);

    document
      .querySelectorAll('[data-flask-field="user.full_name"]')
      .forEach(function (element) {
        element.textContent = cleanName;
      });

    document
      .querySelectorAll('[data-flask-field="user.initials"]')
      .forEach(function (element) {
        element.textContent = initials;
      });
  }

  function initDynamicVolunteer() {
    var nameElement = document.querySelector(
      '[data-flask-field="user.full_name"]'
    );

    var serverName = nameElement
      ? nameElement.textContent.trim()
      : '';

    applyVolunteerIdentity(serverName || 'Volunteer Account');
  }

  // Initialize Page
  initDynamicVolunteer();
  updateOverview();
  renderAnalytics();
  renderHoursTable();
  renderCertificates();

})();