
(function () {
  'use strict';

  // ==========================================
  // 1. ELEMENT REFERENCES
  // ==========================================

  var registerPanel = document.getElementById('register-panel');
  var successPanel = document.getElementById('success-panel');
  var pendingPanel = document.getElementById('pending-panel');
  var form = document.getElementById('register-form');

  if (!form) return;

  var roleRadios = document.querySelectorAll('input[name="accountType"]');
  var volunteerFields = document.getElementById('volunteer-fields');
  var ngoMemberFields = document.getElementById('ngo-member-fields');

  var passwordInput = document.getElementById('reg-password');
  var confirmInput = document.getElementById('confirm-password');

  var strengthLabel = document.getElementById('strength-label');
  var weakWarning = document.getElementById('weak-password-warning');

  var bars = [
    document.getElementById('str-bar-1'),
    document.getElementById('str-bar-2'),
    document.getElementById('str-bar-3'),
    document.getElementById('str-bar-4')
  ];

  var reqLen = document.getElementById('req-len');
  var reqUpper = document.getElementById('req-upper');
  var reqNum = document.getElementById('req-num');
  var reqSym = document.getElementById('req-sym');

  var errorBanner = document.getElementById('reg-error-banner');
  var submitBtn = document.getElementById('create-account-submit');
  var spinner = document.getElementById('reg-spinner');
  var submitLabel = document.getElementById('reg-submit-label');

  // ==========================================
  // 2. HELPER FUNCTIONS
  // ==========================================

  function hide(element) {
    if (element) element.setAttribute('hidden', '');
  }

  function show(element) {
    if (element) element.removeAttribute('hidden');
  }

  function getValue(id) {
    var element = document.getElementById(id);
    return element ? element.value.trim() : '';
  }

  function getSelectedRole() {
    var checked = document.querySelector(
      'input[name="accountType"]:checked'
    );

    return checked ? checked.value : 'donor';
  }

  // ==========================================
  // 3. ACCOUNT TYPE SELECTION
  // ==========================================

  function updateRoleFields() {
    var role = getSelectedRole();

    hide(volunteerFields);
    hide(ngoMemberFields);

    if (role === 'volunteer') {
      show(volunteerFields);
    } else if (role === 'ngo-member') {
      show(ngoMemberFields);
    }
  }

  roleRadios.forEach(function (radio) {
    radio.addEventListener('change', updateRoleFields);
  });

  updateRoleFields();

  // ==========================================
  // 4. PASSWORD VISIBILITY
  // ==========================================

  document.querySelectorAll('[data-toggle-for]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var targetId = btn.getAttribute('data-toggle-for');
      var input = document.getElementById(targetId);
      var icon = btn.querySelector('.material-symbols-outlined');

      if (!input) return;

      var isPassword = input.type === 'password';

      input.type = isPassword ? 'text' : 'password';

      btn.setAttribute(
        'aria-pressed',
        isPassword ? 'true' : 'false'
      );

      btn.setAttribute(
        'aria-label',
        isPassword ? 'Hide password' : 'Show password'
      );

      if (icon) {
        icon.textContent = isPassword
          ? 'visibility_off'
          : 'visibility';
      }
    });
  });

  // ==========================================
  // 5. PASSWORD STRENGTH
  // ==========================================

  function setRequirementState(element, met) {
    if (!element) return;

    var icon = element.querySelector('.material-symbols-outlined');

    if (met) {
      element.classList.remove('text-light-on-surface-variant');
      element.classList.add('text-light-primary');

      if (icon) icon.textContent = 'check_circle';
    } else {
      element.classList.remove('text-light-primary');
      element.classList.add('text-light-on-surface-variant');

      if (icon) icon.textContent = 'radio_button_unchecked';
    }
  }

  function evaluatePassword(value) {
    var hasLength = value.length >= 8;
    var hasUppercase = /[A-Z]/.test(value);
    var hasNumber = /[0-9]/.test(value);
    var hasSymbol = /[^A-Za-z0-9]/.test(value);

    setRequirementState(reqLen, hasLength);
    setRequirementState(reqUpper, hasUppercase);
    setRequirementState(reqNum, hasNumber);
    setRequirementState(reqSym, hasSymbol);

    var score =
      (hasLength ? 1 : 0) +
      (hasUppercase ? 1 : 0) +
      (hasNumber ? 1 : 0) +
      (hasSymbol ? 1 : 0);

    bars.forEach(function (bar, index) {
      if (!bar) return;

      var color = 'bg-light-surface-container-highest';

      if (value.length > 0 && index < score) {
        if (score <= 1) {
          color = 'bg-light-error';
        } else if (score === 2) {
          color = 'bg-accent';
        } else {
          color = 'bg-light-primary';
        }
      }

      bar.className = 'h-1.5 rounded-full ' + color;
    });

    if (strengthLabel) {
      if (!value.length) {
        strengthLabel.textContent = 'Not entered';
      } else if (score <= 1) {
        strengthLabel.textContent = 'Weak';
      } else if (score === 2) {
        strengthLabel.textContent = 'Fair';
      } else if (score === 3) {
        strengthLabel.textContent = 'Good';
      } else {
        strengthLabel.textContent = 'Strong';
      }
    }

    if (weakWarning) {
      if (value.length > 0 && score < 4) {
        show(weakWarning);
      } else {
        hide(weakWarning);
      }
    }

    return score;
  }

  if (passwordInput) {
    passwordInput.addEventListener('input', function () {
      evaluatePassword(passwordInput.value);

      showFieldError(
        'reg-password',
        'reg-password-error',
        false
      );

      if (confirmInput && confirmInput.value) {
        showFieldError(
          'confirm-password',
          'confirm-password-error',
          passwordInput.value !== confirmInput.value
        );
      }
    });
  }

  if (confirmInput) {
    confirmInput.addEventListener('input', function () {
      var mismatch =
        confirmInput.value.length > 0 &&
        confirmInput.value !== (passwordInput ? passwordInput.value : '');

      showFieldError(
        'confirm-password',
        'confirm-password-error',
        mismatch
      );
    });
  }

  // ==========================================
  // 6. FIELD ERROR HANDLING
  // ==========================================

  function showFieldError(inputId, errorId, shouldShow) {
    var input = document.getElementById(inputId);
    var error = document.getElementById(errorId);

    if (error) {
      if (shouldShow) {
        show(error);
      } else {
        hide(error);
      }
    }

    if (input) {
      input.classList.toggle('border-light-error', shouldShow);
      input.setAttribute('aria-invalid', shouldShow ? 'true' : 'false');
    }
  }

  function resetAllErrors() {
    hide(errorBanner);

    var fields = [
      ['full-name', 'full-name-error'],
      ['reg-email', 'reg-email-error'],
      ['mobile-number', 'mobile-error'],
      ['vol-skills', 'vol-skills-error'],
      ['vol-interest', 'vol-interest-error'],
      ['vol-availability', 'vol-availability-error'],
      ['ngo-name', 'ngo-name-error'],
      ['ngo-invite', 'ngo-invite-error'],
      ['reg-password', 'reg-password-error'],
      ['confirm-password', 'confirm-password-error'],
      ['accept-terms', 'terms-error'],
      ['accept-privacy', 'privacy-error']
    ];

    fields.forEach(function (field) {
      showFieldError(field[0], field[1], false);
    });
  }

  // ==========================================
  // 7. AUTOMATIC ERROR CLEARING
  // ==========================================

  var errorFieldListeners = [
    ['full-name', 'full-name-error'],
    ['reg-email', 'reg-email-error'],
    ['mobile-number', 'mobile-error'],
    ['vol-skills', 'vol-skills-error'],
    ['vol-interest', 'vol-interest-error'],
    ['vol-availability', 'vol-availability-error'],
    ['ngo-name', 'ngo-name-error'],
    ['ngo-invite', 'ngo-invite-error']
  ];

  errorFieldListeners.forEach(function (field) {
    var input = document.getElementById(field[0]);

    if (!input) return;

    var eventName =
      input.tagName === 'SELECT' ? 'change' : 'input';

    input.addEventListener(eventName, function () {
      showFieldError(field[0], field[1], false);
    });
  });

  // ==========================================
  // 8. MOBILE NUMBER INPUT
  // ==========================================

  var mobileInput = document.getElementById('mobile-number');

  if (mobileInput) {
    mobileInput.addEventListener('input', function () {
      mobileInput.value = mobileInput.value
        .replace(/\D/g, '')
        .slice(0, 10);

      showFieldError('mobile-number', 'mobile-error', false);
    });
  }

  // ==========================================
  // 9. FORM SUBMISSION AND VALIDATION
  // ==========================================

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    resetAllErrors();

    var role = getSelectedRole();
    var hasError = false;

    var fullName = getValue('full-name');
    var email = getValue('reg-email');
    var mobile = getValue('mobile-number');

    var password = passwordInput ? passwordInput.value : '';
    var confirmPassword = confirmInput ? confirmInput.value : '';

    var terms = document.getElementById('accept-terms');
    var privacy = document.getElementById('accept-privacy');

    function markError(inputId, errorId, condition) {
      if (condition) {
        showFieldError(inputId, errorId, true);
        hasError = true;
      }
    }

    // Basic information

    markError(
      'full-name',
      'full-name-error',
      !fullName
    );

    markError(
      'reg-email',
      'reg-email-error',
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    );

    markError(
      'mobile-number',
      'mobile-error',
      !/^[6-9]\d{9}$/.test(mobile)
    );

    // Volunteer fields

    if (role === 'volunteer') {
      markError(
        'vol-skills',
        'vol-skills-error',
        !getValue('vol-skills')
      );

      markError(
        'vol-interest',
        'vol-interest-error',
        !getValue('vol-interest')
      );

      markError(
        'vol-availability',
        'vol-availability-error',
        !getValue('vol-availability')
      );
    }

    // NGO Member fields

    if (role === 'ngo-member') {
      markError(
        'ngo-name',
        'ngo-name-error',
        !getValue('ngo-name')
      );

      markError(
        'ngo-invite',
        'ngo-invite-error',
        !getValue('ngo-invite')
      );
    }

    // Password validation

    var passwordScore = evaluatePassword(password);

    markError(
      'reg-password',
      'reg-password-error',
      passwordScore !== 4
    );

    markError(
      'confirm-password',
      'confirm-password-error',
      !confirmPassword || password !== confirmPassword
    );

    // Consent validation

    markError(
      'accept-terms',
      'terms-error',
      !terms || !terms.checked
    );

    markError(
      'accept-privacy',
      'privacy-error',
      !privacy || !privacy.checked
    );

    // Stop submission if errors exist

    if (hasError) {
      show(errorBanner);

      if (errorBanner) {
        errorBanner.scrollIntoView({
          behavior: 'smooth',
          block: 'center'
        });
      }

      return;
    }

    // ==========================================
    // 10. LOADING STATE
    // ==========================================

    if (submitBtn) submitBtn.disabled = true;

    show(spinner);

    if (submitLabel) {
      submitLabel.textContent = 'Creating Account...';
    }

    // ==========================================
    // 11. PROTOTYPE SUCCESS / PENDING STATE
    // ==========================================

    setTimeout(function () {
      if (submitBtn) submitBtn.disabled = false;

      hide(spinner);

      if (submitLabel) {
        submitLabel.textContent = 'Create Account';
      }

      hide(registerPanel);

      if (role === 'ngo-member') {
        show(pendingPanel);
      } else {
        show(successPanel);
      }

      var activePanel =
        role === 'ngo-member' ? pendingPanel : successPanel;

      if (activePanel) {
        activePanel.scrollIntoView({
          behavior: 'smooth',
          block: 'center'
        });
      }
    }, 900);
  });

  // ==========================================
  // 12. RETURN TO REGISTRATION FORM
  // ==========================================

  function returnToForm() {
    hide(successPanel);
    hide(pendingPanel);
    show(registerPanel);

    resetAllErrors();

    if (registerPanel) {
      registerPanel.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  }

  var resetSuccess = document.getElementById('reset-from-success');
  var resetPending = document.getElementById('reset-from-pending');

  if (resetSuccess) {
    resetSuccess.addEventListener('click', returnToForm);
  }

  if (resetPending) {
    resetPending.addEventListener('click', returnToForm);
  }

})();
