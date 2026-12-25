
(function () {
  'use strict';

  const STORAGE_KEY = 'ngoConnectMemberDashboard_v1';

  // --------------------------------------------------
  // HELPERS
  // --------------------------------------------------

  const $ = (id) => document.getElementById(id);

  function escapeHTML(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function addListener(id, event, callback) {
    const element = $(id);
    if (element) {
      element.addEventListener(event, callback);
    }
  }

  function setText(id, value) {
    const element = $(id);
    if (element) element.textContent = value;
  }

  function getToday() {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
  }

  // --------------------------------------------------
  // DEFAULT DASHBOARD DATA
  // --------------------------------------------------

  const defaultState = {
    profile: {
      name: 'Meera Nair',
      email: 'meera.nair@vidyasetu.org',
      phone: '+91 98114 22790',
      location: 'Chamoli, Uttarakhand',
      skills: [
        'Community Outreach',
        'Maternal Health Support',
        'Hindi & Garhwali',
        'Workshop Facilitation',
        'Field Reporting'
      ]
    },

    totalHours: 142,
    attendanceSessionsAttended: 24,
    attendanceSessionsTotal: 25,
    completedEventsCount: 14,

    tasks: [
      {
        id: 'TSK-101',
        title: 'Distribute winter learning kits to Gopeshwar primary school',
        project: 'Digital Learning Fellowship',
        priority: 'High',
        dueDate: '2026-12-21',
        status: 'In Progress',
        details: 'Deliver 35 student kits and collect teacher sign-off sheets at the morning assembly.'
      },
      {
        id: 'TSK-102',
        title: 'Conduct weekly maternal nutrition check-in (Ward 3)',
        project: 'Maternal Nutrition & Care',
        priority: 'High',
        dueDate: '2026-12-20',
        status: 'Pending',
        details: 'Follow up with 6 enrolled mothers, record iron supplement adherence, and note clinic transport needs.'
      },
      {
        id: 'TSK-103',
        title: 'Verify handwashing station soap & filter stock',
        project: 'Clean Water & Hygiene Drive',
        priority: 'Medium',
        dueDate: '2026-12-23',
        status: 'Pending',
        details: 'Inspect 3 community water points in Joshimath block and submit restock checklist.'
      },
      {
        id: 'TSK-104',
        title: 'Upload December attendance sheets for bridge classes',
        project: 'Digital Learning Fellowship',
        priority: 'Low',
        dueDate: '2026-12-17',
        status: 'Completed',
        details: 'Scanned and verified student attendance logs for 4 village learning centres.'
      },
      {
        id: 'TSK-105',
        title: 'Coordinate parent orientation session with ASHA worker',
        project: 'Maternal Nutrition & Care',
        priority: 'Medium',
        dueDate: '2026-12-15',
        status: 'Completed',
        details: 'Hosted 22 mothers and caregivers for nutrition awareness session.'
      }
    ],

    projects: [
      {
        id: 'PRJ-01',
        name: 'Digital Learning Fellowship',
        progress: 74,
        responsibility: 'Cluster Learning Centre Liaison & Kit Distribution',
        lead: 'Rohan Mehta',
        team: ['Meera Nair', 'Kavita Rao', 'Bikash Das'],
        status: 'Active'
      },
      {
        id: 'PRJ-02',
        name: 'Maternal Nutrition & Care',
        progress: 62,
        responsibility: 'Weekly Home Visits & Clinic Follow-ups',
        lead: 'Ananya Sharma',
        team: ['Meera Nair', 'Priya Deshmukh'],
        status: 'Active'
      },
      {
        id: 'PRJ-03',
        name: 'Clean Water & Hygiene Drive',
        progress: 88,
        responsibility: 'School WASH Inspection & Community Awareness',
        lead: 'Vikram Kulkarni',
        team: ['Meera Nair', 'Raghav Joshi', 'Bikash Das'],
        status: 'Active'
      }
    ],

    activities: [
      {
        id: 'ACT-01',
        title: 'Gopeshwar Winter Kit Distribution Drive',
        date: '2026-12-21',
        time: '09:00 AM – 01:00 PM',
        location: 'Gopeshwar Hub & Primary School',
        project: 'Digital Learning Fellowship',
        status: 'Confirmed'
      },
      {
        id: 'ACT-02',
        title: 'Maternal Health & Nutrition Community Camp',
        date: '2026-12-24',
        time: '10:30 AM – 03:00 PM',
        location: 'Ward 3 Anganwadi Centre',
        project: 'Maternal Nutrition & Care',
        status: 'Pending RSVP'
      },
      {
        id: 'ACT-03',
        title: 'Year-End Field Team Reflection & Planning',
        date: '2026-12-29',
        time: '02:00 PM – 04:30 PM',
        location: 'Chamoli Regional Office',
        project: 'All Programmes',
        status: 'Confirmed'
      }
    ],

    workHistory: [
      {
        date: '2026-12-17',
        project: 'Digital Learning Fellowship',
        hours: 5.5,
        activity: 'Bridge class attendance audit & teacher check-in'
      },
      {
        date: '2026-12-15',
        project: 'Maternal Nutrition & Care',
        hours: 6.0,
        activity: 'Parent & caregiver nutrition workshop facilitation'
      },
      {
        date: '2026-12-12',
        project: 'Clean Water & Hygiene Drive',
        hours: 4.0,
        activity: 'School biosand filter maintenance & hygiene demo'
      }
    ],

    messages: [
      {
        id: 'MSG-01',
        sender: 'Kavita Rao',
        role: 'Field Teammate',
        time: 'Today, 09:15 AM',
        text: 'Meera, I packed the 35 winter learning kits with your cluster labels. Ready for Monday morning!'
      },
      {
        id: 'MSG-02',
        sender: 'Priya Deshmukh',
        role: 'Health Outreach',
        time: 'Yesterday, 04:40 PM',
        text: 'Updated the Ward 3 mother check-in list — two families requested morning visits before 11 AM.'
      }
    ],

    notifications: [
      {
        id: 'NTF-01',
        type: 'Task',
        title: 'New task assigned: Maternal nutrition check-in (Ward 3)',
        time: '2 hours ago',
        read: false
      },
      {
        id: 'NTF-02',
        type: 'Event',
        title: 'Reminder: Gopeshwar Winter Kit Drive on Dec 21',
        time: '5 hours ago',
        read: false
      },
      {
        id: 'NTF-03',
        type: 'Announcement',
        title: 'Winter learning kits arrived at Chamoli hub',
        time: 'Yesterday',
        read: false
      },
      {
        id: 'NTF-04',
        type: 'Project',
        title: 'Clean Water & Hygiene Drive reached 88% milestone',
        time: '2 days ago',
        read: true
      }
    ],

    settings: {
      availability: 'Available for Field Visits',
      taskAlerts: true,
      eventAlerts: true,
      weeklyDigest: true
    }
  };

  // --------------------------------------------------
  // LOAD AND SAVE DATA
  // --------------------------------------------------

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);

      if (!raw) {
        return JSON.parse(JSON.stringify(defaultState));
      }

      const parsed = JSON.parse(raw);

      if (!parsed || typeof parsed !== 'object') {
        throw new Error('Invalid saved dashboard data.');
      }

      return {
        ...defaultState,
        ...parsed,

        profile: {
          ...defaultState.profile,
          ...(parsed.profile || {}),
          skills: Array.isArray(parsed.profile?.skills)
            ? parsed.profile.skills
            : [...defaultState.profile.skills]
        },

        settings: {
          ...defaultState.settings,
          ...(parsed.settings || {})
        },

        totalHours: Number.isFinite(parsed.totalHours)
          ? parsed.totalHours
          : defaultState.totalHours,

        attendanceSessionsAttended: Number.isFinite(parsed.attendanceSessionsAttended)
          ? parsed.attendanceSessionsAttended
          : defaultState.attendanceSessionsAttended,

        attendanceSessionsTotal: Number.isFinite(parsed.attendanceSessionsTotal)
          ? parsed.attendanceSessionsTotal
          : defaultState.attendanceSessionsTotal,

        completedEventsCount: Number.isFinite(parsed.completedEventsCount)
          ? parsed.completedEventsCount
          : defaultState.completedEventsCount,

        tasks: Array.isArray(parsed.tasks)
          ? parsed.tasks
          : [...defaultState.tasks],

        projects: Array.isArray(parsed.projects)
          ? parsed.projects
          : [...defaultState.projects],

        activities: Array.isArray(parsed.activities)
          ? parsed.activities
          : [...defaultState.activities],

        workHistory: Array.isArray(parsed.workHistory)
          ? parsed.workHistory
          : [...defaultState.workHistory],

        messages: Array.isArray(parsed.messages)
          ? parsed.messages
          : [...defaultState.messages],

        notifications: Array.isArray(parsed.notifications)
          ? parsed.notifications
          : [...defaultState.notifications]
      };

    } catch (error) {
      console.warn('Could not load saved dashboard data:', error);

      return JSON.parse(JSON.stringify(defaultState));
    }
  }

  let state = loadState();
  let selectedTaskId = null;

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      console.error('Could not save dashboard data:', error);
      showToast('Unable to save changes in this browser.');
    }
  }

  // --------------------------------------------------
  // TOAST NOTIFICATIONS
  // --------------------------------------------------

  function showToast(message) {
    const container = $('toast-container');

    if (!container) return;

    const element = document.createElement('div');

    element.className =
      'px-4 py-3 rounded-lg border border-light-primary bg-light-primary text-light-on-primary shadow-lg font-label text-label-md flex items-center gap-2';

    element.innerHTML = `
      <span class="material-symbols-outlined text-title-md" aria-hidden="true">
        check_circle
      </span>
      <span>${escapeHTML(message)}</span>
    `;

    container.appendChild(element);

    setTimeout(() => {
      element.remove();
    }, 3200);
  }

  // --------------------------------------------------
  // STATUS BADGES
  // --------------------------------------------------

  function statusBadge(value) {
    const map = {
      'Completed': 'bg-light-primary-container text-light-on-primary-container',
      'Confirmed': 'bg-light-primary-container text-light-on-primary-container',
      'Active': 'bg-light-primary-container text-light-on-primary-container',
      'In Progress': 'bg-light-secondary-container text-light-on-secondary-container',
      'Pending': 'bg-light-tertiary-container text-light-on-tertiary-container',
      'Pending RSVP': 'bg-light-tertiary-container text-light-on-tertiary-container',
      'High': 'bg-light-error-container text-light-on-error-container',
      'Medium': 'bg-light-tertiary-container text-light-on-tertiary-container',
      'Low': 'bg-light-surface-container text-light-on-surface-variant'
    };

    const className =
      map[value] || 'bg-light-surface-container text-light-on-surface';

    return `
      <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-label-sm font-label whitespace-nowrap ${className}">
        ${escapeHTML(value)}
      </span>
    `;
  }

  // --------------------------------------------------
  // SEARCH
  // --------------------------------------------------

  function getSearchQuery() {
    const desktop = $('global-search-input');
    const mobile = $('mobile-search-input');

    return (
      (desktop?.value || mobile?.value || '')
        .trim()
        .toLowerCase()
    );
  }

  // --------------------------------------------------
  // DASHBOARD KPI CARDS
  // --------------------------------------------------

  function renderKPIs() {
    const assigned = state.tasks.filter(
      task => task.status !== 'Completed'
    ).length;

    const completed = state.tasks.filter(
      task => task.status === 'Completed'
    ).length;

    const attendanceRate = state.attendanceSessionsTotal > 0
      ? Math.round(
          (state.attendanceSessionsAttended /
            state.attendanceSessionsTotal) * 100
        )
      : 0;

    const today = getToday();

    // Count only activities scheduled for today or later.
    const upcomingActivities = state.activities.filter(
      activity => activity.date >= today
    ).length;

    setText('kpi-assigned-tasks', assigned);
    setText('kpi-active-projects', state.projects.length);
    setText('kpi-upcoming-activities', upcomingActivities);
    setText('kpi-completed-tasks', completed);
    setText('kpi-total-hours', `${state.totalHours} hrs`);
    setText('kpi-hours-subtitle', `${attendanceRate}% attendance · Q4`);

    setText('att-rate', `${attendanceRate}%`);
    setText('att-hours-q4', `${state.totalHours} hrs`);

    // Only count events explicitly recorded as completed.
    setText('att-completed-events', state.completedEventsCount);
  }

  // --------------------------------------------------
  // TASKS
  // --------------------------------------------------

  function renderTasks() {
    const query = getSearchQuery();

    const statusFilter = $('task-status-filter');
    const priorityFilter = $('task-priority-filter');

    const statusValue = statusFilter?.value || 'ALL';
    const priorityValue = priorityFilter?.value || 'ALL';

    const filtered = state.tasks.filter(task => {
      if (statusValue !== 'ALL' && task.status !== statusValue) {
        return false;
      }

      if (priorityValue !== 'ALL' && task.priority !== priorityValue) {
        return false;
      }

      if (
        query &&
        !`${task.title} ${task.project} ${task.status}`
          .toLowerCase()
          .includes(query)
      ) {
        return false;
      }

      return true;
    });

    const tbody = $('tasks-tbody');
    const empty = $('tasks-empty');

    if (!tbody || !empty) return;

    if (!filtered.length) {
      tbody.innerHTML = '';
      empty.hidden = false;
      return;
    }

    empty.hidden = true;

    tbody.innerHTML = filtered.map(task => `
      <tr class="hover:bg-light-surface-container-low/60 transition-colors">
        <td class="py-3 px-3 font-label text-label-md text-light-on-surface">
          ${escapeHTML(task.title)}
        </td>

        <td class="py-3 px-3 text-light-on-surface-variant">
          ${escapeHTML(task.project)}
        </td>

        <td class="py-3 px-3">
          ${statusBadge(task.priority)}
        </td>

        <td class="py-3 px-3 font-mono text-label-sm tabular-nums whitespace-nowrap">
          ${escapeHTML(task.dueDate)}
        </td>

        <td class="py-3 px-3">
          ${statusBadge(task.status)}
        </td>

        <td class="py-3 px-3 text-right whitespace-nowrap">
          <button
            type="button"
            data-task-detail="${escapeHTML(task.id)}"
            class="px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm hover:opacity-90"
          >
            View Details
          </button>
        </td>
      </tr>
    `).join('');
  }

  // --------------------------------------------------
  // PROJECTS
  // --------------------------------------------------

  function renderProjects() {
    const container = $('projects-grid');
    if (!container) return;

    const query = getSearchQuery();

    const filtered = state.projects.filter(project => {
      return !query ||
        `${project.name} ${project.responsibility} ${project.lead}`
          .toLowerCase()
          .includes(query);
    });

    container.innerHTML = filtered.map(project => `
      <article class="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-5 flex flex-col justify-between gap-4 h-full">

        <div class="space-y-2.5">
          <div class="flex items-center justify-between gap-2">
            <span class="font-mono text-label-sm text-light-primary">
              ${escapeHTML(project.id)}
            </span>

            ${statusBadge(project.status)}
          </div>

          <h3 class="font-headline text-headline-sm text-light-on-surface">
            ${escapeHTML(project.name)}
          </h3>

          <p class="text-body-sm text-light-on-surface-variant">
            <strong>Your Role:</strong>
            ${escapeHTML(project.responsibility)}
          </p>
        </div>

        <div class="space-y-3 pt-2 border-t border-light-outline-variant">

          <div class="space-y-1">
            <div class="flex justify-between text-label-sm font-label">
              <span class="text-light-on-surface-variant">
                Programme Progress
              </span>

              <span class="font-mono tabular-nums text-light-primary">
                ${Number(project.progress) || 0}%
              </span>
            </div>

            <div class="w-full h-2 rounded-full bg-light-surface-container overflow-hidden">
              <div
                class="h-full rounded-full bg-light-primary"
                style="width: ${Math.min(100, Math.max(0, Number(project.progress) || 0))}%"
              ></div>
            </div>
          </div>

          <div class="text-label-sm text-light-on-surface-variant">
            <p>
              <strong>Lead:</strong>
              ${escapeHTML(project.lead)}
            </p>

            <p>
              <strong>Team:</strong>
              ${escapeHTML(Array.isArray(project.team) ? project.team.join(', ') : '')}
            </p>
          </div>

        </div>
      </article>
    `).join('');
  }

  // --------------------------------------------------
  // ACTIVITIES AND EVENTS
  // --------------------------------------------------

  function renderActivities() {
    const container = $('activities-list');
    if (!container) return;

    const query = getSearchQuery();
    const filter = $('activity-filter')?.value || 'ALL';

    const filtered = state.activities.filter(activity => {
      if (filter !== 'ALL' && activity.status !== filter) {
        return false;
      }

      if (
        query &&
        !`${activity.title} ${activity.location} ${activity.project}`
          .toLowerCase()
          .includes(query)
      ) {
        return false;
      }

      return true;
    });

    container.innerHTML = filtered.length
      ? filtered.map(activity => `
        <article class="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">

          <div class="space-y-1">

            <div class="flex flex-wrap items-center gap-2">
              <span class="font-label text-label-lg text-light-on-surface">
                ${escapeHTML(activity.title)}
              </span>

              ${statusBadge(activity.status)}
            </div>

            <p class="text-label-sm text-light-on-surface-variant">
              <span class="font-mono tabular-nums">
                ${escapeHTML(activity.date)}
              </span>
              · ${escapeHTML(activity.time)}
              · ${escapeHTML(activity.location)}
            </p>

            <p class="text-label-sm text-light-primary">
              ${escapeHTML(activity.project)}
            </p>

          </div>

          <button
            type="button"
            data-toggle-rsvp="${escapeHTML(activity.id)}"
            class="px-3.5 py-1.5 rounded-full border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-sm hover:bg-light-secondary-container shrink-0"
          >
            ${activity.status === 'Confirmed' ? 'Confirmed' : 'Confirm RSVP'}
          </button>

        </article>
      `).join('')
      : `
        <p class="text-body-sm text-light-on-surface-variant py-4 text-center">
          No activities match this filter.
        </p>
      `;
  }

  // --------------------------------------------------
  // WORK HISTORY
  // --------------------------------------------------

  function renderWorkHistory() {
    const container = $('work-history-list');
    if (!container) return;

    container.innerHTML = state.workHistory.slice(0, 5).map(work => `
      <div class="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-3 flex items-center justify-between gap-3">

        <div class="min-w-0">
          <p class="font-label text-label-md text-light-on-surface truncate">
            ${escapeHTML(work.activity)}
          </p>

          <p class="text-label-sm text-light-on-surface-variant">
            ${escapeHTML(work.project)}
            ·
            <span class="font-mono tabular-nums">
              ${escapeHTML(work.date)}
            </span>
          </p>
        </div>

        <span class="px-2.5 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-mono text-label-sm tabular-nums shrink-0">
          ${Number(work.hours) || 0} hrs
        </span>

      </div>
    `).join('');
  }

  // --------------------------------------------------
  // TEAM MESSAGES
  // --------------------------------------------------

  function renderMessages() {
    const container = $('team-messages-list');
    if (!container) return;

    container.innerHTML = state.messages.slice(0, 4).map(message => `
      <div class="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-3.5 space-y-1">

        <div class="flex items-center justify-between gap-2">
          <span class="font-label text-label-md text-light-on-surface">
            ${escapeHTML(message.sender)}
            <span class="text-label-sm font-body text-light-on-surface-variant">
              · ${escapeHTML(message.role)}
            </span>
          </span>

          <span class="font-label text-label-sm text-light-on-surface-variant">
            ${escapeHTML(message.time)}
          </span>
        </div>

        <p class="text-body-sm text-light-on-surface">
          ${escapeHTML(message.text)}
        </p>

      </div>
    `).join('');
  }

  // --------------------------------------------------
  // NOTIFICATIONS
  // --------------------------------------------------

  function renderNotifications() {
    const unreadCount = state.notifications.filter(
      notification => !notification.read
    ).length;

    setText('sidebar-notif-count', unreadCount);
    setText('topbar-notif-badge', unreadCount);

    const badge = $('topbar-notif-badge');
    if (badge) {
      badge.hidden = unreadCount === 0;
    }

    const dropdown = $('notif-dropdown-list');

    if (dropdown) {
      dropdown.innerHTML = state.notifications.slice(0, 4).map(notification => `
        <div class="p-2 rounded-lg ${
          notification.read
            ? 'bg-light-surface-container-low'
            : 'bg-light-tertiary-container/50'
        }">

          <p class="font-label text-label-sm text-light-on-surface">
            ${escapeHTML(notification.title)}
          </p>

          <p class="text-label-sm text-light-on-surface-variant">
            ${escapeHTML(notification.type)}
            · ${escapeHTML(notification.time)}
          </p>

        </div>
      `).join('');
    }

    const container = $('notifications-list');
    if (!container) return;

    const filter = $('notif-type-filter')?.value || 'ALL';

    const filtered = state.notifications.filter(notification => {
      return filter === 'ALL' || notification.type === filter;
    });

    container.innerHTML = filtered.length
      ? filtered.map(notification => `
        <div class="rounded-lg border border-light-outline-variant ${
          notification.read
            ? 'bg-light-surface-container-low'
            : 'bg-light-secondary-container/50'
        } p-3.5 flex items-center justify-between gap-3">

          <div class="space-y-0.5">
            <p class="font-label text-label-md text-light-on-surface">
              ${escapeHTML(notification.title)}
            </p>

            <p class="text-label-sm text-light-on-surface-variant">
              ${escapeHTML(notification.type)}
              · ${escapeHTML(notification.time)}
            </p>
          </div>

          ${
            !notification.read
              ? `
                <button
                  type="button"
                  data-mark-read="${escapeHTML(notification.id)}"
                  class="px-3 py-1 rounded-full border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-sm shrink-0"
                >
                  Mark read
                </button>
              `
              : `
                <span class="text-label-sm text-light-on-surface-variant">
                  Read
                </span>
              `
          }

        </div>
      `).join('')
      : `
        <p class="text-body-sm text-light-on-surface-variant py-4 text-center">
          No notifications in this category.
        </p>
      `;
  }

  // --------------------------------------------------
  // PROFILE AND SETTINGS
  // --------------------------------------------------

  function renderProfileAndSettings() {
    const fullName = state.profile.name;
    const firstName = fullName.trim().split(/\s+/)[0] || fullName;

    setText('sidebar-member-name', fullName);
    setText('topbar-greeting', `Good morning, ${firstName}`);
    setText('topbar-profile-name', fullName);
    setText('dropdown-profile-name', fullName);
    setText('overview-heading', `Welcome back, ${fullName}`);
    setText('profile-name-display', fullName);

    setText(
      'profile-contact-display',
      `${state.profile.email} · ${state.profile.phone} · ${state.profile.location}`
    );

    const skillsContainer = $('profile-skills-list');

    if (skillsContainer) {
      skillsContainer.innerHTML = state.profile.skills.map(skill => `
        <span class="px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">
          ${escapeHTML(skill)}
        </span>
      `).join('');
    }

    const availability = $('pref-availability');
    const taskAlerts = $('pref-task-alerts');
    const eventAlerts = $('pref-event-alerts');
    const weeklyDigest = $('pref-weekly-digest');

    if (availability) {
      availability.value = state.settings.availability;
    }

    if (taskAlerts) {
      taskAlerts.checked = !!state.settings.taskAlerts;
    }

    if (eventAlerts) {
      eventAlerts.checked = !!state.settings.eventAlerts;
    }

    if (weeklyDigest) {
      weeklyDigest.checked = !!state.settings.weeklyDigest;
    }
  }

  // --------------------------------------------------
  // RENDER EVERYTHING
  // --------------------------------------------------

  function renderAll() {
    renderKPIs();
    renderTasks();
    renderProjects();
    renderActivities();
    renderWorkHistory();
    renderMessages();
    renderNotifications();
    renderProfileAndSettings();
  }

  // --------------------------------------------------
  // ACCESSIBLE MODALS
  // --------------------------------------------------

  let activeModal = null;
  let lastFocusedEl = null;

  function getModalFocusable(modal) {
    return Array.from(
      modal.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    ).filter(element => element.offsetParent !== null);
  }

  function openModal(id) {
    const modal = $(id);
    if (!modal) return;

    lastFocusedEl = document.activeElement;

    modal.hidden = false;
    activeModal = modal;

    const focusables = getModalFocusable(modal);

    if (focusables.length) {
      focusables[0].focus();
    } else {
      modal.setAttribute('tabindex', '-1');
      modal.focus();
    }
  }

  function closeModal(id) {
    const modal = $(id);
    if (!modal) return;

    modal.hidden = true;

    if (activeModal === modal) {
      activeModal = null;
    }

    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
      lastFocusedEl = null;
    }
  }

  document.querySelectorAll('[data-close-modal]').forEach(button => {
    button.addEventListener('click', () => {
      closeModal(button.getAttribute('data-close-modal'));
    });
  });

  document.querySelectorAll('[role="dialog"][aria-modal="true"]').forEach(modal => {
    modal.addEventListener('click', event => {
      if (event.target === modal) {
        closeModal(modal.id);
      }
    });
  });

  document.addEventListener('keydown', event => {
    if (!activeModal || activeModal.hidden) return;

    if (event.key === 'Escape') {
      event.preventDefault();
      closeModal(activeModal.id);
      return;
    }

    if (event.key === 'Tab') {
      const focusables = getModalFocusable(activeModal);

      if (!focusables.length) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  // --------------------------------------------------
  // TASK DETAIL INTERACTION
  // --------------------------------------------------

  addListener('tasks-tbody', 'click', event => {
    const button = event.target.closest('button[data-task-detail]');

    if (!button) return;

    const task = state.tasks.find(
      item => item.id === button.getAttribute('data-task-detail')
    );

    if (!task) return;

    selectedTaskId = task.id;

    const body = $('task-detail-body');

    if (body) {
      body.innerHTML = `
        <div class="flex flex-wrap items-center gap-2">
          ${statusBadge(task.priority)}
          ${statusBadge(task.status)}
        </div>

        <p class="font-headline text-headline-sm text-light-on-surface">
          ${escapeHTML(task.title)}
        </p>

        <p>
          <strong>Project:</strong>
          ${escapeHTML(task.project)}
        </p>

        <p>
          <strong>Due Date:</strong>
          <span class="font-mono tabular-nums">
            ${escapeHTML(task.dueDate)}
          </span>
        </p>

        <p class="p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant">
          ${escapeHTML(task.details)}
        </p>
      `;
    }

    setText(
      'td-toggle-status-btn',
      task.status === 'Completed' ? 'Reopen Task' : 'Mark Completed'
    );

    openModal('modal-task-detail');
  });

  addListener('td-toggle-status-btn', 'click', () => {
    const task = state.tasks.find(
      item => item.id === selectedTaskId
    );

    if (!task) return;

    task.status = task.status === 'Completed'
      ? 'In Progress'
      : 'Completed';

    saveState();
    renderAll();

    closeModal('modal-task-detail');

    showToast(`Task updated to ${task.status}.`);
  });

  // --------------------------------------------------
  // RSVP TOGGLE
  // --------------------------------------------------

  addListener('activities-list', 'click', event => {
    const button = event.target.closest('button[data-toggle-rsvp]');

    if (!button) return;

    const activity = state.activities.find(
      item => item.id === button.getAttribute('data-toggle-rsvp')
    );

    if (!activity) return;

    activity.status = activity.status === 'Confirmed'
      ? 'Pending RSVP'
      : 'Confirmed';

    saveState();

    renderKPIs();
    renderActivities();

    showToast(`Participation updated: ${activity.status}`);
  });

  // --------------------------------------------------
  // LOG HOURS
  // --------------------------------------------------

  function openLogHoursModal() {
    const dateInput = $('lh-date');

    if (dateInput) {
      dateInput.value = getToday();
    }

    openModal('modal-log-hours');
  }

  addListener('open-log-hours-btn', 'click', openLogHoursModal);
  addListener('section-log-hours-btn', 'click', openLogHoursModal);

  addListener('form-log-hours', 'submit', event => {
    event.preventDefault();

    const hoursInput = $('lh-hours');
    const notesInput = $('lh-notes');
    const dateInput = $('lh-date');
    const projectInput = $('lh-project');

    if (!hoursInput || !notesInput || !dateInput || !projectInput) {
      return;
    }

    const hours = Number(hoursInput.value);
    const notes = notesInput.value.trim();

    if (!Number.isFinite(hours) || hours <= 0 || !notes) {
      showToast('Enter valid work hours and activity details.');
      return;
    }

    state.totalHours = Math.round(
      (state.totalHours + hours) * 10
    ) / 10;

    state.attendanceSessionsAttended += 1;
    state.attendanceSessionsTotal += 1;

    // Logging hours does not automatically complete an event.
    state.workHistory.unshift({
      date: dateInput.value,
      project: projectInput.value,
      hours: hours,
      activity: notes
    });

    saveState();
    renderAll();

    closeModal('modal-log-hours');

    event.target.reset();

    showToast(`${hours} work hours logged.`);
  });

  // --------------------------------------------------
  // TEAM MESSAGE REPLY
  // --------------------------------------------------

  addListener('team-reply-form', 'submit', event => {
    event.preventDefault();

    const input = $('team-reply-input');

    if (!input) return;

    const message = input.value.trim();

    if (!message) return;

    state.messages.unshift({
      id: `MSG-${Date.now()}`,
      sender: state.profile.name,
      role: 'Field Programme Member',
      time: 'Just now',
      text: message
    });

    input.value = '';

    saveState();
    renderMessages();

    showToast('Message posted to team updates.');
  });

  // --------------------------------------------------
  // NOTIFICATION READ STATUS
  // --------------------------------------------------

  addListener('notifications-list', 'click', event => {
    const button = event.target.closest('button[data-mark-read]');

    if (!button) return;

    const notification = state.notifications.find(
      item => item.id === button.getAttribute('data-mark-read')
    );

    if (!notification) return;

    notification.read = true;

    saveState();
    renderNotifications();
  });

  addListener('mark-all-read-btn', 'click', () => {
    state.notifications.forEach(notification => {
      notification.read = true;
    });

    saveState();
    renderNotifications();

    showToast('All notifications marked as read.');
  });

  // --------------------------------------------------
  // EDIT PROFILE
  // --------------------------------------------------

  addListener('edit-profile-btn', 'click', () => {
    const name = $('ep-name');
    const phone = $('ep-phone');
    const skills = $('ep-skills');

    if (name) name.value = state.profile.name;
    if (phone) phone.value = state.profile.phone;

    if (skills) {
      skills.value = state.profile.skills.join(', ');
    }

    openModal('modal-edit-profile');
  });

  addListener('form-edit-profile', 'submit', event => {
    event.preventDefault();

    const nameInput = $('ep-name');
    const phoneInput = $('ep-phone');
    const skillsInput = $('ep-skills');

    if (!nameInput || !phoneInput || !skillsInput) return;

    state.profile.name =
      nameInput.value.trim() || state.profile.name;

    state.profile.phone =
      phoneInput.value.trim() || state.profile.phone;

    const skills = skillsInput.value
      .split(',')
      .map(skill => skill.trim())
      .filter(Boolean);

    if (skills.length) {
      state.profile.skills = skills;
    }

    saveState();
    renderProfileAndSettings();

    closeModal('modal-edit-profile');

    showToast('Profile details updated.');
  });

  // --------------------------------------------------
  // SETTINGS SAVE
  // --------------------------------------------------

  addListener('member-settings-form', 'submit', event => {
    event.preventDefault();

    const availability = $('pref-availability');
    const taskAlerts = $('pref-task-alerts');
    const eventAlerts = $('pref-event-alerts');
    const weeklyDigest = $('pref-weekly-digest');

    if (!availability || !taskAlerts || !eventAlerts || !weeklyDigest) {
      return;
    }

    state.settings.availability = availability.value;
    state.settings.taskAlerts = taskAlerts.checked;
    state.settings.eventAlerts = eventAlerts.checked;
    state.settings.weeklyDigest = weeklyDigest.checked;

    saveState();

    showToast('Account preferences saved.');
  });

  // --------------------------------------------------
  // SEARCH AND FILTERS
  // --------------------------------------------------

  ['global-search-input', 'mobile-search-input'].forEach(id => {
    addListener(id, 'input', () => {
      renderTasks();
      renderProjects();
      renderActivities();
    });
  });

  addListener('task-status-filter', 'change', renderTasks);
  addListener('task-priority-filter', 'change', renderTasks);
  addListener('activity-filter', 'change', renderActivities);
  addListener('notif-type-filter', 'change', renderNotifications);

  // --------------------------------------------------
  // MOBILE SIDEBAR
  // --------------------------------------------------

  const sidebar = $('member-sidebar');
  const backdrop = $('sidebar-backdrop');

  addListener('open-sidebar-btn', 'click', () => {
    if (!sidebar || !backdrop) return;

    sidebar.classList.remove('-translate-x-full');
    backdrop.hidden = false;
  });

  function closeSidebar() {
    if (!sidebar || !backdrop) return;

    sidebar.classList.add('-translate-x-full');
    backdrop.hidden = true;
  }

  addListener('close-sidebar-btn', 'click', closeSidebar);
  addListener('sidebar-backdrop', 'click', closeSidebar);

  addListener('collapse-sidebar-btn', 'click', () => {
    if (!sidebar) return;

    const isHidden = sidebar.classList.toggle('lg:hidden');

    const button = $('collapse-sidebar-btn');

    if (button) {
      button.setAttribute('aria-expanded', String(!isHidden));
    }
  });

  // --------------------------------------------------
  // HEADER DROPDOWNS
  // --------------------------------------------------

  const notificationButton = $('notif-toggle-btn');
  const notificationDropdown = $('notif-dropdown');

  const accountButton = $('account-menu-btn');
  const accountDropdown = $('account-dropdown');

  if (notificationButton && notificationDropdown) {
    notificationButton.addEventListener('click', event => {
      event.stopPropagation();

      if (accountDropdown) {
        accountDropdown.hidden = true;
      }

      notificationDropdown.hidden = !notificationDropdown.hidden;

      notificationButton.setAttribute(
        'aria-expanded',
        String(!notificationDropdown.hidden)
      );
    });
  }

  if (accountButton && accountDropdown) {
    accountButton.addEventListener('click', event => {
      event.stopPropagation();

      if (notificationDropdown) {
        notificationDropdown.hidden = true;
      }

      accountDropdown.hidden = !accountDropdown.hidden;

      accountButton.setAttribute(
        'aria-expanded',
        String(!accountDropdown.hidden)
      );
    });
  }

  document.addEventListener('click', event => {
    if (
      notificationDropdown &&
      notificationButton &&
      !notificationDropdown.contains(event.target) &&
      !notificationButton.contains(event.target)
    ) {
      notificationDropdown.hidden = true;
      notificationButton.setAttribute('aria-expanded', 'false');
    }

    if (
      accountDropdown &&
      accountButton &&
      !accountDropdown.contains(event.target) &&
      !accountButton.contains(event.target)
    ) {
      accountDropdown.hidden = true;
      accountButton.setAttribute('aria-expanded', 'false');
    }
  });

  // --------------------------------------------------
  // INITIALIZE DASHBOARD
  // --------------------------------------------------

  renderAll();

})();
