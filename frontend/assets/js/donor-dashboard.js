
(function () {
  'use strict';

  // ==========================================
  // MOBILE SIDEBAR DRAWER
  // ==========================================

  var sidebar = document.getElementById('dashboard-sidebar');
  var backdrop = document.getElementById('sidebar-backdrop');
  var openBtn = document.getElementById('open-sidebar-btn');
  var closeBtn = document.getElementById('close-sidebar-btn');

  function openSidebar() {
    if (sidebar) sidebar.classList.remove('-translate-x-full');
    if (backdrop) backdrop.removeAttribute('hidden');
    if (openBtn) openBtn.setAttribute('aria-expanded', 'true');
  }

  function closeSidebar() {
    if (sidebar) sidebar.classList.add('-translate-x-full');
    if (backdrop) backdrop.setAttribute('hidden', '');
    if (openBtn) openBtn.setAttribute('aria-expanded', 'false');
  }

  if (openBtn) openBtn.addEventListener('click', openSidebar);
  if (closeBtn) closeBtn.addEventListener('click', closeSidebar);
  if (backdrop) backdrop.addEventListener('click', closeSidebar);

  // Close the mobile sidebar when a navigation link is selected.
  if (sidebar) {
    var sidebarLinks = sidebar.querySelectorAll('a');

    sidebarLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        closeSidebar();
      });
    });
  }

  // ==========================================
  // DONATION HISTORY SEARCH AND FILTERS
  // ==========================================

  var topSearch = document.getElementById('topbar-search');
  var mobileSearch = document.getElementById('mobile-search');
  var historySearch = document.getElementById('history-search');

  var dateFilter = document.getElementById('history-date-filter');
  var statusFilter = document.getElementById('history-status-filter');

  var rows = Array.prototype.slice.call(
    document.querySelectorAll('.history-row')
  );

  var emptyMsg = document.getElementById('history-empty');
  var countLabel = document.getElementById('history-count-label');
  var toggleAllBtn = document.getElementById('toggle-all-history-btn');

  var showAll = false;

  function getSearchValue() {
    if (historySearch) return historySearch.value.trim().toLowerCase();
    if (topSearch) return topSearch.value.trim().toLowerCase();
    if (mobileSearch) return mobileSearch.value.trim().toLowerCase();

    return '';
  }

  function filterHistory() {
    var keyword = getSearchValue();
    var period = dateFilter ? dateFilter.value : 'all';
    var status = statusFilter ? statusFilter.value : 'all';

    var hasFilter =
      keyword !== '' ||
      period !== 'all' ||
      status !== 'all';

    var visible = 0;

    rows.forEach(function (row) {
      var isExtra = row.classList.contains('extra-history-row');

      var rowText = (
        (row.getAttribute('data-text') || '') +
        ' ' +
        row.textContent
      ).toLowerCase();

      var matchKeyword =
        !keyword || rowText.indexOf(keyword) !== -1;

      var matchDate =
        period === 'all' ||
        row.getAttribute('data-period') === period;

      var matchStatus =
        status === 'all' ||
        row.getAttribute('data-status') === status;

      var allowedByView =
        showAll || hasFilter || !isExtra;

      var shouldShow =
        matchKeyword &&
        matchDate &&
        matchStatus &&
        allowedByView;

      if (shouldShow) {
        row.removeAttribute('hidden');
        visible++;
      } else {
        row.setAttribute('hidden', '');
      }
    });

    if (countLabel) {
      countLabel.textContent =
        'Showing ' + visible + ' of ' + rows.length + ' transactions';
    }

    if (emptyMsg) {
      if (visible === 0) {
        emptyMsg.removeAttribute('hidden');
      } else {
        emptyMsg.setAttribute('hidden', '');
      }
    }

    if (toggleAllBtn) {
      toggleAllBtn.textContent = showAll
        ? 'Show Recent (5)'
        : 'View All (9)';
    }
  }

  // Keep all three search fields synchronized.
  function syncSearch(value) {
    if (topSearch && topSearch.value !== value) {
      topSearch.value = value;
    }

    if (mobileSearch && mobileSearch.value !== value) {
      mobileSearch.value = value;
    }

    if (historySearch && historySearch.value !== value) {
      historySearch.value = value;
    }

    filterHistory();
  }

  if (topSearch) {
    topSearch.addEventListener('input', function () {
      syncSearch(topSearch.value);
    });
  }

  if (mobileSearch) {
    mobileSearch.addEventListener('input', function () {
      syncSearch(mobileSearch.value);
    });
  }

  if (historySearch) {
    historySearch.addEventListener('input', function () {
      syncSearch(historySearch.value);
    });
  }

  if (dateFilter) {
    dateFilter.addEventListener('change', filterHistory);
  }

  if (statusFilter) {
    statusFilter.addEventListener('change', filterHistory);
  }

  if (toggleAllBtn) {
    toggleAllBtn.addEventListener('click', function () {
      showAll = !showAll;
      filterHistory();
    });
  }

  // ==========================================
  // RECURRING DONATION MANAGEMENT
  // DEMO INTERACTION ONLY
  // ==========================================

  var manageBtns = Array.prototype.slice.call(
    document.querySelectorAll('.manage-recurring-btn')
  );

  manageBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var parent = btn.parentElement;
      var statusEl = parent
        ? parent.querySelector('.recurring-status')
        : null;

      if (!statusEl) return;

      var isActive =
        statusEl.textContent.trim().toLowerCase() === 'active';

      if (isActive) {
        statusEl.textContent = 'Paused';

        statusEl.classList.remove(
          'bg-light-primary-container',
          'text-light-on-primary-container'
        );

        statusEl.classList.add(
          'bg-light-tertiary-container',
          'text-light-on-tertiary-container'
        );

        btn.textContent = 'Resume';
      } else {
        statusEl.textContent = 'Active';

        statusEl.classList.remove(
          'bg-light-tertiary-container',
          'text-light-on-tertiary-container'
        );

        statusEl.classList.add(
          'bg-light-primary-container',
          'text-light-on-primary-container'
        );

        btn.textContent = 'Manage';
      }
    });
  });

  // ==========================================
  // EDIT PROFILE MODAL
  // DEMO INTERACTION ONLY
  // ==========================================

  var profileModal = document.getElementById('edit-profile-modal');
  var openProfileBtn = document.getElementById('open-profile-modal-btn');
  var closeProfileBtn = document.getElementById('close-profile-modal-btn');
  var cancelProfileBtn = document.getElementById('cancel-profile-modal-btn');
  var profileForm = document.getElementById('edit-profile-form');

  var nameInput = document.getElementById('profile-name-input');
  var emailInput = document.getElementById('profile-email-input');
  var phoneInput = document.getElementById('profile-phone-input');

  var summaryLine = document.getElementById('profile-summary-line');
  var topbarName = document.getElementById('topbar-donor-name');
  var topbarInitials = document.getElementById('topbar-avatar-initials');

  function openProfileModal() {
    if (!profileModal) return;

    // Load the currently displayed name into the form.
    if (nameInput && topbarName && !nameInput.value.trim()) {
      nameInput.value = topbarName.textContent.trim();
    }

    profileModal.removeAttribute('hidden');

    if (nameInput) nameInput.focus();
  }

  function closeProfileModal() {
    if (profileModal) {
      profileModal.setAttribute('hidden', '');
    }

    if (openProfileBtn) openProfileBtn.focus();
  }

  if (openProfileBtn) {
    openProfileBtn.addEventListener('click', openProfileModal);
  }

  if (closeProfileBtn) {
    closeProfileBtn.addEventListener('click', closeProfileModal);
  }

  if (cancelProfileBtn) {
    cancelProfileBtn.addEventListener('click', closeProfileModal);
  }

  if (profileModal) {
    profileModal.addEventListener('click', function (event) {
      if (event.target === profileModal) {
        closeProfileModal();
      }
    });
  }

  function getInitials(name) {
    var parts = name.trim().split(/\s+/).filter(Boolean);

    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }

    return name.trim().slice(0, 2).toUpperCase();
  }

  if (profileForm) {
    profileForm.addEventListener('submit', function (event) {
      event.preventDefault();

      var nameVal = nameInput ? nameInput.value.trim() : '';
      var emailVal = emailInput ? emailInput.value.trim() : '';
      var phoneVal = phoneInput ? phoneInput.value.trim() : '';

      if (!nameVal) {
        if (nameInput) nameInput.focus();
        return;
      }

      if (topbarName) {
        topbarName.textContent = nameVal;
      }

      if (topbarInitials) {
        topbarInitials.textContent = getInitials(nameVal);
      }

      if (summaryLine) {
        var details = [nameVal, emailVal, phoneVal].filter(Boolean);

        summaryLine.textContent =
          details.join(' · ') + ' (Sample Account)';
      }

      closeProfileModal();
    });
  }

  // ==========================================
  // KEYBOARD ACCESSIBILITY
  // ==========================================

  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape') return;

    closeSidebar();

    if (profileModal && !profileModal.hasAttribute('hidden')) {
      closeProfileModal();
    }
  });

  // ==========================================
  // INITIALIZE DONATION HISTORY
  // ==========================================

  filterHistory();

})();
