
(function () {
  'use strict';

  // Main panels and forms
  var loginPanel = document.getElementById('login-panel');
  var recoveryPanel = document.getElementById('recovery-panel');
  var loginForm = document.getElementById('login-form');
  var recoveryForm = document.getElementById('recovery-form');

  // Login inputs and errors
  var emailInput = document.getElementById('email');
  var passwordInput = document.getElementById('password');
  var emailError = document.getElementById('email-error');
  var passwordError = document.getElementById('password-error');

  var formErrorBanner = document.getElementById('form-error-banner');
  var formErrorText = document.getElementById('form-error-text');

  // Login button elements
  var submitBtn = document.getElementById('signin-submit');
  var submitSpinner = document.getElementById('signin-spinner');
  var submitLabel = document.getElementById('signin-btn-label');

  // Password visibility elements
  var togglePasswordBtn = document.getElementById('toggle-password');
  var togglePasswordIcon = document.getElementById('toggle-password-icon');

  // Recovery elements
  var forgotBtn = document.getElementById('forgot-password-btn');
  var backToSignInBtn = document.getElementById('back-to-signin-btn');
  var recoveryEmail = document.getElementById('recovery-email');
  var recoverySuccess = document.getElementById('recovery-success-banner');

  // Helper: hide an element
  function hide(element) {
    if (element) {
      element.setAttribute('hidden', '');
    }
  }

  // Helper: show an element
  function show(element) {
    if (element) {
      element.removeAttribute('hidden');
    }
  }

  // Reset login validation errors
  function clearLoginErrors() {
    hide(emailError);
    hide(passwordError);
    hide(formErrorBanner);

    if (emailInput) {
      emailInput.classList.remove('border-light-error');
    }

    if (passwordInput) {
      passwordInput.classList.remove('border-light-error');
    }
  }

  // Reset login button
  function resetSubmitButton() {
    if (submitBtn) {
      submitBtn.removeAttribute('disabled');
    }

    hide(submitSpinner);

    if (submitLabel) {
      submitLabel.textContent = 'Sign In';
    }
  }

  // Control login and recovery views
  function setState(mode) {
    if (!loginPanel || !recoveryPanel) return;

    show(loginPanel);
    hide(recoveryPanel);

    hide(recoverySuccess);
    clearLoginErrors();
    resetSubmitButton();

    if (mode === 'recovery') {
      hide(loginPanel);
      show(recoveryPanel);
    }

    if (mode === 'loading') {
      if (submitBtn) {
        submitBtn.setAttribute('disabled', 'true');
      }

      show(submitSpinner);

      if (submitLabel) {
        submitLabel.textContent = 'Signing In...';
      }
    }
  }

  // Show a general form message
  function showFormMessage(message) {
    if (!formErrorBanner || !formErrorText) return;

    formErrorText.textContent = message;
    show(formErrorBanner);
  }

  // Password show/hide toggle
  if (togglePasswordBtn && passwordInput && togglePasswordIcon) {
    togglePasswordBtn.addEventListener('click', function () {
      var isPassword = passwordInput.type === 'password';

      passwordInput.type = isPassword ? 'text' : 'password';

      togglePasswordBtn.setAttribute(
        'aria-pressed',
        isPassword ? 'true' : 'false'
      );

      togglePasswordBtn.setAttribute(
        'aria-label',
        isPassword ? 'Hide password' : 'Show password'
      );

      togglePasswordIcon.textContent = isPassword
        ? 'visibility_off'
        : 'visibility';
    });
  }

  // Forgot password
  if (forgotBtn) {
    forgotBtn.addEventListener('click', function () {
      setState('recovery');
    });
  }

  // Return to sign in
  if (backToSignInBtn) {
    backToSignInBtn.addEventListener('click', function () {
      setState('default');
    });
  }

  // Login form validation and prototype submission
  if (loginForm && emailInput && passwordInput) {
    loginForm.addEventListener('submit', function (event) {
      event.preventDefault();

      setState('default');

      var emailValue = emailInput.value.trim();
      var passwordValue = passwordInput.value;

      var validEmail =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue);

      var validPassword = passwordValue.length >= 8;

      var hasErrors = false;

      if (!validEmail) {
        show(emailError);
        emailInput.classList.add('border-light-error');
        hasErrors = true;
      }

      if (!validPassword) {
        show(passwordError);
        passwordInput.classList.add('border-light-error');
        hasErrors = true;
      }

      if (hasErrors) {
        showFormMessage(
          'Please resolve the highlighted fields below.'
        );
        return;
      }

      // Frontend prototype only
      setState('loading');

      window.setTimeout(function () {
        setState('default');

        showFormMessage(
          'Your details passed the frontend checks, but account authentication is not connected yet.'
        );
      }, 1400);
    });
  }

  // Recovery form validation and prototype submission
  if (recoveryForm && recoveryEmail) {
    recoveryForm.addEventListener('submit', function (event) {
      event.preventDefault();

      hide(recoverySuccess);

      var emailValue = recoveryEmail.value.trim();

      var validEmail =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue);

      if (!validEmail) {
        recoveryEmail.setCustomValidity(
          'Please enter a valid email address.'
        );

        recoveryEmail.reportValidity();
        recoveryEmail.setCustomValidity('');
        return;
      }

      // Frontend prototype only
      show(recoverySuccess);
    });
  }

  // Optional prototype preview buttons
  var previewBtns = document.querySelectorAll('[data-preview-state]');

  previewBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      setState(btn.getAttribute('data-preview-state'));
    });
  });

})();
