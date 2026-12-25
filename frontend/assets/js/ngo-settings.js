    (function () {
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
      });

      // Status Banner
      var banner = document.getElementById('status-banner');
      var bannerIcon = document.getElementById('status-banner-icon');
      var bannerMsg = document.getElementById('status-banner-msg');
      var bannerTimer = null;

      function showBanner(msg, isError) {
        bannerMsg.textContent = msg;
        banner.className = 'mx-gutter-lg md:mx-10 mt-4 p-3.5 rounded-xl border flex items-center justify-between gap-3 ' + (
          isError
            ? 'bg-light-error-container text-light-on-error-container border-light-error'
            : 'bg-light-secondary-container text-light-on-secondary-container border-light-outline-variant'
        );
        bannerIcon.textContent = isError ? 'error' : 'check_circle';
        bannerIcon.className = 'material-symbols-outlined text-title-md shrink-0 ' + (isError ? 'text-light-error' : 'text-light-primary');
        banner.removeAttribute('hidden');
        if (bannerTimer) clearTimeout(bannerTimer);
        bannerTimer = setTimeout(function () { banner.setAttribute('hidden', ''); }, 5000);
      }

      document.getElementById('close-status-banner').addEventListener('click', function () {
        banner.setAttribute('hidden', '');
      });

      // State Data
      var legalDocs = [
        { name: 'Trust_Deed_Registration_Certificate.pdf', category: 'Registration Certificate', date: '18 Aug 2014', status: 'Verified (Demo)' },
        { name: 'Section_80G_Tax_Exemption_Renewal.pdf', category: 'Tax Exemption (80G / 12A)', date: '14 Dec 2026', status: 'Pending Review (Demo)' },
        { name: 'FY_2025_26_Audited_Statement.pdf', category: 'Audited Financial Statement', date: '02 Nov 2026', status: 'Action Required (Demo)' }
      ];

      var representatives = [
        {
          id: 'rep-leader',
          roleTitle: 'NGO Leader',
          isLeader: true,
          sensitive: true,
          name: 'Ananya Deshmukh',
          email: 'ananya.deshmukh@vidyasetu-sample.org',
          designation: 'Founder & Managing Trustee',
          note: 'Primary legal signatory with full governance authority.'
        },
        {
          id: 'rep-finance',
          roleTitle: 'Designated Financial Representative',
          isLeader: false,
          sensitive: true,
          name: 'Kavita Menon',
          email: 'kavita.menon@vidyasetu-sample.org',
          designation: 'Finance Manager',
          note: 'Authorised for 80G receipts, donation ledger sign-off, and expense audits.'
        },
        {
          id: 'rep-comms',
          roleTitle: 'Official Communication Contact',
          isLeader: false,
          sensitive: false,
          name: 'Alex Rao',
          email: 'governance@vidyasetu-sample.org',
          designation: 'Administrator',
          note: 'Handles donor inquiries, compliance notices, and partner coordination.'
        },
        {
          id: 'rep-auth',
          roleTitle: 'Authorised Programme Representative',
          isLeader: false,
          sensitive: false,
          name: 'Rohan Mehta',
          email: 'rohan.mehta@vidyasetu-sample.org',
          designation: 'Project Manager',
          note: 'Co-signs regional school MoUs and field resource exchange agreements.'
        }
      ];

      var policies = [
        {
          title: 'Organisation Governance Structure',
          summary: 'Board of 5 Trustees · Quarterly board reviews · Minimum 3-member quorum for policy changes.',
          updated: '10 Oct 2026',
          status: 'Verified (Demo)'
        },
        {
          title: 'Internal Code of Conduct',
          summary: 'Ethical standards for staff, trustees, and volunteers across all field and office operations.',
          updated: '12 Sep 2026',
          status: 'Verified (Demo)'
        },
        {
          title: 'Financial Accountability Policy',
          summary: 'Dual-approval thresholds, transparent fund allocation, and annual external audit requirements.',
          updated: '04 Nov 2026',
          status: 'Verified (Demo)'
        },
        {
          title: 'Volunteer Safety Policy',
          summary: 'Background checks, field travel protocols, and emergency escalation contacts.',
          updated: '08 Dec 2026',
          status: 'Pending Review (Demo)'
        },
        {
          title: 'Beneficiary Protection Policy',
          summary: 'Safeguarding standards for minors and vulnerable community members in educational programmes.',
          updated: '15 Jan 2026',
          status: 'Action Required (Demo)'
        },
        {
          title: 'Conflict-of-Interest Policy',
          summary: 'Mandatory disclosure of trustee, vendor, and partner relationships prior to procurement.',
          updated: '22 Aug 2026',
          status: 'Verified (Demo)'
        }
      ];

      var visibilitySettings = [
        {
          id: 'vis-public-profile',
          title: 'Public Organisation Profile Visibility',
          effect: 'Controls whether Vidya Setu Foundation appears in public Explore NGOs search results and directory listings.',
          enabled: true,
          sensitive: true
        },
        {
          id: 'vis-public-contact',
          title: 'Public Contact Information Visibility',
          effect: 'Displays official contact email and phone number on your public NGO profile for prospective donors and partners.',
          enabled: true,
          sensitive: true
        },
        {
          id: 'vis-project-defaults',
          title: 'Project Visibility Defaults',
          effect: 'Sets newly created projects to Public by default instead of saving them as internal drafts first.',
          enabled: true,
          sensitive: false
        },
        {
          id: 'vis-volunteer-opps',
          title: 'Volunteer Opportunity Visibility',
          effect: 'Publishes active volunteer roles to the Volunteer Portal opportunity feed for registered volunteers.',
          enabled: true,
          sensitive: false
        },
        {
          id: 'vis-resource-exchange',
          title: 'Resource Exchange Participation',
          effect: 'Allows verified partner NGOs to view and request shared educational equipment or field supplies.',
          enabled: true,
          sensitive: false
        },
        {
          id: 'vis-collaboration',
          title: 'Collaboration Preferences',
          effect: 'Enables cross-organisation partnership invitations and joint programme proposals from verified NGOs.',
          enabled: false,
          sensitive: false
        }
      ];

      var changeHistory = [
        {
          setting: 'Tax Exemption Document Upload',
          actor: 'Kavita Menon (Finance Manager)',
          date: '14 Dec 2026, 16:40 IST',
          prevVal: '2025 Certificate',
          nextVal: 'Section_80G_Renewal.pdf',
          sensitive: true
        },
        {
          setting: 'Volunteer Safety Policy',
          actor: 'Ananya Deshmukh (NGO Leader)',
          date: '08 Dec 2026, 11:15 IST',
          prevVal: 'v2.1 (2025)',
          nextVal: 'v2.2 (Pending Review)',
          sensitive: false
        },
        {
          setting: 'Public Contact Visibility',
          actor: 'Alex Rao (Administrator)',
          date: '29 Nov 2026, 09:50 IST',
          prevVal: 'Hidden',
          nextVal: 'Visible on Public Profile',
          sensitive: true
        }
      ];

      function docStatusBadgeClass(status) {
        if (status.indexOf('Verified') !== -1) return 'bg-light-primary-container text-light-on-primary-container';
        if (status.indexOf('Pending') !== -1) return 'bg-light-tertiary-container text-light-on-tertiary-container';
        return 'bg-light-error-container text-light-on-error-container';
      }

      function addHistoryEntry(setting, prevVal, nextVal, sensitive) {
        changeHistory.unshift({
          setting: setting,
          actor: 'Ananya Deshmukh (NGO Leader)',
          date: '17 Dec 2026, 10:02 IST',
          prevVal: prevVal,
          nextVal: nextVal,
          sensitive: !!sensitive
        });
        renderHistory();
      }

      function renderLegalDocs() {
        var list = document.getElementById('legal-docs-list');
        list.textContent = '';
        legalDocs.forEach(function (doc) {
          var row = document.createElement('div');
          row.className = 'p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3';

          var left = document.createElement('div');
          left.className = 'flex items-start gap-3 min-w-0';
          var icon = document.createElement('span');
          icon.className = 'material-symbols-outlined text-title-lg text-light-primary shrink-0 mt-0.5';
          icon.setAttribute('aria-hidden', 'true');
          icon.textContent = 'description';

          var info = document.createElement('div');
          info.className = 'min-w-0';
          var nm = document.createElement('p');
          nm.className = 'font-label text-label-md text-light-on-surface truncate';
          nm.textContent = doc.name;
          var meta = document.createElement('p');
          meta.className = 'font-body text-label-sm text-light-on-surface-variant';
          meta.textContent = doc.category + ' · Uploaded ' + doc.date;
          info.appendChild(nm);
          info.appendChild(meta);
          left.appendChild(icon);
          left.appendChild(info);

          var right = document.createElement('div');
          right.className = 'flex items-center gap-2 shrink-0';
          var badge = document.createElement('span');
          badge.className = 'px-2.5 py-0.5 rounded-full font-label text-label-sm ' + docStatusBadgeClass(doc.status);
          badge.textContent = doc.status;
          right.appendChild(badge);

          row.appendChild(left);
          row.appendChild(right);
          list.appendChild(row);
        });
      }

      function renderRepresentatives() {
        var grid = document.getElementById('representatives-grid');
        grid.textContent = '';
        representatives.forEach(function (rep) {
          var card = document.createElement('div');
          card.className = 'h-full p-gutter-md rounded-xl border flex flex-col justify-between gap-3 ' + (
            rep.isLeader
              ? 'bg-light-primary-container/35 border-light-primary'
              : 'bg-light-surface-container-low border-light-outline-variant'
          );

          var top = document.createElement('div');
          top.className = 'flex flex-col gap-1.5';

          var roleRow = document.createElement('div');
          roleRow.className = 'flex flex-wrap items-center justify-between gap-2';
          var roleBadge = document.createElement('span');
          roleBadge.className = 'px-2.5 py-0.5 rounded-full font-label text-label-sm ' + (
            rep.isLeader
              ? 'bg-light-primary text-light-on-primary'
              : 'bg-light-secondary-container text-light-on-secondary-container'
          );
          roleBadge.textContent = rep.roleTitle;
          roleRow.appendChild(roleBadge);

          if (rep.sensitive) {
            var sensTag = document.createElement('span');
            sensTag.className = 'font-label text-label-sm text-light-tertiary';
            sensTag.textContent = 'Sensitive Role';
            roleRow.appendChild(sensTag);
          }

          var nameEl = document.createElement('h3');
          nameEl.className = 'font-headline text-title-lg text-light-on-surface mt-1';
          nameEl.textContent = rep.name;

          var desig = document.createElement('p');
          desig.className = 'font-label text-label-sm text-light-primary';
          desig.textContent = rep.designation + ' · ' + rep.email;

          var note = document.createElement('p');
          note.className = 'font-body text-body-sm text-light-on-surface-variant text-pretty';
          note.textContent = rep.note;

          top.appendChild(roleRow);
          top.appendChild(nameEl);
          top.appendChild(desig);
          top.appendChild(note);

          var actions = document.createElement('div');
          actions.className = 'pt-2 border-t border-light-outline-variant flex items-center justify-end';
          var editBtn = document.createElement('button');
          editBtn.type = 'button';
          editBtn.className = 'inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-sm text-light-on-surface hover:bg-light-surface-container transition-colors';
          editBtn.innerHTML = '<span class="material-symbols-outlined text-title-md" aria-hidden="true">edit</span><span>Edit Representative</span>';
          editBtn.addEventListener('click', function () {
            openRepresentativeEditor(rep);
          });
          actions.appendChild(editBtn);

          card.appendChild(top);
          card.appendChild(actions);
          grid.appendChild(card);
        });
      }

      function renderPolicies() {
        var grid = document.getElementById('policies-grid');
        grid.textContent = '';
        policies.forEach(function (pol) {
          var card = document.createElement('div');
          card.className = 'h-full p-gutter-md rounded-xl bg-light-surface-container-low border border-light-outline-variant flex flex-col justify-between gap-3';

          var top = document.createElement('div');
          top.className = 'flex flex-col gap-1.5';

          var header = document.createElement('div');
          header.className = 'flex flex-wrap items-start justify-between gap-2';
          var title = document.createElement('h3');
          title.className = 'font-label text-label-lg text-light-on-surface';
          title.textContent = pol.title;
          var badge = document.createElement('span');
          badge.className = 'px-2.5 py-0.5 rounded-full font-label text-label-sm shrink-0 ' + docStatusBadgeClass(pol.status);
          badge.textContent = pol.status;
          header.appendChild(title);
          header.appendChild(badge);

          var summary = document.createElement('p');
          summary.className = 'font-body text-body-sm text-light-on-surface-variant text-pretty';
          summary.textContent = pol.summary;

          top.appendChild(header);
          top.appendChild(summary);

          var bottom = document.createElement('div');
          bottom.className = 'pt-2 border-t border-light-outline-variant flex items-center justify-between gap-2';
          var dt = document.createElement('span');
          dt.className = 'font-mono text-label-sm text-light-on-surface-variant tabular-nums';
          dt.textContent = 'Reviewed: ' + pol.updated;

          var upBtn = document.createElement('button');
          upBtn.type = 'button';
          upBtn.className = 'font-label text-label-sm text-light-primary hover:underline';
          upBtn.textContent = 'Update Policy';
          upBtn.addEventListener('click', function () {
            openUploadModal(pol.title);
          });

          bottom.appendChild(dt);
          bottom.appendChild(upBtn);

          card.appendChild(top);
          card.appendChild(bottom);
          grid.appendChild(card);
        });
      }

      function renderVisibilityToggles() {
        var list = document.getElementById('visibility-toggles-list');
        list.textContent = '';
        visibilitySettings.forEach(function (item) {
          var row = document.createElement('div');
          row.className = 'py-3.5 first:pt-0 last:pb-0 flex items-start justify-between gap-4';

          var info = document.createElement('div');
          info.className = 'flex flex-col gap-0.5';
          var title = document.createElement('p');
          title.className = 'font-label text-label-md text-light-on-surface';
          title.textContent = item.title;
          var desc = document.createElement('p');
          desc.className = 'font-body text-body-sm text-light-on-surface-variant text-pretty';
          desc.textContent = item.effect;
          info.appendChild(title);
          info.appendChild(desc);

          var btn = document.createElement('button');
          btn.type = 'button';
          btn.setAttribute('role', 'switch');
          btn.setAttribute('aria-checked', item.enabled ? 'true' : 'false');
          btn.setAttribute('aria-label', item.title);
          btn.className = 'relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors focus:outline-none focus:ring-2 focus:ring-light-primary focus:ring-offset-2 ' + (
            item.enabled ? 'bg-light-primary' : 'bg-light-outline-variant'
          );

          var knob = document.createElement('span');
          knob.className = 'pointer-events-none inline-block h-5 w-5 transform rounded-full bg-light-surface-container-lowest shadow transition-transform ' + (
            item.enabled ? 'translate-x-5' : 'translate-x-0'
          );
          btn.appendChild(knob);

          btn.addEventListener('click', function () {
            var nextVal = !item.enabled;
            var applyToggle = function () {
              var prevLabel = item.enabled ? 'Enabled' : 'Disabled';
              var nextLabel = nextVal ? 'Enabled' : 'Disabled';
              item.enabled = nextVal;
              renderVisibilityToggles();
              addHistoryEntry(item.title, prevLabel, nextLabel, item.sensitive);
              showBanner(item.title + ' updated to ' + nextLabel + ' (demo preview).', false);
            };

            if (item.sensitive) {
              var frag = document.createDocumentFragment();
              var p = document.createElement('p');
              p.textContent = (nextVal ? 'Enable ' : 'Disable ') + item.title + '?';
              var p2 = document.createElement('p');
              p2.textContent = 'Effect: ' + item.effect;
              frag.appendChild(p);
              frag.appendChild(p2);
              openGovModal('Sensitive Visibility Change', 'Confirm Visibility Update', frag, nextVal ? 'Enable Setting' : 'Disable Setting', !nextVal, applyToggle);
            } else {
              applyToggle();
            }
          });

          row.appendChild(info);
          row.appendChild(btn);
          list.appendChild(row);
        });
      }

      function renderHistory() {
        var tbody = document.getElementById('history-table-body');
        tbody.textContent = '';
        changeHistory.forEach(function (entry) {
          var tr = document.createElement('tr');
          tr.className = 'hover:bg-light-surface-container-low transition-colors';

          var td1 = document.createElement('td');
          td1.className = 'py-3 px-4 font-label text-label-md text-light-on-surface';
          td1.textContent = entry.setting;

          var td2 = document.createElement('td');
          td2.className = 'py-3 px-4 font-body text-body-sm text-light-on-surface';
          td2.textContent = entry.actor;

          var td3 = document.createElement('td');
          td3.className = 'py-3 px-4 font-mono text-label-sm text-light-on-surface-variant tabular-nums';
          td3.textContent = entry.date;

          var td4 = document.createElement('td');
          td4.className = 'py-3 px-4 font-body text-label-sm text-light-on-surface-variant';
          td4.textContent = entry.prevVal;

          var td5 = document.createElement('td');
          td5.className = 'py-3 px-4 font-label text-label-sm text-light-primary';
          td5.textContent = entry.nextVal;

          var td6 = document.createElement('td');
          td6.className = 'py-3 px-4';
          var badge = document.createElement('span');
          badge.className = 'inline-block px-2.5 py-0.5 rounded-full font-label text-label-sm ' + (
            entry.sensitive
              ? 'bg-light-tertiary-container text-light-on-tertiary-container'
              : 'bg-light-secondary-container text-light-on-secondary-container'
          );
          badge.textContent = entry.sensitive ? 'Sensitive Change' : 'Standard Update';
          td6.appendChild(badge);

          tr.appendChild(td1);
          tr.appendChild(td2);
          tr.appendChild(td3);
          tr.appendChild(td4);
          tr.appendChild(td5);
          tr.appendChild(td6);
          tbody.appendChild(tr);
        });
      }

      // Organisation Profile Edit / Save / Cancel
      var editProfileBtn = document.getElementById('edit-profile-btn');
      var cancelProfileBtn = document.getElementById('cancel-profile-btn');
      var saveProfileBtn = document.getElementById('save-profile-btn');
      var profileFields = document.querySelectorAll('.profile-field');
      var profileSnapshot = {};

      function setProfileEditMode(editing) {
        profileFields.forEach(function (el) {
          el.disabled = !editing;
          el.classList.toggle('bg-light-surface', editing);
          el.classList.toggle('bg-light-surface-container-low', !editing);
        });
        editProfileBtn.toggleAttribute('hidden', editing);
        cancelProfileBtn.toggleAttribute('hidden', !editing);
        saveProfileBtn.toggleAttribute('hidden', !editing);
      }

      editProfileBtn.addEventListener('click', function () {
        profileFields.forEach(function (el) { profileSnapshot[el.id] = el.value; });
        setProfileEditMode(true);
        document.getElementById('org-official-name').focus();
      });

      cancelProfileBtn.addEventListener('click', function () {
        profileFields.forEach(function (el) {
          if (Object.prototype.hasOwnProperty.call(profileSnapshot, el.id)) el.value = profileSnapshot[el.id];
        });
        ['err-org-official-name', 'err-org-display-name', 'err-org-short-desc', 'err-org-email', 'err-org-reg-address'].forEach(function (id) {
          document.getElementById(id).setAttribute('hidden', '');
        });
        setProfileEditMode(false);
        showBanner('Unsaved organisation profile changes discarded.', false);
      });

      document.getElementById('org-profile-form').addEventListener('submit', function (e) {
        e.preventDefault();
        var checks = [
          { id: 'org-official-name', err: 'err-org-official-name', msg: 'Official organisation name is required.' },
          { id: 'org-display-name', err: 'err-org-display-name', msg: 'Public display name is required.' },
          { id: 'org-short-desc', err: 'err-org-short-desc', msg: 'Short description is required.' },
          { id: 'org-reg-address', err: 'err-org-reg-address', msg: 'Registered office address is required.' }
        ];
        var valid = true;
        checks.forEach(function (c) {
          var val = document.getElementById(c.id).value.trim();
          var errEl = document.getElementById(c.err);
          if (val.length < 2) {
            errEl.textContent = c.msg;
            errEl.removeAttribute('hidden');
            valid = false;
          } else {
            errEl.setAttribute('hidden', '');
          }
        });

        var emailVal = document.getElementById('org-email').value.trim();
        var errEmail = document.getElementById('err-org-email');
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
          errEmail.textContent = 'Please enter a valid contact email address.';
          errEmail.removeAttribute('hidden');
          valid = false;
        } else {
          errEmail.setAttribute('hidden', '');
        }

        if (!valid) {
          showBanner('Please fix the highlighted required fields before saving.', true);
          return;
        }

        var prevDisplay = profileSnapshot['org-display-name'] || 'Vidya Setu Foundation';
        var nextDisplay = document.getElementById('org-display-name').value.trim();
        document.getElementById('header-org-name').textContent = nextDisplay;
        addHistoryEntry('Organisation Profile Details', prevDisplay, nextDisplay + ' (Updated)', false);
        setProfileEditMode(false);
        showBanner('Organisation profile saved in local prototype preview.', false);
      });

      // Modals with Focus Trap & Restoration
      var uploadModal = document.getElementById('upload-modal');
      var govModal = document.getElementById('gov-modal');
      var lastFocused = null;
      var pendingGovAction = null;

      function getFocusable(container) {
        return Array.prototype.slice.call(
          container.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')
        );
      }

      function openUploadModal(defaultCategory) {
        lastFocused = document.activeElement;
        if (defaultCategory) {
          var sel = document.getElementById('upload-doc-category');
          var matched = false;
          for (var i = 0; i < sel.options.length; i++) {
            if (sel.options[i].value === defaultCategory) {
              sel.selectedIndex = i;
              matched = true;
              break;
            }
          }
          if (!matched) sel.selectedIndex = 0;
        }
        document.getElementById('err-upload-doc').setAttribute('hidden', '');
        uploadModal.removeAttribute('hidden');
        document.getElementById('upload-doc-category').focus();
      }

      function closeUploadModal() {
        uploadModal.setAttribute('hidden', '');
        if (lastFocused && document.contains(lastFocused) && typeof lastFocused.focus === 'function') lastFocused.focus();
        lastFocused = null;
      }

      function openGovModal(badge, title, bodyFrag, confirmLabel, isDanger, onConfirm) {
        lastFocused = document.activeElement;
        document.getElementById('gov-modal-badge').textContent = badge;
        document.getElementById('gov-modal-title').textContent = title;
        var body = document.getElementById('gov-modal-body');
        body.textContent = '';
        body.appendChild(bodyFrag);

        var confirmBtn = document.getElementById('gov-modal-confirm');
        var cancelBtn = document.getElementById('gov-modal-cancel');
        confirmBtn.textContent = confirmLabel;
        confirmBtn.className = 'px-4 py-2 rounded-full font-label text-label-md hover:opacity-95 transition-opacity ' + (isDanger ? 'bg-light-error text-light-on-error' : 'bg-light-primary text-light-on-primary');
        cancelBtn.toggleAttribute('hidden', !onConfirm);
        pendingGovAction = onConfirm;

        govModal.removeAttribute('hidden');
        var firstField = body.querySelector('input, select, textarea');
        if (firstField) {
          firstField.focus();
        } else {
          document.getElementById('gov-modal-title').focus();
        }
      }

      function closeGovModal() {
        govModal.setAttribute('hidden', '');
        pendingGovAction = null;
        if (lastFocused && document.contains(lastFocused) && typeof lastFocused.focus === 'function') lastFocused.focus();
        lastFocused = null;
      }

      function openRepresentativeEditor(rep) {
        var frag = document.createDocumentFragment();
        var note = document.createElement('p');
        note.textContent = 'Update representative details for ' + rep.roleTitle + '.';
        frag.appendChild(note);

        var nl = document.createElement('label');
        nl.setAttribute('for', 'rep-edit-name');
        nl.className = 'font-label text-label-sm text-light-on-surface block';
        nl.textContent = 'Full Name';
        var ni = document.createElement('input');
        ni.id = 'rep-edit-name';
        ni.type = 'text';
        ni.value = rep.name;
        ni.className = 'w-full rounded-lg border-light-outline-variant bg-light-surface text-body-sm text-light-on-surface';

        var el = document.createElement('label');
        el.setAttribute('for', 'rep-edit-email');
        el.className = 'font-label text-label-sm text-light-on-surface block';
        el.textContent = 'Official Email';
        var ei = document.createElement('input');
        ei.id = 'rep-edit-email';
        ei.type = 'email';
        ei.value = rep.email;
        ei.className = 'w-full rounded-lg border-light-outline-variant bg-light-surface text-body-sm text-light-on-surface';

        var dl = document.createElement('label');
        dl.setAttribute('for', 'rep-edit-desig');
        dl.className = 'font-label text-label-sm text-light-on-surface block';
        dl.textContent = 'Designation';
        var di = document.createElement('input');
        di.id = 'rep-edit-desig';
        di.type = 'text';
        di.value = rep.designation;
        di.className = 'w-full rounded-lg border-light-outline-variant bg-light-surface text-body-sm text-light-on-surface';

        var repErr = document.createElement('p');
        repErr.id = 'err-rep-edit';
        repErr.className = 'font-body text-label-sm text-light-error';
        repErr.setAttribute('hidden', '');

        frag.appendChild(nl);
        frag.appendChild(ni);
        frag.appendChild(el);
        frag.appendChild(ei);
        frag.appendChild(dl);
        frag.appendChild(di);
        frag.appendChild(repErr);

        openGovModal(rep.sensitive ? 'Sensitive Role · Preview' : 'Representative · Preview', 'Edit ' + rep.roleTitle, frag, 'Save Representative', false, function () {
          var nextName = ni.value.trim();
          var nextEmail = ei.value.trim();
          var nextDesig = di.value.trim();
          if (nextName.length < 2) {
            repErr.textContent = 'Full name is required (at least 2 characters).';
            repErr.removeAttribute('hidden');
            ni.focus();
            return false;
          }
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(nextEmail)) {
            repErr.textContent = 'Please enter a valid official email address.';
            repErr.removeAttribute('hidden');
            ei.focus();
            return false;
          }
          repErr.setAttribute('hidden', '');
          var prevName = rep.name;
          rep.name = nextName;
          rep.email = nextEmail;
          if (nextDesig) rep.designation = nextDesig;
          renderRepresentatives();
          addHistoryEntry(rep.roleTitle, prevName, nextName, rep.sensitive);
          showBanner('Updated ' + rep.roleTitle + ' details in local preview.', false);
          return true;
        });
      }

      document.getElementById('request-leadership-btn').addEventListener('click', function () {
        var frag = document.createDocumentFragment();
        var p = document.createElement('p');
        p.textContent = 'Transferring the NGO Leader role is a sensitive governance action requiring verification and board resolution.';
        frag.appendChild(p);

        var lbl = document.createElement('label');
        lbl.setAttribute('for', 'next-leader-select');
        lbl.className = 'font-label text-label-sm text-light-on-surface block';
        lbl.textContent = 'Proposed Successor (Existing Authorised Team)';
        var sel = document.createElement('select');
        sel.id = 'next-leader-select';
        sel.className = 'w-full rounded-lg border-light-outline-variant bg-light-surface text-body-sm text-light-on-surface';
        ['Alex Rao (Administrator)', 'Kavita Menon (Finance Manager)', 'Rohan Mehta (Project Manager)'].forEach(function (optText) {
          var opt = document.createElement('option');
          opt.value = optText;
          opt.textContent = optText;
          sel.appendChild(opt);
        });
        frag.appendChild(lbl);
        frag.appendChild(sel);

        openGovModal('Sensitive Governance Action', 'Request Leadership Change', frag, 'Submit Leadership Request', true, function () {
          addHistoryEntry('NGO Leader Transfer Request', 'Ananya Deshmukh', 'Requested: ' + sel.value, true);
          showBanner('Leadership change request recorded in demo audit log (no live transfer executed).', false);
        });
      });

      document.getElementById('open-legal-upload-btn').addEventListener('click', function () { openUploadModal('Registration Certificate'); });
      document.getElementById('upload-logo-btn').addEventListener('click', function () { openUploadModal('Organisation Logo'); });
      document.getElementById('upload-modal-close').addEventListener('click', closeUploadModal);
      document.getElementById('upload-cancel-btn').addEventListener('click', closeUploadModal);
      uploadModal.addEventListener('click', function (e) { if (e.target === uploadModal) closeUploadModal(); });

      document.getElementById('upload-form').addEventListener('submit', function (e) {
        e.preventDefault();
        var cat = document.getElementById('upload-doc-category').value;
        var fileInput = document.getElementById('upload-file-input');
        var manualName = document.getElementById('upload-doc-name').value.trim();
        var fileName = (fileInput.files && fileInput.files[0] ? fileInput.files[0].name : manualName);
        var errEl = document.getElementById('err-upload-doc');

        if (!fileName) {
          errEl.textContent = 'Please choose a file or enter a sample filename.';
          errEl.removeAttribute('hidden');
          return;
        }
        errEl.setAttribute('hidden', '');

        if (cat === 'Organisation Logo') {
          document.getElementById('org-logo-filename').textContent = fileName + ' (Local Preview)';
          addHistoryEntry('Organisation Logo', 'vidya-setu-emblem.svg', fileName, false);
        } else {
          var matchedPolicy = null;
          policies.forEach(function (pol) {
            if (pol.title === cat) matchedPolicy = pol;
          });

          if (matchedPolicy) {
            var prevStatus = matchedPolicy.status;
            matchedPolicy.status = 'Pending Review (Demo)';
            matchedPolicy.updated = '17 Dec 2026';
            renderPolicies();
            addHistoryEntry('Policy Update (' + cat + ')', prevStatus, fileName + ' (Pending Review)', false);
          } else {
            legalDocs.unshift({
              name: fileName,
              category: cat,
              date: '17 Dec 2026',
              status: 'Pending Review (Demo)'
            });
            renderLegalDocs();
            addHistoryEntry('Document Upload (' + cat + ')', 'Previous version', fileName + ' (Pending Review)', true);
          }
        }

        document.getElementById('upload-form').reset();
        closeUploadModal();
        showBanner('Uploaded "' + fileName + '" to local prototype preview.', false);
      });

      document.getElementById('gov-modal-close').addEventListener('click', closeGovModal);
      document.getElementById('gov-modal-cancel').addEventListener('click', closeGovModal);
      document.getElementById('gov-modal-confirm').addEventListener('click', function () {
        if (typeof pendingGovAction === 'function') {
          if (pendingGovAction() === false) return;
        }
        closeGovModal();
      });
      govModal.addEventListener('click', function (e) { if (e.target === govModal) closeGovModal(); });

      // Preferences Save
      var savedPrefSummary = 'Email Digest + Platform Alerts · Alerts: Compliance, Leadership · English (India / UK) · Asia/Kolkata (UTC+05:30) · Quarterly Impact & Financial Summaries';
      document.getElementById('preferences-form').addEventListener('submit', function (e) {
        e.preventDefault();
        var comm = document.getElementById('pref-comm').value;
        var notifCompliance = document.getElementById('pref-notif-compliance').checked;
        var notifLeadership = document.getElementById('pref-notif-leadership').checked;
        var notifWeekly = document.getElementById('pref-notif-weekly').checked;
        var lang = document.getElementById('pref-language').value;
        var tz = document.getElementById('pref-timezone').value;
        var repVis = document.getElementById('pref-reports').value;

        var activeNotifs = [];
        if (notifCompliance) activeNotifs.push('Compliance');
        if (notifLeadership) activeNotifs.push('Leadership');
        if (notifWeekly) activeNotifs.push('Weekly Digest');
        var notifLabel = activeNotifs.length ? activeNotifs.join(', ') : 'None';

        var nextPrefSummary = comm + ' · Alerts: ' + notifLabel + ' · ' + lang + ' · ' + tz + ' · ' + repVis;
        addHistoryEntry('Organisation Preferences', savedPrefSummary, nextPrefSummary, false);
        savedPrefSummary = nextPrefSummary;
        showBanner('Organisation preferences saved in local prototype preview.', false);
      });

      // Keyboard Focus Trap & Escape
      document.addEventListener('keydown', function (e) {
        var activeModal = !uploadModal.hasAttribute('hidden') ? uploadModal : (!govModal.hasAttribute('hidden') ? govModal : null);
        if (activeModal) {
          if (e.key === 'Escape') {
            e.preventDefault();
            if (activeModal === uploadModal) closeUploadModal(); else closeGovModal();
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

      renderLegalDocs();
      renderRepresentatives();
      renderPolicies();
      renderVisibilityToggles();
      renderHistory();
    })();
  