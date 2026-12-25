
(function () {
  'use strict';
 // ELEMENT HELPERS

  function get(id) {
    return document.getElementById(id);
  }

  function show(element) {
    if (element) element.removeAttribute('hidden');
  }

  function hide(element) {
    if (element) element.setAttribute('hidden', '');
  }

  // SIDEBAR
 
  var sidebar = get('dashboard-sidebar');
  var backdrop = get('sidebar-backdrop');
  var openBtn = get('open-sidebar-btn');
  var closeBtn = get('close-sidebar-btn');
  var collapseBtn = get('collapse-sidebar-btn');

  function openSidebar() {
    if (!sidebar) return;

    sidebar.classList.remove('-translate-x-full');
    show(backdrop);

    if (openBtn) openBtn.setAttribute('aria-expanded', 'true');
  }

  function closeSidebar() {
    if (!sidebar) return;

    sidebar.classList.add('-translate-x-full');
    hide(backdrop);

    if (openBtn) openBtn.setAttribute('aria-expanded', 'false');
  }

  if (openBtn) openBtn.addEventListener('click', openSidebar);
  if (closeBtn) closeBtn.addEventListener('click', closeSidebar);
  if (backdrop) backdrop.addEventListener('click', closeSidebar);

  // Desktop sidebar collapse
  if (collapseBtn) {
    collapseBtn.addEventListener('click', function () {
      document.body.classList.toggle('sidebar-collapsed');

      var collapsed = document.body.classList.contains('sidebar-collapsed');
      collapseBtn.setAttribute('aria-expanded', String(!collapsed));
    });
  }

  // Sidebar active state
  var sidebarLinks = Array.prototype.slice.call(
    document.querySelectorAll('.sidebar-link')
  );

  sidebarLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      sidebarLinks.forEach(function (item) {
        item.classList.remove(
          'bg-light-primary-container',
          'text-light-on-primary-container'
        );

        item.classList.add('text-light-on-surface-variant');
      });

      link.classList.add(
        'bg-light-primary-container',
        'text-light-on-primary-container'
      );

      link.classList.remove('text-light-on-surface-variant');

      if (window.innerWidth < 1024) {
        closeSidebar();
      }
    });
  });

  // TOAST NOTIFICATIONS

  var toast = get('proto-toast');
  var toastMsg = get('proto-toast-msg');
  var closeToast = get('close-proto-toast');
  var toastTimer = null;

  function showToast(message) {
    if (!toast || !toastMsg) return;

    toastMsg.textContent = message;
    show(toast);

    if (toastTimer) {
      clearTimeout(toastTimer);
    }

    toastTimer = setTimeout(function () {
      hide(toast);
    }, 4000);
  }

  if (closeToast) {
    closeToast.addEventListener('click', function () {
      hide(toast);

      if (toastTimer) {
        clearTimeout(toastTimer);
      }
    });
  }

 // ACCOUNT DROPDOWN

  var accountBtn = get('account-menu-btn');
  var accountDropdown = get('account-dropdown');

  if (accountBtn && accountDropdown) {
    accountBtn.addEventListener('click', function (event) {
      event.stopPropagation();

      var isHidden = accountDropdown.hasAttribute('hidden');

      if (isHidden) {
        show(accountDropdown);
        accountBtn.setAttribute('aria-expanded', 'true');
      } else {
        hide(accountDropdown);
        accountBtn.setAttribute('aria-expanded', 'false');
      }
    });

    document.addEventListener('click', function (event) {
      if (
        !accountDropdown.contains(event.target) &&
        !accountBtn.contains(event.target)
      ) {
        hide(accountDropdown);
        accountBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

 // NOTIFICATIONS
 
  var notifBtn = get('notif-toggle-btn');
  var markReadBtn = get('mark-all-read-btn');
  var topNotifDot = get('notif-dot');

  if (notifBtn) {
    notifBtn.addEventListener('click', function () {
      var target = get('notifications-section');

      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  }

  if (markReadBtn) {
    markReadBtn.addEventListener('click', function () {
      document.querySelectorAll('.notif-indicator').forEach(function (dot) {
        dot.classList.remove('bg-accent');
        dot.classList.add('bg-light-outline-variant');
      });

      hide(topNotifDot);

      showToast('All demonstration notifications marked as read.');
    });
  }

  // OPPORTUNITY SEARCH AND FILTER
 
  var oppCards = Array.prototype.slice.call(
    document.querySelectorAll('.opp-card')
  );

  var oppGrid = get('opp-cards-grid');
  var oppEmpty = get('opp-empty-state');
  var oppLoading = get('opp-loading-state');
  var oppError = get('opp-error-state');

  var catFilter = get('opp-category-filter');
  var topSearch = get('topbar-search');
  var mobSearch = get('mobile-search');

  function filterOpportunities() {
    var category = catFilter ? catFilter.value : 'all';

    var query = (
      (topSearch && topSearch.value) ||
      (mobSearch && mobSearch.value) ||
      ''
    ).trim().toLowerCase();

    var visibleCount = 0;

    oppCards.forEach(function (card) {
      var cardCategory = card.getAttribute('data-category') || '';
      var searchData = (
        (card.getAttribute('data-search') || '') +
        ' ' +
        card.textContent
      ).toLowerCase();

      var matchesCategory =
        category === 'all' || cardCategory === category;

      var matchesSearch =
        !query || searchData.indexOf(query) !== -1;

      if (matchesCategory && matchesSearch) {
        show(card);
        visibleCount++;
      } else {
        hide(card);
      }
    });

    if (oppGrid) {
      if (visibleCount > 0) {
        show(oppGrid);
      } else {
        hide(oppGrid);
      }
    }

    if (oppEmpty) {
      if (visibleCount === 0) {
        show(oppEmpty);
      } else {
        hide(oppEmpty);
      }
    }
  }

  if (catFilter) {
    catFilter.addEventListener('change', filterOpportunities);
  }

  if (topSearch) {
    topSearch.addEventListener('input', function () {
      if (mobSearch) mobSearch.value = topSearch.value;
      filterOpportunities();
    });
  }

  if (mobSearch) {
    mobSearch.addEventListener('input', function () {
      if (topSearch) topSearch.value = mobSearch.value;
      filterOpportunities();
    });
  }

  var resetFilterBtn = get('reset-opp-filter-btn');

  if (resetFilterBtn) {
    resetFilterBtn.addEventListener('click', function () {
      if (catFilter) catFilter.value = 'all';
      if (topSearch) topSearch.value = '';
      if (mobSearch) mobSearch.value = '';

      hide(oppLoading);
      hide(oppError);

      filterOpportunities();
    });
  }

 // OPPORTUNITY LOADING AND ERROR SIMULATION
 
  var loadingBtn = get('simulate-opp-loading');
  var errorBtn = get('simulate-opp-error');
  var retryBtn = get('retry-opp-btn');

  if (loadingBtn) {
    loadingBtn.addEventListener('click', function () {
      hide(oppGrid);
      hide(oppError);
      hide(oppEmpty);
      show(oppLoading);

      setTimeout(function () {
        hide(oppLoading);
        filterOpportunities();
      }, 900);
    });
  }

  if (errorBtn) {
    errorBtn.addEventListener('click', function () {
      hide(oppGrid);
      hide(oppEmpty);
      hide(oppLoading);
      show(oppError);
    });
  }

  if (retryBtn) {
    retryBtn.addEventListener('click', function () {
      hide(oppError);
      filterOpportunities();
    });
  }

 // OPPORTUNITY DETAILS
 
  var oppDetails = {
    'opp-1': {
      category: 'Education',
      title: 'Digital Literacy Teaching',
      ngo: 'Vidya Setu Foundation · Bengaluru, Karnataka',
      desc: 'Guide rural school students through foundational computer literacy, safe internet usage, and spreadsheet basics in small supervised batches.',
      schedule: '20 Dec 2026 · 10:00 AM – 2:00 PM (4 hrs)',
      skills: 'Basic Computer Training, Patience, Teaching'
    },

    'opp-2': {
      category: 'Public Health',
      title: 'Community Health Awareness',
      ngo: 'Arogya Gramin Trust · Davangere, Karnataka',
      desc: 'Support community health workers in conducting preventive hygiene workshops and distributing multilingual wellness guides.',
      schedule: '22 Dec 2026 · 09:00 AM – 12:00 PM (3 hrs)',
      skills: 'Public Speaking, First Aid Basics, Local Outreach'
    },

    'opp-3': {
      category: 'Environment',
      title: 'Tree Plantation Drive',
      ngo: 'Harit Kranti Collective · Pune, Maharashtra',
      desc: 'Coordinate sapling distribution, watering schedules, and volunteer team check-ins at the community greenbelt site.',
      schedule: '27 Dec 2026 · 07:00 AM – 12:00 PM (5 hrs)',
      skills: 'Field Teamwork, Logistics Support'
    }
  };

  var oppModal = get('opp-modal');
  var activeOppId = null;

  function closeOppModal() {
    hide(oppModal);
    activeOppId = null;
  }

  function openOppModal(oppId) {
    var item = oppDetails[oppId];

    if (!item || !oppModal) return;

    activeOppId = oppId;

    if (get('opp-modal-cat')) {
      get('opp-modal-cat').textContent = item.category;
    }

    if (get('opp-modal-title')) {
      get('opp-modal-title').textContent = item.title;
    }

    if (get('opp-modal-ngo')) {
      get('opp-modal-ngo').textContent = item.ngo;
    }

    if (get('opp-modal-desc')) {
      get('opp-modal-desc').textContent = item.desc;
    }

    if (get('opp-modal-schedule')) {
      get('opp-modal-schedule').textContent = item.schedule;
    }

    if (get('opp-modal-skills')) {
      get('opp-modal-skills').textContent = item.skills;
    }

    show(oppModal);
  }

  function applyToOpportunity(oppId) {
    var item = oppDetails[oppId];

    if (!item) return;

    var btn = document.querySelector(
      '.apply-opp-btn[data-apply-opp="' + oppId + '"]'
    );

    if (btn && !btn.disabled) {
      btn.textContent = 'Applied (Demo)';
      btn.disabled = true;

      btn.classList.remove(
        'bg-light-primary',
        'text-light-on-primary'
      );

      btn.classList.add(
        'bg-light-secondary-container',
        'text-light-on-secondary-container',
        'cursor-default'
      );

      showToast(
        'Demo application recorded for "' +
        item.title +
        '". No application was submitted to an NGO.'
      );
    } else if (btn && btn.disabled) {
      showToast('You have already applied in this demonstration.');
    }
  }

  document.querySelectorAll('.view-opp-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      openOppModal(btn.getAttribute('data-view-opp'));
    });
  });

  document.querySelectorAll('.apply-opp-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyToOpportunity(btn.getAttribute('data-apply-opp'));
    });
  });

  var modalApplyBtn = get('modal-apply-btn');

  if (modalApplyBtn) {
    modalApplyBtn.addEventListener('click', function () {
      if (activeOppId) {
        applyToOpportunity(activeOppId);
      }

      closeOppModal();
    });
  }

  var closeOppBtn = get('close-opp-modal');
  var cancelOppBtn = get('cancel-opp-modal');

  if (closeOppBtn) {
    closeOppBtn.addEventListener('click', closeOppModal);
  }

  if (cancelOppBtn) {
    cancelOppBtn.addEventListener('click', closeOppModal);
  }

  // APPLICATION STATUS FILTER

  var appFilterBtns = Array.prototype.slice.call(
    document.querySelectorAll('.app-filter-btn')
  );

  var appRows = Array.prototype.slice.call(
    document.querySelectorAll('.app-row')
  );

  var toggleAppsBtn = get('toggle-all-apps-btn');

  var showAllApps = false;
  var activeAppStatus = 'all';

  function renderApplicationRows() {
    appRows.forEach(function (row) {
      var isExtra = row.getAttribute('data-extra-app') === 'true';

      var matchesStatus =
        activeAppStatus === 'all' ||
        row.getAttribute('data-status') === activeAppStatus;

      var shouldShow =
        matchesStatus &&
        (showAllApps || !isExtra || activeAppStatus !== 'all');

      if (shouldShow) {
        show(row);
      } else {
        hide(row);
      }
    });

    if (toggleAppsBtn) {
      toggleAppsBtn.textContent = showAllApps
        ? 'Show Fewer'
        : 'View All Applications (7)';
    }
  }

  if (toggleAppsBtn) {
    toggleAppsBtn.addEventListener('click', function () {
      showAllApps = !showAllApps;
      renderApplicationRows();
    });
  }

  appFilterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      activeAppStatus = btn.getAttribute('data-app-filter') || 'all';

      appFilterBtns.forEach(function (filterBtn) {
        filterBtn.classList.remove(
          'bg-light-primary',
          'text-light-on-primary'
        );

        filterBtn.classList.add(
          'bg-light-surface-container-low',
          'text-light-on-surface-variant'
        );
      });

      btn.classList.add(
        'bg-light-primary',
        'text-light-on-primary'
      );

      btn.classList.remove(
        'bg-light-surface-container-low',
        'text-light-on-surface-variant'
      );

      renderApplicationRows();
    });
  });

  // PROFILE EDIT MODAL
 
  var profileModal = get('profile-modal');
  var profileForm = get('profile-edit-form');

  function openProfileModal() {
    show(profileModal);
  }

  function closeProfileModal() {
    hide(profileModal);
  }

  var openProfileBtn = get('open-profile-modal');
  var openProfileHeroBtn = get('open-profile-modal-hero');
  var closeProfileBtn = get('close-profile-modal');
  var cancelProfileBtn = get('cancel-profile-modal');

  if (openProfileBtn) {
    openProfileBtn.addEventListener('click', openProfileModal);
  }

  if (openProfileHeroBtn) {
    openProfileHeroBtn.addEventListener('click', openProfileModal);
  }

  if (closeProfileBtn) {
    closeProfileBtn.addEventListener('click', closeProfileModal);
  }

  if (cancelProfileBtn) {
    cancelProfileBtn.addEventListener('click', closeProfileModal);
  }

  if (profileForm) {
    profileForm.addEventListener('submit', function (event) {
      event.preventDefault();

      var skillsInput = get('input-skills');
      var causesInput = get('input-causes');
      var availabilityInput = get('input-availability');
      var locationInput = get('input-location');

      var skillsContainer = get('profile-skills-display');
      var causesContainer = get('profile-causes-display');

      if (skillsInput && skillsContainer) {
        var skills = skillsInput.value
          .split(',')
          .map(function (item) {
            return item.trim();
          })
          .filter(Boolean);

        skillsContainer.replaceChildren();

        skills.forEach(function (skill) {
          var span = document.createElement('span');

          span.className =
            'px-2.5 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm';

          span.textContent = skill;
          skillsContainer.appendChild(span);
        });
      }

      if (causesInput && causesContainer) {
        var causes = causesInput.value
          .split(',')
          .map(function (item) {
            return item.trim();
          })
          .filter(Boolean);

        causesContainer.replaceChildren();

        causes.forEach(function (cause) {
          var span = document.createElement('span');

          span.className =
            'px-2.5 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm';

          span.textContent = cause;
          causesContainer.appendChild(span);
        });
      }

      if (availabilityInput && get('profile-availability-display')) {
        get('profile-availability-display').textContent =
          availabilityInput.value;
      }

      if (locationInput && get('profile-location-display')) {
        get('profile-location-display').textContent =
          locationInput.value;
      }

      closeProfileModal();

      showToast('Demo profile preferences updated in preview.');
    });
  }

  // CERTIFICATE DOWNLOAD DEMO

  document.querySelectorAll('.download-cert-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var certificateTitle =
        btn.getAttribute('data-cert-title') || 'Volunteer Certificate';

      showToast(
        'Demo preview: "' +
        certificateTitle +
        '" is not an actual downloadable certificate yet.'
      );
    });
  });

 // MODAL BACKDROP CLICKS
 
  [oppModal, profileModal].forEach(function (modal) {
    if (!modal) return;

    modal.addEventListener('click', function (event) {
      if (event.target === modal) {
        hide(modal);
        activeOppId = null;
      }
    });
  });

 // ESCAPE KEY

  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape') return;

    closeSidebar();
    hide(accountDropdown);
    closeOppModal();
    closeProfileModal();
  });

 // INITIAL PAGE STATE
 
  renderApplicationRows();
  filterOpportunities();

})();
