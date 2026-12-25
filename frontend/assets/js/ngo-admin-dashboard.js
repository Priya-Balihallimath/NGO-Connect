
(function () {
  'use strict';

  // Helper: safely attach event listeners
  function on(element, event, handler) {
    if (element) {
      element.addEventListener(event, handler);
    }
  }

  function get(id) {
    return document.getElementById(id);
  }

  // Sidebar
  var sidebar = get('admin-sidebar');
  var backdrop = get('sidebar-backdrop');
  var openBtn = get('open-sidebar-btn');
  var closeBtn = get('close-sidebar-btn');
  var collapseBtn = get('collapse-sidebar-btn');

  function openSidebar() {
    if (!sidebar || !backdrop) return;
    sidebar.classList.remove('-translate-x-full');
    backdrop.removeAttribute('hidden');
  }

  function closeSidebar() {
    if (!sidebar || !backdrop) return;
    sidebar.classList.add('-translate-x-full');
    backdrop.setAttribute('hidden', '');
  }

  on(openBtn, 'click', openSidebar);
  on(closeBtn, 'click', closeSidebar);
  on(backdrop, 'click', closeSidebar);

  on(collapseBtn, 'click', function () {
    if (sidebar) {
      sidebar.classList.toggle('lg:hidden');
    }
  });

  // Dropdowns
  var notifBtn = get('notif-menu-btn');
  var notifDrop = get('notif-dropdown');
  var accountBtn = get('account-menu-btn');
  var accountDrop = get('account-dropdown');

  function closeNotificationDropdown() {
    if (notifDrop) notifDrop.setAttribute('hidden', '');
    if (notifBtn) notifBtn.setAttribute('aria-expanded', 'false');
  }

  function closeAccountDropdown() {
    if (accountDrop) accountDrop.setAttribute('hidden', '');
    if (accountBtn) accountBtn.setAttribute('aria-expanded', 'false');
  }

  on(notifBtn, 'click', function (e) {
    e.stopPropagation();
    if (!notifDrop) return;

    var show = notifDrop.hasAttribute('hidden');
    notifDrop.toggleAttribute('hidden', !show);

    notifBtn.setAttribute('aria-expanded', show ? 'true' : 'false');
    closeAccountDropdown();
  });

  on(accountBtn, 'click', function (e) {
    e.stopPropagation();
    if (!accountDrop) return;

    var show = accountDrop.hasAttribute('hidden');
    accountDrop.toggleAttribute('hidden', !show);

    accountBtn.setAttribute('aria-expanded', show ? 'true' : 'false');
    closeNotificationDropdown();
  });

  document.addEventListener('click', function (e) {
    if (
      notifDrop &&
      notifBtn &&
      !notifDrop.contains(e.target) &&
      !notifBtn.contains(e.target)
    ) {
      closeNotificationDropdown();
    }

    if (
      accountDrop &&
      accountBtn &&
      !accountDrop.contains(e.target) &&
      !accountBtn.contains(e.target)
    ) {
      closeAccountDropdown();
    }
  });

  // Toast notifications
  var toast = get('proto-toast');
  var toastMsg = get('proto-toast-msg');
  var toastTimer = null;

  function showToast(msg) {
    if (!toast || !toastMsg) return;

    toastMsg.textContent = msg;
    toast.removeAttribute('hidden');

    if (toastTimer) {
      clearTimeout(toastTimer);
    }

    toastTimer = setTimeout(function () {
      toast.setAttribute('hidden', '');
    }, 4200);
  }

  on(get('close-proto-toast'), 'click', function () {
    if (toast) toast.setAttribute('hidden', '');
    if (toastTimer) clearTimeout(toastTimer);
  });

  // Prototype action buttons
  document.querySelectorAll('[data-proto-action]').forEach(function (el) {
    on(el, 'click', function () {
      showToast(
        el.getAttribute('data-proto-action') +
        ' is a simulated prototype preview.'
      );
    });
  });

  document.querySelectorAll('[data-proto-notice]').forEach(function (el) {
    on(el, 'click', function () {
      showToast(
        'Navigated to ' +
        el.getAttribute('data-proto-notice') +
        ' (prototype preview).'
      );
    });
  });

  // Organisation selector
  on(get('org-selector'), 'change', function (e) {
    var orgName = e.target.value;
    var welcomeName = get('welcome-org-name');
    var dropdownName = get('dropdown-org-name');

    if (welcomeName) welcomeName.textContent = orgName;
    if (dropdownName) dropdownName.textContent = orgName;

    showToast('Switched active sample organisation to ' + orgName + '.');
  });

  // Search filtering across projects and recent activity
  on(get('admin-search'), 'input', function (e) {
    var q = e.target.value.trim().toLowerCase();

    document.querySelectorAll('.project-card, .activity-row').forEach(function (item) {
      var searchText = item.getAttribute('data-search') || '';
      var text = (searchText + ' ' + item.textContent).toLowerCase();

      item.toggleAttribute('hidden', q !== '' && text.indexOf(q) === -1);
    });
  });

  // Financial chart data
  var rangeData = {
    '30d': {
      subtitle: 'Donations Received vs Actual Expenses (Last 30 Days · Sample INR)',
      received: '₹2,85,000',
      allocated: '₹2,40,000',
      expenses: '₹1,72,500',
      remaining: '₹67,500',
      labels: ['Wk 1', 'Wk 2', 'Wk 3', 'Wk 4'],
      donations: [135, 110, 82, 54],
      expensesY: [152, 138, 120, 102]
    },

    '90d': {
      subtitle: 'Donations Received vs Actual Expenses (Last 90 Days · Sample INR)',
      received: '₹7,90,000',
      allocated: '₹6,80,000',
      expenses: '₹4,95,000',
      remaining: '₹1,85,000',
      labels: ['Oct', 'Nov', 'Dec'],
      donations: [125, 92, 52],
      expensesY: [148, 122, 95]
    },

    'year': {
      subtitle: 'Donations Received vs Actual Expenses (2026 · Sample INR)',
      received: '₹18,45,000',
      allocated: '₹15,80,000',
      expenses: '₹11,20,500',
      remaining: '₹4,59,500',
      labels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      donations: [140, 118, 102, 84, 62, 36],
      expensesY: [155, 142, 128, 115, 98, 78]
    }
  };

  function renderFinanceChart(rangeKey) {
    var d = rangeData[rangeKey] || rangeData.year;

    var subtitle = get('chart-subtitle');
    var received = get('fin-received');
    var allocated = get('fin-allocated');
    var expenses = get('fin-expenses');
    var remaining = get('fin-remaining');

    if (subtitle) subtitle.textContent = d.subtitle;
    if (received) received.textContent = d.received;
    if (allocated) allocated.textContent = d.allocated;
    if (expenses) expenses.textContent = d.expenses;
    if (remaining) remaining.textContent = d.remaining;

    var startX = 68;
    var endX = 600;
    var count = d.labels.length;
    var stepX = count > 1 ? (endX - startX) / (count - 1) : 0;

    var donPts = [];
    var expPts = [];

    var pointsGroup = get('chart-points');
    var labelsGroup = get('chart-x-labels');

    if (pointsGroup) pointsGroup.innerHTML = '';
    if (labelsGroup) labelsGroup.innerHTML = '';

    d.labels.forEach(function (lbl, idx) {
      var x = Math.round(startX + idx * stepX);
      var yDon = d.donations[idx];
      var yExp = d.expensesY[idx];

      donPts.push(x + ',' + yDon);
      expPts.push(x + ',' + yExp);

      if (pointsGroup) {
        var donationCircle = document.createElementNS(
          'http://www.w3.org/2000/svg',
          'circle'
        );

        donationCircle.setAttribute('cx', x);
        donationCircle.setAttribute('cy', yDon);
        donationCircle.setAttribute('r', '4');
        donationCircle.setAttribute('fill', '#1B4332');

        pointsGroup.appendChild(donationCircle);

        var expenseCircle = document.createElementNS(
          'http://www.w3.org/2000/svg',
          'circle'
        );

        expenseCircle.setAttribute('cx', x);
        expenseCircle.setAttribute('cy', yExp);
        expenseCircle.setAttribute('r', '4');
        expenseCircle.setAttribute('fill', '#D6A337');

        pointsGroup.appendChild(expenseCircle);
      }

      if (labelsGroup) {
        var txt = document.createElementNS(
          'http://www.w3.org/2000/svg',
          'text'
        );

        txt.setAttribute('x', x);
        txt.setAttribute('y', '194');
        txt.setAttribute('text-anchor', 'middle');
        txt.setAttribute(
          'class',
          'fill-light-on-surface-variant font-mono text-[11px]'
        );

        txt.textContent = lbl;
        labelsGroup.appendChild(txt);
      }
    });

    var donPath = 'M ' + donPts.join(' L ');
    var expPath = 'M ' + expPts.join(' L ');
    var areaPath = donPath + ' L ' + endX + ',170 L ' + startX + ',170 Z';

    var donationsLine = get('chart-donations-line');
    var donationsArea = get('chart-donations-area');
    var expensesLine = get('chart-expenses-line');

    if (donationsLine) donationsLine.setAttribute('d', donPath);
    if (donationsArea) donationsArea.setAttribute('d', areaPath);
    if (expensesLine) expensesLine.setAttribute('d', expPath);
  }

  // Financial chart date-range buttons
  document.querySelectorAll('.fin-range-btn').forEach(function (btn) {
    on(btn, 'click', function () {
      document.querySelectorAll('.fin-range-btn').forEach(function (b) {
        b.className =
          'fin-range-btn px-3 py-1 rounded-full font-label text-label-sm text-light-on-surface-variant hover:text-light-primary transition-colors';

        b.setAttribute('aria-pressed', 'false');
      });

      btn.className =
        'fin-range-btn px-3 py-1 rounded-full font-label text-label-sm bg-light-primary text-light-on-primary transition-colors';

      btn.setAttribute('aria-pressed', 'true');

      renderFinanceChart(btn.getAttribute('data-range'));
    });
  });

  // Initial chart
  renderFinanceChart('year');

  // Information modal
  var infoModal = get('info-modal');
  var infoTitle = get('info-modal-title');
  var infoBadge = get('info-modal-badge');
  var infoBody = get('info-modal-body');
  var infoClose = get('info-modal-close');
  var infoDone = get('info-modal-done');

  var lastFocus = null;

  function getModalFocusable() {
    if (!infoModal) return [];

    return Array.prototype.slice.call(
      infoModal.querySelectorAll(
        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    );
  }

  function openInfoModal(badge, title, bodyFragment) {
    if (!infoModal || !infoBadge || !infoTitle || !infoBody) return;

    lastFocus = document.activeElement;

    infoBadge.textContent = badge;
    infoTitle.textContent = title;

    infoBody.textContent = '';
    infoBody.appendChild(bodyFragment);

    infoModal.removeAttribute('hidden');

    if (infoDone) infoDone.focus();
  }

  function closeInfoModal() {
    if (!infoModal) return;

    infoModal.setAttribute('hidden', '');

    if (
      lastFocus &&
      document.contains(lastFocus) &&
      typeof lastFocus.focus === 'function'
    ) {
      lastFocus.focus();
    }

    lastFocus = null;
  }

  // Verification details modal
  function openVerificationDetails() {
    var frag = document.createDocumentFragment();

    var intro = document.createElement('p');

    intro.appendChild(
      document.createTextNode('This fictional NGO profile is currently marked ')
    );

    var strongStatus = document.createElement('strong');
    strongStatus.textContent = 'Verification Pending';

    intro.appendChild(strongStatus);
    intro.appendChild(document.createTextNode(' in the prototype.'));

    frag.appendChild(intro);

    var box = document.createElement('div');

    box.className =
      'p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-1.5 mt-1';

    [
      ['Registration Certificate:', ' Submitted (Sample)'],
      ['80G / Tax Exemption Record:', ' Under Review'],
      ['Annual Audit Statement:', ' Required before verification']
    ].forEach(function (row) {
      var p = document.createElement('p');

      var lbl = document.createElement('strong');
      lbl.textContent = row[0];

      p.appendChild(lbl);
      p.appendChild(document.createTextNode(row[1]));

      box.appendChild(p);
    });

    frag.appendChild(box);

    var note = document.createElement('p');
    note.className = 'text-label-sm mt-1';
    note.textContent =
      'No real verification or document submission occurs in this prototype.';

    frag.appendChild(note);

    openInfoModal(
      'Verification Pending · Demo Data',
      'Vidya Setu Foundation — Verification Status',
      frag
    );
  }

  on(get('view-verification-btn'), 'click', openVerificationDetails);
  on(get('attention-verify-btn'), 'click', openVerificationDetails);

  on(get('dropdown-verification-btn'), 'click', function () {
    closeAccountDropdown();
    openVerificationDetails();
  });

  // Project quick-view modal
  document.querySelectorAll('.view-project-btn').forEach(function (btn) {
    on(btn, 'click', function () {
      var frag = document.createDocumentFragment();

      var summaryP = document.createElement('p');
      summaryP.textContent =
        btn.getAttribute('data-project-summary') || '';

      frag.appendChild(summaryP);

      var grid = document.createElement('div');

      grid.className =
        'grid grid-cols-3 gap-2 p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant mt-1';

      [
        [
          'Allocated',
          btn.getAttribute('data-project-budget') || '',
          'font-mono text-light-on-surface'
        ],
        [
          'Spent',
          btn.getAttribute('data-project-spent') || '',
          'font-mono text-light-on-surface'
        ],
        [
          'Reached',
          btn.getAttribute('data-project-beneficiaries') || '',
          'font-mono text-light-primary'
        ]
      ].forEach(function (metric) {
        var cell = document.createElement('div');

        var span = document.createElement('span');
        span.className = 'block text-label-sm';
        span.textContent = metric[0];

        var strong = document.createElement('strong');
        strong.className = metric[2];
        strong.textContent = metric[1];

        cell.appendChild(span);
        cell.appendChild(strong);

        grid.appendChild(cell);
      });

      frag.appendChild(grid);

      openInfoModal(
        (btn.getAttribute('data-project-status') || '') + ' · Demo Data',
        btn.getAttribute('data-project-title') || '',
        frag
      );
    });
  });

  // Modal controls
  on(infoClose, 'click', closeInfoModal);
  on(infoDone, 'click', closeInfoModal);

  on(infoModal, 'click', function (e) {
    if (e.target === infoModal) {
      closeInfoModal();
    }
  });

  // Keyboard controls
  document.addEventListener('keydown', function (e) {
    if (infoModal && !infoModal.hasAttribute('hidden')) {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeInfoModal();
        return;
      }

      if (e.key === 'Tab') {
        var focusable = getModalFocusable();

        if (focusable.length === 0) return;

        var first = focusable[0];
        var last = focusable[focusable.length - 1];

        if (e.shiftKey) {
          if (
            document.activeElement === first ||
            !infoModal.contains(document.activeElement)
          ) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (
            document.activeElement === last ||
            !infoModal.contains(document.activeElement)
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
      closeNotificationDropdown();
      closeAccountDropdown();
    }
  });
})();
