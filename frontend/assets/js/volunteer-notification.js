(function () {
  'use strict';

  // Sidebar & Header Interactions
  var sidebar = document.getElementById('dashboard-sidebar');
  var backdrop = document.getElementById('sidebar-backdrop');
  var openBtn = document.getElementById('open-sidebar-btn');
  var closeBtn = document.getElementById('close-sidebar-btn');
  var collapseBtn = document.getElementById('collapse-sidebar-btn');
  var accountBtn = document.getElementById('account-menu-btn');
  var accountDropdown = document.getElementById('account-dropdown');

  function openSidebar() {
    if (sidebar) sidebar.classList.remove('-translate-x-full');
    if (backdrop) backdrop.removeAttribute('hidden');
  }

  function closeSidebar() {
    if (sidebar) sidebar.classList.add('-translate-x-full');
    if (backdrop) backdrop.setAttribute('hidden', '');
  }

  if (openBtn) openBtn.addEventListener('click', openSidebar);
  if (closeBtn) closeBtn.addEventListener('click', closeSidebar);
  if (backdrop) backdrop.addEventListener('click', closeSidebar);

  if (collapseBtn && sidebar) {
    collapseBtn.addEventListener('click', function () {
      sidebar.classList.toggle('lg:hidden');
    });
  }

  if (accountBtn && accountDropdown) {
    accountBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      var isHidden = accountDropdown.hasAttribute('hidden');
      accountDropdown.toggleAttribute('hidden', !isHidden);
      accountBtn.setAttribute('aria-expanded', isHidden ? 'true' : 'false');
    });

    document.addEventListener('click', function (e) {
      if (!accountDropdown.contains(e.target) && !accountBtn.contains(e.target)) {
        accountDropdown.setAttribute('hidden', '');
        accountBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Toast helper
  var toast = document.getElementById('proto-toast');
  var toastMsg = document.getElementById('proto-toast-msg');
  var toastTimer = null;
  var closeToastBtn = document.getElementById('close-proto-toast');

  function showToast(msg) {
    if (!toast || !toastMsg) return;

    toastMsg.textContent = msg;
    toast.removeAttribute('hidden');

    if (toastTimer) clearTimeout(toastTimer);

    toastTimer = setTimeout(function () {
      toast.setAttribute('hidden', '');
      toastTimer = null;
    }, 4500);
  }

  if (closeToastBtn && toast) {
    closeToastBtn.addEventListener('click', function () {
      toast.setAttribute('hidden', '');
      if (toastTimer) {
        clearTimeout(toastTimer);
        toastTimer = null;
      }
    });
  }

  // Sample Notifications Data
  var notifications = [
    {
      id: 'notif-1',
      category: 'Application Updates',
      icon: 'assignment_turned_in',
      title: 'Application Accepted: Weekend Literacy Mentor',
      description: 'Your volunteer application for the Saturday morning reading cohort has been approved by the programme team.',
      ngo: 'Vidya Setu Foundation',
      dateTime: '16 Dec 2026 · 04:15 PM',
      read: false,
      important: true
    },
    {
      id: 'notif-2',
      category: 'Schedule Changes',
      icon: 'event_repeat',
      title: 'Shift Venue Updated: Community Health Camp',
      description: 'The Sunday screening desk has moved from Ward 4 Hall to the Primary Health Annex, Gate 2.',
      ngo: 'Arogya Seva Trust',
      dateTime: '16 Dec 2026 · 01:40 PM',
      read: false,
      important: true
    },
    {
      id: 'notif-3',
      category: 'Messages from NGO Coordinators',
      icon: 'chat_bubble',
      title: 'New Message from Meera Nair',
      description: 'Meera shared the orientation checklist and volunteer badge pickup instructions for this weekend.',
      ngo: 'Vidya Setu Foundation',
      dateTime: '16 Dec 2026 · 10:25 AM',
      read: false,
      important: false
    },
    {
      id: 'notif-4',
      category: 'Volunteer Hours Verification',
      icon: 'verified',
      title: '3.5 Volunteer Hours Verified',
      description: 'Your logged hours for the Community Seed Bank Inventory session have been reviewed and approved.',
      ngo: 'Harit Gram Collective',
      dateTime: '15 Dec 2026 · 06:10 PM',
      read: false,
      important: false
    },
    {
      id: 'notif-5',
      category: 'Certificate Availability',
      icon: 'workspace_premium',
      title: 'Sample Certificate Ready: Digital Literacy Drive',
      description: 'Your illustrative completion certificate for 12 logged hours in the autumn cohort is now available to preview.',
      ngo: 'Vidya Setu Foundation',
      dateTime: '14 Dec 2026 · 03:30 PM',
      read: true,
      important: true
    },
    {
      id: 'notif-6',
      category: 'New Volunteer Opportunities',
      icon: 'explore',
      title: 'New Role Match: Rural Water Quality Survey',
      description: 'Based on your field logistics skills, a 2-day community sampling opportunity is now open for applications.',
      ngo: 'Jal Jeevan Initiative',
      dateTime: '13 Dec 2026 · 11:05 AM',
      read: true,
      important: false
    },
    {
      id: 'notif-7',
      category: 'NGO Announcements',
      icon: 'campaign',
      title: 'Winter Community Craft Fair Dates Announced',
      description: 'Pragati Women\'s Guild is hosting its annual artisan showcase on 27 December with volunteer support slots.',
      ngo: 'Pragati Women\'s Guild',
      dateTime: '12 Dec 2026 · 05:00 PM',
      read: true,
      important: false
    },
    {
      id: 'notif-8',
      category: 'Account and Profile Updates',
      icon: 'manage_accounts',
      title: 'Emergency Contact Details Confirmed',
      description: 'Your sample volunteer profile availability and emergency contact preferences were updated.',
      ngo: '',
      dateTime: '10 Dec 2026 · 09:45 AM',
      read: true,
      important: false
    },
    {
      id: 'notif-9',
      category: 'Application Updates',
      icon: 'hourglass_top',
      title: 'Application Under Review: Youth Career Workshop',
      description: 'The coordinator team is reviewing your mentoring availability for the January cohort.',
      ngo: 'Nirmaan Youth Network',
      dateTime: '09 Dec 2026 · 02:20 PM',
      read: true,
      important: false
    }
  ];

  var categories = [
    'Application Updates',
    'Schedule Changes',
    'New Volunteer Opportunities',
    'Messages from NGO Coordinators',
    'Volunteer Hours Verification',
    'Certificate Availability',
    'NGO Announcements',
    'Account and Profile Updates'
  ];

  var statusFilter = 'all';
  var categoryFilter = 'all';
  var searchQuery = '';
  var pendingAction = null;

  var listEl = document.getElementById('notifications-list');
  var emptyEl = document.getElementById('notifications-empty');
  var categorySummaryEl = document.getElementById('category-summary-list');
  var searchInput = document.getElementById('notif-search');
  var categorySelect = document.getElementById('notif-category-filter');

  // Modal elements
  var confirmModal = document.getElementById('confirm-modal');
  var confirmTitle = document.getElementById('confirm-modal-title');
  var confirmDesc = document.getElementById('confirm-modal-desc');
  var confirmProceed = document.getElementById('confirm-proceed-btn');
  var confirmCancel = document.getElementById('confirm-cancel-btn');
  var confirmClose = document.getElementById('confirm-modal-close');
  var lastFocusedElement = null;

  function getModalFocusable() {
    if (!confirmModal) return [];

    return Array.prototype.slice.call(
      confirmModal.querySelectorAll(
        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    );
  }

  function openConfirmModal(title, desc, proceedLabel, onConfirm) {
    if (!confirmModal || !confirmTitle || !confirmDesc || !confirmProceed) {
      return;
    }

    lastFocusedElement = document.activeElement;
    confirmTitle.textContent = title;
    confirmDesc.textContent = desc;
    confirmProceed.textContent = proceedLabel;
    pendingAction = onConfirm;

    confirmModal.removeAttribute('hidden');
    confirmProceed.focus();
  }

  function closeConfirmModal() {
    if (!confirmModal) return;

    confirmModal.setAttribute('hidden', '');
    pendingAction = null;

    if (
      lastFocusedElement &&
      document.contains(lastFocusedElement) &&
      typeof lastFocusedElement.focus === 'function'
    ) {
      lastFocusedElement.focus();
    } else if (searchInput) {
      searchInput.focus();
    }

    lastFocusedElement = null;
  }

  if (confirmProceed) {
    confirmProceed.addEventListener('click', function () {
      if (typeof pendingAction === 'function') {
        pendingAction();
      }
      closeConfirmModal();
    });
  }

  if (confirmCancel) {
    confirmCancel.addEventListener('click', closeConfirmModal);
  }

  if (confirmClose) {
    confirmClose.addEventListener('click', closeConfirmModal);
  }

  if (confirmModal) {
    confirmModal.addEventListener('click', function (e) {
      if (e.target === confirmModal) {
        closeConfirmModal();
      }
    });
  }

  document.addEventListener('keydown', function (e) {
    if (confirmModal && !confirmModal.hasAttribute('hidden')) {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeConfirmModal();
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
            !confirmModal.contains(document.activeElement)
          ) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (
            document.activeElement === last ||
            !confirmModal.contains(document.activeElement)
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

      if (accountDropdown) {
        accountDropdown.setAttribute('hidden', '');
      }

      if (accountBtn) {
        accountBtn.setAttribute('aria-expanded', 'false');
      }
    }
  });

  // Summary Statistics
  function updateSummaryStats() {
    var total = notifications.length;
    var unread = notifications.filter(function (n) {
      return !n.read;
    }).length;

    var important = notifications.filter(function (n) {
      return n.important;
    }).length;

    var totalEl = document.getElementById('stat-total');
    var unreadEl = document.getElementById('stat-unread');
    var importantEl = document.getElementById('stat-important');
    var sidebarBadge = document.getElementById('sidebar-unread-badge');
    var headerDot = document.getElementById('header-unread-dot');
    var markAllBtn = document.getElementById('mark-all-read-btn');
    var clearReadBtn = document.getElementById('clear-read-btn');

    if (totalEl) totalEl.textContent = String(total);
    if (unreadEl) unreadEl.textContent = String(unread);
    if (importantEl) importantEl.textContent = String(important);

    if (sidebarBadge) {
      sidebarBadge.textContent = String(unread);
      sidebarBadge.toggleAttribute('hidden', unread === 0);
    }

    if (headerDot) {
      headerDot.toggleAttribute('hidden', unread === 0);
    }

    if (markAllBtn) {
      markAllBtn.disabled = unread === 0;
    }

    var readCount = notifications.filter(function (n) {
      return n.read;
    }).length;

    if (clearReadBtn) {
      clearReadBtn.disabled = readCount === 0;
    }
  }

  // Category Summary
  function renderCategorySummary() {
    if (!categorySummaryEl) return;

    categorySummaryEl.innerHTML = '';

    var allItems = [
      {
        label: 'All Categories',
        value: 'all',
        count: notifications.length
      }
    ].concat(
      categories.map(function (cat) {
        return {
          label: cat,
          value: cat,
          count: notifications.filter(function (n) {
            return n.category === cat;
          }).length
        };
      })
    );

    allItems.forEach(function (item) {
      var isActive = categoryFilter === item.value;

      var btn = document.createElement('button');
      btn.type = 'button';
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');

      btn.className =
        'w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-left transition-colors ' +
        (isActive
          ? 'bg-light-primary-container text-light-on-primary-container ring-1 ring-light-primary/30'
          : 'hover:bg-light-surface-container-low text-light-on-surface');

      var labelSpan = document.createElement('span');
      labelSpan.className = isActive
        ? 'font-label text-label-md'
        : 'font-body text-body-sm';
      labelSpan.textContent = item.label;

      var countSpan = document.createElement('span');
      countSpan.className =
        'px-2 py-0.5 rounded-full font-mono text-label-sm tabular-nums ' +
        (isActive
          ? 'bg-light-primary text-light-on-primary'
          : 'bg-light-surface-container text-light-on-surface-variant');

      countSpan.textContent = String(item.count);

      btn.appendChild(labelSpan);
      btn.appendChild(countSpan);

      btn.addEventListener('click', function () {
        categoryFilter =
          item.value !== 'all' && isActive ? 'all' : item.value;

        if (categorySelect) {
          categorySelect.value = categoryFilter;
        }

        renderAll();
      });

      categorySummaryEl.appendChild(btn);
    });
  }

  // Filter Notifications
  function getFilteredNotifications() {
    var q = searchQuery.trim().toLowerCase();

    return notifications.filter(function (n) {
      if (statusFilter === 'unread' && n.read) return false;
      if (statusFilter === 'read' && !n.read) return false;
      if (statusFilter === 'important' && !n.important) return false;

      if (categoryFilter !== 'all' && n.category !== categoryFilter) {
        return false;
      }

      if (q) {
        var hay = (
          n.title +
          ' ' +
          n.description +
          ' ' +
          n.ngo +
          ' ' +
          n.category
        ).toLowerCase();

        if (hay.indexOf(q) === -1) return false;
      }

      return true;
    });
  }

  // Render Notifications
  function renderNotifications() {
    if (!listEl) return;

    var filtered = getFilteredNotifications();
    listEl.innerHTML = '';

    if (filtered.length === 0) {
      listEl.setAttribute('hidden', '');

      if (emptyEl) {
        emptyEl.removeAttribute('hidden');
      }
      return;
    }

    if (emptyEl) {
      emptyEl.setAttribute('hidden', '');
    }

    listEl.removeAttribute('hidden');

    filtered.forEach(function (n) {
      var card = document.createElement('article');
      card.setAttribute('role', 'listitem');

      card.className =
        'rounded-xl border p-gutter-md md:p-gutter-lg transition-colors flex flex-col gap-3 ' +
        (n.read
          ? 'bg-light-surface-container-lowest border-light-outline-variant'
          : 'bg-light-primary-container/20 border-light-primary/30 shadow-sm');

      // Top Row
      var topRow = document.createElement('div');
      topRow.className = 'flex items-start gap-3';

      var iconWrap = document.createElement('div');
      iconWrap.className =
        'w-10 h-10 rounded-full flex items-center justify-center shrink-0 ' +
        (n.read
          ? 'bg-light-surface-container text-light-on-surface-variant'
          : 'bg-light-primary text-light-on-primary');

      var iconEl = document.createElement('span');
      iconEl.className = 'material-symbols-outlined text-title-md';
      iconEl.setAttribute('aria-hidden', 'true');
      iconEl.textContent = n.icon;

      iconWrap.appendChild(iconEl);

      var body = document.createElement('div');
      body.className = 'flex-1 min-w-0 flex flex-col gap-1';

      var titleRow = document.createElement('div');
      titleRow.className =
        'flex flex-wrap items-center justify-between gap-2';

      var titleWrap = document.createElement('div');
      titleWrap.className = 'flex items-center gap-2 min-w-0';

      if (!n.read) {
        var unreadDot = document.createElement('span');
        unreadDot.className = 'w-2 h-2 rounded-full bg-light-primary shrink-0';
        unreadDot.setAttribute('aria-label', 'Unread');
        titleWrap.appendChild(unreadDot);
      }

      var titleEl = document.createElement('h3');
      titleEl.className = 'font-title text-title-md text-light-on-surface';
      titleEl.textContent = n.title;
      titleWrap.appendChild(titleEl);

      var badgeRow = document.createElement('div');
      badgeRow.className = 'flex flex-wrap items-center gap-1.5 shrink-0';

      var statusBadge = document.createElement('span');
      statusBadge.className =
        'px-2 py-0.5 rounded-full font-label text-label-sm ' +
        (n.read
          ? 'bg-light-surface-container text-light-on-surface-variant'
          : 'bg-light-primary-container text-light-on-primary-container');

      statusBadge.textContent = n.read ? 'Read' : 'Unread';
      badgeRow.appendChild(statusBadge);

      if (n.important) {
        var impBadge = document.createElement('span');
        impBadge.className =
          'inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-light-tertiary-container text-light-on-tertiary-container font-label text-label-sm';

        var starIco = document.createElement('span');
        starIco.className = 'material-symbols-outlined text-label-md';
        starIco.setAttribute('aria-hidden', 'true');
        starIco.style.fontVariationSettings = "'FILL' 1";
        starIco.textContent = 'star';

        impBadge.appendChild(starIco);
        impBadge.appendChild(document.createTextNode('Important'));
        badgeRow.appendChild(impBadge);
      }

      titleRow.appendChild(titleWrap);
      titleRow.appendChild(badgeRow);

      var descEl = document.createElement('p');
      descEl.className =
        'font-body text-body-sm text-light-on-surface-variant text-pretty';
      descEl.textContent = n.description;

      var metaRow = document.createElement('div');
      metaRow.className =
        'flex flex-wrap items-center gap-x-3 gap-y-1 pt-1 font-label text-label-sm text-light-on-surface-variant';

      var catTag = document.createElement('span');
      catTag.className = 'text-light-primary';
      catTag.textContent = n.category;
      metaRow.appendChild(catTag);

      if (n.ngo) {
        var ngoSpan = document.createElement('span');
        ngoSpan.textContent = '· ' + n.ngo;
        metaRow.appendChild(ngoSpan);
      }

      var timeSpan = document.createElement('span');
      timeSpan.className = 'tabular-nums';
      timeSpan.textContent = '· ' + n.dateTime;
      metaRow.appendChild(timeSpan);

      body.appendChild(titleRow);
      body.appendChild(descEl);
      body.appendChild(metaRow);

      topRow.appendChild(iconWrap);
      topRow.appendChild(body);
      card.appendChild(topRow);

      // Action Row
      var actionsRow = document.createElement('div');
      actionsRow.className =
        'flex flex-wrap items-center justify-end gap-2 pt-2 border-t border-light-outline-variant';

      if (!n.read) {
        var readBtn = document.createElement('button');
        readBtn.type = 'button';
        readBtn.className =
          'inline-flex items-center gap-1 px-3 py-1 rounded-full border border-light-outline-variant font-label text-label-sm text-light-primary hover:bg-light-secondary-container transition-colors';

        var readIcon = document.createElement('span');
        readIcon.className = 'material-symbols-outlined text-label-md';
        readIcon.setAttribute('aria-hidden', 'true');
        readIcon.textContent = 'done';

        var readText = document.createElement('span');
        readText.textContent = 'Mark as Read';

        readBtn.appendChild(readIcon);
        readBtn.appendChild(readText);

        readBtn.addEventListener('click', function () {
          n.read = true;
          renderAll();
          showToast('Marked "' + n.title + '" as read.');
        });

        actionsRow.appendChild(readBtn);
      }

      var impBtn = document.createElement('button');
      impBtn.type = 'button';
      impBtn.setAttribute('aria-pressed', n.important ? 'true' : 'false');

      impBtn.className =
        'inline-flex items-center gap-1 px-3 py-1 rounded-full border font-label text-label-sm transition-colors ' +
        (n.important
          ? 'bg-light-tertiary-container border-light-tertiary text-light-on-tertiary-container'
          : 'border-light-outline-variant text-light-on-surface-variant hover:bg-light-surface-container');

      var impIcon = document.createElement('span');
      impIcon.className = 'material-symbols-outlined text-label-md';
      impIcon.setAttribute('aria-hidden', 'true');

      if (n.important) {
        impIcon.style.fontVariationSettings = "'FILL' 1";
      }

      impIcon.textContent = 'star';

      var impText = document.createElement('span');
      impText.textContent = n.important
        ? 'Unmark Important'
        : 'Mark Important';

      impBtn.appendChild(impIcon);
      impBtn.appendChild(impText);

      impBtn.addEventListener('click', function () {
        n.important = !n.important;
        renderAll();

        showToast(
          n.important
            ? 'Marked as important.'
            : 'Removed important status.'
        );
      });

      actionsRow.appendChild(impBtn);

      var delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className =
        'inline-flex items-center gap-1 px-3 py-1 rounded-full border border-light-outline-variant font-label text-label-sm text-light-error hover:bg-light-error-container hover:border-light-error transition-colors';

      var delIcon = document.createElement('span');
      delIcon.className = 'material-symbols-outlined text-label-md';
      delIcon.setAttribute('aria-hidden', 'true');
      delIcon.textContent = 'delete';

      var delText = document.createElement('span');
      delText.textContent = 'Delete';

      delBtn.appendChild(delIcon);
      delBtn.appendChild(delText);

      delBtn.addEventListener('click', function () {
        openConfirmModal(
          'Delete Notification?',
          'Remove "' + n.title + '" from your sample notification feed? This only affects the current local preview.',
          'Delete Notification',
          function () {
            notifications = notifications.filter(function (item) {
              return item.id !== n.id;
            });

            renderAll();
            showToast('Notification deleted from preview.');
          }
        );
      });

      actionsRow.appendChild(delBtn);
      card.appendChild(actionsRow);
      listEl.appendChild(card);
    });
  }

  // Render Everything
  function renderAll() {
    updateSummaryStats();
    renderCategorySummary();
    renderNotifications();
  }

  // Status Filter Buttons
  document.querySelectorAll('.notif-status-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var selectedFilter = btn.getAttribute('data-status-filter');

      var validFilters = ['all', 'unread', 'read', 'important'];
      statusFilter = validFilters.indexOf(selectedFilter) !== -1
        ? selectedFilter
        : 'all';

      document.querySelectorAll('.notif-status-btn').forEach(function (b) {
        b.className =
          'notif-status-btn px-3.5 py-1.5 rounded-full font-label text-label-sm bg-light-surface-container-low text-light-on-surface-variant hover:text-light-primary transition-colors';

        b.setAttribute('aria-pressed', 'false');
      });

      btn.className =
        'notif-status-btn px-3.5 py-1.5 rounded-full font-label text-label-sm bg-light-primary text-light-on-primary transition-colors';

      btn.setAttribute('aria-pressed', 'true');
      renderNotifications();
    });
  });

  // Category Filter
  if (categorySelect) {
    categorySelect.addEventListener('change', function () {
      categoryFilter = categorySelect.value || 'all';
      renderAll();
    });
  }

  // Search
  if (searchInput) {
    searchInput.addEventListener('input', function () {
      searchQuery = searchInput.value;
      renderNotifications();
    });
  }

  // Reset Filters
  var resetFiltersBtn = document.getElementById('reset-filters-btn');

  if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener('click', function () {
      statusFilter = 'all';
      categoryFilter = 'all';
      searchQuery = '';

      if (searchInput) searchInput.value = '';
      if (categorySelect) categorySelect.value = 'all';

      document.querySelectorAll('.notif-status-btn').forEach(function (b) {
        var isAll = b.getAttribute('data-status-filter') === 'all';

        b.className =
          'notif-status-btn px-3.5 py-1.5 rounded-full font-label text-label-sm ' +
          (isAll
            ? 'bg-light-primary text-light-on-primary'
            : 'bg-light-surface-container-low text-light-on-surface-variant hover:text-light-primary') +
          ' transition-colors';

        b.setAttribute('aria-pressed', isAll ? 'true' : 'false');
      });

      renderAll();
    });
  }

  // Mark All as Read
  var markAllReadBtn = document.getElementById('mark-all-read-btn');

  if (markAllReadBtn) {
    markAllReadBtn.addEventListener('click', function () {
      var unreadCount = notifications.filter(function (n) {
        return !n.read;
      }).length;

      if (unreadCount === 0) return;

      notifications.forEach(function (n) {
        n.read = true;
      });

      renderAll();
      showToast(
        'Marked all ' + unreadCount + ' unread notifications as read.'
      );
    });
  }

  // Clear Read Notifications
  var clearReadBtn = document.getElementById('clear-read-btn');

  if (clearReadBtn) {
    clearReadBtn.addEventListener('click', function () {
      var readCount = notifications.filter(function (n) {
        return n.read;
      }).length;

      if (readCount === 0) return;

      openConfirmModal(
        'Clear All Read Notifications?',
        'Remove all ' + readCount + ' read notifications from this view? Unread notifications will remain.',
        'Clear Read Notifications',
        function () {
          notifications = notifications.filter(function (n) {
            return !n.read;
          });

          renderAll();
          showToast(
            'Cleared ' + readCount + ' read notifications from preview.'
          );
        }
      );
    });
  }

  // Preference Switches
  document.querySelectorAll('.pref-toggle').forEach(function (sw) {
    sw.addEventListener('click', function () {
      var isChecked = sw.getAttribute('aria-checked') === 'true';
      var nextState = !isChecked;

      sw.setAttribute('aria-checked', nextState ? 'true' : 'false');

      var knob = sw.querySelector('span');

      if (knob) {
        if (nextState) {
          sw.classList.remove('bg-light-outline-variant');
          sw.classList.add('bg-light-primary');

          knob.classList.remove(
            'translate-x-0',
            'bg-light-surface-container-lowest'
          );

          knob.classList.add(
            'translate-x-5',
            'bg-light-on-primary'
          );
        } else {
          sw.classList.remove('bg-light-primary');
          sw.classList.add('bg-light-outline-variant');

          knob.classList.remove(
            'translate-x-5',
            'bg-light-on-primary'
          );

          knob.classList.add(
            'translate-x-0',
            'bg-light-surface-container-lowest'
          );
        }
      }

      var label = (sw.getAttribute('aria-label') || 'Preference')
        .replace('Toggle ', '');

      showToast(
        label +
        ' ' +
        (nextState ? 'enabled' : 'paused') +
        ' (prototype preference only).'
      );
    });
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
      parts[0][0] +
      parts[parts.length - 1][0]
    ).toUpperCase();
  }

  function applyVolunteerIdentity(fullName) {
    var cleanName = String(fullName || '').trim() || 'Volunteer Account';
    var initials = computeInitials(cleanName);

    document
      .querySelectorAll('[data-flask-field="user.full_name"]')
      .forEach(function (el) {
        el.textContent = cleanName;
      });

    document
      .querySelectorAll('[data-flask-field="user.initials"]')
      .forEach(function (el) {
        el.textContent = initials;
      });
  }

  // Read saved volunteer name safely
  var savedName = '';

  try {
    savedName = localStorage.getItem('ngoConnectVolunteerName') || '';
  } catch (e) {
    savedName = '';
  }

  applyVolunteerIdentity(savedName);

  // Initial Render
  renderAll();

})();