
(function () {
  'use strict';
 // Helper functions
 
  function getElement(id) {
    return document.getElementById(id);
  }

  function addListener(element, event, callback) {
    if (element) {
      element.addEventListener(event, callback);
    }
  }

  function setText(id, value) {
    var element = getElement(id);
    if (element) {
      element.textContent = value;
    }
  }

    // Sidebar
 
  var sidebar = getElement('dashboard-sidebar');
  var backdrop = getElement('sidebar-backdrop');
  var openSidebarBtn = getElement('open-sidebar-btn');
  var closeSidebarBtn = getElement('close-sidebar-btn');
  var collapseSidebarBtn = getElement('collapse-sidebar-btn');

  function openSidebar() {
    if (!sidebar) return;

    sidebar.classList.remove('-translate-x-full');

    if (backdrop) {
      backdrop.removeAttribute('hidden');
    }

    if (openSidebarBtn) {
      openSidebarBtn.setAttribute('aria-expanded', 'true');
    }
  }

  function closeSidebar() {
    if (sidebar) {
      sidebar.classList.add('-translate-x-full');
    }

    if (backdrop) {
      backdrop.setAttribute('hidden', '');
    }

    if (openSidebarBtn) {
      openSidebarBtn.setAttribute('aria-expanded', 'false');
    }
  }

  addListener(openSidebarBtn, 'click', openSidebar);
  addListener(closeSidebarBtn, 'click', closeSidebar);
  addListener(backdrop, 'click', closeSidebar);

  // Desktop sidebar collapse
  addListener(collapseSidebarBtn, 'click', function () {
    if (!sidebar) return;

    document.body.classList.toggle('sidebar-collapsed');

    var collapsed = document.body.classList.contains('sidebar-collapsed');

    collapseSidebarBtn.setAttribute(
      'aria-expanded',
      String(!collapsed)
    );
  });
 // Account dropdown
 
  var accountBtn = getElement('account-menu-btn');
  var accountDropdown = getElement('account-dropdown');

  function closeAccountDropdown() {
    if (accountDropdown) {
      accountDropdown.setAttribute('hidden', '');
    }

    if (accountBtn) {
      accountBtn.setAttribute('aria-expanded', 'false');
    }
  }

  function toggleAccountDropdown() {
    if (!accountBtn || !accountDropdown) return;

    var isHidden = accountDropdown.hasAttribute('hidden');

    if (isHidden) {
      accountDropdown.removeAttribute('hidden');
      accountBtn.setAttribute('aria-expanded', 'true');
    } else {
      closeAccountDropdown();
    }
  }

  addListener(accountBtn, 'click', toggleAccountDropdown);

  document.addEventListener('click', function (event) {
    if (
      accountDropdown &&
      accountBtn &&
      !accountDropdown.contains(event.target) &&
      !accountBtn.contains(event.target)
    ) {
      closeAccountDropdown();
    }
  });
 // Toast notifications
 
  var toast = getElement('proto-toast');
  var toastMsg = getElement('proto-toast-msg');
  var toastIcon = toast
    ? toast.querySelector('.material-symbols-outlined')
    : null;
  var closeToastBtn = getElement('close-proto-toast');
  var toastTimeout = null;

  function showToast(message, type) {
    if (!toast || !toastMsg) return;

    toastMsg.textContent = message;

    if (type === 'error') {
      toast.classList.remove(
        'bg-light-secondary-container',
        'text-light-on-secondary-container'
      );

      toast.classList.add(
        'bg-light-error-container',
        'text-light-on-error-container'
      );

      if (toastIcon) {
        toastIcon.textContent = 'error';
        toastIcon.classList.remove('text-light-primary');
        toastIcon.classList.add('text-light-error');
      }
    } else {
      toast.classList.remove(
        'bg-light-error-container',
        'text-light-on-error-container'
      );

      toast.classList.add(
        'bg-light-secondary-container',
        'text-light-on-secondary-container'
      );

      if (toastIcon) {
        toastIcon.textContent = 'check_circle';
        toastIcon.classList.remove('text-light-error');
        toastIcon.classList.add('text-light-primary');
      }
    }

    toast.removeAttribute('hidden');

    if (toastTimeout) {
      clearTimeout(toastTimeout);
    }

    toastTimeout = setTimeout(function () {
      toast.setAttribute('hidden', '');
    }, 3500);
  }

  function closeToast() {
    if (toast) {
      toast.setAttribute('hidden', '');
    }

    if (toastTimeout) {
      clearTimeout(toastTimeout);
      toastTimeout = null;
    }
  }

  addListener(closeToastBtn, 'click', closeToast);
 // Profile completion
 
  function updateCompletion() {
    var skillCount = document.querySelectorAll(
      '#skills-list .skill-chip'
    ).length;

    var interestCount = document.querySelectorAll(
      '.interest-btn[data-selected="true"]'
    ).length;

    var percentage = Math.min(
      100,
      72 +
      Math.min(skillCount, 5) * 3 +
      Math.min(interestCount, 4) * 3 +
      1
    );

    var percentageLabel = getElement('completion-pct-label');
    var completionBar = getElement('completion-bar');

    if (percentageLabel) {
      percentageLabel.textContent = percentage + '% Complete';
    }

    if (completionBar) {
      completionBar.style.width = percentage + '%';
      completionBar.setAttribute('aria-valuenow', String(percentage));
    }
  }

  // --------------------------------------------------
  // Volunteer identity
  // --------------------------------------------------

  function computeInitials(fullName) {
    var name = (fullName || 'Volunteer Account').trim();

    if (!name) {
      return 'VA';
    }

    var parts = name.split(/\s+/);

    if (parts.length === 1) {
      return parts[0].slice(0, 2).toUpperCase();
    }

    return (
      parts[0].charAt(0) +
      parts[parts.length - 1].charAt(0)
    ).toUpperCase();
  }

  function applyVolunteerIdentity(fullName, email) {
    var safeName = (fullName || 'Volunteer Account').trim();
    var safeEmail = (email || 'volunteer@example.in').trim();
    var initials = computeInitials(safeName);

    document.querySelectorAll(
      '[data-flask-field="user.full_name"]'
    ).forEach(function (element) {
      element.textContent = safeName;
    });

    document.querySelectorAll(
      '[data-flask-field="user.email"]'
    ).forEach(function (element) {
      element.textContent = safeEmail;
    });

    document.querySelectorAll(
      '[data-flask-field="user.initials"]'
    ).forEach(function (element) {
      element.textContent = initials;
    });

    setText('header-name', safeName);
    setText('header-email', safeEmail);
    setText('info-name', safeName);
    setText('info-email', safeEmail);
    setText('topbar-name', safeName);
    setText('dropdown-name', safeName);

    var editName = getElement('edit-name');
    var editEmail = getElement('edit-email');

    if (editName) editName.value = safeName;
    if (editEmail) editEmail.value = safeEmail;

    var avatarIds = [
      'header-avatar',
      'topbar-avatar'
    ];

    avatarIds.forEach(function (id) {
      var avatar = getElement(id);

      if (avatar) {
        avatar.textContent = initials;
      }
    });
  }

  // Initialize identity using the existing page content.
  (function initDynamicVolunteer() {
    var headerName = getElement('header-name');
    var headerEmail = getElement('header-email');

    var initialName = headerName
      ? headerName.textContent.trim()
      : 'Volunteer Account';

    var initialEmail = headerEmail
      ? headerEmail.textContent.trim()
      : 'volunteer@example.in';

    applyVolunteerIdentity(initialName, initialEmail);
  })();

  // Reusable modal handling
 
  var activeModal = null;
  var modalTrigger = null;

  function openModal(modal, trigger, focusTarget) {
    if (!modal) return;

    activeModal = modal;
    modalTrigger = trigger || document.activeElement;

    modal.removeAttribute('hidden');

    if (focusTarget) {
      setTimeout(function () {
        focusTarget.focus();
      }, 50);
    }
  }

  function closeModal(modal) {
    if (!modal) return;

    modal.setAttribute('hidden', '');

    if (activeModal === modal) {
      activeModal = null;

      if (modalTrigger && typeof modalTrigger.focus === 'function') {
        modalTrigger.focus();
      }

      modalTrigger = null;
    }
  }

  function setupModalBackdrop(modal) {
    if (!modal) return;

    addListener(modal, 'click', function (event) {
      if (event.target === modal) {
        closeModal(modal);
      }
    });
  }
  // Edit Profile Modal
 
  var editProfileModal = getElement('edit-profile-modal');
  var editProfileForm = getElement('edit-profile-form');

  var openProfileHeroBtn = getElement('open-edit-profile-hero');
  var openProfileCardBtn = getElement('open-edit-profile-card');
  var closeProfileBtn = getElement('close-edit-profile');
  var cancelProfileBtn = getElement('cancel-edit-profile');

  function openEditProfile(event) {
    var trigger = event ? event.currentTarget : null;

    openModal(
      editProfileModal,
      trigger,
      getElement('edit-name')
    );
  }

  function closeEditProfile() {
    closeModal(editProfileModal);
  }

  addListener(openProfileHeroBtn, 'click', openEditProfile);
  addListener(openProfileCardBtn, 'click', openEditProfile);
  addListener(closeProfileBtn, 'click', closeEditProfile);
  addListener(cancelProfileBtn, 'click', closeEditProfile);

  setupModalBackdrop(editProfileModal);

  addListener(editProfileForm, 'submit', function (event) {
    event.preventDefault();

    var nameInput = getElement('edit-name');
    var emailInput = getElement('edit-email');
    var mobileInput = getElement('edit-mobile');
    var locationInput = getElement('edit-location');
    var bioInput = getElement('edit-bio');

    var name = nameInput ? nameInput.value.trim() : '';
    var email = emailInput ? emailInput.value.trim() : '';
    var mobile = mobileInput ? mobileInput.value.trim() : '';
    var location = locationInput ? locationInput.value.trim() : '';
    var bio = bioInput ? bioInput.value.trim() : '';

    if (!name || !email) {
      showToast('Please enter your name and email address.', 'error');
      return;
    }

    applyVolunteerIdentity(name, email);

    setText('info-mobile', mobile || 'Not provided');
    setText('info-location', location || 'Not provided');
    setText('header-location', location || 'Location not provided');
    setText('info-bio', bio || 'No biography added yet.');

    closeEditProfile();
    updateCompletion();

    showToast(
      'Profile details updated in demonstration preview.',
      'success'
    );
  });
 // Share Profile
 
  var shareProfileBtn = getElement('share-profile-btn');

  async function shareProfile() {
    var headerName = getElement('header-name');

    var name = headerName
      ? headerName.textContent.trim()
      : 'Volunteer';

    var shareData = {
      title: name + ' — NGO Connect',
      text: name + ' — Volunteer Profile on NGO Connect',
      url: window.location.href
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        showToast('Profile sharing completed.', 'success');
        return;
      } catch (error) {
        if (error && error.name === 'AbortError') {
          return;
        }

        // Continue to clipboard fallback.
      }
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(shareData.url);

        showToast('Current profile page link copied.', 'success');
      } catch (error) {
        showToast(
          'Automatic copying is unavailable. Please copy the page URL manually.',
          'error'
        );
      }
    } else {
      showToast(
        'Clipboard access is unavailable. Please copy the page URL manually.',
        'error'
      );
    }
  }

  addListener(shareProfileBtn, 'click', shareProfile);

  // --------------------------------------------------
  // Skills: Add and Remove
  // --------------------------------------------------

  var skillsList = getElement('skills-list');
  var addSkillForm = getElement('add-skill-form');

  addListener(skillsList, 'click', function (event) {
    var button = event.target.closest('.remove-skill-btn');

    if (!button || !skillsList.contains(button)) return;

    var chip = button.closest('.skill-chip');

    if (chip) {
      chip.remove();
      updateCompletion();

      showToast('Skill removed from sample profile.', 'success');
    }
  });

  addListener(addSkillForm, 'submit', function (event) {
    event.preventDefault();

    var input = getElement('new-skill-name');
    var levelSelect = getElement('new-skill-level');

    if (!input || !levelSelect || !skillsList) return;

    var skillName = input.value.trim();
    var level = levelSelect.value;

    if (!skillName) {
      showToast('Please enter a skill name.', 'error');
      input.focus();
      return;
    }

    var duplicate = Array.from(
      skillsList.querySelectorAll('.skill-chip')
    ).some(function (chip) {
      var label = chip.querySelector('span');

      return label &&
        label.textContent
          .replace(/\s*[·•]\s*.*$/, '')
          .trim()
          .toLowerCase() === skillName.toLowerCase();
    });

    if (duplicate) {
      showToast('This skill is already in your profile.', 'error');
      input.focus();
      return;
    }

    var chip = document.createElement('span');

    chip.className =
      'skill-chip inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm';

    var label = document.createElement('span');
    label.appendChild(
      document.createTextNode(skillName + ' · ')
    );

    var levelLabel = document.createElement('strong');
    levelLabel.textContent = level;

    label.appendChild(levelLabel);

    var removeButton = document.createElement('button');

    removeButton.type = 'button';
    removeButton.className = 'remove-skill-btn hover:text-light-error';
    removeButton.setAttribute(
      'aria-label',
      'Remove ' + skillName
    );
    removeButton.textContent = '\u00D7';

    chip.appendChild(label);
    chip.appendChild(removeButton);

    skillsList.appendChild(chip);

    input.value = '';

    updateCompletion();

    showToast(
      'Added "' + skillName + '" (' + level + ') to your skills.',
      'success'
    );
  });

 // Areas of Interest
 
  document.querySelectorAll('.interest-btn').forEach(function (button) {
    var initiallySelected =
      button.getAttribute('data-selected') === 'true';

    button.setAttribute(
      'aria-pressed',
      String(initiallySelected)
    );

    addListener(button, 'click', function () {
      var selected =
        button.getAttribute('data-selected') === 'true';

      var newState = !selected;

      button.setAttribute(
        'data-selected',
        String(newState)
      );

      button.setAttribute(
        'aria-pressed',
        String(newState)
      );

      if (newState) {
        button.className =
          'interest-btn px-3.5 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md transition-colors';
      } else {
        button.className =
          'interest-btn px-3.5 py-1.5 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface-variant font-label text-label-md hover:text-light-primary transition-colors';
      }

      updateCompletion();
    });
  });

  // Availability & Preferences Modal
 
  var prefsModal = getElement('edit-prefs-modal');
  var prefsForm = getElement('edit-prefs-form');

  var openPrefsBtn = getElement('open-prefs-modal');
  var closePrefsBtn = getElement('close-edit-prefs');
  var cancelPrefsBtn = getElement('cancel-edit-prefs');

  var preferenceFields = [
    ['edit-pref-days', 'pref-days'],
    ['edit-pref-slots', 'pref-slots'],
    ['edit-pref-hours', 'pref-hours'],
    ['edit-pref-mode', 'pref-mode'],
    ['edit-pref-locations', 'pref-locations']
  ];

  function openPrefs() {
    preferenceFields.forEach(function (pair) {
      var input = getElement(pair[0]);
      var display = getElement(pair[1]);

      if (input && display) {
        input.value = display.textContent.trim();
      }
    });

    openModal(
      prefsModal,
      openPrefsBtn,
      getElement('edit-pref-days')
    );
  }

  function closePrefs() {
    closeModal(prefsModal);
  }

  addListener(openPrefsBtn, 'click', openPrefs);
  addListener(closePrefsBtn, 'click', closePrefs);
  addListener(cancelPrefsBtn, 'click', closePrefs);

  setupModalBackdrop(prefsModal);

  addListener(prefsForm, 'submit', function (event) {
    event.preventDefault();

    preferenceFields.forEach(function (pair) {
      var input = getElement(pair[0]);
      var display = getElement(pair[1]);

      if (input && display) {
        display.textContent = input.value.trim() || 'Not specified';
      }
    });

    closePrefs();

    showToast(
      'Availability and preferences updated in demonstration preview.',
      'success'
    );
  });

 // Privacy Preferences

  document.querySelectorAll('.privacy-toggle').forEach(function (toggle) {
    addListener(toggle, 'change', function () {
      showToast(
        'Preference updated in this demo. Changes are not saved to an account.',
        'success'
      );
    });
  });

  // Change Password Modal

  var passwordModal = getElement('password-modal');
  var passwordForm = getElement('password-form');

  var openPasswordBtn = getElement('open-password-modal');
  var closePasswordBtn = getElement('close-password-modal');
  var cancelPasswordBtn = getElement('cancel-password-modal');

  function openPasswordModal() {
    openModal(
      passwordModal,
      openPasswordBtn,
      getElement('curr-pw')
    );
  }

  function closePasswordModal() {
    closeModal(passwordModal);
  }

  addListener(openPasswordBtn, 'click', openPasswordModal);
  addListener(closePasswordBtn, 'click', closePasswordModal);
  addListener(cancelPasswordBtn, 'click', closePasswordModal);

  setupModalBackdrop(passwordModal);

  addListener(passwordForm, 'submit', function (event) {
    event.preventDefault();

    passwordForm.reset();
    closePasswordModal();

    showToast(
      'Password update is a demo only; no account password was changed.',
      'success'
    );
  });
  // Keyboard accessibility
 
  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape') return;

    closeAccountDropdown();

    if (sidebar && !sidebar.classList.contains('-translate-x-full')) {
      closeSidebar();
    }

    if (activeModal) {
      closeModal(activeModal);
    }
  });

  // Close mobile sidebar after selecting a navigation link.
  document.querySelectorAll('#dashboard-sidebar .sidebar-link').forEach(
    function (link) {
      addListener(link, 'click', function () {
        if (window.innerWidth < 1024) {
          closeSidebar();
        }
      });
    }
  );

  // Initial page setup
 
  updateCompletion();

})();
