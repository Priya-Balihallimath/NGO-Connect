
(function () {
  'use strict'; 
  // Helper: safely get an element by ID
  function getElement(id) {
    return document.getElementById(id);
  }
 // RESPONSIVE SIDEBAR
 
  var sidebar = getElement('dashboard-sidebar');
  var backdrop = getElement('sidebar-backdrop');
  var openBtn = getElement('open-sidebar-btn');
  var closeBtn = getElement('close-sidebar-btn');
  var collapseBtn = getElement('collapse-sidebar-btn');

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
  // ACCOUNT DROPDOWN
 
  var accountBtn = getElement('account-menu-btn');
  var accountDropdown = getElement('account-dropdown');

  if (accountBtn && accountDropdown) {
    accountBtn.addEventListener('click', function (event) {
      event.stopPropagation();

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
// TOAST NOTIFICATION
 
  var toast = getElement('proto-toast');
  var toastMsg = getElement('proto-toast-msg');
  var closeToastBtn = getElement('close-proto-toast');
  var toastTimer = null;

  function showToast(message) {
    if (!toast || !toastMsg) return;

    toastMsg.textContent = message;
    toast.removeAttribute('hidden');

    if (toastTimer) clearTimeout(toastTimer);

    toastTimer = setTimeout(function () {
      toast.setAttribute('hidden', '');
    }, 4000);
  }

  if (closeToastBtn && toast) {
    closeToastBtn.addEventListener('click', function () {
      toast.setAttribute('hidden', '');
      if (toastTimer) clearTimeout(toastTimer);
    });
  }

  // ==========================================
  // SAMPLE APPLICATION DATA
  // ==========================================

  var applications = [
    {
      id: 'app-1',
      opportunityTitle: 'Community Health Awareness',
      ngo: 'Arogya Gramin Trust',
      ngoInitials: 'AG',
      location: 'Davangere, Karnataka',
      workType: 'On-site',
      submittedDate: '14 Dec 2026',
      submittedISO: '2026-12-14',
      status: 'Pending',
      message: 'I have volunteered in rural hygiene drives before and speak Kannada and Hindi fluently. Happy to assist at the registration desk.',
      description: 'Support community health workers in conducting preventive hygiene workshops and wellness kit distribution across Davangere partner wards.',
      skills: ['Communication', 'First Aid'],
      responsibilities: [
        'Facilitate hygiene awareness Q&A',
        'Distribute multilingual health booklets',
        'Assist clinic registration desk'
      ],
      contact: 'outreach@arogyagramin.example.in',
      timeline: [
        {
          step: 'Application Submitted',
          date: '14 Dec 2026 · 10:15 AM',
          note: 'Received by Arogya Gramin Trust volunteer coordinator.'
        },
        {
          step: 'Under NGO Review',
          date: '15 Dec 2026 · 09:30 AM',
          note: 'Awaiting final batch confirmation from the clinic lead.'
        }
      ]
    },
    {
      id: 'app-2',
      opportunityTitle: 'Digital Literacy Teaching',
      ngo: 'Vidya Setu Foundation',
      ngoInitials: 'VS',
      location: 'Bengaluru, Karnataka',
      workType: 'On-site',
      submittedDate: '11 Dec 2026',
      submittedISO: '2026-12-11',
      status: 'Pending',
      message: 'Available on weekend mornings. I regularly teach spreadsheet basics and safe internet practices to beginners.',
      description: 'Guide rural school students through foundational computer literacy, safe internet usage, and spreadsheet basics.',
      skills: ['Digital Literacy', 'Teaching', 'Communication'],
      responsibilities: [
        'Lead small-group computer lab sessions',
        'Assist students with hands-on exercises',
        'Track attendance and progress'
      ],
      contact: 'volunteer.desk@vidyasetu.example.in',
      timeline: [
        {
          step: 'Application Submitted',
          date: '11 Dec 2026 · 04:20 PM',
          note: 'Received by Vidya Setu Foundation.'
        },
        {
          step: 'Shortlisted for Cohort',
          date: '13 Dec 2026 · 11:00 AM',
          note: 'Coordinator reviewing weekend lab schedule.'
        }
      ]
    },
    {
      id: 'app-3',
      opportunityTitle: 'Weekend STEM Mentoring',
      ngo: 'Vidya Setu Foundation',
      ngoInitials: 'VS',
      location: 'Bengaluru, Karnataka',
      workType: 'Hybrid',
      submittedDate: '04 Dec 2026',
      submittedISO: '2026-12-04',
      status: 'Accepted',
      message: 'Excited to mentor high-school students in foundational mathematics and science problem-solving.',
      description: 'Mentor high-school students in foundational mathematics and science problem-solving with interactive kits.',
      skills: ['Teaching', 'Communication'],
      responsibilities: [
        'Conduct 90-minute concept sessions',
        'Review weekly practice sheets',
        'Share feedback with coordinators'
      ],
      contact: 'stem@vidyasetu.example.in',
      timeline: [
        {
          step: 'Application Submitted',
          date: '04 Dec 2026 · 02:10 PM',
          note: 'Received by Vidya Setu Foundation.'
        },
        {
          step: 'Application Reviewed',
          date: '06 Dec 2026 · 05:00 PM',
          note: 'Skills matched cohort requirements.'
        },
        {
          step: 'Accepted',
          date: '08 Dec 2026 · 10:45 AM',
          note: 'Scheduled for 19 Dec 2026 · 10:00 AM – 1:00 PM.'
        }
      ]
    },
    {
      id: 'app-4',
      opportunityTitle: 'NGO Impact Storytelling Support',
      ngo: 'Seva Sadan Community Trust',
      ngoInitials: 'SS',
      location: 'Remote',
      workType: 'Online',
      submittedDate: '28 Nov 2026',
      submittedISO: '2026-11-28',
      status: 'Accepted',
      message: 'I can dedicate 4 hours per week to proofreading field notes and structuring quarterly transparency newsletters.',
      description: 'Help edit quarterly community impact newsletters and format field beneficiary stories for public transparency.',
      skills: ['Communication', 'Digital Literacy'],
      responsibilities: [
        'Proofread field coordinator notes',
        'Structure impact summaries',
        'Ensure respectful, accurate language'
      ],
      contact: 'editorial@sevasadan.example.in',
      timeline: [
        {
          step: 'Application Submitted',
          date: '28 Nov 2026 · 01:05 PM',
          note: 'Received by Seva Sadan Community Trust.'
        },
        {
          step: 'Accepted',
          date: '02 Dec 2026 · 03:30 PM',
          note: 'Onboarding brief shared for remote editorial support.'
        }
      ]
    },
    {
      id: 'app-5',
      opportunityTitle: 'Watershed Survey Assistant',
      ngo: 'Harit Kranti Collective',
      ngoInitials: 'HK',
      location: 'Pune, Maharashtra',
      workType: 'On-site',
      submittedDate: '12 Nov 2026',
      submittedISO: '2026-11-12',
      status: 'Rejected',
      message: 'Interested in supporting field water-table measurements with the environmental engineering team.',
      description: 'Supported baseline water-table measurements and village tank mapping with environmental engineers.',
      skills: ['Field Teamwork'],
      responsibilities: [
        'Record field observations',
        'Assist survey team'
      ],
      contact: 'water@haritkranti.example.in',
      timeline: [
        {
          step: 'Application Submitted',
          date: '12 Nov 2026 · 09:40 AM',
          note: 'Received by Harit Kranti Collective.'
        },
        {
          step: 'Not Selected',
          date: '16 Nov 2026 · 06:15 PM',
          note: 'Cohort capacity reached with local civil-engineering volunteers.'
        }
      ]
    },
    {
      id: 'app-6',
      opportunityTitle: 'Tree Plantation Drive',
      ngo: 'Harit Kranti Collective',
      ngoInitials: 'HK',
      location: 'Pune, Maharashtra',
      workType: 'On-site',
      submittedDate: '02 Nov 2026',
      submittedISO: '2026-11-02',
      status: 'Withdrawn',
      message: 'Would love to help coordinate sapling batches and volunteer check-ins at the greenbelt.',
      description: 'Coordinate sapling distribution, watering schedules, and volunteer team check-ins at the community greenbelt.',
      skills: ['Field Teamwork', 'Event Management'],
      responsibilities: [
        'Organize sapling batches by zone',
        'Guide new volunteers on planting care',
        'Log GPS tag counts'
      ],
      contact: 'greenbelt@haritkranti.example.in',
      timeline: [
        {
          step: 'Application Submitted',
          date: '02 Nov 2026 · 11:25 AM',
          note: 'Received by Harit Kranti Collective.'
        },
        {
          step: 'Withdrawn by Volunteer',
          date: '05 Nov 2026 · 08:10 PM',
          note: 'You withdrew this application due to a schedule conflict.'
        }
      ]
    }
  ];
 // PAGE STATE
 
  var activeStatusTab = 'all';
  var previewEmptyMode = false;
  var activeAppId = null;
  var pendingWithdrawId = null;
 // PAGE ELEMENTS
 
  var appGrid = getElement('app-grid');
  var appEmpty = getElement('app-empty');
  var emptyTitle = getElement('empty-title');
  var emptyDesc = getElement('empty-desc');
  var emptyResetBtn = getElement('empty-reset-btn');
  var resultsCount = getElement('results-count');
  var toggleEmptyBtn = getElement('toggle-empty-demo-btn');

  var searchInput = getElement('app-search');
  var dateFilter = getElement('filter-date');
  var sortOrder = getElement('sort-order');

  // Use the current local date for relative date filtering.
  function getTodayISO() {
    var now = new Date();
    var year = now.getFullYear();
    var month = String(now.getMonth() + 1).padStart(2, '0');
    var day = String(now.getDate()).padStart(2, '0');

    return year + '-' + month + '-' + day;
  }
 // STATUS BADGES

  function getStatusBadge(status) {
    if (status === 'Accepted') {
      return {
        cls: 'bg-light-primary-container text-light-on-primary-container',
        label: 'Accepted'
      };
    }

    if (status === 'Pending') {
      return {
        cls: 'bg-light-tertiary-container text-light-on-tertiary-container',
        label: 'Pending'
      };
    }

    if (status === 'Rejected') {
      return {
        cls: 'bg-light-error-container text-light-on-error-container',
        label: 'Rejected'
      };
    }

    if (status === 'Withdrawn') {
      return {
        cls: 'bg-light-surface-container text-light-on-surface-variant',
        label: 'Withdrawn'
      };
    }

    return {
      cls: 'bg-light-surface-container text-light-on-surface-variant',
      label: status
    };
  }
 // STATISTICS
 
  function updateStatistics() {
    var total = applications.length;

    var pending = applications.filter(function (app) {
      return app.status === 'Pending';
    }).length;

    var accepted = applications.filter(function (app) {
      return app.status === 'Accepted';
    }).length;

    var rejected = applications.filter(function (app) {
      return app.status === 'Rejected';
    }).length;

    var totalEl = getElement('stat-total');
    var pendingEl = getElement('stat-pending');
    var acceptedEl = getElement('stat-accepted');
    var rejectedEl = getElement('stat-rejected');

    if (totalEl) totalEl.textContent = String(total);
    if (pendingEl) pendingEl.textContent = String(pending);
    if (acceptedEl) acceptedEl.textContent = String(accepted);
    if (rejectedEl) rejectedEl.textContent = String(rejected);
  }
 // DATE HELPERS
 function daysBetween(isoA, isoB) {
    var a = new Date(isoA + 'T00:00:00');
    var b = new Date(isoB + 'T00:00:00');

    return Math.floor((b - a) / (1000 * 60 * 60 * 24));
  }
 // FILTER APPLICATIONS
 
  function getFilteredApplications() {
    if (previewEmptyMode) return [];

    var query = searchInput
      ? searchInput.value.trim().toLowerCase()
      : '';

    var dateRange = dateFilter ? dateFilter.value : 'all';
    var selectedSort = sortOrder ? sortOrder.value : 'newest';

    var today = getTodayISO();

    var filtered = applications.filter(function (app) {
      var matchesSearch =
        !query ||
        app.opportunityTitle.toLowerCase().includes(query) ||
        app.ngo.toLowerCase().includes(query);

      var matchesStatus =
        activeStatusTab === 'all' ||
        app.status === activeStatusTab;

      var ageDays = daysBetween(app.submittedISO, today);

      var matchesDate = true;

      if (dateRange === '7d') {
        matchesDate = ageDays >= 0 && ageDays <= 7;
      } else if (dateRange === '30d') {
        matchesDate = ageDays >= 0 && ageDays <= 30;
      } else if (dateRange === 'older') {
        matchesDate = ageDays > 30;
      }

      return matchesSearch && matchesStatus && matchesDate;
    });

    filtered.sort(function (a, b) {
      if (selectedSort === 'oldest') {
        return a.submittedISO.localeCompare(b.submittedISO);
      }

      return b.submittedISO.localeCompare(a.submittedISO);
    });

    return filtered;
  }
 // SAFE ELEMENT CREATION
  function createIconMeta(iconName, text) {
    var element = document.createElement('span');
    element.className = 'inline-flex items-center gap-1';

    var icon = document.createElement('span');
    icon.className = 'material-symbols-outlined text-label-md text-light-primary';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = iconName;

    element.appendChild(icon);
    element.appendChild(document.createTextNode(' ' + text));

    return element;
  }
 // RENDER APPLICATIONS
  function renderApplications() {
    updateStatistics();

    if (!appGrid || !appEmpty) return;

    var filtered = getFilteredApplications();

    appGrid.innerHTML = '';

    if (filtered.length === 0) {
      appGrid.setAttribute('hidden', '');
      appEmpty.removeAttribute('hidden');

      if (previewEmptyMode || applications.length === 0) {
        if (emptyTitle) {
          emptyTitle.textContent =
            'You have not applied to any opportunities yet';
        }

        if (emptyDesc) {
          emptyDesc.textContent =
            'Once you submit a volunteer application, you can track its review progress, timeline, and schedule here.';
        }

        if (emptyResetBtn) emptyResetBtn.setAttribute('hidden', '');

        if (resultsCount) {
          resultsCount.textContent = '0 applications';
        }
      } else {
        if (emptyTitle) {
          emptyTitle.textContent = 'No matching applications';
        }

        if (emptyDesc) {
          emptyDesc.textContent =
            'No sample applications match your current search or filter criteria.';
        }

        if (emptyResetBtn) emptyResetBtn.removeAttribute('hidden');

        if (resultsCount) {
          resultsCount.textContent =
            '0 applications match your filters';
        }
      }

      return;
    }

    appEmpty.setAttribute('hidden', '');
    appGrid.removeAttribute('hidden');

    if (resultsCount) {
      resultsCount.textContent =
        'Showing ' + filtered.length +
        ' of ' + applications.length +
        ' sample applications';
    }

    filtered.forEach(function (app) {
      var card = document.createElement('article');

      card.className =
        'rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md';

      var badge = getStatusBadge(app.status);

      // Card top section
      var topBlock = document.createElement('div');
      topBlock.className = 'flex flex-col gap-3';

      // Header row
      var headerRow = document.createElement('div');
      headerRow.className =
        'flex items-start justify-between gap-2';

      var ngoWrap = document.createElement('div');
      ngoWrap.className =
        'flex items-center gap-2.5 min-w-0';

      var logoEl = document.createElement('div');
      logoEl.className =
        'w-10 h-10 rounded-lg bg-light-primary text-light-on-primary font-label text-label-md flex items-center justify-center shrink-0';
      logoEl.textContent = app.ngoInitials;

      var ngoText = document.createElement('div');
      ngoText.className = 'min-w-0';

      var ngoName = document.createElement('p');
      ngoName.className =
        'font-body text-body-sm font-bold text-light-primary truncate';
      ngoName.textContent = app.ngo;

      var verifiedSpan = document.createElement('span');
      verifiedSpan.className =
        'inline-flex items-center gap-1 font-label text-label-sm text-light-on-surface-variant';

      var verifiedIcon = document.createElement('span');
      verifiedIcon.className =
        'material-symbols-outlined text-label-md text-light-primary';
      verifiedIcon.setAttribute('aria-hidden', 'true');
      verifiedIcon.textContent = 'verified';

      verifiedSpan.appendChild(verifiedIcon);
      verifiedSpan.appendChild(
        document.createTextNode(' Verified (Illustrative)')
      );

      ngoText.appendChild(ngoName);
      ngoText.appendChild(verifiedSpan);

      ngoWrap.appendChild(logoEl);
      ngoWrap.appendChild(ngoText);

      var statusPill = document.createElement('span');
      statusPill.className =
        'px-2.5 py-0.5 rounded-full font-label text-label-sm shrink-0 ' +
        badge.cls;
      statusPill.textContent = badge.label;

      headerRow.appendChild(ngoWrap);
      headerRow.appendChild(statusPill);

      // Opportunity title and message
      var titleWrap = document.createElement('div');

      var titleEl = document.createElement('h2');
      titleEl.className =
        'font-title text-title-lg text-light-on-surface';
      titleEl.textContent = app.opportunityTitle;

      var msgEl = document.createElement('p');
      msgEl.className =
        'font-body text-body-sm text-light-on-surface-variant mt-1 line-clamp-2';
      msgEl.textContent = '"' + app.message + '"';

      titleWrap.appendChild(titleEl);
      titleWrap.appendChild(msgEl);

      // Application metadata
      var metaGrid = document.createElement('div');
      metaGrid.className =
        'flex flex-wrap items-center gap-x-4 gap-y-1.5 text-body-sm text-light-on-surface-variant pt-2 border-t border-light-outline-variant';

      metaGrid.appendChild(
        createIconMeta('calendar_today', 'Applied ' + app.submittedDate)
      );

      metaGrid.appendChild(
        createIconMeta('location_on', app.location)
      );

      metaGrid.appendChild(
        createIconMeta('work_outline', app.workType)
      );

      topBlock.appendChild(headerRow);
      topBlock.appendChild(titleWrap);
      topBlock.appendChild(metaGrid);

      // Card action buttons
      var actionRow = document.createElement('div');
      actionRow.className =
        'flex flex-wrap items-center justify-between gap-2 pt-2';

      var viewBtn = document.createElement('button');
      viewBtn.type = 'button';
      viewBtn.className =
        'px-4 py-2 rounded-full border border-light-outline-variant bg-light-surface-container-low font-label text-label-md text-light-on-surface hover:bg-light-secondary-container transition-colors';
      viewBtn.textContent = 'View Details';

      viewBtn.addEventListener('click', function () {
        openDetailsModal(app.id);
      });

      actionRow.appendChild(viewBtn);

      if (app.status === 'Pending') {
        var withdrawBtn = document.createElement('button');

        withdrawBtn.type = 'button';
        withdrawBtn.className =
          'px-4 py-2 rounded-full border border-light-error/40 text-light-error font-label text-label-md hover:bg-light-error-container transition-colors';
        withdrawBtn.textContent = 'Withdraw';

        withdrawBtn.addEventListener('click', function () {
          openWithdrawModal(app.id);
        });

        actionRow.appendChild(withdrawBtn);

      } else if (app.status === 'Accepted') {
        var acceptedGroup = document.createElement('div');
        acceptedGroup.className = 'flex flex-wrap items-center gap-2';

        var opportunityLink = document.createElement('a');
        opportunityLink.href = './volunteer-opportunities.html';
        opportunityLink.className =
          'px-4 py-2 rounded-full border border-light-primary text-light-primary font-label text-label-md hover:bg-light-secondary-container transition-colors';
        opportunityLink.textContent = 'View Opportunity';

        var scheduleLink = document.createElement('a');
        scheduleLink.href = './volunteer-dashboard.html#schedule';
        scheduleLink.className =
          'px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:opacity-95 transition-opacity';
        scheduleLink.textContent = 'View Schedule';

        acceptedGroup.appendChild(opportunityLink);
        acceptedGroup.appendChild(scheduleLink);

        actionRow.appendChild(acceptedGroup);

      } else if (app.status === 'Rejected') {
        var exploreLink = document.createElement('a');

        exploreLink.href = './volunteer-opportunities.html';
        exploreLink.className =
          'px-4 py-2 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-md hover:opacity-95 transition-opacity';
        exploreLink.textContent = 'Explore Similar';

        actionRow.appendChild(exploreLink);

      } else if (app.status === 'Withdrawn') {
        var withdrawnNote = document.createElement('span');

        withdrawnNote.className =
          'font-label text-label-sm text-light-on-surface-variant';
        withdrawnNote.textContent = 'Application Withdrawn';

        actionRow.appendChild(withdrawnNote);
      }

      card.appendChild(topBlock);
      card.appendChild(actionRow);

      appGrid.appendChild(card);
    });
  }
 // APPLICATION DETAILS MODAL
 
  var detailsModal = getElement('details-modal');

  function openDetailsModal(appId) {
    var app = applications.find(function (item) {
      return item.id === appId;
    });

    if (!app || !detailsModal) return;

    activeAppId = app.id;

    var badge = getStatusBadge(app.status);

    var ngoLogo = getElement('dm-ngo-logo');
    var ngoName = getElement('dm-ngo');
    var statusBadge = getElement('dm-status-badge');

    if (ngoLogo) ngoLogo.textContent = app.ngoInitials;
    if (ngoName) ngoName.textContent = app.ngo;

    if (statusBadge) {
      statusBadge.className =
        'px-2.5 py-0.5 rounded-full font-label text-label-sm ' +
        badge.cls;
      statusBadge.textContent = badge.label;
    }

    var title = getElement('dm-title');
    var submitted = getElement('dm-submitted');
    var location = getElement('dm-location');
    var workType = getElement('dm-worktype');
    var description = getElement('dm-desc');
    var message = getElement('dm-message');
    var contact = getElement('dm-contact');

    if (title) title.textContent = app.opportunityTitle;
    if (submitted) submitted.textContent = app.submittedDate;
    if (location) location.textContent = app.location;
    if (workType) workType.textContent = app.workType;
    if (description) description.textContent = app.description;
    if (message) message.textContent = '"' + app.message + '"';
    if (contact) contact.textContent = app.contact;

    // Skills
    var skillsEl = getElement('dm-skills');

    if (skillsEl) {
      skillsEl.innerHTML = '';

      app.skills.forEach(function (skill) {
        var chip = document.createElement('span');

        chip.className =
          'px-2.5 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm';
        chip.textContent = skill;

        skillsEl.appendChild(chip);
      });
    }

    // Responsibilities
    var responsibilitiesEl = getElement('dm-responsibilities');

    if (responsibilitiesEl) {
      responsibilitiesEl.innerHTML = '';

      app.responsibilities.forEach(function (responsibility) {
        var li = document.createElement('li');
        li.textContent = responsibility;

        responsibilitiesEl.appendChild(li);
      });
    }

    // Application timeline
    var timelineEl = getElement('dm-timeline');

    if (timelineEl) {
      timelineEl.innerHTML = '';

      app.timeline.forEach(function (item) {
        var li = document.createElement('li');
        li.className = 'relative';

        var stepTitle = document.createElement('p');
        stepTitle.className =
          'font-label text-label-md text-light-on-surface';
        stepTitle.textContent = item.step + ' · ' + item.date;

        var stepNote = document.createElement('p');
        stepNote.className =
          'font-body text-body-sm text-light-on-surface-variant';
        stepNote.textContent = item.note;

        li.appendChild(stepTitle);
        li.appendChild(stepNote);

        timelineEl.appendChild(li);
      });
    }

    // Modal actions
    var actionsEl = getElement('dm-actions');

    if (actionsEl) {
      actionsEl.innerHTML = '';

      var closeAction = document.createElement('button');

      closeAction.type = 'button';
      closeAction.className =
        'px-4 py-2 rounded-full border border-light-outline-variant font-label text-label-md text-light-on-surface hover:bg-light-surface-container';
      closeAction.textContent = 'Close';

      closeAction.addEventListener('click', function () {
        detailsModal.setAttribute('hidden', '');
        activeAppId = null;
      });

      actionsEl.appendChild(closeAction);

      if (app.status === 'Pending') {
        var modalWithdraw = document.createElement('button');

        modalWithdraw.type = 'button';
        modalWithdraw.className =
          'px-5 py-2 rounded-full bg-light-error text-light-on-error font-label text-label-md hover:opacity-95';
        modalWithdraw.textContent = 'Withdraw Application';

        modalWithdraw.addEventListener('click', function () {
          detailsModal.setAttribute('hidden', '');
          openWithdrawModal(app.id);
        });

        actionsEl.appendChild(modalWithdraw);

      } else if (app.status === 'Accepted') {
        var viewOpportunityLink = document.createElement('a');

        viewOpportunityLink.href = './volunteer-opportunities.html';
        viewOpportunityLink.className =
          'px-4 py-2 rounded-full border border-light-primary text-light-primary font-label text-label-md hover:bg-light-secondary-container';
        viewOpportunityLink.textContent = 'View Opportunity';

        var viewScheduleLink = document.createElement('a');

        viewScheduleLink.href = './volunteer-dashboard.html#schedule';
        viewScheduleLink.className =
          'px-5 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:opacity-95';
        viewScheduleLink.textContent = 'View Schedule';

        actionsEl.appendChild(viewOpportunityLink);
        actionsEl.appendChild(viewScheduleLink);

      } else if (app.status === 'Rejected') {
        var similarLink = document.createElement('a');

        similarLink.href = './volunteer-opportunities.html';
        similarLink.className =
          'px-5 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:opacity-95';
        similarLink.textContent = 'Explore Similar Opportunities';

        actionsEl.appendChild(similarLink);
      }
    }

    detailsModal.removeAttribute('hidden');
  }

  var closeDetailsBtn = getElement('close-details-modal');

  if (closeDetailsBtn && detailsModal) {
    closeDetailsBtn.addEventListener('click', function () {
      detailsModal.setAttribute('hidden', '');
      activeAppId = null;
    });
  }
 // WITHDRAWAL CONFIRMATION MODAL
 
  var withdrawModal = getElement('withdraw-modal');

  function openWithdrawModal(appId) {
    var app = applications.find(function (item) {
      return item.id === appId;
    });

    if (!app || app.status !== 'Pending' || !withdrawModal) return;

    pendingWithdrawId = app.id;

    var opportunityTitle = getElement('wm-opp-title');

    if (opportunityTitle) {
      opportunityTitle.textContent =
        app.opportunityTitle + ' (' + app.ngo + ')';
    }

    withdrawModal.removeAttribute('hidden');
  }

  var cancelWithdrawBtn = getElement('cancel-withdraw-btn');

  if (cancelWithdrawBtn && withdrawModal) {
    cancelWithdrawBtn.addEventListener('click', function () {
      withdrawModal.setAttribute('hidden', '');
      pendingWithdrawId = null;
    });
  }

  var confirmWithdrawBtn = getElement('confirm-withdraw-btn');

  if (confirmWithdrawBtn && withdrawModal) {
    confirmWithdrawBtn.addEventListener('click', function () {
      var app = applications.find(function (item) {
        return item.id === pendingWithdrawId;
      });

      if (app && app.status === 'Pending') {
        app.status = 'Withdrawn';

        var now = new Date();

        var dateText = now.toLocaleDateString('en-IN', {
          day: '2-digit',
          month: 'short',
          year: 'numeric'
        });

        var timeText = now.toLocaleTimeString('en-IN', {
          hour: '2-digit',
          minute: '2-digit'
        });

        app.timeline.push({
          step: 'Withdrawn by Volunteer',
          date: dateText + ' · ' + timeText,
          note: 'Simulated withdrawal recorded in prototype.'
        });

        showToast(
          'Simulated action: Application for "' +
          app.opportunityTitle +
          '" has been withdrawn.'
        );
      }

      withdrawModal.setAttribute('hidden', '');
      pendingWithdrawId = null;

      renderApplications();
    });
  }
 // FILTER RESET
 
  function resetAllFilters() {
    previewEmptyMode = false;

    if (toggleEmptyBtn) {
      toggleEmptyBtn.textContent = 'Preview Empty State';
    }

    if (searchInput) searchInput.value = '';
    if (dateFilter) dateFilter.value = 'all';
    if (sortOrder) sortOrder.value = 'newest';

    activeStatusTab = 'all';

    document.querySelectorAll('.status-tab-btn').forEach(function (button) {
      var isAll =
        button.getAttribute('data-status-filter') === 'all';

      button.className =
        'status-tab-btn px-3.5 py-1.5 rounded-full font-label text-label-sm ' +
        (isAll
          ? 'bg-light-primary text-light-on-primary'
          : 'bg-light-surface-container-low text-light-on-surface-variant hover:text-light-primary'
        );

      button.setAttribute('aria-pressed', isAll ? 'true' : 'false');
    });

    renderApplications();
  }
// SEARCH, DATE FILTER AND SORTING
 
  if (searchInput) {
    searchInput.addEventListener('input', renderApplications);
  }

  if (dateFilter) {
    dateFilter.addEventListener('change', renderApplications);
  }

  if (sortOrder) {
    sortOrder.addEventListener('change', renderApplications);
  }

  var clearFiltersBtn = getElement('clear-filters-btn');

  if (clearFiltersBtn) {
    clearFiltersBtn.addEventListener('click', resetAllFilters);
  }

  if (emptyResetBtn) {
    emptyResetBtn.addEventListener('click', resetAllFilters);
  }
 // EMPTY STATE PREVIEW
 
  if (toggleEmptyBtn) {
    toggleEmptyBtn.addEventListener('click', function () {
      previewEmptyMode = !previewEmptyMode;

      toggleEmptyBtn.textContent = previewEmptyMode
        ? 'Show Sample Applications'
        : 'Preview Empty State';

      renderApplications();
    });
  }
// STATUS TABS
 
  document.querySelectorAll('.status-tab-btn').forEach(function (button) {
    button.addEventListener('click', function () {
      previewEmptyMode = false;

      if (toggleEmptyBtn) {
        toggleEmptyBtn.textContent = 'Preview Empty State';
      }

      activeStatusTab =
        button.getAttribute('data-status-filter') || 'all';

      document.querySelectorAll('.status-tab-btn').forEach(function (tab) {
        tab.className =
          'status-tab-btn px-3.5 py-1.5 rounded-full font-label text-label-sm bg-light-surface-container-low text-light-on-surface-variant hover:text-light-primary';

        tab.setAttribute('aria-pressed', 'false');
      });

      button.className =
        'status-tab-btn px-3.5 py-1.5 rounded-full font-label text-label-sm bg-light-primary text-light-on-primary';

      button.setAttribute('aria-pressed', 'true');

      renderApplications();
    });
  });
 // DYNAMIC VOLUNTEER IDENTITY
  // Flask / Jinja compatible
 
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
    var cleanName =
      String(fullName || '').trim() || 'Volunteer Account';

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
 // KEYBOARD ACCESSIBILITY
 
  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape') return;

    if (detailsModal && !detailsModal.hasAttribute('hidden')) {
      detailsModal.setAttribute('hidden', '');
      activeAppId = null;
    }

    if (withdrawModal && !withdrawModal.hasAttribute('hidden')) {
      withdrawModal.setAttribute('hidden', '');
      pendingWithdrawId = null;
    }

    if (accountDropdown && !accountDropdown.hasAttribute('hidden')) {
      accountDropdown.setAttribute('hidden', '');

      if (accountBtn) {
        accountBtn.setAttribute('aria-expanded', 'false');
      }
    }

    closeSidebar();
  });
   // INITIALIZE PAGE
 
  initDynamicVolunteer();
  renderApplications();

})();
