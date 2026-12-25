(function () {
  'use strict';

  // Sidebar & Header Controls
  var sidebar = document.getElementById('admin-sidebar');
  var backdrop = document.getElementById('sidebar-backdrop');
  var openBtn = document.getElementById('open-sidebar-btn');
  var closeBtn = document.getElementById('close-sidebar-btn');
  var collapseBtn = document.getElementById('collapse-sidebar-btn');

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

  if (openBtn) openBtn.addEventListener('click', openSidebar);
  if (closeBtn) closeBtn.addEventListener('click', closeSidebar);
  if (backdrop) backdrop.addEventListener('click', closeSidebar);

  if (collapseBtn && sidebar) {
    collapseBtn.addEventListener('click', function () {
      sidebar.classList.toggle('lg:hidden');
    });
  }

  var notifBtn = document.getElementById('notif-menu-btn');
  var notifDrop = document.getElementById('notif-dropdown');
  var accountBtn = document.getElementById('account-menu-btn');
  var accountDrop = document.getElementById('account-dropdown');

  if (notifBtn && notifDrop) {
    notifBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      var show = notifDrop.hasAttribute('hidden');
      notifDrop.toggleAttribute('hidden', !show);
      notifBtn.setAttribute('aria-expanded', show ? 'true' : 'false');

      if (accountDrop) accountDrop.setAttribute('hidden', '');
      if (accountBtn) accountBtn.setAttribute('aria-expanded', 'false');
    });
  }

  if (accountBtn && accountDrop) {
    accountBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      var show = accountDrop.hasAttribute('hidden');
      accountDrop.toggleAttribute('hidden', !show);
      accountBtn.setAttribute('aria-expanded', show ? 'true' : 'false');

      if (notifDrop) notifDrop.setAttribute('hidden', '');
      if (notifBtn) notifBtn.setAttribute('aria-expanded', 'false');
    });
  }

  document.addEventListener('click', function (e) {
    if (notifDrop && notifBtn &&
        !notifDrop.contains(e.target) &&
        !notifBtn.contains(e.target)) {
      notifDrop.setAttribute('hidden', '');
      notifBtn.setAttribute('aria-expanded', 'false');
    }

    if (accountDrop && accountBtn &&
        !accountDrop.contains(e.target) &&
        !accountBtn.contains(e.target)) {
      accountDrop.setAttribute('hidden', '');
      accountBtn.setAttribute('aria-expanded', 'false');
    }

    document.querySelectorAll('.proj-action-menu').forEach(function (menu) {
      if (!menu.parentElement.contains(e.target)) {
        menu.setAttribute('hidden', '');
      }
    });
  });

  // Date Helpers
  function getTodayDate() {
    var now = new Date();
    var year = now.getFullYear();
    var month = String(now.getMonth() + 1).padStart(2, '0');
    var day = String(now.getDate()).padStart(2, '0');
    return year + '-' + month + '-' + day;
  }

  function getTodayLabel() {
    return new Date().toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  }

  // Toast
  var toast = document.getElementById('proto-toast');
  var toastMsg = document.getElementById('proto-toast-msg');
  var toastTimer = null;

  function showToast(msg) {
    if (!toast || !toastMsg) return;

    toastMsg.textContent = msg;
    toast.removeAttribute('hidden');

    if (toastTimer) clearTimeout(toastTimer);

    toastTimer = setTimeout(function () {
      toast.setAttribute('hidden', '');
    }, 4500);
  }

  var closeToastBtn = document.getElementById('close-proto-toast');

  if (closeToastBtn && toast) {
    closeToastBtn.addEventListener('click', function () {
      toast.setAttribute('hidden', '');
      if (toastTimer) clearTimeout(toastTimer);
    });
  }

  // Sample Projects Data (Fictional)
  var projects = [
    {
      id: 'PRJ-2026-01',
      title: 'Digital Learning Initiative',
      description: 'Equipping rural secondary schools with solar-powered computer labs and weekend coding mentors.',
      category: 'Education',
      status: 'Active',
      startDate: '2026-06-01',
      endDate: '2027-03-31',
      manager: 'Ananya Deshmukh',
      budget: 650000,
      allocated: 650000,
      spent: 481000,
      beneficiaries: 1480,
      updated: '2026-12-16',
      updatedLabel: '16 Dec 2026',
      image: 'https://lh3.googleusercontent.com/aida/ALJJyrBTl5-6Q44Rnpjv7nOLLVKuF5BVgtKmbTPCwIorVp5JbA9PScOkPuyW1Z3D_9HaN_0tX9cG1r_Ca2BcO_8JadXSAYFacu1X6geE_D7m18gMwUT69DBLSMdafC7cO_v2bVS-Dca9Q9mLmwGud3CiQgr24Hx56oLD8JO9iKrcE9EgWSAhE7MR3Qfk1SAiELaxTZj07kqVzhrZ8QqzrL9-h0M8tXnPj0nKKzynnWt75mirBvNSkwgU-szIt8zeeKOcWc6Fvw',
      needsAttention: false
    },
    {
      id: 'PRJ-2026-02',
      title: 'Community Health Support',
      description: 'Preventive maternal checkups, nutrition kits, and mobile screening camps for underserved wards.',
      category: 'Healthcare',
      status: 'Active',
      startDate: '2026-07-15',
      endDate: '2027-04-30',
      manager: 'Dr. Kavita Menon',
      budget: 520000,
      allocated: 520000,
      spent: 322400,
      beneficiaries: 1190,
      updated: '2026-12-15',
      updatedLabel: '15 Dec 2026',
      image: 'https://lh3.googleusercontent.com/aida/ALJJyrAEtvTjP9jVcOqJ7qbRJEYQ-9GLbpHttSjZBhPBOh8F5a_u2srptO1v1bTR71rZYpnEIioG6C1kE_6_E32pBOBpVPpRbGwlGXnIP7gVi2niCg62N3BkCfWJdeST61xWVlXyF_2baDy9a9bjcJT5zJKzXIdD-8wE9kyUhk9gxZGFqMlFxyCBxMLVDCaAe1bPMN_cAyYnUvl7P8XQ2mDjhpJaWOLQ9wEby7DNa34LdjSbOWcHRZ1Oih2L0FsodVL8Vw',
      needsAttention: false
    },
    {
      id: 'PRJ-2026-03',
      title: 'Rural Education Development',
      description: 'Establishing bilingual community reading rooms and foundational literacy kits for primary learners.',
      category: 'Education',
      status: 'On Hold',
      startDate: '2026-04-10',
      endDate: '2027-02-28',
      manager: 'Rohan Mehta',
      budget: 410000,
      allocated: 380000,
      spent: 317100,
      beneficiaries: 750,
      updated: '2026-12-12',
      updatedLabel: '12 Dec 2026',
      image: 'https://lh3.googleusercontent.com/aida/ALJJyrC0g6o3AlrtEo4OhAxEerfNYd4VIVogXluXZF_-d-Qk8g2wmY2VPOWONJs8jFJYxQaPHwFfCxGz7WawUL96Oob1EpbdnQ-yQJD3qwRfhYLWD7mIcwKiIpSE_ZytEbcnZG6t8NAWtcEr69n2OfaLLby7VqNPkQV5s2_BZieHfHMCWwGP7a9OsBAJ76DfZISovcQ9wN085gKOKC7-ZOeLLizDxgo86Cw_7YOMD20o5_t4EFbqUNGjYyYiwLRsHtZXIw',
      needsAttention: true
    },
    {
      id: 'PRJ-2025-11',
      title: "Women's Skill Development",
      description: 'Tailoring, bookkeeping, and micro-enterprise mentorship cohorts for rural women self-help groups.',
      category: 'Community Development',
      status: 'Completed',
      startDate: '2025-11-01',
      endDate: '2026-09-30',
      manager: 'Meera Nair',
      budget: 360000,
      allocated: 360000,
      spent: 348500,
      beneficiaries: 620,
      updated: '2026-10-04',
      updatedLabel: '04 Oct 2026',
      image: 'https://lh3.googleusercontent.com/aida/ALJJyrBzcQxSvWg9W1YIaBGj4DVOWgNEr3T2js1n1M_f3ILvXupQGYrHEY2jEM945pwOPOquoElbrtjB5aBYDeQxh7-EEwzsy4iRNKHXl87LcBwPPUPxY1C4tHmEHFmt1K3PL6yO4v6glOu1NtZcFqXfaq3VwQf2njVLtZJVJxBKBoU2oMVO6W63CSh6SuzFL45VSw_0v3tXyKQcZFNjHmcBHj9PaseRl_AkukiPtds1oLHkX0rxHuEaHUXDZDttcqOQ',
      needsAttention: false
    },
    {
      id: 'PRJ-2026-05',
      title: 'Clean Water Access Programme',
      description: 'Community rainwater harvesting and village filtration testing stations across 3 dryland wards.',
      category: 'Environment',
      status: 'Draft',
      startDate: '2027-01-15',
      endDate: '2027-11-30',
      manager: 'Suresh Iyer',
      budget: 480000,
      allocated: 120000,
      spent: 0,
      beneficiaries: 0,
      updated: '2026-12-17',
      updatedLabel: '17 Dec 2026',
      image: 'https://lh3.googleusercontent.com/aida/ALJJyrBYb6UR6xSywKR7fTgwyQlIeUdYGjLUNrdjXH_Hh5h7JWXAtW9noywD2CqLYAdCnQWKAq1c7oBGtJJ78hTcbNiicJafxKS01b-Qk6MZn_yVjunPAlcu9uneYq-KCtGGfpt151TmxqQjAjKC2LW194P9WA3IySzHS_wisPgtfNLLgoYJELHTIJzhWM_pyHnCenbjFxlkqQjfg4t4w1dWQ1Qlj8Cr871FzoNBdYDB0FpoHgniZXgHk-SU4ddg',
      needsAttention: true
    }
  ];

  var statusFilter = 'all';
  var categoryFilter = 'all';
  var sortBy = 'updated';
  var searchQuery = '';
  var viewMode = 'grid';

  function formatINR(num) {
    return '₹' + Number(num || 0).toLocaleString('en-IN');
  }

  function statusBadgeClass(status) {
    if (status === 'Active') return 'bg-light-primary-container text-light-on-primary-container';
    if (status === 'Completed') return 'bg-light-secondary-container text-light-on-secondary-container';
    if (status === 'On Hold') return 'bg-light-tertiary-container text-light-on-tertiary-container';
    if (status === 'Draft') return 'bg-light-surface-container text-light-on-surface-variant';
    return 'bg-light-error-container text-light-on-error-container';
  }

  function updateStats() {
    document.getElementById('stat-total').textContent = String(projects.length);
    document.getElementById('stat-active').textContent = String(
      projects.filter(function (p) { return p.status === 'Active'; }).length
    );
    document.getElementById('stat-completed').textContent = String(
      projects.filter(function (p) { return p.status === 'Completed'; }).length
    );
    document.getElementById('stat-draft').textContent = String(
      projects.filter(function (p) { return p.status === 'Draft'; }).length
    );
    document.getElementById('stat-attention').textContent = String(
      projects.filter(function (p) {
        return p.needsAttention || p.status === 'On Hold' || p.status === 'Draft';
      }).length
    );
  }

  function getFilteredSortedProjects() {
    var q = searchQuery.trim().toLowerCase();

    var list = projects.filter(function (p) {
      if (statusFilter !== 'all' && p.status !== statusFilter) return false;
      if (categoryFilter !== 'all' && p.category !== categoryFilter) return false;

      if (q) {
        var hay = (
          p.title + ' ' +
          p.description + ' ' +
          p.id + ' ' +
          p.manager + ' ' +
          p.category
        ).toLowerCase();

        if (hay.indexOf(q) === -1) return false;
      }

      return true;
    });

    list.sort(function (a, b) {
      if (sortBy === 'budget') return b.budget - a.budget;
      if (sortBy === 'newest') return b.startDate.localeCompare(a.startDate);
      if (sortBy === 'oldest') return a.startDate.localeCompare(b.startDate);
      return b.updated.localeCompare(a.updated);
    });

    return list;
  }

  function buildActionMenu(p) {
    var wrap = document.createElement('div');
    wrap.className = 'relative';

    var trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.setAttribute('aria-label', 'Actions for ' + p.title);
    trigger.setAttribute('aria-expanded', 'false');
    trigger.className = 'w-9 h-9 rounded-full border border-light-outline-variant bg-light-surface-container-low hover:bg-light-secondary-container flex items-center justify-center text-light-on-surface';
    trigger.innerHTML = '<span class="material-symbols-outlined text-title-md" aria-hidden="true">more_vert</span>';

    var menu = document.createElement('div');
    menu.className = 'proj-action-menu absolute right-0 bottom-10 w-48 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant shadow-lg p-1.5 z-30 flex flex-col gap-0.5';
    menu.setAttribute('hidden', '');

    var items = [
      { label: 'View Details', icon: 'visibility', action: 'details' },
      { label: 'Edit Project', icon: 'edit', action: 'edit' },
      { label: 'Update Progress', icon: 'trending_up', action: 'progress' },
      { label: 'Manage Team', icon: 'groups', action: 'team' },
      { label: 'View Expenses', icon: 'receipt_long', action: 'expenses' },
      { label: 'Archive Project', icon: 'archive', action: 'archive', danger: true }
    ];

    items.forEach(function (it) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'w-full text-left flex items-center gap-2 px-3 py-1.5 rounded-lg font-body text-body-sm ' +
        (it.danger
          ? 'text-light-error hover:bg-light-error-container'
          : 'text-light-on-surface hover:bg-light-surface-container');

      btn.innerHTML =
        '<span class="material-symbols-outlined text-title-md" aria-hidden="true">' +
        it.icon +
        '</span><span>' +
        it.label +
        '</span>';

      btn.addEventListener('click', function () {
        menu.setAttribute('hidden', '');
        trigger.setAttribute('aria-expanded', 'false');
        handleProjectAction(p, it.action);
      });

      menu.appendChild(btn);
    });

    trigger.addEventListener('click', function (e) {
      e.stopPropagation();

      var isHidden = menu.hasAttribute('hidden');

      document.querySelectorAll('.proj-action-menu').forEach(function (m) {
        m.setAttribute('hidden', '');
      });

      document.querySelectorAll('.proj-action-menu').forEach(function (m) {
        var button = m.parentElement.querySelector('button[aria-expanded]');
        if (button) button.setAttribute('aria-expanded', 'false');
      });

      menu.toggleAttribute('hidden', !isHidden);
      trigger.setAttribute('aria-expanded', isHidden ? 'true' : 'false');
    });

    wrap.appendChild(trigger);
    wrap.appendChild(menu);

    return wrap;
  }

  function renderProjects() {
    var list = getFilteredSortedProjects();
    var gridEl = document.getElementById('projects-grid-container');
    var tableWrap = document.getElementById('projects-table-container');
    var tbody = document.getElementById('projects-table-body');
    var emptyEl = document.getElementById('projects-empty');

    gridEl.innerHTML = '';
    tbody.innerHTML = '';

    if (list.length === 0) {
      gridEl.setAttribute('hidden', '');
      tableWrap.setAttribute('hidden', '');
      emptyEl.removeAttribute('hidden');
      return;
    }

    emptyEl.setAttribute('hidden', '');
    gridEl.toggleAttribute('hidden', viewMode !== 'grid');
    tableWrap.toggleAttribute('hidden', viewMode !== 'list');

    list.forEach(function (p) {
      var pct = p.allocated > 0
        ? Math.min(100, Math.round((p.spent / p.allocated) * 100))
        : 0;

      if (viewMode === 'grid') {
        var card = document.createElement('article');
        card.className = 'h-full rounded-xl bg-light-surface-container-lowest border border-light-outline-variant shadow-sm overflow-hidden flex flex-col justify-between';

        var topDiv = document.createElement('div');
        var imgWrap = document.createElement('div');
        imgWrap.className = 'relative h-44 bg-light-surface-container';

        var img = document.createElement('img');
        img.alt = p.title;
        img.className = 'w-full h-full object-cover';

        if (p.image && p.image.trim()) {
          img.src = p.image;
          img.addEventListener('error', function () {
            img.remove();
          });
        } else {
          img.remove();
        }

        var statusBadge = document.createElement('span');
        statusBadge.className = 'absolute top-3 right-3 px-2.5 py-0.5 rounded-full font-label text-label-sm ' + statusBadgeClass(p.status);
        statusBadge.textContent = p.status;

        imgWrap.appendChild(img);
        imgWrap.appendChild(statusBadge);

        var body = document.createElement('div');
        body.className = 'p-gutter-md flex flex-col gap-3';

        var metaTop = document.createElement('div');
        metaTop.className = 'flex items-center justify-between gap-2 font-mono text-label-sm text-light-on-surface-variant';

        var idSpan = document.createElement('span');
        idSpan.textContent = p.id;

        var catSpan = document.createElement('span');
        catSpan.className = 'font-label text-light-primary';
        catSpan.textContent = p.category;

        metaTop.appendChild(idSpan);
        metaTop.appendChild(catSpan);

        var titleEl = document.createElement('h3');
        titleEl.className = 'font-title text-title-lg text-light-on-surface';
        titleEl.textContent = p.title;

        var descEl = document.createElement('p');
        descEl.className = 'font-body text-body-sm text-light-on-surface-variant text-pretty';
        descEl.textContent = p.description;

        var mgrEl = document.createElement('p');
        mgrEl.className = 'font-body text-label-sm text-light-on-surface-variant';
        mgrEl.textContent = 'Manager: ' + p.manager + ' · ' + p.startDate + ' to ' + p.endDate;

        var progWrap = document.createElement('div');
        progWrap.className = 'flex flex-col gap-1';

        var progTop = document.createElement('div');
        progTop.className = 'flex items-center justify-between font-label text-label-sm';

        var progLabel = document.createElement('span');
        progLabel.className = 'text-light-on-surface-variant';
        progLabel.textContent = 'Budget Utilisation';

        var progPct = document.createElement('span');
        progPct.className = 'text-light-primary tabular-nums';
        progPct.textContent = pct + '%';

        progTop.appendChild(progLabel);
        progTop.appendChild(progPct);

        var barBg = document.createElement('div');
        barBg.className = 'h-2 rounded-full bg-light-surface-container-high overflow-hidden';

        var barFill = document.createElement('div');
        barFill.className = 'h-full rounded-full bg-light-primary';
        barFill.style.width = pct + '%';

        barBg.appendChild(barFill);
        progWrap.appendChild(progTop);
        progWrap.appendChild(barBg);

        var finGrid = document.createElement('div');
        finGrid.className = 'grid grid-cols-3 gap-2 pt-2 border-t border-light-outline-variant text-left';

        [
          ['Budget', formatINR(p.budget)],
          ['Allocated', formatINR(p.allocated)],
          ['Spent', formatINR(p.spent)]
        ].forEach(function (pair) {
          var c = document.createElement('div');

          var l = document.createElement('span');
          l.className = 'font-label text-label-sm text-light-on-surface-variant block';
          l.textContent = pair[0];

          var v = document.createElement('span');
          v.className = 'font-mono text-label-sm text-light-on-surface tabular-nums';
          v.textContent = pair[1];

          c.appendChild(l);
          c.appendChild(v);
          finGrid.appendChild(c);
        });

        var footerMeta = document.createElement('div');
        footerMeta.className = 'flex items-center justify-between text-label-sm text-light-on-surface-variant font-body';

        var reachSpan = document.createElement('span');
        reachSpan.textContent = 'Reached: ' + p.beneficiaries.toLocaleString('en-IN');

        var updSpan = document.createElement('span');
        updSpan.textContent = 'Updated: ' + p.updatedLabel;

        footerMeta.appendChild(reachSpan);
        footerMeta.appendChild(updSpan);

        body.appendChild(metaTop);
        body.appendChild(titleEl);
        body.appendChild(descEl);
        body.appendChild(mgrEl);
        body.appendChild(progWrap);
        body.appendChild(finGrid);
        body.appendChild(footerMeta);

        topDiv.appendChild(imgWrap);
        topDiv.appendChild(body);
        card.appendChild(topDiv);

        var actionBar = document.createElement('div');
        actionBar.className = 'px-gutter-md pb-gutter-md pt-2 border-t border-light-outline-variant flex items-center justify-between gap-2';

        var detailsBtn = document.createElement('button');
        detailsBtn.type = 'button';
        detailsBtn.className = 'flex-1 py-2 px-4 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm hover:opacity-95 transition-opacity';
        detailsBtn.textContent = 'View Details';

        detailsBtn.addEventListener('click', function () {
          handleProjectAction(p, 'details');
        });

        actionBar.appendChild(detailsBtn);
        actionBar.appendChild(buildActionMenu(p));

        card.appendChild(actionBar);
        gridEl.appendChild(card);

      } else {
        var tr = document.createElement('tr');
        tr.className = 'hover:bg-light-surface-container-low transition-colors';

        var td1 = document.createElement('td');
        td1.className = 'py-3 px-4';

        var t1 = document.createElement('p');
        t1.className = 'font-title text-title-md text-light-on-surface';
        t1.textContent = p.title;

        var s1 = document.createElement('p');
        s1.className = 'font-mono text-label-sm text-light-on-surface-variant';
        s1.textContent = p.id;

        td1.appendChild(t1);
        td1.appendChild(s1);

        var td2 = document.createElement('td');
        td2.className = 'py-3 px-4';

        var b2 = document.createElement('span');
        b2.className = 'inline-block px-2.5 py-0.5 rounded-full font-label text-label-sm ' + statusBadgeClass(p.status);
        b2.textContent = p.status;

        var c2 = document.createElement('p');
        c2.className = 'font-body text-label-sm text-light-on-surface-variant mt-1';
        c2.textContent = p.category;

        td2.appendChild(b2);
        td2.appendChild(c2);

        var td3 = document.createElement('td');
        td3.className = 'py-3 px-4 font-body text-body-sm';

        var m3 = document.createElement('p');
        m3.className = 'text-light-on-surface';
        m3.textContent = p.manager;

        var d3 = document.createElement('p');
        d3.className = 'text-label-sm text-light-on-surface-variant';
        d3.textContent = p.startDate + ' → ' + p.endDate;

        td3.appendChild(m3);
        td3.appendChild(d3);

        var td4 = document.createElement('td');
        td4.className = 'py-3 px-4 font-mono text-label-sm tabular-nums';

        var bu4 = document.createElement('p');
        bu4.className = 'text-light-on-surface';
        bu4.textContent = formatINR(p.budget);

        var sp4 = document.createElement('p');
        sp4.className = 'text-light-on-surface-variant';
        sp4.textContent = 'Spent: ' + formatINR(p.spent) + ' (' + pct + '%)';

        td4.appendChild(bu4);
        td4.appendChild(sp4);

        var td5 = document.createElement('td');
        td5.className = 'py-3 px-4 font-mono text-label-sm text-light-primary tabular-nums';
        td5.textContent = p.beneficiaries.toLocaleString('en-IN');

        var td6 = document.createElement('td');
        td6.className = 'py-3 px-4 text-right';

        var actWrap = document.createElement('div');
        actWrap.className = 'inline-flex items-center gap-2';
        actWrap.appendChild(buildActionMenu(p));

        td6.appendChild(actWrap);

        tr.appendChild(td1);
        tr.appendChild(td2);
        tr.appendChild(td3);
        tr.appendChild(td4);
        tr.appendChild(td5);
        tr.appendChild(td6);

        tbody.appendChild(tr);
      }
    });
  }

  function renderInsights() {
    // Status Distribution
    var distEl = document.getElementById('status-distribution-list');
    distEl.innerHTML = '';

    ['Active', 'Completed', 'On Hold', 'Draft', 'Archived'].forEach(function (st) {
      var count = projects.filter(function (p) {
        return p.status === st;
      }).length;

      var pct = projects.length > 0
        ? Math.round((count / projects.length) * 100)
        : 0;

      var row = document.createElement('div');
      row.className = 'flex flex-col gap-1';

      var top = document.createElement('div');
      top.className = 'flex items-center justify-between font-label text-label-sm';

      var l = document.createElement('span');
      l.textContent = st;

      var r = document.createElement('span');
      r.className = 'font-mono tabular-nums text-light-on-surface-variant';
      r.textContent = count + ' (' + pct + '%)';

      top.appendChild(l);
      top.appendChild(r);

      var bg = document.createElement('div');
      bg.className = 'h-2 rounded-full bg-light-surface-container-high overflow-hidden';

      var fill = document.createElement('div');
      fill.className = 'h-full rounded-full ' +
        (st === 'Active'
          ? 'bg-light-primary'
          : st === 'On Hold'
            ? 'bg-accent'
            : 'bg-light-secondary');

      fill.style.width = pct + '%';

      bg.appendChild(fill);
      row.appendChild(top);
      row.appendChild(bg);
      distEl.appendChild(row);
    });

    // Recently Updated
    var recEl = document.getElementById('recently-updated-list');
    recEl.innerHTML = '';

    projects.slice()
      .sort(function (a, b) {
        return b.updated.localeCompare(a.updated);
      })
      .slice(0, 3)
      .forEach(function (p) {
        var row = document.createElement('div');
        row.className = 'py-2.5 first:pt-0 last:pb-0 flex items-center justify-between gap-2';

        var left = document.createElement('div');
        left.className = 'min-w-0';

        var t = document.createElement('p');
        t.className = 'font-label text-label-md text-light-on-surface truncate';
        t.textContent = p.title;

        var s = document.createElement('p');
        s.className = 'font-body text-label-sm text-light-on-surface-variant';
        s.textContent = p.status + ' · ' + p.updatedLabel;

        left.appendChild(t);
        left.appendChild(s);
        row.appendChild(left);
        recEl.appendChild(row);
      });

    // Requiring Attention
    var attEl = document.getElementById('attention-projects-list');
    attEl.innerHTML = '';

    var attList = projects.filter(function (p) {
      return p.needsAttention || p.status === 'On Hold' || p.status === 'Draft';
    });

    if (attList.length === 0) {
      var ok = document.createElement('p');
      ok.className = 'font-body text-body-sm text-light-on-surface-variant';
      ok.textContent = 'No projects currently require attention.';
      attEl.appendChild(ok);
    } else {
      attList.forEach(function (p) {
        var row = document.createElement('div');
        row.className = 'py-2.5 first:pt-0 last:pb-0 flex items-center justify-between gap-2';

        var left = document.createElement('div');
        left.className = 'min-w-0';

        var t = document.createElement('p');
        t.className = 'font-label text-label-md text-light-on-surface truncate';
        t.textContent = p.title;

        var s = document.createElement('p');
        s.className = 'font-body text-label-sm text-light-tertiary';
        s.textContent = p.status + ' · Review needed';

        left.appendChild(t);
        left.appendChild(s);

        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'px-3 py-1 rounded-full border border-light-outline-variant font-label text-label-sm text-light-primary hover:bg-light-secondary-container shrink-0';
        btn.textContent = 'Review';

        btn.addEventListener('click', function () {
          handleProjectAction(p, 'details');
        });

        row.appendChild(left);
        row.appendChild(btn);
        attEl.appendChild(row);
      });
    }
  }

  function renderAll() {
    updateStats();
    renderProjects();
    renderInsights();
  }

  // Modals
  var createModal = document.getElementById('create-modal');
  var actionModal = document.getElementById('action-modal');
  var lastFocused = null;
  var pendingModalAction = null;

  function getFocusable(container) {
    return Array.prototype.slice.call(
      container.querySelectorAll(
        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    );
  }

  function openCreateModal() {
    lastFocused = document.activeElement;
    createModal.removeAttribute('hidden');

    var titleInput = document.getElementById('cp-title');
    if (titleInput) titleInput.focus();
  }

  function closeCreateModal() {
    createModal.setAttribute('hidden', '');

    if (
      lastFocused &&
      document.contains(lastFocused) &&
      typeof lastFocused.focus === 'function'
    ) {
      lastFocused.focus();
    }

    lastFocused = null;
  }

  function openActionModal(badge, title, bodyFrag, confirmLabel, isDanger, onConfirm) {
    lastFocused = document.activeElement;

    document.getElementById('action-modal-badge').textContent = badge;
    document.getElementById('action-modal-title').textContent = title;

    var body = document.getElementById('action-modal-body');
    body.textContent = '';
    body.appendChild(bodyFrag);

    var confirmBtn = document.getElementById('action-confirm-btn');
    var cancelBtn = document.getElementById('action-cancel-btn');

    confirmBtn.textContent = confirmLabel;
    confirmBtn.className =
      'px-4 py-2 rounded-full font-label text-label-md hover:opacity-95 transition-opacity ' +
      (isDanger
        ? 'bg-light-error text-light-on-error'
        : 'bg-light-primary text-light-on-primary');

    cancelBtn.toggleAttribute('hidden', !onConfirm);
    pendingModalAction = onConfirm;

    actionModal.removeAttribute('hidden');
    confirmBtn.focus();
  }

  function closeActionModal() {
    actionModal.setAttribute('hidden', '');
    pendingModalAction = null;

    if (
      lastFocused &&
      document.contains(lastFocused) &&
      typeof lastFocused.focus === 'function'
    ) {
      lastFocused.focus();
    }

    lastFocused = null;
  }

  function handleProjectAction(p, action) {
    var frag = document.createDocumentFragment();

    if (action === 'archive') {
      var warn = document.createElement('p');
      warn.textContent =
        'Are you sure you want to archive "' +
        p.title +
        '" (' +
        p.id +
        ')? Archived projects are hidden from active listings in this local preview.';

      frag.appendChild(warn);

      openActionModal(
        'Archive Confirmation · Demo',
        'Archive Project?',
        frag,
        'Archive Project',
        true,
        function () {
          p.status = 'Archived';
          p.needsAttention = false;
          p.updated = getTodayDate();
          p.updatedLabel = getTodayLabel();

          renderAll();
          showToast('Archived "' + p.title + '" in local prototype preview.');
        }
      );

      return;
    }

    if (action === 'edit') {
      var editNote = document.createElement('p');
      editNote.textContent =
        'Prototype preview: edits below update only the local sample list in your browser.';

      frag.appendChild(editNote);

      var titleLbl = document.createElement('label');
      titleLbl.className = 'font-label text-label-sm text-light-on-surface mt-1 block';
      titleLbl.setAttribute('for', 'edit-proj-title');
      titleLbl.textContent = 'Project Title';

      var titleInput = document.createElement('input');
      titleInput.id = 'edit-proj-title';
      titleInput.type = 'text';
      titleInput.value = p.title;
      titleInput.required = true;
      titleInput.minLength = 3;
      titleInput.className =
        'w-full rounded-lg border-light-outline-variant bg-light-surface text-body-sm text-light-on-surface';

      var statusLbl = document.createElement('label');
      statusLbl.className = 'font-label text-label-sm text-light-on-surface mt-1 block';
      statusLbl.setAttribute('for', 'edit-proj-status');
      statusLbl.textContent = 'Status';

      var statusSel = document.createElement('select');
      statusSel.id = 'edit-proj-status';
      statusSel.className =
        'w-full rounded-lg border-light-outline-variant bg-light-surface text-body-sm text-light-on-surface';

      ['Draft', 'Active', 'On Hold', 'Completed', 'Archived'].forEach(function (st) {
        var opt = document.createElement('option');
        opt.value = st;
        opt.textContent = st;

        if (p.status === st) opt.selected = true;

        statusSel.appendChild(opt);
      });

      frag.appendChild(titleLbl);
      frag.appendChild(titleInput);
      frag.appendChild(statusLbl);
      frag.appendChild(statusSel);

      openActionModal(
        'Edit Project · Local Preview',
        'Edit ' + p.id,
        frag,
        'Save Preview',
        false,
        function () {
          var nextTitle = titleInput.value.trim();

          if (nextTitle.length < 3) {
            titleInput.focus();
            showToast('Project title must contain at least 3 characters.');
            return;
          }

          p.title = nextTitle;
          p.status = statusSel.value;
          p.needsAttention =
            p.status === 'On Hold' || p.status === 'Draft';

          p.updated = getTodayDate();
          p.updatedLabel = getTodayLabel();

          renderAll();
          showToast('Updated "' + p.title + '" in local prototype preview.');
        }
      );

      return;
    }

    if (action === 'progress') {
      var progNote = document.createElement('p');
      progNote.textContent =
        'Prototype preview: adjust sample expenditure and beneficiaries reached locally.';

      frag.appendChild(progNote);

      var spentLbl = document.createElement('label');
      spentLbl.className = 'font-label text-label-sm text-light-on-surface mt-1 block';
      spentLbl.setAttribute('for', 'prog-spent-input');
      spentLbl.textContent =
        'Actual Expenditure (INR, allocated ' + formatINR(p.allocated) + ')';

      var spentInput = document.createElement('input');
      spentInput.id = 'prog-spent-input';
      spentInput.type = 'number';
      spentInput.min = '0';
      spentInput.max = String(p.allocated);
      spentInput.value = String(p.spent);
      spentInput.required = true;
      spentInput.className =
        'w-full rounded-lg border-light-outline-variant bg-light-surface text-body-sm text-light-on-surface';

      var benLbl = document.createElement('label');
      benLbl.className = 'font-label text-label-sm text-light-on-surface mt-1 block';
      benLbl.setAttribute('for', 'prog-ben-input');
      benLbl.textContent = 'Beneficiaries Reached';

      var benInput = document.createElement('input');
      benInput.id = 'prog-ben-input';
      benInput.type = 'number';
      benInput.min = '0';
      benInput.step = '1';
      benInput.value = String(p.beneficiaries);
      benInput.required = true;
      benInput.className =
        'w-full rounded-lg border-light-outline-variant bg-light-surface text-body-sm text-light-on-surface';

      frag.appendChild(spentLbl);
      frag.appendChild(spentInput);
      frag.appendChild(benLbl);
      frag.appendChild(benInput);

      openActionModal(
        'Update Progress · Local Preview',
        p.title,
        frag,
        'Apply Preview',
        false,
        function () {
          var nextSpent = Number(spentInput.value);
          var nextBeneficiaries = Number(benInput.value);

          if (
            !Number.isFinite(nextSpent) ||
            nextSpent < 0 ||
            nextSpent > p.allocated
          ) {
            showToast('Enter expenditure between ₹0 and the allocated amount.');
            spentInput.focus();
            return;
          }

          if (
            !Number.isFinite(nextBeneficiaries) ||
            nextBeneficiaries < 0 ||
            !Number.isInteger(nextBeneficiaries)
          ) {
            showToast('Enter a valid non-negative whole number of beneficiaries.');
            benInput.focus();
            return;
          }

          p.spent = nextSpent;
          p.beneficiaries = nextBeneficiaries;
          p.updated = getTodayDate();
          p.updatedLabel = getTodayLabel();

          renderAll();
          showToast('Updated progress preview for "' + p.title + '".');
        }
      );

      return;
    }

    if (action === 'team') {
      var teamNote = document.createElement('p');
      teamNote.textContent =
        'Preview-only team roster for ' +
        p.title +
        '. Team assignment changes are not persisted in this prototype.';

      frag.appendChild(teamNote);

      var teamBox = document.createElement('div');
      teamBox.className =
        'p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-1.5 mt-1';

      [
        ['Project Manager: ', p.manager],
        ['Field Coordinator: ', 'Rohan Mehta (Sample)'],
        ['Volunteer Lead: ', 'Meera Nair (Sample)']
      ].forEach(function (pair) {
        var row = document.createElement('p');
        var b = document.createElement('strong');

        b.textContent = pair[0];
        row.appendChild(b);
        row.appendChild(document.createTextNode(pair[1]));
        teamBox.appendChild(row);
      });

      frag.appendChild(teamBox);

      openActionModal(
        'Manage Team · Preview Only',
        p.title,
        frag,
        'Close',
        false,
        null
      );

      return;
    }

    if (action === 'expenses') {
      var expNote = document.createElement('p');
      expNote.textContent =
        'Preview-only expense breakdown for ' +
        p.title +
        '. No live accounting records are connected.';

      frag.appendChild(expNote);

      var expBox = document.createElement('div');
      expBox.className =
        'p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-1.5 mt-1';

      var remaining = Math.max(0, p.allocated - p.spent);

      [
        ['Total Budget: ', formatINR(p.budget)],
        ['Allocated Funds: ', formatINR(p.allocated)],
        ['Actual Expenditure: ', formatINR(p.spent)],
        ['Remaining Allocated: ', formatINR(remaining)]
      ].forEach(function (pair) {
        var row = document.createElement('p');
        var b = document.createElement('strong');

        b.textContent = pair[0];
        row.appendChild(b);
        row.appendChild(document.createTextNode(pair[1]));
        expBox.appendChild(row);
      });

      frag.appendChild(expBox);

      openActionModal(
        'View Expenses · Preview Only',
        p.title,
        frag,
        'Close',
        false,
        null
      );

      return;
    }

    var desc = document.createElement('p');
    desc.textContent = p.description;
    frag.appendChild(desc);

    var box = document.createElement('div');
    box.className =
      'p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-1 mt-1';

    [
      ['Project ID: ', p.id],
      ['Manager: ', p.manager],
      ['Timeline: ', p.startDate + ' to ' + p.endDate],
      ['Budget: ', formatINR(p.budget) + ' (Spent: ' + formatINR(p.spent) + ')'],
      ['Beneficiaries Reached: ', p.beneficiaries.toLocaleString('en-IN')]
    ].forEach(function (pair) {
      var row = document.createElement('p');
      var b = document.createElement('strong');

      b.textContent = pair[0];
      row.appendChild(b);
      row.appendChild(document.createTextNode(pair[1]));
      box.appendChild(row);
    });

    frag.appendChild(box);

    openActionModal(
      p.status + ' · Demo Data',
      p.title,
      frag,
      'Done',
      false,
      null
    );
  }

  // Create Project Modal Controls
  document.getElementById('open-create-modal-btn').addEventListener('click', openCreateModal);
  document.getElementById('create-modal-close').addEventListener('click', closeCreateModal);
  document.getElementById('create-cancel-btn').addEventListener('click', closeCreateModal);

  createModal.addEventListener('click', function (e) {
    if (e.target === createModal) closeCreateModal();
  });

  // Action Modal Controls
  document.getElementById('action-modal-close').addEventListener('click', closeActionModal);
  document.getElementById('action-cancel-btn').addEventListener('click', closeActionModal);

  document.getElementById('action-confirm-btn').addEventListener('click', function () {
    if (typeof pendingModalAction === 'function') {
      pendingModalAction();
    }

    closeActionModal();
  });

  actionModal.addEventListener('click', function (e) {
    if (e.target === actionModal) closeActionModal();
  });

  // Keyboard Focus Trap & Escape
  document.addEventListener('keydown', function (e) {
    var activeModal = !createModal.hasAttribute('hidden')
      ? createModal
      : (!actionModal.hasAttribute('hidden') ? actionModal : null);

    if (activeModal) {
      if (e.key === 'Escape') {
        e.preventDefault();

        if (activeModal === createModal) {
          closeCreateModal();
        } else {
          closeActionModal();
        }

        return;
      }

      if (e.key === 'Tab') {
        var focusable = getFocusable(activeModal);

        if (focusable.length === 0) return;

        var first = focusable[0];
        var last = focusable[focusable.length - 1];

        if (e.shiftKey) {
          if (
            document.activeElement === first ||
            !activeModal.contains(document.activeElement)
          ) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (
            document.activeElement === last ||
            !activeModal.contains(document.activeElement)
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

      if (notifDrop) notifDrop.setAttribute('hidden', '');
      if (notifBtn) notifBtn.setAttribute('aria-expanded', 'false');

      if (accountDrop) accountDrop.setAttribute('hidden', '');
      if (accountBtn) accountBtn.setAttribute('aria-expanded', 'false');
    }
  });

  // Create Project Form Validation & Submission
  function submitNewProject(targetStatus) {
    [
      'err-cp-title',
      'err-cp-desc',
      'err-cp-start',
      'err-cp-end',
      'err-cp-budget',
      'err-cp-manager'
    ].forEach(function (id) {
      var el = document.getElementById(id);
      el.textContent = '';
      el.setAttribute('hidden', '');
    });

    var title = document.getElementById('cp-title').value.trim();
    var desc = document.getElementById('cp-desc').value.trim();
    var start = document.getElementById('cp-start').value;
    var end = document.getElementById('cp-end').value;
    var budgetInput = document.getElementById('cp-budget').value;
    var budget = Number(budgetInput);
    var manager = document.getElementById('cp-manager').value.trim();

    var ok = true;

    if (title.length < 3) {
      var e1 = document.getElementById('err-cp-title');
      e1.textContent = 'Project title is required (at least 3 characters).';
      e1.removeAttribute('hidden');
      ok = false;
    }

    if (desc.length < 10) {
      var e2 = document.getElementById('err-cp-desc');
      e2.textContent = 'Short description is required (at least 10 characters).';
      e2.removeAttribute('hidden');
      ok = false;
    }

    if (!start) {
      var e3 = document.getElementById('err-cp-start');
      e3.textContent = 'Start date is required.';
      e3.removeAttribute('hidden');
      ok = false;
    }

    if (!end || (start && end < start)) {
      var e4 = document.getElementById('err-cp-end');
      e4.textContent = 'Expected completion date must be after start date.';
      e4.removeAttribute('hidden');
      ok = false;
    }

    if (
      budgetInput.trim() === '' ||
      !Number.isFinite(budget) ||
      budget < 1000
    ) {
      var e5 = document.getElementById('err-cp-budget');
      e5.textContent = 'Enter an estimated budget of at least ₹1,000.';
      e5.removeAttribute('hidden');
      ok = false;
    }

    if (manager.length < 2) {
      var e6 = document.getElementById('err-cp-manager');
      e6.textContent = 'Project manager name is required.';
      e6.removeAttribute('hidden');
      ok = false;
    }

    if (!ok) return;

    // Generate a unique project ID.
    var nextNumber = projects.reduce(function (max, project) {
      var match = project.id.match(/^PRJ-2026-(\d+)$/);
      return match ? Math.max(max, Number(match[1])) : max;
    }, 0) + 1;

    var newProject = {
      id: 'PRJ-2026-' + String(nextNumber).padStart(2, '0'),
      title: title,
      description: desc,
      category: document.getElementById('cp-category').value,
      status: targetStatus,
      startDate: start,
      endDate: end,
      manager: manager,
      budget: budget,
      allocated: targetStatus === 'Draft' ? 0 : budget,
      spent: 0,
      beneficiaries: 0,
      updated: getTodayDate(),
      updatedLabel: getTodayLabel(),
      image: document.getElementById('cp-image').value.trim(),
      needsAttention: targetStatus === 'Draft'
    };

    projects.unshift(newProject);

    document.getElementById('create-project-form').reset();
    closeCreateModal();

    renderAll();

    showToast(
      (targetStatus === 'Draft'
        ? 'Saved draft "'
        : 'Created project "') +
      title +
      '" in local preview.'
    );
  }

  document.getElementById('create-project-form').addEventListener('submit', function (e) {
    e.preventDefault();
    submitNewProject('Active');
  });

  document.getElementById('save-draft-btn').addEventListener('click', function (e) {
    e.preventDefault();
    submitNewProject('Draft');
  });

  // Filters & Toolbar Listeners
  document.getElementById('project-search').addEventListener('input', function (e) {
    searchQuery = e.target.value;
    renderProjects();
  });

  document.getElementById('category-filter').addEventListener('change', function (e) {
    categoryFilter = e.target.value;
    renderProjects();
  });

  document.getElementById('sort-select').addEventListener('change', function (e) {
    sortBy = e.target.value;
    renderProjects();
  });

  document.querySelectorAll('.status-filter-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      statusFilter = btn.getAttribute('data-status-filter');

      document.querySelectorAll('.status-filter-btn').forEach(function (b) {
        b.className =
          'status-filter-btn px-3.5 py-1.5 rounded-full font-label text-label-sm bg-light-surface-container-low text-light-on-surface-variant hover:text-light-primary transition-colors';

        b.setAttribute('aria-pressed', 'false');
      });

      btn.className =
        'status-filter-btn px-3.5 py-1.5 rounded-full font-label text-label-sm bg-light-primary text-light-on-primary transition-colors';

      btn.setAttribute('aria-pressed', 'true');

      renderProjects();
    });
  });

  // Grid View
  document.getElementById('view-grid-btn').addEventListener('click', function () {
    viewMode = 'grid';

    document.getElementById('view-grid-btn').className =
      'flex-1 py-1.5 px-2.5 rounded-md bg-light-primary text-light-on-primary font-label text-label-sm inline-flex items-center justify-center gap-1';

    document.getElementById('view-grid-btn').setAttribute('aria-pressed', 'true');

    document.getElementById('view-list-btn').className =
      'flex-1 py-1.5 px-2.5 rounded-md text-light-on-surface-variant hover:text-light-primary font-label text-label-sm inline-flex items-center justify-center gap-1';

    document.getElementById('view-list-btn').setAttribute('aria-pressed', 'false');

    renderProjects();
  });

  // List View
  document.getElementById('view-list-btn').addEventListener('click', function () {
    viewMode = 'list';

    document.getElementById('view-list-btn').className =
      'flex-1 py-1.5 px-2.5 rounded-md bg-light-primary text-light-on-primary font-label text-label-sm inline-flex items-center justify-center gap-1';

    document.getElementById('view-list-btn').setAttribute('aria-pressed', 'true');

    document.getElementById('view-grid-btn').className =
      'flex-1 py-1.5 px-2.5 rounded-md text-light-on-surface-variant hover:text-light-primary font-label text-label-sm inline-flex items-center justify-center gap-1';

    document.getElementById('view-grid-btn').setAttribute('aria-pressed', 'false');

    renderProjects();
  });

  // Reset Filters
  document.getElementById('reset-filters-btn').addEventListener('click', function () {
    statusFilter = 'all';
    categoryFilter = 'all';
    searchQuery = '';

    document.getElementById('project-search').value = '';
    document.getElementById('category-filter').value = 'all';

    document.querySelectorAll('.status-filter-btn').forEach(function (b) {
      var isAll = b.getAttribute('data-status-filter') === 'all';

      b.className =
        'status-filter-btn px-3.5 py-1.5 rounded-full font-label text-label-sm ' +
        (isAll
          ? 'bg-light-primary text-light-on-primary'
          : 'bg-light-surface-container-low text-light-on-surface-variant hover:text-light-primary') +
        ' transition-colors';

      b.setAttribute('aria-pressed', isAll ? 'true' : 'false');
    });

    renderProjects();
  });

  // Initial Render
  renderAll();

})();