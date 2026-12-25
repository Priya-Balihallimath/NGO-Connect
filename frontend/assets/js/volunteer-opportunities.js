
(function () {
  'use strict';
// Helper Functions
 
  function getElement(id) {
    return document.getElementById(id);
  }

  function setText(id, value) {
    var element = getElement(id);
    if (element) element.textContent = value;
  }

  function hideElement(element) {
    if (element) element.setAttribute('hidden', '');
  }

  function showElement(element) {
    if (element) element.removeAttribute('hidden');
  }
// Sidebar
 
  var sidebar = getElement('dashboard-sidebar');
  var backdrop = getElement('sidebar-backdrop');
  var openBtn = getElement('open-sidebar-btn');
  var closeBtn = getElement('close-sidebar-btn');
  var collapseBtn = getElement('collapse-sidebar-btn');

  function openSidebar() {
    if (sidebar) sidebar.classList.remove('-translate-x-full');
    showElement(backdrop);
  }

  function closeSidebar() {
    if (sidebar) sidebar.classList.add('-translate-x-full');
    hideElement(backdrop);
  }

  if (openBtn) openBtn.addEventListener('click', openSidebar);
  if (closeBtn) closeBtn.addEventListener('click', closeSidebar);
  if (backdrop) backdrop.addEventListener('click', closeSidebar);

  if (collapseBtn && sidebar) {
    collapseBtn.addEventListener('click', function () {
      sidebar.classList.toggle('sidebar-collapsed');
      document.body.classList.toggle('sidebar-collapsed');
    });
  }
 // Account Dropdown
 
  var accountBtn = getElement('account-menu-btn');
  var accountDropdown = getElement('account-dropdown');

  if (accountBtn && accountDropdown) {
    accountBtn.addEventListener('click', function (event) {
      event.stopPropagation();

      var isHidden = accountDropdown.hasAttribute('hidden');

      if (isHidden) {
        showElement(accountDropdown);
        accountBtn.setAttribute('aria-expanded', 'true');
      } else {
        hideElement(accountDropdown);
        accountBtn.setAttribute('aria-expanded', 'false');
      }
    });

    document.addEventListener('click', function (event) {
      if (
        !accountBtn.contains(event.target) &&
        !accountDropdown.contains(event.target)
      ) {
        hideElement(accountDropdown);
        accountBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }
 // Toast Notifications
   var toast = getElement('proto-toast');
  var toastMsg = getElement('proto-toast-msg');
  var closeToastBtn = getElement('close-proto-toast');
  var toastTimer = null;

  if (closeToastBtn) {
    closeToastBtn.addEventListener('click', function () {
      hideElement(toast);

      if (toastTimer) {
        clearTimeout(toastTimer);
      }
    });
  }

  function showToast(message) {
    if (!toast || !toastMsg) return;

    toastMsg.textContent = message;
    showElement(toast);

    if (toastTimer) clearTimeout(toastTimer);

    toastTimer = setTimeout(function () {
      hideElement(toast);
    }, 4500);
  }

  // =========================================================
  // Volunteer Skills
  // =========================================================

  var volunteerSkills = [
    'Teaching',
    'Digital Literacy',
    'Communication',
    'Event Management',
    'Basic Computer Skills'
  ];

  // =========================================================
  // Sample Opportunities Dataset
  // =========================================================

  var opportunities = [
    {
      id: 'opp-1',
      title: 'Digital Literacy Teaching',
      ngo: 'Vidya Setu Foundation',
      ngoInitials: 'VS',
      location: 'Bengaluru, Karnataka',
      category: 'Education',
      workType: 'On-site',
      availability: 'Weekends',
      skills: ['Digital Literacy', 'Teaching', 'Communication'],
      dateTime: '20 Dec 2026 · 10:00 AM – 2:00 PM (4 hrs)',
      isUpcoming: true,
      positions: 6,
      deadline: '18 Dec 2026',
      status: 'Open',
      shortDesc: 'Guide rural school students through foundational computer literacy, safe internet usage, and spreadsheet basics.',
      responsibilities: [
        'Lead small-group computer lab sessions',
        'Assist students with hands-on exercises',
        'Track attendance and progress'
      ],
      benefits: [
        'Verified volunteer certificate',
        'Hands-on mentoring experience',
        'Community impact report'
      ],
      contact: 'volunteer.desk@vidyasetu.example.in'
    },
    {
      id: 'opp-2',
      title: 'Community Health Awareness',
      ngo: 'Arogya Gramin Trust',
      ngoInitials: 'AG',
      location: 'Davangere, Karnataka',
      category: 'Healthcare',
      workType: 'On-site',
      availability: 'This Week',
      skills: ['Communication', 'First Aid'],
      dateTime: '22 Dec 2026 · 09:00 AM – 12:00 PM (3 hrs)',
      isUpcoming: true,
      positions: 8,
      deadline: '19 Dec 2026',
      status: 'Pending',
      shortDesc: 'Support community health workers in conducting preventive hygiene workshops and wellness kit distribution.',
      responsibilities: [
        'Facilitate hygiene awareness Q&A',
        'Distribute multilingual health booklets',
        'Assist clinic registration desk'
      ],
      benefits: [
        'Public health outreach training',
        'Verified volunteer hours',
        'Letter of appreciation'
      ],
      contact: 'outreach@arogyagramin.example.in'
    },
    {
      id: 'opp-3',
      title: 'Tree Plantation Drive',
      ngo: 'Harit Kranti Collective',
      ngoInitials: 'HK',
      location: 'Pune, Maharashtra',
      category: 'Environment',
      workType: 'On-site',
      availability: 'Weekends',
      skills: ['Field Teamwork', 'Event Management'],
      dateTime: '27 Dec 2026 · 07:00 AM – 12:00 PM (5 hrs)',
      isUpcoming: true,
      positions: 15,
      deadline: '24 Dec 2026',
      status: 'Open',
      shortDesc: 'Coordinate sapling distribution, watering schedules, and volunteer team check-ins at the community greenbelt.',
      responsibilities: [
        'Organize sapling batches by zone',
        'Guide new volunteers on planting care',
        'Log GPS tag counts'
      ],
      benefits: [
        'Ecological conservation workshop',
        'Verified 5 volunteer hours',
        'Team leadership experience'
      ],
      contact: 'greenbelt@haritkranti.example.in'
    },
    {
      id: 'opp-4',
      title: 'Weekend STEM Mentoring',
      ngo: 'Vidya Setu Foundation',
      ngoInitials: 'VS',
      location: 'Bengaluru, Karnataka',
      category: 'Education',
      workType: 'Hybrid',
      availability: 'Weekends',
      skills: ['Teaching', 'Communication'],
      dateTime: '19 Dec 2026 · 10:00 AM – 1:00 PM (3 hrs)',
      isUpcoming: true,
      positions: 4,
      deadline: '15 Dec 2026',
      status: 'Accepted',
      shortDesc: 'Mentor high-school students in foundational mathematics and science problem-solving with interactive kits.',
      responsibilities: [
        'Conduct 90-minute concept sessions',
        'Review weekly practice sheets',
        'Share feedback with coordinators'
      ],
      benefits: [
        'Curriculum facilitation toolkit',
        'Verified volunteer hours',
        'Long-term mentoring badge'
      ],
      contact: 'stem@vidyasetu.example.in'
    },
    {
      id: 'opp-5',
      title: 'NGO Impact Storytelling Support',
      ngo: 'Seva Sadan Community Trust',
      ngoInitials: 'SS',
      location: 'Remote',
      category: 'Community Development',
      workType: 'Remote',
      availability: 'Flexible',
      skills: ['Communication', 'Digital Literacy'],
      dateTime: 'Flexible · 4 hrs / week',
      isUpcoming: true,
      positions: 3,
      deadline: '30 Dec 2026',
      status: 'Open',
      shortDesc: 'Help edit quarterly community impact newsletters and format field beneficiary stories for public transparency.',
      responsibilities: [
        'Proofread field coordinator notes',
        'Structure impact summaries',
        'Ensure respectful, accurate language'
      ],
      benefits: [
        'Remote flexibility',
        'Editorial portfolio piece',
        'Verified volunteer hours'
      ],
      contact: 'editorial@sevasadan.example.in'
    },
    {
      id: 'opp-6',
      title: 'Animal Shelter Care & Feeding',
      ngo: 'Prani Mitra Foundation',
      ngoInitials: 'PM',
      location: 'Pune, Maharashtra',
      category: 'Animal Welfare',
      workType: 'On-site',
      availability: 'Weekends',
      skills: ['Field Teamwork', 'First Aid'],
      dateTime: '28 Dec 2026 · 08:00 AM – 11:30 AM (3.5 hrs)',
      isUpcoming: true,
      positions: 5,
      deadline: '25 Dec 2026',
      status: 'Open',
      shortDesc: 'Assist shelter staff with morning feeding routines, kennel sanitization, and socialization for rescued animals.',
      responsibilities: [
        'Prepare morning nutrition bowls',
        'Support basic grooming and walking',
        'Update daily care logs'
      ],
      benefits: [
        'Animal handling orientation',
        'Verified volunteer hours',
        'Community badge'
      ],
      contact: 'care@pranimitra.example.in'
    },
    {
      id: 'opp-7',
      title: 'Watershed Survey Assistant',
      ngo: 'Harit Kranti Collective',
      ngoInitials: 'HK',
      location: 'Pune, Maharashtra',
      category: 'Environment',
      workType: 'On-site',
      availability: 'Weekends',
      skills: ['Field Teamwork'],
      dateTime: '29 Nov 2026 · Completed',
      isUpcoming: false,
      positions: 4,
      deadline: '22 Nov 2026',
      status: 'Rejected',
      shortDesc: 'Supported baseline water-table measurements and village tank mapping with environmental engineers.',
      responsibilities: [
        'Record field observations',
        'Assist survey team'
      ],
      benefits: [
        'Field research exposure'
      ],
      contact: 'water@haritkranti.example.in'
    },
    {
      id: 'opp-8',
      title: 'Rural Women Entrepreneurship Fair',
      ngo: 'Gramin Kaushal Kendra',
      ngoInitials: 'GK',
      location: 'Davangere, Karnataka',
      category: 'Community Development',
      workType: 'On-site',
      availability: 'Weekends',
      skills: ['Event Management', 'Communication'],
      dateTime: '10 Nov 2026 · Closed',
      isUpcoming: false,
      positions: 10,
      deadline: '05 Nov 2026',
      status: 'Closed',
      shortDesc: 'Helped local self-help groups set up exhibition stalls and manage visitor guidance during the annual fair.',
      responsibilities: [
        'Coordinate stall setup',
        'Assist visitors and artisans'
      ],
      benefits: [
        'Event operations experience'
      ],
      contact: 'events@graminkaushal.example.in'
    }
  ];
 // Application & Rendering State
 
  var showLimit = 6;
  var activeStatusTab = 'all';
  var activeOppId = null;

  var oppGrid = getElement('opp-grid');
  var oppEmpty = getElement('opp-empty');
  var oppLoading = getElement('opp-loading');
  var loadMoreBtn = getElement('load-more-btn');
  var paginationBar = getElement('pagination-bar');
  var resultsCount = getElement('results-count');
 // Statistics
  function updateStatistics() {
    var totalOpen = opportunities.filter(function (opp) {
      return opp.status === 'Open';
    }).length;

    var matchingSkills = opportunities.filter(function (opp) {
      return opp.status === 'Open' &&
        opp.skills.some(function (skill) {
          return volunteerSkills.indexOf(skill) !== -1;
        });
    }).length;

    var appsSubmitted = opportunities.filter(function (opp) {
      return (
        opp.status === 'Pending' ||
        opp.status === 'Accepted' ||
        opp.status === 'Rejected'
      );
    }).length;

    var upcomingAccepted = opportunities.filter(function (opp) {
      return opp.status === 'Accepted' && opp.isUpcoming;
    }).length;

    setText('stat-total', String(totalOpen));
    setText('stat-matching', String(matchingSkills));
    setText('stat-submitted', String(appsSubmitted));
    setText('stat-upcoming', String(upcomingAccepted));
  }
 // Status Badges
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

    if (status === 'Closed') {
      return {
        cls: 'bg-light-surface-container text-light-on-surface-variant',
        label: 'Closed'
      };
    }

    return null;
  }
  // Filtering
 
  function getFilterValue(id, defaultValue) {
    var element = getElement(id);
    return element ? element.value : defaultValue;
  }

  function getFilteredOpportunities() {
    var q = getFilterValue('opp-search', '').trim().toLowerCase();
    var loc = getFilterValue('filter-location', 'all');
    var cat = getFilterValue('filter-category', 'all');
    var skill = getFilterValue('filter-skill', 'all');
    var avail = getFilterValue('filter-availability', 'all');
    var work = getFilterValue('filter-worktype', 'all');

    return opportunities.filter(function (opp) {
      var matchQ =
        !q ||
        opp.title.toLowerCase().indexOf(q) !== -1 ||
        opp.ngo.toLowerCase().indexOf(q) !== -1 ||
        opp.shortDesc.toLowerCase().indexOf(q) !== -1;

      var matchLoc = loc === 'all' || opp.location === loc;
      var matchCat = cat === 'all' || opp.category === cat;
      var matchSkill = skill === 'all' || opp.skills.indexOf(skill) !== -1;
      var matchAvail = avail === 'all' || opp.availability === avail;
      var matchWork = work === 'all' || opp.workType === work;

      var matchStatus = true;

      if (activeStatusTab === 'Applied') {
        matchStatus =
          opp.status === 'Pending' ||
          opp.status === 'Accepted' ||
          opp.status === 'Rejected';
      } else if (activeStatusTab !== 'all') {
        matchStatus = opp.status === activeStatusTab;
      }

      return (
        matchQ &&
        matchLoc &&
        matchCat &&
        matchSkill &&
        matchAvail &&
        matchWork &&
        matchStatus
      );
    });
  }
// Opportunity Card Rendering
 function createOpportunityCard(opp) {
    var card = document.createElement('article');

    card.className =
      'rounded-xl bg-light-surface-container-lowest border ' +
      'border-light-outline-variant p-gutter-lg shadow-sm flex ' +
      'flex-col justify-between gap-gutter-md';

    var statusInfo = getStatusBadge(opp.status);
    var isAppliedOrClosed = opp.status !== 'Open';

    var applyBtnLabel =
      opp.status === 'Open'
        ? 'Apply Now'
        : opp.status === 'Closed'
          ? 'Closed'
          : opp.status;

    card.innerHTML =
      '<div class="flex flex-col gap-3">' +
        '<div class="flex items-start justify-between gap-2">' +
          '<div class="flex items-center gap-2.5 min-w-0">' +
            '<div class="ngo-initials w-10 h-10 rounded-lg bg-light-primary text-light-on-primary font-label text-label-md flex items-center justify-center shrink-0"></div>' +
            '<div class="min-w-0">' +
              '<p class="ngo-name font-body text-body-sm font-bold text-light-primary truncate"></p>' +
              '<span class="inline-flex items-center gap-1 font-label text-label-sm text-light-on-surface-variant" title="Illustrative verification status for sample NGO">' +
                '<span class="material-symbols-outlined text-label-md text-light-primary" aria-hidden="true">verified</span>' +
                'Verified (Illustrative)' +
              '</span>' +
            '</div>' +
          '</div>' +
          (
            statusInfo
              ? '<span class="px-2.5 py-0.5 rounded-full font-label text-label-sm shrink-0 ' +
                statusInfo.cls + '">' + statusInfo.label + '</span>'
              : '<span class="px-2.5 py-0.5 rounded-full bg-light-surface-container-low font-label text-label-sm text-light-on-surface-variant shrink-0">' +
                opp.workType + '</span>'
          ) +
        '</div>' +
        '<div>' +
          '<h2 class="opportunity-title font-title text-title-lg text-light-on-surface"></h2>' +
          '<p class="opportunity-description font-body text-body-sm text-light-on-surface-variant mt-1"></p>' +
        '</div>' +
        '<div class="skills-slot flex flex-wrap gap-1.5"></div>' +
        '<dl class="grid grid-cols-1 gap-1 pt-2 border-t border-light-outline-variant font-body text-body-sm">' +
          '<div class="flex justify-between gap-2"><dt class="text-light-on-surface-variant">Location</dt><dd class="location-value text-light-on-surface text-right"></dd></div>' +
          '<div class="flex justify-between gap-2"><dt class="text-light-on-surface-variant">Commitment</dt><dd class="commitment-value font-mono text-light-on-surface tabular-nums text-right"></dd></div>' +
          '<div class="flex justify-between gap-2"><dt class="text-light-on-surface-variant">Positions &amp; Deadline</dt><dd class="positions-value font-mono text-light-tertiary tabular-nums text-right"></dd></div>' +
        '</dl>' +
      '</div>' +
      '<div class="flex items-center gap-2 pt-2">' +
        '<button type="button" class="view-details-btn flex-1 px-4 py-2 rounded-full border border-light-outline-variant text-light-primary font-label text-label-md hover:bg-light-secondary-container transition-colors">View Details</button>' +
        '<button type="button" class="apply-now-btn flex-1 px-4 py-2 rounded-full font-label text-label-md transition-colors"></button>' +
      '</div>';

    card.querySelector('.ngo-initials').textContent = opp.ngoInitials;
    card.querySelector('.ngo-name').textContent = opp.ngo;
    card.querySelector('.opportunity-title').textContent = opp.title;
    card.querySelector('.opportunity-description').textContent = opp.shortDesc;
    card.querySelector('.location-value').textContent = opp.location;
    card.querySelector('.commitment-value').textContent = opp.dateTime;
    card.querySelector('.positions-value').textContent =
      opp.positions + ' spots · ' + opp.deadline;

    var skillsSlot = card.querySelector('.skills-slot');

    opp.skills.forEach(function (skill) {
      var tag = document.createElement('span');

      tag.className =
        'px-2 py-0.5 rounded bg-light-surface-container-low ' +
        'font-label text-label-sm text-light-on-surface-variant';

      tag.textContent = skill;
      skillsSlot.appendChild(tag);
    });

    var detailsBtn = card.querySelector('.view-details-btn');

    if (detailsBtn) {
      detailsBtn.addEventListener('click', function () {
        openDetailsModal(opp.id);
      });
    }

    var applyBtn = card.querySelector('.apply-now-btn');

    if (applyBtn) {
      applyBtn.textContent = applyBtnLabel;

      if (isAppliedOrClosed) {
        applyBtn.disabled = true;
        applyBtn.className +=
          ' bg-light-surface-container text-light-on-surface-variant cursor-not-allowed';
      } else {
        applyBtn.className +=
          ' bg-light-primary text-light-on-primary hover:bg-light-on-primary-container';

        applyBtn.addEventListener('click', function () {
          openApplyModal(opp.id);
        });
      }
    }

    return card;
  }
 // Render Opportunities
 
  function renderOpportunities() {
    updateStatistics();

    if (!oppGrid) return;

    var filtered = getFilteredOpportunities();
    var toShow = filtered.slice(0, showLimit);

    oppGrid.innerHTML = '';

    if (filtered.length === 0) {
      hideElement(oppGrid);
      showElement(oppEmpty);
      hideElement(paginationBar);

      if (resultsCount) {
        resultsCount.textContent = '0 opportunities match your filters';
      }

      return;
    }

    hideElement(oppEmpty);
    showElement(oppGrid);

    if (resultsCount) {
      resultsCount.textContent =
        'Showing ' + toShow.length +
        ' of ' + filtered.length +
        ' sample opportunities';
    }

    var remaining = filtered.length - toShow.length;

    if (remaining > 0) {
      showElement(paginationBar);

      if (loadMoreBtn) {
        loadMoreBtn.textContent =
          'Load More Opportunities (' + remaining + ' remaining)';
      }
    } else {
      hideElement(paginationBar);
    }

    toShow.forEach(function (opp) {
      oppGrid.appendChild(createOpportunityCard(opp));
    });
  }
 // Details Modal
 var detailsModal = getElement('details-modal');

  function openDetailsModal(oppId) {
    var opp = opportunities.find(function (item) {
      return item.id === oppId;
    });

    if (!opp || !detailsModal) return;

    activeOppId = opp.id;

    setText('dm-category', opp.category);
    setText('dm-worktype', opp.workType);
    setText('dm-title', opp.title);
    setText('dm-ngo', opp.ngo + ' · ' + opp.location);
    setText('dm-desc', opp.shortDesc);
    setText('dm-schedule', opp.dateTime);
    setText('dm-location', opp.location + ' (' + opp.workType + ')');
    setText('dm-deadline', opp.deadline);
    setText('dm-contact', opp.contact);

    var respList = getElement('dm-responsibilities');

    if (respList) {
      respList.innerHTML = '';

      opp.responsibilities.forEach(function (responsibility) {
        var li = document.createElement('li');
        li.textContent = responsibility;
        respList.appendChild(li);
      });
    }

    var benList = getElement('dm-benefits');

    if (benList) {
      benList.innerHTML = '';

      opp.benefits.forEach(function (benefit) {
        var li = document.createElement('li');
        li.textContent = benefit;
        benList.appendChild(li);
      });
    }

    var skWrap = getElement('dm-skills');

    if (skWrap) {
      skWrap.innerHTML = '';

      opp.skills.forEach(function (skill) {
        var span = document.createElement('span');

        span.className =
          'px-2.5 py-1 rounded-full bg-light-primary-container ' +
          'text-light-on-primary-container font-label text-label-sm';

        span.textContent = skill;
        skWrap.appendChild(span);
      });
    }

    var dmApplyBtn = getElement('dm-apply-btn');

    if (dmApplyBtn) {
      if (opp.status !== 'Open') {
        dmApplyBtn.disabled = true;

        dmApplyBtn.textContent =
          opp.status === 'Closed'
            ? 'Applications Closed'
            : 'Already ' + opp.status;

        dmApplyBtn.className =
          'px-5 py-2 rounded-full bg-light-surface-container ' +
          'text-light-on-surface-variant font-label text-label-md cursor-not-allowed';
      } else {
        dmApplyBtn.disabled = false;
        dmApplyBtn.textContent = 'Apply Now';

        dmApplyBtn.className =
          'px-5 py-2 rounded-full bg-light-primary ' +
          'text-light-on-primary font-label text-label-md';
      }
    }

    showElement(detailsModal);
  }

  function closeDetailsModal() {
    hideElement(detailsModal);
  }

  var closeDetailsBtn = getElement('close-details-modal');
  var cancelDetailsBtn = getElement('cancel-details-modal');
  var dmApplyBtn = getElement('dm-apply-btn');

  if (closeDetailsBtn) {
    closeDetailsBtn.addEventListener('click', closeDetailsModal);
  }

  if (cancelDetailsBtn) {
    cancelDetailsBtn.addEventListener('click', closeDetailsModal);
  }

  if (dmApplyBtn) {
    dmApplyBtn.addEventListener('click', function () {
      closeDetailsModal();

      if (activeOppId) {
        openApplyModal(activeOppId);
      }
    });
  }
 // Application Modal
 
  var applyModal = getElement('apply-modal');

  function openApplyModal(oppId) {
    var opp = opportunities.find(function (item) {
      return item.id === oppId;
    });

    if (!opp || opp.status !== 'Open' || !applyModal) return;

    activeOppId = opp.id;

    setText('am-opp-title', opp.title);
    setText('am-opp-ngo', opp.ngo + ' · ' + opp.location);
    setText('am-opp-schedule', opp.dateTime);

    var messageField = getElement('am-message');

    if (messageField) {
      messageField.value = '';
    }

    showElement(applyModal);
  }

  function closeApplyModal() {
    hideElement(applyModal);
  }

  var closeApplyBtn = getElement('close-apply-modal');
  var cancelApplyBtn = getElement('cancel-apply-modal');

  if (closeApplyBtn) {
    closeApplyBtn.addEventListener('click', closeApplyModal);
  }

  if (cancelApplyBtn) {
    cancelApplyBtn.addEventListener('click', closeApplyModal);
  }
 // Application Submission

  var applyForm = getElement('apply-form');

  if (applyForm) {
    applyForm.addEventListener('submit', function (event) {
      event.preventDefault();

      var opp = opportunities.find(function (item) {
        return item.id === activeOppId;
      });

      if (!opp || opp.status !== 'Open') {
        closeApplyModal();

        showToast(
          'You have already applied for this opportunity.'
        );

        return;
      }

      // Demo-only status update.
      // A real application requires backend/API integration.
      opp.status = 'Pending';

      closeApplyModal();
      renderOpportunities();

      showToast(
        'Simulated application submitted for "' +
        opp.title +
        '". Status updated to Pending.'
      );
    });
  }
 // Search and Filters
 
  var filterIds = [
    'opp-search',
    'filter-location',
    'filter-category',
    'filter-skill',
    'filter-availability',
    'filter-worktype'
  ];

  filterIds.forEach(function (id) {
    var element = getElement(id);

    if (!element) return;

    element.addEventListener('input', function () {
      showLimit = 6;
      renderOpportunities();
    });

    element.addEventListener('change', function () {
      showLimit = 6;
      renderOpportunities();
    });
  });
 // Reset Filters
 
  function resetAllFilters() {
    var search = getElement('opp-search');
    var location = getElement('filter-location');
    var category = getElement('filter-category');
    var skill = getElement('filter-skill');
    var availability = getElement('filter-availability');
    var worktype = getElement('filter-worktype');

    if (search) search.value = '';
    if (location) location.value = 'all';
    if (category) category.value = 'all';
    if (skill) skill.value = 'all';
    if (availability) availability.value = 'all';
    if (worktype) worktype.value = 'all';

    activeStatusTab = 'all';
    showLimit = 6;

    document.querySelectorAll('.status-tab-btn').forEach(function (button) {
      var isAll =
        button.getAttribute('data-status-filter') === 'all';

      button.className =
        'status-tab-btn px-3.5 py-1.5 rounded-full font-label text-label-sm ' +
        (
          isAll
            ? 'bg-light-primary text-light-on-primary'
            : 'bg-light-surface-container-low text-light-on-surface-variant hover:text-light-primary'
        );
    });

    renderOpportunities();
  }

  var clearFiltersBtn = getElement('clear-filters-btn');
  var emptyResetBtn = getElement('empty-reset-btn');

  if (clearFiltersBtn) {
    clearFiltersBtn.addEventListener('click', resetAllFilters);
  }

  if (emptyResetBtn) {
    emptyResetBtn.addEventListener('click', resetAllFilters);
  }
 // Status Tabs
 
  document.querySelectorAll('.status-tab-btn').forEach(function (button) {
    button.addEventListener('click', function () {
      activeStatusTab =
        button.getAttribute('data-status-filter') || 'all';

      document.querySelectorAll('.status-tab-btn').forEach(function (item) {
        item.className =
          'status-tab-btn px-3.5 py-1.5 rounded-full font-label text-label-sm ' +
          'bg-light-surface-container-low text-light-on-surface-variant hover:text-light-primary';
      });

      button.className =
        'status-tab-btn px-3.5 py-1.5 rounded-full font-label text-label-sm ' +
        'bg-light-primary text-light-on-primary';

      showLimit = 6;
      renderOpportunities();
    });
  });
 // Load More
  if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', function () {
      showLimit += 6;
      renderOpportunities();
    });
  }
 // Simulate Loading
 
  var simulateLoadingBtn = getElement('simulate-loading-btn');

  if (simulateLoadingBtn) {
    simulateLoadingBtn.addEventListener('click', function () {
      hideElement(oppGrid);
      hideElement(oppEmpty);
      showElement(oppLoading);

      simulateLoadingBtn.disabled = true;

      setTimeout(function () {
        hideElement(oppLoading);
        simulateLoadingBtn.disabled = false;
        renderOpportunities();
      }, 700);
    });
  }
  // Modal Keyboard Support
 
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      closeDetailsModal();
      closeApplyModal();
      closeSidebar();

      if (accountDropdown) {
        hideElement(accountDropdown);
      }

      if (accountBtn) {
        accountBtn.setAttribute('aria-expanded', 'false');
      }
    }
  });

  // =========================================================
  // Dynamic Volunteer Identity
  // Flask/Jinja-ready server-rendered identity fields
  // =========================================================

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

    document.querySelectorAll(
      '[data-flask-field="user.full_name"]'
    ).forEach(function (element) {
      element.textContent = cleanName;
    });

    document.querySelectorAll(
      '[data-flask-field="user.initials"]'
    ).forEach(function (element) {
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

    applyVolunteerIdentity(
      serverName || 'Volunteer Account'
    );
  }

  // Initialize Page
  
  initDynamicVolunteer();
  renderOpportunities();

})();
