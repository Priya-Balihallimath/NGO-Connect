(function () {
  'use strict';

  // Safe element helpers
  function get(id) {
    return document.getElementById(id);
  }

  function on(element, event, callback) {
    if (element) element.addEventListener(event, callback);
  }

  function setHidden(element, hidden) {
    if (element) element.toggleAttribute('hidden', hidden);
  }

  // Sidebar & Header Controls
  var sidebar = get('dashboard-sidebar');
  var backdrop = get('sidebar-backdrop');
  var openBtn = get('open-sidebar-btn');
  var closeBtn = get('close-sidebar-btn');
  var collapseBtn = get('collapse-sidebar-btn');
  var accountBtn = get('account-menu-btn');
  var accountDropdown = get('account-dropdown');

  function openSidebar() {
    if (sidebar) sidebar.classList.remove('-translate-x-full');
    setHidden(backdrop, false);
  }

  function closeSidebar() {
    if (sidebar) sidebar.classList.add('-translate-x-full');
    setHidden(backdrop, true);
  }

  on(openBtn, 'click', openSidebar);
  on(closeBtn, 'click', closeSidebar);
  on(backdrop, 'click', closeSidebar);

  on(collapseBtn, 'click', function () {
    if (sidebar) sidebar.classList.toggle('lg:hidden');
  });

  on(accountBtn, 'click', function (e) {
    e.stopPropagation();

    if (!accountDropdown) return;

    var isHidden = accountDropdown.hasAttribute('hidden');
    accountDropdown.toggleAttribute('hidden', !isHidden);
    accountBtn.setAttribute('aria-expanded', isHidden ? 'true' : 'false');
  });

  document.addEventListener('click', function (e) {
    if (
      accountDropdown &&
      accountBtn &&
      !accountDropdown.contains(e.target) &&
      !accountBtn.contains(e.target)
    ) {
      accountDropdown.setAttribute('hidden', '');
      accountBtn.setAttribute('aria-expanded', 'false');
    }
  });

  // Toast Helper
  var toast = get('proto-toast');
  var toastIcon = get('proto-toast-icon');
  var toastMsg = get('proto-toast-msg');
  var closeToastBtn = get('close-proto-toast');
  var toastTimer = null;

  function showToast(msg, isError) {
    if (!toast || !toastMsg || !toastIcon) return;

    toastMsg.textContent = msg;
    toastIcon.textContent = isError ? 'error' : 'check_circle';

    if (isError) {
      toast.classList.remove(
        'bg-light-secondary-container',
        'text-light-on-secondary-container'
      );
      toast.classList.add(
        'bg-light-error-container',
        'text-light-on-error-container'
      );
      toastIcon.classList.remove('text-light-primary');
      toastIcon.classList.add('text-light-error');
    } else {
      toast.classList.remove(
        'bg-light-error-container',
        'text-light-on-error-container'
      );
      toast.classList.add(
        'bg-light-secondary-container',
        'text-light-on-secondary-container'
      );
      toastIcon.classList.remove('text-light-error');
      toastIcon.classList.add('text-light-primary');
    }

    toast.removeAttribute('hidden');

    if (toastTimer) clearTimeout(toastTimer);

    toastTimer = setTimeout(function () {
      toast.setAttribute('hidden', '');
    }, 4500);
  }

  on(closeToastBtn, 'click', function () {
    setHidden(toast, true);
    if (toastTimer) clearTimeout(toastTimer);
  });

  // Unsaved Changes State
  var unsavedBar = get('unsaved-bar');
  var hasUnsavedChanges = false;

  function setUnsaved(flag) {
    hasUnsavedChanges = Boolean(flag);
    setHidden(unsavedBar, !hasUnsavedChanges);
  }

  // Settings Navigation
  var navLinks = document.querySelectorAll(
    '.settings-nav-link, [data-settings-nav]'
  );

  navLinks.forEach(function (link) {
    on(link, 'click', function () {
      navLinks.forEach(function (item) {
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
    });
  });

  // Personal Information Editing & Validation
  var personalInputs = document.querySelectorAll('.personal-input');
  var personalForm = get('personal-form');
  var personalActions = get('personal-form-actions');
  var toggleEditBtn = get('toggle-edit-personal-btn');

  var personalFieldIds = {
    full_name: 'input-full-name',
    email: 'input-email',
    phone: 'input-phone',
    location: 'input-location',
    bio: 'input-bio'
  };

  function readPersonalValues() {
    var values = {};

    Object.keys(personalFieldIds).forEach(function (key) {
      var field = get(personalFieldIds[key]);
      values[key] = field ? field.value : '';
    });

    return values;
  }

  var savedPersonal = readPersonalValues();

  function setPersonalEditing(editing) {
    personalInputs.forEach(function (field) {
      field.disabled = !editing;
      field.classList.toggle('bg-light-surface', editing);
      field.classList.toggle(
        'bg-light-surface-container-low',
        !editing
      );
    });

    setHidden(personalActions, !editing);
    setHidden(toggleEditBtn, editing);
  }

  on(toggleEditBtn, 'click', function () {
    setPersonalEditing(true);

    var nameInput = get('input-full-name');
    if (nameInput) nameInput.focus();
  });

  function clearPersonalErrors() {
    [
      'err-full-name',
      'err-email',
      'err-phone',
      'err-location',
      'err-bio'
    ].forEach(function (id) {
      var field = get(id);

      if (field) {
        field.textContent = '';
        field.setAttribute('hidden', '');
      }
    });
  }

  function restorePersonalValues() {
    Object.keys(personalFieldIds).forEach(function (key) {
      var field = get(personalFieldIds[key]);

      if (field) field.value = savedPersonal[key] || '';
    });

    clearPersonalErrors();
    setPersonalEditing(false);
  }

  on(get('cancel-personal-btn'), 'click', function () {
    restorePersonalValues();
    setUnsaved(false);
    showToast('Personal information edits discarded.');
  });

  personalInputs.forEach(function (field) {
    on(field, 'input', function () {
      setUnsaved(true);
    });
  });

  function computeInitials(fullName) {
    var parts = String(fullName || '')
      .trim()
      .split(/\s+/)
      .filter(Boolean);

    if (parts.length === 0) return 'AK';

    if (parts.length === 1) {
      return parts[0].slice(0, 2).toUpperCase();
    }

    return (
      parts[0][0] + parts[parts.length - 1][0]
    ).toUpperCase();
  }

  function applyIdentity(fullName) {
    var cleanName = String(fullName || '').trim() || 'Aarav Kulkarni';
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

  function showPersonalError(id, message) {
    var field = get(id);

    if (field) {
      field.textContent = message;
      field.removeAttribute('hidden');
    }
  }

  function validateAndSavePersonal() {
    clearPersonalErrors();

    var valid = true;
    var values = readPersonalValues();

    var nameVal = values.full_name.trim();
    var emailVal = values.email.trim();
    var phoneVal = values.phone.trim();
    var locationVal = values.location.trim();
    var bioVal = values.bio.trim();

    if (nameVal.length < 2) {
      showPersonalError(
        'err-full-name',
        'Please enter your full name (at least 2 characters).'
      );
      valid = false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
      showPersonalError(
        'err-email',
        'Please enter a valid email address.'
      );
      valid = false;
    }

    if (phoneVal.length < 7) {
      showPersonalError(
        'err-phone',
        'Please enter a valid phone number.'
      );
      valid = false;
    }

    if (locationVal.length < 2) {
      showPersonalError(
        'err-location',
        'Please enter your city and state.'
      );
      valid = false;
    }

    if (bioVal.length < 10) {
      showPersonalError(
        'err-bio',
        'Please enter a short introduction (at least 10 characters).'
      );
      valid = false;
    }

    if (!valid) {
      showToast(
        'Please fix the highlighted form errors before saving.',
        true
      );
      return false;
    }

    savedPersonal = {
      full_name: nameVal,
      email: emailVal,
      phone: phoneVal,
      location: locationVal,
      bio: bioVal
    };

    applyIdentity(nameVal);
    setPersonalEditing(false);
    setUnsaved(false);

    showToast('Personal information updated in local preview.');
    return true;
  }

  on(personalForm, 'submit', function (e) {
    e.preventDefault();
    validateAndSavePersonal();
  });

  on(get('change-photo-btn'), 'click', function () {
    showToast(
      'Profile photo upload is simulated in this prototype.'
    );
  });

  // Settings Switches
  var settingSwitches = document.querySelectorAll('.setting-switch');

  function updateSwitchAppearance(sw, enabled) {
    if (!sw) return;

    sw.setAttribute('aria-checked', enabled ? 'true' : 'false');

    var knob = sw.querySelector('span');
    if (!knob) return;

    if (enabled) {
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

  function readSwitchStates() {
    var states = {};

    settingSwitches.forEach(function (sw, index) {
      var key = sw.getAttribute('data-setting-key') ||
        sw.id ||
        'switch-' + index;

      states[key] = sw.getAttribute('aria-checked') === 'true';
    });

    return states;
  }

  function restoreSwitchStates(states) {
    settingSwitches.forEach(function (sw, index) {
      var key = sw.getAttribute('data-setting-key') ||
        sw.id ||
        'switch-' + index;

      if (Object.prototype.hasOwnProperty.call(states, key)) {
        updateSwitchAppearance(sw, states[key]);
      }
    });
  }

  var savedSwitchStates = readSwitchStates();

  settingSwitches.forEach(function (sw) {
    on(sw, 'click', function () {
      var nextState = sw.getAttribute('aria-checked') !== 'true';
      updateSwitchAppearance(sw, nextState);
      setUnsaved(true);
    });

    on(sw, 'keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        sw.click();
      }
    });
  });

  // Privacy Sharing Scope
  var privacyScope = get('privacy-sharing-scope');
  var savedPrivacyScope = privacyScope ? privacyScope.value : '';

  on(privacyScope, 'change', function () {
    setUnsaved(true);
  });

  // Global Save
  on(get('global-save-btn'), 'click', function () {
    if (personalActions && !personalActions.hasAttribute('hidden')) {
      if (!validateAndSavePersonal()) return;
    }

    savedSwitchStates = readSwitchStates();
    savedPrivacyScope = privacyScope ? privacyScope.value : '';

    setUnsaved(false);
    showToast('Settings & privacy preferences saved in local preview.');
  });

  // Global Cancel
  on(get('global-cancel-btn'), 'click', function () {
    if (personalActions && !personalActions.hasAttribute('hidden')) {
      restorePersonalValues();
    }

    restoreSwitchStates(savedSwitchStates);

    if (privacyScope) {
      privacyScope.value = savedPrivacyScope;
    }

    setUnsaved(false);
    showToast('Unsaved changes cleared.');
  });

  // Password Visibility
  document.querySelectorAll('.pw-toggle-btn').forEach(function (btn) {
    on(btn, 'click', function () {
      var targetId = btn.getAttribute('data-pw-toggle');
      var input = get(targetId);
      var icon = btn.querySelector('span');

      if (!input) return;

      var show = input.type === 'password';
      input.type = show ? 'text' : 'password';

      if (icon) {
        icon.textContent = show ? 'visibility_off' : 'visibility';
      }

      btn.setAttribute('aria-pressed', show ? 'true' : 'false');
    });
  });

  // Password Strength
  var pwNew = get('pw-new');
  var pwStrengthLabel = get('pw-strength-label');

  var pwBars = [
    get('pw-bar-1'),
    get('pw-bar-2'),
    get('pw-bar-3'),
    get('pw-bar-4')
  ];

  function resetPasswordStrength() {
    if (pwStrengthLabel) {
      pwStrengthLabel.textContent = 'Not entered';
    }

    pwBars.forEach(function (bar) {
      if (bar) {
        bar.className =
          'rounded-full bg-light-surface-container-high transition-colors';
      }
    });
  }

  on(pwNew, 'input', function () {
    var value = pwNew.value;
    var score = 0;

    if (value.length >= 8) score++;
    if (/[A-Z]/.test(value)) score++;
    if (/[0-9]/.test(value)) score++;
    if (/[^A-Za-z0-9]/.test(value)) score++;

    var labels = [
      'Not entered',
      'Weak',
      'Fair',
      'Good',
      'Strong'
    ];

    if (pwStrengthLabel) {
      pwStrengthLabel.textContent =
        value.length === 0 ? labels[0] : labels[score];
    }

    pwBars.forEach(function (bar, index) {
      if (!bar) return;

      var activeClass =
        score <= 1
          ? 'bg-light-error'
          : score === 2
            ? 'bg-accent'
            : 'bg-light-primary';

      bar.className =
        'rounded-full transition-colors ' +
        (index < score
          ? activeClass
          : 'bg-light-surface-container-high');
    });
  });

  // Password Form Validation
  var passwordForm = get('password-form');

  on(passwordForm, 'submit', function (e) {
    e.preventDefault();

    [
      'err-pw-current',
      'err-pw-new',
      'err-pw-confirm'
    ].forEach(function (id) {
      var field = get(id);

      if (field) {
        field.textContent = '';
        field.setAttribute('hidden', '');
      }
    });

    var currentPassword = get('pw-current');
    var newPassword = get('pw-new');
    var confirmPassword = get('pw-confirm');

    var currentValue = currentPassword ? currentPassword.value : '';
    var newValue = newPassword ? newPassword.value : '';
    var confirmValue = confirmPassword ? confirmPassword.value : '';

    var valid = true;

    if (!currentValue) {
      showPersonalError(
        'err-pw-current',
        'Please enter your current password.'
      );
      valid = false;
    }

    if (newValue.length < 8) {
      showPersonalError(
        'err-pw-new',
        'New password must be at least 8 characters.'
      );
      valid = false;
    }

    if (!confirmValue || newValue !== confirmValue) {
      showPersonalError(
        'err-pw-confirm',
        'Password confirmation does not match.'
      );
      valid = false;
    }

    if (!valid) {
      showToast(
        'Please check the password fields and try again.',
        true
      );
      return;
    }

    if (currentPassword) currentPassword.value = '';
    if (newPassword) newPassword.value = '';
    if (confirmPassword) confirmPassword.value = '';

    resetPasswordStrength();

    showToast(
      'Password change simulated in prototype (not saved to a backend).'
    );
  });

  // Confirmation Modal
  var confirmModal = get('confirm-modal');
  var confirmTitle = get('confirm-modal-title');
  var confirmDesc = get('confirm-modal-desc');
  var confirmProceed = get('confirm-proceed-btn');
  var confirmCancel = get('confirm-cancel-btn');
  var confirmClose = get('confirm-modal-close');

  var pendingAction = null;
  var lastFocusedElement = null;

  function getModalFocusable() {
    if (!confirmModal) return [];

    return Array.prototype.slice.call(
      confirmModal.querySelectorAll(
        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    ).filter(function (element) {
      return !element.hasAttribute('hidden');
    });
  }

  function openConfirmModal(title, description, proceedLabel, callback) {
    if (!confirmModal) {
      showToast('Confirmation dialog is unavailable.', true);
      return;
    }

    lastFocusedElement = document.activeElement;

    if (confirmTitle) confirmTitle.textContent = title;
    if (confirmDesc) confirmDesc.textContent = description;
    if (confirmProceed) confirmProceed.textContent = proceedLabel;

    pendingAction = callback;

    confirmModal.removeAttribute('hidden');

    if (confirmProceed) {
      confirmProceed.focus();
    }
  }

  function closeConfirmModal() {
    if (confirmModal) {
      confirmModal.setAttribute('hidden', '');
    }

    pendingAction = null;

    if (
      lastFocusedElement &&
      document.contains(lastFocusedElement) &&
      typeof lastFocusedElement.focus === 'function'
    ) {
      lastFocusedElement.focus();
    }

    lastFocusedElement = null;
  }

  on(confirmProceed, 'click', function () {
    var action = pendingAction;

    closeConfirmModal();

    if (typeof action === 'function') {
      action();
    }
  });

  on(confirmCancel, 'click', closeConfirmModal);
  on(confirmClose, 'click', closeConfirmModal);

  on(confirmModal, 'click', function (e) {
    if (e.target === confirmModal) {
      closeConfirmModal();
    }
  });

  // Keyboard Controls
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
        } else if (
          document.activeElement === last ||
          !confirmModal.contains(document.activeElement)
        ) {
          e.preventDefault();
          first.focus();
        }
      }

      return;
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

  // Sign Out of Other Sessions
  on(get('sign-out-sessions-btn'), 'click', function () {
    var otherSessions = document.querySelectorAll('.other-session-row');

    if (otherSessions.length === 0) {
      showToast('Only your current session is active.');
      return;
    }

    var sessionCount = otherSessions.length;

    openConfirmModal(
      'Sign Out of Other Sessions?',
      'This will sign out ' +
        sessionCount +
        ' other active sample session(s) while keeping your current browser signed in (simulated prototype action).',
      'Sign Out Sessions',
      function () {
        document
          .querySelectorAll('.other-session-row')
          .forEach(function (row) {
            row.remove();
          });

        showToast('Other sample sessions signed out in prototype.');
      }
    );
  });

  // Download Personal Data
  on(get('download-data-btn'), 'click', function () {
    showToast(
      'Personal data export requested (simulated prototype preview — no file downloaded).'
    );
  });

  // Deactivate Account
  on(get('deactivate-account-btn'), 'click', function () {
    openConfirmModal(
      'Temporarily Deactivate Account?',
      'Deactivating hides your profile from NGO searches and pauses new invitations until you sign back in. In this prototype, your sample account remains active for preview.',
      'Simulate Deactivation',
      function () {
        var statusPill = get('account-status-pill');

        if (statusPill) {
          statusPill.textContent = 'Deactivation Simulated (Demo)';
        }

        showToast(
          'Account deactivation simulated in prototype (account not actually deactivated).'
        );
      }
    );
  });

  // Delete Account
  on(get('delete-account-btn'), 'click', function () {
    openConfirmModal(
      'Request Account Deletion?',
      'Permanent deletion removes your volunteer profile, preferences, and application history after a 14-day grace period. In this prototype, no account data is deleted.',
      'Simulate Deletion Request',
      function () {
        showToast(
          'Account deletion request simulated in prototype (no data was deleted).'
        );
      }
    );
  });

})();