    (function () {
      // Current logged-in user (Administrator, cannot assign NGO Leader)
      var CURRENT_USER_ID = 'mem-2';
      var CURRENT_USER_ROLE = 'Administrator';

      // Sidebar & Header Controls
      var sidebar = document.getElementById('admin-sidebar');
      var backdrop = document.getElementById('sidebar-backdrop');
      var openBtn = document.getElementById('open-sidebar-btn');
      var closeBtn = document.getElementById('close-sidebar-btn');
      var collapseBtn = document.getElementById('collapse-sidebar-btn');

      function openSidebar() { sidebar.classList.remove('-translate-x-full'); backdrop.removeAttribute('hidden'); }
      function closeSidebar() { sidebar.classList.add('-translate-x-full'); backdrop.setAttribute('hidden', ''); }
      openBtn.addEventListener('click', openSidebar);
      closeBtn.addEventListener('click', closeSidebar);
      backdrop.addEventListener('click', closeSidebar);
      collapseBtn.addEventListener('click', function () { sidebar.classList.toggle('lg:hidden'); });

      var notifBtn = document.getElementById('notif-menu-btn');
      var notifDrop = document.getElementById('notif-dropdown');
      var accountBtn = document.getElementById('account-menu-btn');
      var accountDrop = document.getElementById('account-dropdown');

      notifBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        var show = notifDrop.hasAttribute('hidden');
        notifDrop.toggleAttribute('hidden', !show);
        notifBtn.setAttribute('aria-expanded', show ? 'true' : 'false');
        accountDrop.setAttribute('hidden', '');
        accountBtn.setAttribute('aria-expanded', 'false');
      });

      accountBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        var show = accountDrop.hasAttribute('hidden');
        accountDrop.toggleAttribute('hidden', !show);
        accountBtn.setAttribute('aria-expanded', show ? 'true' : 'false');
        notifDrop.setAttribute('hidden', '');
        notifBtn.setAttribute('aria-expanded', 'false');
      });

      document.addEventListener('click', function (e) {
        if (!notifDrop.contains(e.target) && !notifBtn.contains(e.target)) {
          notifDrop.setAttribute('hidden', '');
          notifBtn.setAttribute('aria-expanded', 'false');
        }
        if (!accountDrop.contains(e.target) && !accountBtn.contains(e.target)) {
          accountDrop.setAttribute('hidden', '');
          accountBtn.setAttribute('aria-expanded', 'false');
        }
        document.querySelectorAll('.member-action-menu').forEach(function (m) {
          if (!m.parentElement.contains(e.target)) m.setAttribute('hidden', '');
        });
      });

      // Toast
      var toast = document.getElementById('proto-toast');
      var toastMsg = document.getElementById('proto-toast-msg');
      var toastTimer = null;
      function showToast(msg) {
        toastMsg.textContent = msg;
        toast.removeAttribute('hidden');
        if (toastTimer) clearTimeout(toastTimer);
        toastTimer = setTimeout(function () { toast.setAttribute('hidden', ''); }, 4500);
      }
      document.getElementById('close-proto-toast').addEventListener('click', function () {
        toast.setAttribute('hidden', '');
      });

      var availableProjects = [
        'Digital Learning Initiative',
        'Community Health Support',
        'Rural Education Development',
        "Women's Skill Development",
        'Clean Water Access Programme'
      ];

      var rolePermissions = {
        'NGO Leader': ['Full governance', 'Appoint any role', 'Approve verification', 'Manage finances & projects'],
        'Administrator': ['Manage team members', 'Assign roles up to Administrator', 'Manage projects & settings'],
        'Project Manager': ['Create & edit assigned projects', 'Update milestones', 'Coordinate project volunteers'],
        'Finance Manager': ['View donation ledger', 'Allocate project budgets', 'Verify expense records'],
        'Volunteer Coordinator': ['Review volunteer applications', 'Manage shift schedules', 'Verify volunteer hours'],
        'General Member': ['View assigned project updates', 'Submit field notes (read-only access control)']
      };

      var roleRank = {
        'NGO Leader': 1,
        'Administrator': 2,
        'Project Manager': 3,
        'Finance Manager': 4,
        'Volunteer Coordinator': 5,
        'General Member': 6
      };

      // Sample Team Members
      var members = [
        {
          id: 'mem-1',
          name: 'Ananya Deshmukh',
          initials: 'AD',
          email: 'ananya.deshmukh@vidyasetu-sample.org',
          role: 'NGO Leader',
          department: 'Leadership',
          projects: ['Digital Learning Initiative', 'Rural Education Development'],
          joined: '2023-04-12',
          joinedLabel: '12 Apr 2023',
          status: 'Active',
          responsibilities: 'Executive oversight, board reporting, and partner NGO governance.',
          recentActivity: 'Approved Q4 Digital Learning milestone report (15 Dec 2026).'
        },
        {
          id: 'mem-2',
          name: 'Alex Rao',
          initials: 'AR',
          email: 'alex.rao@vidyasetu-sample.org',
          role: 'Administrator',
          department: 'Operations',
          projects: ['Digital Learning Initiative', 'Community Health Support'],
          joined: '2024-01-18',
          joinedLabel: '18 Jan 2024',
          status: 'Active',
          responsibilities: 'Organisation operations, team access control, and platform administration.',
          recentActivity: 'Updated project team assignments (16 Dec 2026).'
        },
        {
          id: 'mem-3',
          name: 'Rohan Mehta',
          initials: 'RM',
          email: 'rohan.mehta@vidyasetu-sample.org',
          role: 'Project Manager',
          department: 'Programmes',
          projects: ['Rural Education Development'],
          joined: '2024-07-05',
          joinedLabel: '05 Jul 2024',
          status: 'Active',
          responsibilities: 'Field coordination, school partnerships, and milestone tracking.',
          recentActivity: 'Completed Q4 Field Audit Checklist (16 Dec 2026).'
        },
        {
          id: 'mem-4',
          name: 'Kavita Menon',
          initials: 'KM',
          email: 'kavita.menon@vidyasetu-sample.org',
          role: 'Finance Manager',
          department: 'Finance',
          projects: ['Community Health Support', "Women's Skill Development"],
          joined: '2024-11-22',
          joinedLabel: '22 Nov 2024',
          status: 'Active',
          responsibilities: 'Budget allocation, expense verification, and quarterly transparency reports.',
          recentActivity: 'Verified 6 field transport reimbursement entries (14 Dec 2026).'
        },
        {
          id: 'mem-5',
          name: 'Meera Nair',
          initials: 'MN',
          email: 'meera.nair@vidyasetu-sample.org',
          role: 'Volunteer Coordinator',
          department: 'Volunteer Engagement',
          projects: ['Digital Learning Initiative'],
          joined: '2025-03-10',
          joinedLabel: '10 Mar 2025',
          status: 'Active',
          responsibilities: 'Volunteer onboarding, shift scheduling, and hours verification.',
          recentActivity: 'Sent orientation checklist to weekend mentors (16 Dec 2026).'
        },
        {
          id: 'mem-6',
          name: 'Priya Kulkarni',
          initials: 'PK',
          email: 'priya.kulkarni@vidyasetu-sample.org',
          role: 'Volunteer Coordinator',
          department: 'Volunteer Engagement',
          projects: ['Community Health Support'],
          joined: '2026-12-15',
          joinedLabel: '15 Dec 2026',
          status: 'Pending Invitation',
          responsibilities: 'Pending onboarding for Community Health Support volunteer shifts.',
          recentActivity: 'Invitation generated in prototype (15 Dec 2026).'
        },
        {
          id: 'mem-7',
          name: 'Suresh Iyer',
          initials: 'SI',
          email: 'suresh.iyer@vidyasetu-sample.org',
          role: 'General Member',
          department: 'Field Support',
          projects: ['Clean Water Access Programme'],
          joined: '2025-08-19',
          joinedLabel: '19 Aug 2025',
          status: 'Suspended',
          responsibilities: 'Field logistics support (access temporarily paused).',
          recentActivity: 'Membership suspended during seasonal leave (02 Dec 2026).'
        }
      ];

      var auditLog = [
        { text: 'Alex Rao invited Priya Kulkarni as Volunteer Coordinator (Demo).', date: '15 Dec 2026' },
        { text: 'Ananya Deshmukh suspended Suresh Iyer during seasonal leave.', date: '02 Dec 2026' },
        { text: 'Alex Rao assigned Rohan Mehta to Rural Education Development.', date: '24 Nov 2026' }
      ];

      var searchQuery = '';
      var roleFilter = 'all';
      var statusFilter = 'all';
      var deptFilter = 'all';
      var sortBy = 'joined';

      function addAuditEntry(text) {
        auditLog.unshift({ text: text, date: '17 Dec 2026' });
        renderAuditLog();
      }

      function renderAuditLog() {
        var el = document.getElementById('audit-log-list');
        el.innerHTML = '';
        auditLog.slice(0, 6).forEach(function (entry) {
          var row = document.createElement('div');
          row.className = 'py-2.5 first:pt-0 last:pb-0 flex items-start justify-between gap-2';
          var p = document.createElement('p');
          p.className = 'font-body text-body-sm text-light-on-surface text-pretty';
          p.textContent = entry.text;
          var d = document.createElement('span');
          d.className = 'font-mono text-label-sm text-light-on-surface-variant shrink-0';
          d.textContent = entry.date;
          row.appendChild(p);
          row.appendChild(d);
          el.appendChild(row);
        });
      }

      function updateStats() {
        document.getElementById('stat-total').textContent = String(members.length);
        document.getElementById('stat-active').textContent = String(members.filter(function (m) { return m.status === 'Active'; }).length);
        document.getElementById('stat-pending').textContent = String(members.filter(function (m) { return m.status === 'Pending Invitation'; }).length);
        document.getElementById('stat-suspended').textContent = String(members.filter(function (m) { return m.status === 'Suspended'; }).length);
      }

      function statusBadgeClass(status) {
        if (status === 'Active') return 'bg-light-primary-container text-light-on-primary-container';
        if (status === 'Pending Invitation') return 'bg-light-tertiary-container text-light-on-tertiary-container';
        return 'bg-light-error-container text-light-on-error-container';
      }

      function getFilteredSortedMembers() {
        var q = searchQuery.trim().toLowerCase();
        var list = members.filter(function (m) {
          if (roleFilter !== 'all' && m.role !== roleFilter) return false;
          if (statusFilter !== 'all' && m.status !== statusFilter) return false;
          if (deptFilter !== 'all' && m.department !== deptFilter) return false;
          if (q) {
            var hay = (m.name + ' ' + m.email + ' ' + m.role + ' ' + m.department).toLowerCase();
            if (hay.indexOf(q) === -1) return false;
          }
          return true;
        });

        list.sort(function (a, b) {
          if (sortBy === 'name') return a.name.localeCompare(b.name);
          if (sortBy === 'role') return (roleRank[a.role] || 9) - (roleRank[b.role] || 9);
          return b.joined.localeCompare(a.joined);
        });

        return list;
      }

      function buildActionMenu(m) {
        var wrap = document.createElement('div');
        wrap.className = 'relative inline-block';

        var trigger = document.createElement('button');
        trigger.type = 'button';
        trigger.setAttribute('aria-label', 'Actions for ' + m.name);
        trigger.className = 'w-9 h-9 rounded-full border border-light-outline-variant bg-light-surface-container-low hover:bg-light-secondary-container flex items-center justify-center text-light-on-surface';
        trigger.innerHTML = '<span class="material-symbols-outlined text-title-md" aria-hidden="true">more_vert</span>';

        var menu = document.createElement('div');
        menu.className = 'member-action-menu absolute right-0 top-10 w-56 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant shadow-lg p-1.5 z-30 flex flex-col gap-0.5 text-left';
        menu.setAttribute('hidden', '');

        var items = [
          { label: 'View Profile', icon: 'person', action: 'profile' },
          { label: 'Edit Details', icon: 'edit', action: 'edit' },
          { label: 'Change Role', icon: 'admin_panel_settings', action: 'role' },
          { label: 'Manage Project Assignments', icon: 'folder_shared', action: 'projects' },
          { label: m.status === 'Suspended' ? 'Reactivate Membership' : 'Suspend Membership', icon: 'pause_circle', action: 'suspend', danger: m.status !== 'Suspended' },
          { label: 'Remove Member', icon: 'person_remove', action: 'remove', danger: true }
        ];

        items.forEach(function (it) {
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'w-full text-left flex items-center gap-2 px-3 py-1.5 rounded-lg font-body text-body-sm ' + (it.danger ? 'text-light-error hover:bg-light-error-container' : 'text-light-on-surface hover:bg-light-surface-container');
          btn.innerHTML = '<span class="material-symbols-outlined text-title-md" aria-hidden="true">' + it.icon + '</span><span>' + it.label + '</span>';
          btn.addEventListener('click', function () {
            menu.setAttribute('hidden', '');
            handleMemberAction(m, it.action);
          });
          menu.appendChild(btn);
        });

        trigger.addEventListener('click', function (e) {
          e.stopPropagation();
          var isHidden = menu.hasAttribute('hidden');
          document.querySelectorAll('.member-action-menu').forEach(function (other) { other.setAttribute('hidden', ''); });
          menu.toggleAttribute('hidden', !isHidden);
        });

        wrap.appendChild(trigger);
        wrap.appendChild(menu);
        return wrap;
      }

      function renderTable() {
        var list = getFilteredSortedMembers();
        var tbody = document.getElementById('members-table-body');
        var emptyEl = document.getElementById('members-empty');
        tbody.innerHTML = '';

        if (list.length === 0) {
          emptyEl.removeAttribute('hidden');
          return;
        }
        emptyEl.setAttribute('hidden', '');

        list.forEach(function (m) {
          var tr = document.createElement('tr');
          tr.className = 'hover:bg-light-surface-container-low transition-colors';

          // Member Avatar + Name + Email
          var td1 = document.createElement('td');
          td1.className = 'py-3 px-4';
          var rowFlex = document.createElement('div');
          rowFlex.className = 'flex items-center gap-3';
          var av = document.createElement('div');
          av.className = 'w-9 h-9 rounded-full bg-light-primary text-light-on-primary font-label text-label-md flex items-center justify-center shrink-0';
          av.textContent = m.initials;
          var info = document.createElement('div');
          var nm = document.createElement('p');
          nm.className = 'font-label text-label-md text-light-on-surface';
          nm.textContent = m.name + (m.id === CURRENT_USER_ID ? ' (You)' : '');
          var em = document.createElement('p');
          em.className = 'font-body text-label-sm text-light-on-surface-variant';
          em.textContent = m.email;
          info.appendChild(nm);
          info.appendChild(em);
          rowFlex.appendChild(av);
          rowFlex.appendChild(info);
          td1.appendChild(rowFlex);

          // Role
          var td2 = document.createElement('td');
          td2.className = 'py-3 px-4 font-label text-label-sm text-light-primary';
          td2.textContent = m.role;

          // Dept
          var td3 = document.createElement('td');
          td3.className = 'py-3 px-4 font-body text-body-sm text-light-on-surface';
          td3.textContent = m.department;

          // Projects
          var td4 = document.createElement('td');
          td4.className = 'py-3 px-4 font-body text-label-sm text-light-on-surface-variant';
          td4.textContent = m.projects.length ? m.projects.join(', ') : 'None assigned';

          // Date joined
          var td5 = document.createElement('td');
          td5.className = 'py-3 px-4 font-mono text-label-sm text-light-on-surface-variant tabular-nums';
          td5.textContent = m.joinedLabel;

          // Status
          var td6 = document.createElement('td');
          td6.className = 'py-3 px-4';
          var stBadge = document.createElement('span');
          stBadge.className = 'inline-block px-2.5 py-0.5 rounded-full font-label text-label-sm ' + statusBadgeClass(m.status);
          stBadge.textContent = m.status;
          td6.appendChild(stBadge);

          // Actions
          var td7 = document.createElement('td');
          td7.className = 'py-3 px-4 text-right';
          td7.appendChild(buildActionMenu(m));

          tr.appendChild(td1);
          tr.appendChild(td2);
          tr.appendChild(td3);
          tr.appendChild(td4);
          tr.appendChild(td5);
          tr.appendChild(td6);
          tr.appendChild(td7);
          tbody.appendChild(tr);
        });
      }

      function renderAll() {
        updateStats();
        renderTable();
        renderAuditLog();
      }

      // Modals with Focus Trap & Restoration
      var inviteModal = document.getElementById('invite-modal');
      var memberModal = document.getElementById('member-modal');
      var lastFocused = null;
      var pendingAction = null;

      function getFocusable(container) {
        return Array.prototype.slice.call(
          container.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')
        );
      }

      function openInviteModal() {
        lastFocused = document.activeElement;
        inviteModal.removeAttribute('hidden');
        document.getElementById('inv-name').focus();
      }

      function closeInviteModal() {
        inviteModal.setAttribute('hidden', '');
        if (lastFocused && document.contains(lastFocused) && typeof lastFocused.focus === 'function') lastFocused.focus();
        lastFocused = null;
      }

      function openMemberModal(badge, title, bodyFrag, confirmLabel, isDanger, onConfirm) {
        lastFocused = document.activeElement;
        document.getElementById('member-modal-badge').textContent = badge;
        document.getElementById('member-modal-title').textContent = title;
        var body = document.getElementById('member-modal-body');
        body.textContent = '';
        body.appendChild(bodyFrag);

        var confirmBtn = document.getElementById('member-modal-confirm');
        var cancelBtn = document.getElementById('member-modal-cancel');
        confirmBtn.textContent = confirmLabel;
        confirmBtn.className = 'px-4 py-2 rounded-full font-label text-label-md hover:opacity-95 transition-opacity ' + (isDanger ? 'bg-light-error text-light-on-error' : 'bg-light-primary text-light-on-primary');
        cancelBtn.toggleAttribute('hidden', !onConfirm);
        pendingAction = onConfirm;

        memberModal.removeAttribute('hidden');
        var firstField = body.querySelector('input, select, textarea');
        if (firstField) {
          firstField.focus();
        } else {
          document.getElementById('member-modal-title').focus();
        }
      }

      function closeMemberModal() {
        memberModal.setAttribute('hidden', '');
        pendingAction = null;
        if (lastFocused && document.contains(lastFocused) && typeof lastFocused.focus === 'function') lastFocused.focus();
        lastFocused = null;
      }

      function handleMemberAction(m, action) {
        var frag = document.createDocumentFragment();

        if (action === 'profile') {
          var box = document.createElement('div');
          box.className = 'p-3.5 rounded-xl bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-1.5';
          [
            ['Email: ', m.email],
            ['Role & Department: ', m.role + ' · ' + m.department],
            ['Status & Joined: ', m.status + ' · ' + m.joinedLabel],
            ['Assigned Projects: ', m.projects.length ? m.projects.join(', ') : 'None'],
            ['Responsibilities: ', m.responsibilities],
            ['Recent Activity: ', m.recentActivity]
          ].forEach(function (pair) {
            var p = document.createElement('p');
            var b = document.createElement('strong');
            b.textContent = pair[0];
            p.appendChild(b);
            p.appendChild(document.createTextNode(pair[1]));
            box.appendChild(p);
          });
          frag.appendChild(box);

          var permsTitle = document.createElement('p');
          permsTitle.className = 'font-label text-label-md text-light-on-surface mt-1';
          permsTitle.textContent = 'Current Permissions (' + m.role + ')';
          frag.appendChild(permsTitle);

          var ul = document.createElement('ul');
          ul.className = 'list-disc pl-5 flex flex-col gap-1';
          (rolePermissions[m.role] || []).forEach(function (perm) {
            var li = document.createElement('li');
            li.textContent = perm;
            ul.appendChild(li);
          });
          frag.appendChild(ul);

          openMemberModal(m.status + ' · Demo Data', m.name, frag, 'Close', false, null);
          return;
        }

        if (action === 'edit') {
          var note = document.createElement('p');
          note.textContent = 'Prototype preview: update member name or department locally.';
          frag.appendChild(note);

          var nl = document.createElement('label');
          nl.className = 'font-label text-label-sm text-light-on-surface block';
          nl.setAttribute('for', 'edit-mem-name');
          nl.textContent = 'Full Name';
          var ni = document.createElement('input');
          ni.id = 'edit-mem-name';
          ni.type = 'text';
          ni.value = m.name;
          ni.className = 'w-full rounded-lg border-light-outline-variant bg-light-surface text-body-sm text-light-on-surface';

          var dl = document.createElement('label');
          dl.className = 'font-label text-label-sm text-light-on-surface block';
          dl.setAttribute('for', 'edit-mem-dept');
          dl.textContent = 'Department';
          var ds = document.createElement('select');
          ds.id = 'edit-mem-dept';
          ds.className = 'w-full rounded-lg border-light-outline-variant bg-light-surface text-body-sm text-light-on-surface';
          ['Leadership', 'Operations', 'Programmes', 'Finance', 'Volunteer Engagement', 'Field Support'].forEach(function (d) {
            var opt = document.createElement('option');
            opt.value = d;
            opt.textContent = d;
            if (m.department === d) opt.selected = true;
            ds.appendChild(opt);
          });

          frag.appendChild(nl);
          frag.appendChild(ni);
          frag.appendChild(dl);
          frag.appendChild(ds);

          openMemberModal('Edit Details · Local Preview', m.name, frag, 'Save Changes', false, function () {
            var nextName = ni.value.trim();
            if (nextName.length >= 2) m.name = nextName;
            m.department = ds.value;
            renderAll();
            showToast('Updated details for ' + m.name + ' in local preview.');
          });
          return;
        }

        if (action === 'role') {
          if (m.id === CURRENT_USER_ID) {
            var selfWarn = document.createElement('p');
            selfWarn.textContent = 'Access-Control Rule: You cannot change your own role or grant yourself elevated permissions.';
            frag.appendChild(selfWarn);
            openMemberModal('Access Control', 'Action Restricted', frag, 'Understood', false, null);
            return;
          }
          if (m.role === 'NGO Leader' && CURRENT_USER_ROLE !== 'NGO Leader') {
            var leaderWarn = document.createElement('p');
            leaderWarn.textContent = 'Access-Control Rule: As an Administrator, you cannot modify the role of an NGO Leader or assign permissions beyond your authority.';
            frag.appendChild(leaderWarn);
            openMemberModal('Access Control', 'Authority Required', frag, 'Understood', false, null);
            return;
          }

          var rNote = document.createElement('p');
          rNote.textContent = 'Select a new role for ' + m.name + '. Administrators can assign roles up to Administrator.';
          frag.appendChild(rNote);

          var rl = document.createElement('label');
          rl.className = 'font-label text-label-sm text-light-on-surface block';
          rl.setAttribute('for', 'change-role-select');
          rl.textContent = 'Assigned Role';
          var rs = document.createElement('select');
          rs.id = 'change-role-select';
          rs.className = 'w-full rounded-lg border-light-outline-variant bg-light-surface text-body-sm text-light-on-surface';
          ['Administrator', 'Project Manager', 'Finance Manager', 'Volunteer Coordinator', 'General Member'].forEach(function (r) {
            var opt = document.createElement('option');
            opt.value = r;
            opt.textContent = r;
            if (m.role === r) opt.selected = true;
            rs.appendChild(opt);
          });
          frag.appendChild(rl);
          frag.appendChild(rs);

          openMemberModal('Role Change · Confirmation', 'Change Role for ' + m.name, frag, 'Confirm Role Change', false, function () {
            var prevRole = m.role;
            m.role = rs.value;
            addAuditEntry('Alex Rao changed ' + m.name + "'s role from " + prevRole + ' to ' + m.role + '.');
            renderAll();
            showToast('Updated role for ' + m.name + ' to ' + m.role + ' (local preview).');
          });
          return;
        }

        if (action === 'projects') {
          var pNote = document.createElement('p');
          pNote.textContent = 'Select sample projects assigned to ' + m.name + ':';
          frag.appendChild(pNote);

          var checkList = document.createElement('div');
          checkList.className = 'flex flex-col gap-2 p-3 rounded-xl bg-light-surface-container-low border border-light-outline-variant';
          var boxes = [];
          availableProjects.forEach(function (proj) {
            var lbl = document.createElement('label');
            lbl.className = 'flex items-center gap-2.5 font-body text-body-sm text-light-on-surface cursor-pointer';
            var cb = document.createElement('input');
            cb.type = 'checkbox';
            cb.value = proj;
            cb.checked = m.projects.indexOf(proj) !== -1;
            cb.className = 'rounded border-light-outline-variant text-light-primary focus:ring-light-primary';
            boxes.push(cb);
            lbl.appendChild(cb);
            lbl.appendChild(document.createTextNode(proj));
            checkList.appendChild(lbl);
          });
          frag.appendChild(checkList);

          openMemberModal('Project Assignments · Preview', m.name, frag, 'Save Assignments', false, function () {
            m.projects = boxes.filter(function (b) { return b.checked; }).map(function (b) { return b.value; });
            addAuditEntry('Alex Rao updated project assignments for ' + m.name + '.');
            renderAll();
            showToast('Updated project assignments for ' + m.name + '.');
          });
          return;
        }

        if (action === 'suspend') {
          if (m.id === CURRENT_USER_ID || m.role === 'NGO Leader') {
            var sWarn = document.createElement('p');
            sWarn.textContent = 'Access-Control Rule: You cannot suspend your own account or an NGO Leader.';
            frag.appendChild(sWarn);
            openMemberModal('Access Control', 'Action Restricted', frag, 'Understood', false, null);
            return;
          }
          var isSusp = m.status === 'Suspended';
          var sMsg = document.createElement('p');
          sMsg.textContent = isSusp
            ? 'Reactivate membership for ' + m.name + '? They will regain access according to their assigned role (' + m.role + ').'
            : 'Suspend membership for ' + m.name + '? Their access to Vidya Setu Foundation projects and records will be paused until reactivated.';
          frag.appendChild(sMsg);

          openMemberModal('Confirmation Required · Demo', isSusp ? 'Reactivate Membership?' : 'Suspend Membership?', frag, isSusp ? 'Reactivate' : 'Suspend Member', !isSusp, function () {
            m.status = isSusp ? 'Active' : 'Suspended';
            addAuditEntry('Alex Rao ' + (isSusp ? 'reactivated ' : 'suspended ') + m.name + '.');
            renderAll();
            showToast((isSusp ? 'Reactivated ' : 'Suspended ') + m.name + ' in local preview.');
          });
          return;
        }

        if (action === 'remove') {
          if (m.id === CURRENT_USER_ID || m.role === 'NGO Leader') {
            var rWarn = document.createElement('p');
            rWarn.textContent = 'Access-Control Rule: You cannot remove your own account or an NGO Leader.';
            frag.appendChild(rWarn);
            openMemberModal('Access Control', 'Action Restricted', frag, 'Understood', false, null);
            return;
          }
          var remMsg = document.createElement('p');
          remMsg.textContent = 'Remove ' + m.name + ' (' + m.role + ') from Vidya Setu Foundation? This removes their access in the local prototype preview and logs the action.';
          frag.appendChild(remMsg);

          openMemberModal('Confirmation Required · Demo', 'Remove Team Member?', frag, 'Remove Member', true, function () {
            members = members.filter(function (item) { return item.id !== m.id; });
            addAuditEntry('Alex Rao removed ' + m.name + ' (' + m.role + ') from the organisation.');
            renderAll();
            showToast('Removed ' + m.name + ' from local preview.');
          });
        }
      }

      document.getElementById('open-invite-modal-btn').addEventListener('click', openInviteModal);
      document.getElementById('invite-modal-close').addEventListener('click', closeInviteModal);
      document.getElementById('invite-cancel-btn').addEventListener('click', closeInviteModal);
      inviteModal.addEventListener('click', function (e) { if (e.target === inviteModal) closeInviteModal(); });

      document.getElementById('member-modal-close').addEventListener('click', closeMemberModal);
      document.getElementById('member-modal-cancel').addEventListener('click', closeMemberModal);
      document.getElementById('member-modal-confirm').addEventListener('click', function () {
        if (typeof pendingAction === 'function') pendingAction();
        closeMemberModal();
      });
      memberModal.addEventListener('click', function (e) { if (e.target === memberModal) closeMemberModal(); });

      // Keyboard Focus Trap & Escape
      document.addEventListener('keydown', function (e) {
        var activeModal = !inviteModal.hasAttribute('hidden') ? inviteModal : (!memberModal.hasAttribute('hidden') ? memberModal : null);
        if (activeModal) {
          if (e.key === 'Escape') {
            e.preventDefault();
            if (activeModal === inviteModal) closeInviteModal(); else closeMemberModal();
            return;
          }
          if (e.key === 'Tab') {
            var focusable = getFocusable(activeModal);
            if (focusable.length === 0) return;
            var first = focusable[0];
            var last = focusable[focusable.length - 1];
            if (e.shiftKey) {
              if (document.activeElement === first || !activeModal.contains(document.activeElement)) {
                e.preventDefault();
                last.focus();
              }
            } else {
              if (document.activeElement === last || !activeModal.contains(document.activeElement)) {
                e.preventDefault();
                first.focus();
              }
            }
            return;
          }
        }
        if (e.key === 'Escape') {
          closeSidebar();
          notifDrop.setAttribute('hidden', '');
          notifBtn.setAttribute('aria-expanded', 'false');
          accountDrop.setAttribute('hidden', '');
          accountBtn.setAttribute('aria-expanded', 'false');
        }
      });

      // Invite Form Validation & Submission
      document.getElementById('invite-form').addEventListener('submit', function (e) {
        e.preventDefault();
        ['err-inv-name', 'err-inv-email'].forEach(function (id) {
          var el = document.getElementById(id);
          el.textContent = '';
          el.setAttribute('hidden', '');
        });

        var name = document.getElementById('inv-name').value.trim();
        var email = document.getElementById('inv-email').value.trim();
        var role = document.getElementById('inv-role').value;
        var dept = document.getElementById('inv-dept').value;
        var proj = document.getElementById('inv-project').value;
        var ok = true;

        if (name.length < 2) {
          var en = document.getElementById('err-inv-name');
          en.textContent = 'Full name is required (at least 2 characters).';
          en.removeAttribute('hidden');
          ok = false;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          var ee = document.getElementById('err-inv-email');
          ee.textContent = 'Please enter a valid email address.';
          ee.removeAttribute('hidden');
          ok = false;
        } else if (members.some(function (m) { return m.email.toLowerCase() === email.toLowerCase(); })) {
          var eeDup = document.getElementById('err-inv-email');
          eeDup.textContent = 'A member or pending invitation with this email already exists.';
          eeDup.removeAttribute('hidden');
          ok = false;
        }
        if (!ok) return;

        var parts = name.split(/\s+/);
        var initials = (parts[0][0] + (parts[parts.length - 1][0] || '')).toUpperCase();

        members.unshift({
          id: 'mem-' + (members.length + 1),
          name: name,
          initials: initials,
          email: email,
          role: role,
          department: dept,
          projects: proj ? [proj] : [],
          joined: '2026-12-17',
          joinedLabel: '17 Dec 2026',
          status: 'Pending Invitation',
          responsibilities: 'Pending onboarding for ' + dept + ' team.',
          recentActivity: 'Invitation simulated in prototype (17 Dec 2026).'
        });

        addAuditEntry('Alex Rao created a sample invitation for ' + name + ' (' + role + ').');
        document.getElementById('invite-form').reset();
        closeInviteModal();
        renderAll();
        showToast('Invitation preview added for ' + name + ' (prototype only — no email sent).');
      });

      // Filters & Sort Listeners
      document.getElementById('member-search').addEventListener('input', function (e) { searchQuery = e.target.value; renderTable(); });
      document.getElementById('role-filter').addEventListener('change', function (e) { roleFilter = e.target.value; renderTable(); });
      document.getElementById('status-filter').addEventListener('change', function (e) { statusFilter = e.target.value; renderTable(); });
      document.getElementById('dept-filter').addEventListener('change', function (e) { deptFilter = e.target.value; renderTable(); });
      document.getElementById('sort-select').addEventListener('change', function (e) { sortBy = e.target.value; renderTable(); });

      document.getElementById('reset-filters-btn').addEventListener('click', function () {
        searchQuery = '';
        roleFilter = 'all';
        statusFilter = 'all';
        deptFilter = 'all';
        sortBy = 'joined';
        document.getElementById('member-search').value = '';
        document.getElementById('role-filter').value = 'all';
        document.getElementById('status-filter').value = 'all';
        document.getElementById('dept-filter').value = 'all';
        document.getElementById('sort-select').value = 'joined';
        renderTable();
      });

      renderAll();
    })();
  