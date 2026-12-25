
(function () {
  'use strict';

  // DOM helpers
  function $(id) {
    return document.getElementById(id);
  }

  function on(id, event, handler) {
    var el = $(id);
    if (el) el.addEventListener(event, handler);
  }

  function setText(id, value) {
    var el = $(id);
    if (el) el.textContent = value;
  }

  function setHidden(id, hidden) {
    var el = $(id);
    if (el) el.toggleAttribute('hidden', hidden);
  }

  function localISO(date) {
    return date.getFullYear() + '-' +
      String(date.getMonth() + 1).padStart(2, '0') + '-' +
      String(date.getDate()).padStart(2, '0');
  }

  var today = new Date();
  var TODAY_ISO = localISO(today);

  // Responsive Sidebar
  var sidebar = $('dashboard-sidebar');
  var backdrop = $('sidebar-backdrop');

  function openSidebar() {
    if (sidebar) sidebar.classList.remove('-translate-x-full');
    if (backdrop) backdrop.removeAttribute('hidden');
  }

  function closeSidebar() {
    if (sidebar) sidebar.classList.add('-translate-x-full');
    if (backdrop) backdrop.setAttribute('hidden', '');
  }

  on('open-sidebar-btn', 'click', openSidebar);
  on('close-sidebar-btn', 'click', closeSidebar);
  on('sidebar-backdrop', 'click', closeSidebar);

  on('collapse-sidebar-btn', 'click', function () {
    if (sidebar) sidebar.classList.toggle('lg:hidden');
  });

  // Account Dropdown
  var accountBtn = $('account-menu-btn');
  var accountDropdown = $('account-dropdown');

  if (accountBtn && accountDropdown) {
    accountBtn.addEventListener('click', function () {
      var isHidden = accountDropdown.hasAttribute('hidden');

      accountDropdown.toggleAttribute('hidden', !isHidden);
      accountBtn.setAttribute('aria-expanded', String(isHidden));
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

  // Toast
  var toast = $('proto-toast');
  var toastMsg = $('proto-toast-msg');

  function showToast(message) {
    if (!toast || !toastMsg) return;
    toastMsg.textContent = message;
    toast.removeAttribute('hidden');
  }

  on('close-proto-toast', 'click', function () {
    if (toast) toast.setAttribute('hidden', '');
  });

  // Demo Schedule Data
  var activities = [
    {
      id: 'act-1',
      title: 'Digital Literacy Workshop',
      ngo: 'Vidya Setu Foundation',
      dateISO: '2026-12-19',
      dateLabel: '19 Dec 2026',
      timeLabel: '10:00 AM – 1:30 PM',
      hours: 3.5,
      location: 'Bengaluru, Karnataka',
      venue: 'Vidya Setu Learning Centre, Malleswaram, Bengaluru',
      role: 'Lab Mentor',
      status: 'Scheduled',
      happeningSoon: true,
      reminder: '24h & 2h email/SMS reminders active',
      description: 'Facilitate hands-on computer basics, safe browsing habits, and spreadsheet exercises for rural high-school learners.',
      skills: ['Digital Literacy', 'Teaching', 'Communication'],
      responsibilities: [
        'Guide 6 students at lab workstations',
        'Review practice worksheets',
        'Share session notes with lead coordinator'
      ],
      contact: 'Meera Nair · volunteer.desk@vidyasetu.example.in'
    },
    {
      id: 'act-2',
      title: 'Community Food Distribution',
      ngo: 'Seva Sadan Community Trust',
      dateISO: '2026-12-22',
      dateLabel: '22 Dec 2026',
      timeLabel: '08:30 AM – 12:30 PM',
      hours: 4,
      location: 'Bengaluru, Karnataka',
      venue: 'Seva Sadan Community Kitchen, Indiranagar',
      role: 'Logistics Coordinator',
      status: 'Scheduled',
      happeningSoon: false,
      reminder: '24h reminder scheduled',
      description: 'Organise nutritious meal kits, verify distribution tokens, and support senior citizens at the morning community drive.',
      skills: ['Event Management', 'Communication'],
      responsibilities: [
        'Verify morning meal kit counts',
        'Coordinate queue assistance',
        'Log distribution totals'
      ],
      contact: 'Rohan Kulkarni · kitchen@sevasadan.example.in'
    },
    {
      id: 'act-3',
      title: 'Environmental Awareness Drive',
      ngo: 'Harit Kranti Collective',
      dateISO: '2026-12-27',
      dateLabel: '27 Dec 2026',
      timeLabel: '07:00 AM – 11:00 AM',
      hours: 4,
      location: 'Pune, Maharashtra',
      venue: 'Baner Hill Community Greenbelt, Pune',
      role: 'Greenbelt Lead',
      status: 'Scheduled',
      happeningSoon: false,
      reminder: '24h reminder scheduled',
      description: 'Lead neighbourhood waste-segregation awareness walks and support sapling care tagging with local citizen groups.',
      skills: ['Field Teamwork', 'Event Management'],
      responsibilities: [
        'Check in morning volunteer batch',
        'Distribute segregation pamphlets',
        'Update sapling GPS logs'
      ],
      contact: 'Ananya Deshmukh · greenbelt@haritkranti.example.in'
    },
    {
      id: 'act-4',
      title: 'Weekend STEM Mentoring',
      ngo: 'Vidya Setu Foundation',
      dateISO: '2026-12-06',
      dateLabel: '06 Dec 2026',
      timeLabel: '10:00 AM – 1:30 PM',
      hours: 3.5,
      location: 'Online',
      venue: 'Online · NGO Connect Virtual Classroom',
      role: 'STEM Tutor',
      status: 'Attended',
      happeningSoon: false,
      reminder: 'Completed',
      description: 'Conducted an interactive online problem-solving session on foundational algebra and science concepts.',
      skills: ['Teaching', 'Communication'],
      responsibilities: [
        'Lead 90-minute concept review',
        'Answer student questions'
      ],
      contact: 'Meera Nair · stem@vidyasetu.example.in'
    },
    {
      id: 'act-5',
      title: 'Preventive Hygiene Camp',
      ngo: 'Arogya Gramin Trust',
      dateISO: '2026-11-24',
      dateLabel: '24 Nov 2026',
      timeLabel: '09:00 AM – 1:00 PM',
      hours: 4,
      location: 'Davangere, Karnataka',
      venue: 'Arogya Gramin Mobile Clinic, Davangere',
      role: 'Registration Support',
      status: 'Attended',
      happeningSoon: false,
      reminder: 'Completed',
      description: 'Assisted clinic nurses with patient check-ins and distributed multilingual preventive hygiene kits.',
      skills: ['Communication', 'First Aid'],
      responsibilities: [
        'Manage registration desk',
        'Distribute hygiene booklets'
      ],
      contact: 'Dr. Kavita Rao · outreach@arogyagramin.example.in'
    },
    {
      id: 'act-6',
      title: 'Watershed Survey Briefing',
      ngo: 'Harit Kranti Collective',
      dateISO: '2026-12-10',
      dateLabel: '10 Dec 2026',
      timeLabel: '04:00 PM – 5:30 PM',
      hours: 1.5,
      location: 'Online',
      venue: 'Online · Coordinator Briefing',
      role: 'Field Volunteer',
      status: 'Cancelled',
      happeningSoon: false,
      reminder: 'Cancelled by NGO',
      description: 'Pre-survey orientation session rescheduled due to regional weather advisory.',
      skills: ['Field Teamwork'],
      responsibilities: ['Attend survey protocol briefing'],
      contact: 'Ananya Deshmukh · water@haritkranti.example.in'
    }
  ];

  // Calendar State
  var currentYear = today.getFullYear();
  var currentMonth = today.getMonth();

  function getSundayStart(date) {
    var result = new Date(Date.UTC(
      date.getFullYear(),
      date.getMonth(),
      date.getDate()
    ));
    result.setUTCDate(result.getUTCDate() - result.getUTCDay());
    return result;
  }

  var currentWeekStart = getSundayStart(today);
  var calView = 'month';
  var previewEmptyMode = false;

  var monthNames = [
    'January', 'February', 'March', 'April',
    'May', 'June', 'July', 'August',
    'September', 'October', 'November', 'December'
  ];

  function getStatusBadge(status) {
    if (status === 'Scheduled') {
      return {
        cls: 'bg-light-tertiary-container text-light-on-tertiary-container',
        dot: 'bg-accent',
        label: 'Scheduled'
      };
    }

    if (status === 'Attended') {
      return {
        cls: 'bg-light-primary-container text-light-on-primary-container',
        dot: 'bg-light-primary',
        label: 'Attended'
      };
    }

    if (status === 'Cancelled' || status === 'Absent') {
      return {
        cls: 'bg-light-error-container text-light-on-error-container',
        dot: 'bg-light-error',
        label: status
      };
    }

    return {
      cls: 'bg-light-surface-container text-light-on-surface-variant',
      dot: 'bg-light-outline',
      label: status
    };
  }

  function updateStats() {
    var scheduled = activities.filter(function (activity) {
      return activity.status === 'Scheduled' &&
        activity.dateISO >= TODAY_ISO;
    });

    var completed = activities.filter(function (activity) {
      return activity.status === 'Attended';
    });

    var totalHours = completed.reduce(function (sum, activity) {
      return sum + activity.hours;
    }, 0);

    var monthPrefix = TODAY_ISO.slice(0, 7) + '-';

    var monthHours = activities.filter(function (activity) {
      return activity.dateISO.indexOf(monthPrefix) === 0 &&
        activity.status === 'Attended';
    }).reduce(function (sum, activity) {
      return sum + activity.hours;
    }, 0);

    setText('stat-upcoming', String(scheduled.length));
    setText('stat-completed', String(completed.length));
    setText('stat-total-hours', totalHours.toFixed(1) + ' hrs');
    setText('stat-month-hours', monthHours.toFixed(1) + ' hrs');

    scheduled.sort(function (a, b) {
      return a.dateISO.localeCompare(b.dateISO);
    });

    var nextShift = scheduled[0];

    setText(
      'header-next-summary',
      nextShift
        ? nextShift.dateLabel + ' · ' + nextShift.title
        : 'No upcoming shifts'
    );
  }

  function getFilteredActivities() {
    if (previewEmptyMode) return [];

    var search = $('sched-search');
    var status = $('filter-status');

    var query = search ? search.value.trim().toLowerCase() : '';
    var statusValue = status ? status.value : 'all';

    return activities.filter(function (activity) {
      var searchable = [
        activity.title,
        activity.ngo,
        activity.location
      ].join(' ').toLowerCase();

      var matchesQuery = !query || searchable.indexOf(query) !== -1;
      var matchesStatus = statusValue === 'all' ||
        activity.status === statusValue;

      return matchesQuery && matchesStatus;
    });
  }

  function pad2(number) {
    return number < 10 ? '0' + number : String(number);
  }

  function toISO(year, month, day) {
    return year + '-' + pad2(month + 1) + '-' + pad2(day);
  }

  // Details Modal
  var detailsModal = $('details-modal');
  var activeModalAct = null;

  function openDetailsModal(activityId) {
    var activity = activities.find(function (item) {
      return item.id === activityId;
    });

    if (!activity || !detailsModal) return;

    activeModalAct = activity;

    var badge = getStatusBadge(activity.status);

    setText('dm-ngo', activity.ngo);

    var badgeEl = $('dm-status-badge');
    if (badgeEl) {
      badgeEl.className =
        'px-2.5 py-0.5 rounded-full font-label text-label-sm ' +
        badge.cls;
      badgeEl.textContent = badge.label;
    }

    setHidden(
      'dm-soon-badge',
      !(activity.happeningSoon &&
        activity.status === 'Scheduled' &&
        activity.dateISO >= TODAY_ISO)
    );

    setText('dm-title', activity.title);
    setText('dm-datetime', activity.dateLabel + ' · ' + activity.timeLabel);
    setText('dm-venue', activity.venue);
    setText('dm-role', activity.role);
    setText('dm-reminder', activity.reminder);
    setText('dm-desc', activity.description);
    setText('dm-contact', activity.contact);

    var skillsEl = $('dm-skills');

    if (skillsEl) {
      skillsEl.innerHTML = '';

      activity.skills.forEach(function (skill) {
        var chip = document.createElement('span');
        chip.className =
          'px-2.5 py-0.5 rounded-full bg-light-secondary-container ' +
          'text-light-on-secondary-container font-label text-label-sm';
        chip.textContent = skill;
        skillsEl.appendChild(chip);
      });
    }

    var responsibilitiesEl = $('dm-responsibilities');

    if (responsibilitiesEl) {
      responsibilitiesEl.innerHTML = '';

      activity.responsibilities.forEach(function (responsibility) {
        var li = document.createElement('li');
        li.textContent = responsibility;
        responsibilitiesEl.appendChild(li);
      });
    }

    detailsModal.removeAttribute('hidden');
  }

  function closeDetailsModal() {
    if (detailsModal) detailsModal.setAttribute('hidden', '');
    activeModalAct = null;
  }

  on('close-details-modal', 'click', closeDetailsModal);
  on('dm-close-btn', 'click', closeDetailsModal);

  on('dm-contact-btn', 'click', function () {
    if (!activeModalAct) return;

    showToast(
      'Simulated contact: Coordinator email for ' +
      activeModalAct.ngo + ' is ' + activeModalAct.contact
    );
  });

  // Calendar Rendering
  function renderCalendar() {
    var filtered = getFilteredActivities();

    var monthGrid = $('cal-month-grid');
    var weekView = $('cal-week-view');
    var listView = $('cal-list-view');
    var periodLabel = $('cal-period-label');

    setHidden('cal-month-view', calView !== 'month');
    if (weekView) weekView.toggleAttribute('hidden', calView !== 'week');
    if (listView) listView.toggleAttribute('hidden', calView !== 'list');

    if (calView === 'month') {
      if (!monthGrid || !periodLabel) return;

      periodLabel.textContent =
        monthNames[currentMonth] + ' ' + currentYear;

      monthGrid.innerHTML = '';

      var firstDay = new Date(Date.UTC(
        currentYear, currentMonth, 1
      )).getUTCDay();

      var daysInMonth = new Date(Date.UTC(
        currentYear, currentMonth + 1, 0
      )).getUTCDate();

      for (var blank = 0; blank < firstDay; blank++) {
        var emptyCell = document.createElement('div');
        emptyCell.className =
          'min-h-20 rounded-lg bg-light-surface-container-low/50 p-1.5';
        monthGrid.appendChild(emptyCell);
      }

      for (var day = 1; day <= daysInMonth; day++) {
        var iso = toISO(currentYear, currentMonth, day);
        var isToday = iso === TODAY_ISO;

        var dayActivities = filtered.filter(function (activity) {
          return activity.dateISO === iso;
        });

        var cell = document.createElement('div');

        cell.className =
          'min-h-20 rounded-lg border p-1.5 flex flex-col gap-1 ' +
          (isToday
            ? 'border-light-primary bg-light-primary-container/30'
            : 'border-light-outline-variant bg-light-surface');

        var number = document.createElement('span');
        number.className =
          'font-mono text-label-sm tabular-nums ' +
          (isToday
            ? 'text-light-primary font-bold'
            : 'text-light-on-surface-variant');

        number.textContent = String(day);
        cell.appendChild(number);

        dayActivities.forEach(function (activity) {
          var badge = getStatusBadge(activity.status);
          var pill = document.createElement('button');

          pill.type = 'button';
          pill.className =
            'w-full text-left px-1 sm:px-1.5 py-1 sm:py-0.5 rounded ' +
            'font-label text-label-sm flex items-center justify-center ' +
            'sm:justify-start gap-1 ' + badge.cls;

          pill.title = activity.title + ' (' + activity.status + ')';
          pill.setAttribute(
            'aria-label',
            activity.title + ' (' + activity.status + ')'
          );

          var dot = document.createElement('span');
          dot.className =
            'w-2 h-2 sm:w-1.5 sm:h-1.5 rounded-full shrink-0 ' +
            badge.dot;

          var label = document.createElement('span');
          label.className = 'hidden sm:inline truncate';
          label.textContent = activity.title;

          pill.appendChild(dot);
          pill.appendChild(label);

          pill.addEventListener('click', function () {
            openDetailsModal(activity.id);
          });

          cell.appendChild(pill);
        });

        monthGrid.appendChild(cell);
      }

    } else if (calView === 'week') {
      if (!weekView || !periodLabel) return;

      var endWeek = new Date(
        currentWeekStart.getTime() + 6 * 86400000
      );

      periodLabel.textContent =
        currentWeekStart.getUTCDate() + ' ' +
        monthNames[currentWeekStart.getUTCMonth()].slice(0, 3) +
        ' – ' + endWeek.getUTCDate() + ' ' +
        monthNames[endWeek.getUTCMonth()].slice(0, 3) +
        ' ' + endWeek.getUTCFullYear();

      weekView.innerHTML = '';

      var dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

      for (var i = 0; i < 7; i++) {
        var date = new Date(
          currentWeekStart.getTime() + i * 86400000
        );

        var weekISO = toISO(
          date.getUTCFullYear(),
          date.getUTCMonth(),
          date.getUTCDate()
        );

        var weekActivities = filtered.filter(function (activity) {
          return activity.dateISO === weekISO;
        });

        var column = document.createElement('div');

        column.className =
          'min-h-28 rounded-lg border p-2.5 flex flex-col gap-2 ' +
          (weekISO === TODAY_ISO
            ? 'border-light-primary bg-light-primary-container/30'
            : 'border-light-outline-variant bg-light-surface');

        var header = document.createElement('div');
        header.className =
          'flex items-center justify-between border-b ' +
          'border-light-outline-variant pb-1';

        var dayName = document.createElement('span');
        dayName.className =
          'font-label text-label-sm text-light-on-surface-variant';
        dayName.textContent = dayNames[i];

        var dayNumber = document.createElement('span');
        dayNumber.className =
          'font-mono text-label-md text-light-on-surface';
        dayNumber.textContent = String(date.getUTCDate());

        header.appendChild(dayName);
        header.appendChild(dayNumber);
        column.appendChild(header);

        if (weekActivities.length === 0) {
          var none = document.createElement('span');
          none.className =
            'font-body text-body-sm text-light-on-surface-variant/70';
          none.textContent = 'No shifts';
          column.appendChild(none);
        } else {
          weekActivities.forEach(function (activity) {
            var badge = getStatusBadge(activity.status);
            var button = document.createElement('button');

            button.type = 'button';
            button.className =
              'text-left p-2 rounded-lg ' + badge.cls +
              ' flex flex-col gap-0.5';

            var title = document.createElement('span');
            title.className = 'font-label text-label-sm font-bold';
            title.textContent = activity.title;

            var time = document.createElement('span');
            time.className = 'font-body text-label-sm';
            time.textContent = activity.timeLabel;

            button.appendChild(title);
            button.appendChild(time);

            button.addEventListener('click', function () {
              openDetailsModal(activity.id);
            });

            column.appendChild(button);
          });
        }

        weekView.appendChild(column);
      }

    } else {
      if (!listView || !periodLabel) return;

      periodLabel.textContent = 'All Scheduled & Past Activities';
      listView.innerHTML = '';

      var sorted = filtered.slice().sort(function (a, b) {
        return a.dateISO.localeCompare(b.dateISO);
      });

      if (sorted.length === 0) {
        var emptyMessage = document.createElement('p');
        emptyMessage.className =
          'font-body text-body-sm text-light-on-surface-variant ' +
          'py-4 text-center';
        emptyMessage.textContent =
          'No activities to display in list view.';
        listView.appendChild(emptyMessage);
      } else {
        sorted.forEach(function (activity) {
          var badge = getStatusBadge(activity.status);

          var row = document.createElement('div');
          row.className =
            'p-3 rounded-lg border border-light-outline-variant ' +
            'bg-light-surface flex flex-col sm:flex-row ' +
            'sm:items-center justify-between gap-2';

          var left = document.createElement('div');
          left.className = 'flex items-center gap-3 min-w-0';

          var dot = document.createElement('span');
          dot.className =
            'w-2.5 h-2.5 rounded-full shrink-0 ' + badge.dot;

          var info = document.createElement('div');
          info.className = 'min-w-0';

          var title = document.createElement('p');
          title.className =
            'font-label text-label-lg text-light-on-surface truncate';
          title.textContent = activity.title;

          var subtitle = document.createElement('p');
          subtitle.className =
            'font-body text-body-sm text-light-on-surface-variant';
          subtitle.textContent =
            activity.dateLabel + ' · ' + activity.timeLabel +
            ' · ' + activity.ngo;

          info.appendChild(title);
          info.appendChild(subtitle);
          left.appendChild(dot);
          left.appendChild(info);

          var right = document.createElement('div');
          right.className = 'flex items-center gap-2 shrink-0';

          var statusPill = document.createElement('span');
          statusPill.className =
            'px-2.5 py-0.5 rounded-full font-label text-label-sm ' +
            badge.cls;
          statusPill.textContent = badge.label;

          var detailsButton = document.createElement('button');
          detailsButton.type = 'button';
          detailsButton.className =
            'px-3 py-1.5 rounded-full border ' +
            'border-light-outline-variant font-label text-label-sm ' +
            'text-light-primary hover:bg-light-secondary-container';
          detailsButton.textContent = 'View Details';

          detailsButton.addEventListener('click', function () {
            openDetailsModal(activity.id);
          });

          right.appendChild(statusPill);
          right.appendChild(detailsButton);

          row.appendChild(left);
          row.appendChild(right);
          listView.appendChild(row);
        });
      }
    }
  }

  // Activity Cards
  function buildActivityCard(activity) {
    var card = document.createElement('article');

    card.className =
      'rounded-xl bg-light-surface-container-lowest ' +
      'border border-light-outline-variant p-gutter-lg shadow-sm ' +
      'flex flex-col justify-between gap-gutter-md';

    var badge = getStatusBadge(activity.status);

    var top = document.createElement('div');
    top.className = 'flex flex-col gap-3';

    var badgesRow = document.createElement('div');
    badgesRow.className =
      'flex flex-wrap items-center justify-between gap-2';

    var statusPill = document.createElement('span');
    statusPill.className =
      'px-2.5 py-0.5 rounded-full font-label text-label-sm ' +
      badge.cls;
    statusPill.textContent = badge.label;

    badgesRow.appendChild(statusPill);

    if (
      activity.happeningSoon &&
      activity.status === 'Scheduled' &&
      activity.dateISO >= TODAY_ISO
    ) {
      var soonPill = document.createElement('span');
      soonPill.className =
        'px-2.5 py-0.5 rounded-full bg-accent text-on-accent ' +
        'font-label text-label-sm';
      soonPill.textContent = 'Happening Soon';
      badgesRow.appendChild(soonPill);
    }

    var heading = document.createElement('div');

    var title = document.createElement('h3');
    title.className = 'font-title text-title-lg text-light-on-surface';
    title.textContent = activity.title;

    var ngo = document.createElement('p');
    ngo.className =
      'font-body text-body-sm font-bold text-light-primary mt-0.5';
    ngo.textContent = activity.ngo;

    heading.appendChild(title);
    heading.appendChild(ngo);

    var meta = document.createElement('div');
    meta.className =
      'flex flex-col gap-1.5 text-body-sm ' +
      'text-light-on-surface-variant pt-2 ' +
      'border-t border-light-outline-variant';

    function createMetaRow(symbol, value) {
      var row = document.createElement('span');
      row.className = 'inline-flex items-center gap-1.5';

      var icon = document.createElement('span');
      icon.className =
        'material-symbols-outlined text-label-md text-light-primary';
      icon.setAttribute('aria-hidden', 'true');
      icon.textContent = symbol;

      row.appendChild(icon);
      row.appendChild(document.createTextNode(value));

      return row;
    }

    meta.appendChild(createMetaRow(
      'schedule',
      activity.dateLabel + ' · ' + activity.timeLabel
    ));

    meta.appendChild(createMetaRow(
      'location_on',
      activity.location
    ));

    meta.appendChild(createMetaRow(
      'badge',
      'Role: ' + activity.role
    ));

    top.appendChild(badgesRow);
    top.appendChild(heading);
    top.appendChild(meta);

    var actions = document.createElement('div');
    actions.className =
      'flex flex-wrap items-center justify-between gap-2 pt-2';

    var viewButton = document.createElement('button');
    viewButton.type = 'button';
    viewButton.className =
      'px-4 py-2 rounded-full bg-light-primary ' +
      'text-light-on-primary font-label text-label-md ' +
      'hover:opacity-95 transition-opacity';
    viewButton.textContent = 'View Details';

    viewButton.addEventListener('click', function () {
      openDetailsModal(activity.id);
    });

    var contactButton = document.createElement('button');
    contactButton.type = 'button';
    contactButton.className =
      'px-4 py-2 rounded-full border ' +
      'border-light-outline-variant bg-light-surface-container-low ' +
      'font-label text-label-md text-light-on-surface ' +
      'hover:bg-light-secondary-container transition-colors';
    contactButton.textContent = 'Contact NGO';

    contactButton.addEventListener('click', function () {
      showToast(
        'Simulated contact: Coordinator email for ' +
        activity.ngo + ' is ' + activity.contact
      );
    });

    actions.appendChild(viewButton);
    actions.appendChild(contactButton);

    card.appendChild(top);
    card.appendChild(actions);

    return card;
  }

  // Upcoming and Past Sections
  function renderSections() {
    updateStats();
    renderCalendar();

    var filtered = getFilteredActivities();

    var upcoming = filtered.filter(function (activity) {
      return activity.status === 'Scheduled' &&
        activity.dateISO >= TODAY_ISO;
    }).sort(function (a, b) {
      return a.dateISO.localeCompare(b.dateISO);
    });

    var past = filtered.filter(function (activity) {
      return activity.status !== 'Scheduled' ||
        activity.dateISO < TODAY_ISO;
    }).sort(function (a, b) {
      return b.dateISO.localeCompare(a.dateISO);
    });

    var upcomingSection = $('upcoming-section');
    var pastSection = $('past-section');
    var emptySection = $('schedule-empty');
    var upcomingGrid = $('upcoming-grid');
    var pastGrid = $('past-grid');

    if (filtered.length === 0) {
      if (upcomingSection) upcomingSection.setAttribute('hidden', '');
      if (pastSection) pastSection.setAttribute('hidden', '');
      if (emptySection) emptySection.removeAttribute('hidden');

      setHidden(
        'empty-reset-btn',
        previewEmptyMode || activities.length === 0
      );

      return;
    }

    if (emptySection) emptySection.setAttribute('hidden', '');

    if (upcomingSection) {
      upcomingSection.toggleAttribute('hidden', upcoming.length === 0);
    }

    if (pastSection) {
      pastSection.toggleAttribute('hidden', past.length === 0);
    }

    setText('upcoming-count', upcoming.length + ' upcoming');
    setText('past-count', past.length + ' past');

    if (upcomingGrid) {
      upcomingGrid.innerHTML = '';
      upcoming.forEach(function (activity) {
        upcomingGrid.appendChild(buildActivityCard(activity));
      });
    }

    if (pastGrid) {
      pastGrid.innerHTML = '';
      past.forEach(function (activity) {
        pastGrid.appendChild(buildActivityCard(activity));
      });
    }
  }

  // Calendar Navigation
  function syncWeekToMonth() {
    var middle = new Date(
      currentWeekStart.getTime() + 3 * 86400000
    );

    if (
      middle.getUTCFullYear() === currentYear &&
      middle.getUTCMonth() === currentMonth
    ) {
      return;
    }

    var anchor = new Date(Date.UTC(
      currentYear, currentMonth, 1
    ));

    currentWeekStart = new Date(
      anchor.getTime() - anchor.getUTCDay() * 86400000
    );
  }

  function syncMonthToWeek() {
    var middle = new Date(
      currentWeekStart.getTime() + 3 * 86400000
    );

    currentYear = middle.getUTCFullYear();
    currentMonth = middle.getUTCMonth();
  }

  document.querySelectorAll('.cal-view-btn').forEach(function (button) {
    button.addEventListener('click', function () {
      var requestedView = button.getAttribute('data-cal-view');

      if (!['month', 'week', 'list'].includes(requestedView)) return;

      calView = requestedView;

      if (calView === 'week') syncWeekToMonth();

      document.querySelectorAll('.cal-view-btn').forEach(function (item) {
        item.className =
          'cal-view-btn px-3.5 py-1 rounded-full font-label ' +
          'text-label-sm text-light-on-surface-variant ' +
          'hover:text-light-primary';
      });

      button.className =
        'cal-view-btn px-3.5 py-1 rounded-full font-label ' +
        'text-label-sm bg-light-primary text-light-on-primary';

      renderCalendar();
    });
  });

  on('cal-prev-btn', 'click', function () {
    if (calView === 'week') {
      currentWeekStart = new Date(
        currentWeekStart.getTime() - 7 * 86400000
      );
      syncMonthToWeek();
    } else {
      currentMonth--;

      if (currentMonth < 0) {
        currentMonth = 11;
        currentYear--;
      }

      syncWeekToMonth();
    }

    renderCalendar();
  });

  on('cal-next-btn', 'click', function () {
    if (calView === 'week') {
      currentWeekStart = new Date(
        currentWeekStart.getTime() + 7 * 86400000
      );
      syncMonthToWeek();
    } else {
      currentMonth++;

      if (currentMonth > 11) {
        currentMonth = 0;
        currentYear++;
      }

      syncWeekToMonth();
    }

    renderCalendar();
  });

  on('cal-today-btn', 'click', function () {
    currentYear = today.getFullYear();
    currentMonth = today.getMonth();
    currentWeekStart = getSundayStart(today);

    renderCalendar();
  });

  // Search and Filters
  on('sched-search', 'input', renderSections);
  on('filter-status', 'change', renderSections);

  function resetAll() {
    previewEmptyMode = false;

    setText('toggle-empty-demo-btn', 'Preview Empty State');

    var search = $('sched-search');
    var status = $('filter-status');

    if (search) search.value = '';
    if (status) status.value = 'all';

    renderSections();
  }

  on('clear-filters-btn', 'click', resetAll);
  on('empty-reset-btn', 'click', resetAll);

  on('toggle-empty-demo-btn', 'click', function () {
    previewEmptyMode = !previewEmptyMode;

    this.textContent = previewEmptyMode
      ? 'Show Sample Schedule'
      : 'Preview Empty State';

    renderSections();
  });

  // Schedule Download Placeholder
  on('download-schedule-btn', 'click', function () {
    showToast(
      'Simulated export: Calendar schedule (.ics / PDF) ' +
      'download will be generated by the Flask backend.'
    );
  });

  // Dynamic Volunteer Identity (Flask/Jinja Ready)
  function computeInitials(fullName) {
    var parts = String(fullName || '')
      .trim()
      .split(/\s+/)
      .filter(Boolean);

    if (parts.length === 0) return 'VA';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();

    return (
      parts[0][0] + parts[parts.length - 1][0]
    ).toUpperCase();
  }

  function applyVolunteerIdentity(fullName) {
    var cleanName = String(fullName || '').trim() ||
      'Volunteer Account';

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

    applyVolunteerIdentity(serverName || 'Volunteer Account');
  }

  // Initialisation
  initDynamicVolunteer();
  renderSections();

})();
