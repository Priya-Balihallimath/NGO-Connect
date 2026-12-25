
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    var formPanel = document.getElementById('ngo-form-panel');
    var confirmPanel = document.getElementById('ngo-confirmation-panel');
    var form = document.getElementById('ngo-register-form');
    var errorBanner = document.getElementById('ngo-error-banner');
    var saveDraftBtn = document.getElementById('save-draft-btn');
    var draftBanner = document.getElementById('draft-saved-banner');
    var submitBtn = document.getElementById('submit-ngo-btn');

    var DRAFT_KEY = 'ngoConnectRegistrationDraft';
    var MAX_FILE_SIZE = 5 * 1024 * 1024;
    var ALLOWED_FILE_TYPES = [
      'application/pdf',
      'image/jpeg',
      'image/png'
    ];

    if (!form) {
      return;
    }

    // --------------------------------------------------
    // HELPERS
    // --------------------------------------------------

    function getField(id) {
      return document.getElementById(id);
    }

    function showError(message) {
      if (!errorBanner) return;

      errorBanner.removeAttribute('hidden');

      var messageElement = errorBanner.querySelector('span.font-body');

      if (messageElement && message) {
        messageElement.textContent = message;
      }
    }

    function hideError() {
      if (errorBanner) {
        errorBanner.setAttribute('hidden', '');
      }
    }

    function scrollToElement(element) {
      if (!element) return;

      element.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
      });
    }

    function updateUploadStatus(input, status) {
      var statusEl = document.querySelector(
        '[data-status-for="' + input.id + '"]'
      );

      if (!statusEl) return;

      statusEl.textContent = status;

      if (status === 'Ready') {
        statusEl.className =
          'font-label text-label-sm px-2.5 py-1 rounded-full bg-light-primary-container text-light-on-primary-container';
      } else if (status === 'Error') {
        statusEl.className =
          'font-label text-label-sm px-2.5 py-1 rounded-full bg-light-error-container text-light-on-error-container';
      } else {
        statusEl.className =
          'font-label text-label-sm px-2.5 py-1 rounded-full bg-light-surface-container text-light-on-surface-variant';
      }
    }

    function isValidFile(file) {
      if (!file) return true;

      var extension = file.name.split('.').pop().toLowerCase();

      var allowedExtensions = ['pdf', 'jpg', 'jpeg', 'png'];

      var validExtension = allowedExtensions.indexOf(extension) !== -1;

      var validType = ALLOWED_FILE_TYPES.indexOf(file.type) !== -1;

      return (
        validExtension &&
        validType &&
        file.size <= MAX_FILE_SIZE
      );
    }

    // --------------------------------------------------
    // FILE UPLOAD VALIDATION
    // --------------------------------------------------

    var uploadInputs = form.querySelectorAll(
      '[data-upload-field="true"]'
    );

    uploadInputs.forEach(function (input) {
      input.addEventListener('change', function () {
        var file = input.files && input.files[0];

        if (!file) {
          updateUploadStatus(
            input,
            input.id === 'doc-80g' ? 'Optional' : 'Pending'
          );

          return;
        }

        if (!isValidFile(file)) {
          input.value = '';

          updateUploadStatus(input, 'Error');

          showError(
            'Please upload a PDF, JPG, or PNG file smaller than 5 MB.'
          );

          return;
        }

        updateUploadStatus(input, 'Ready');
        hideError();
      });
    });

    // --------------------------------------------------
    // DRAFT SAVE
    // --------------------------------------------------

    function getDraftData() {
      var draft = {};

      var fields = form.querySelectorAll(
        'input:not([type="file"]):not([type="checkbox"]), select, textarea'
      );

      fields.forEach(function (field) {
        if (!field.id) return;

        draft[field.id] = field.value;
      });

      var checkboxes = form.querySelectorAll(
        'input[type="checkbox"]'
      );

      checkboxes.forEach(function (checkbox) {
        if (!checkbox.name) return;

        if (!draft[checkbox.name]) {
          draft[checkbox.name] = [];
        }

        if (checkbox.checked) {
          draft[checkbox.name].push(checkbox.value || 'checked');
        }
      });

      return draft;
    }

    function saveDraft() {
      try {
        var draft = getDraftData();

        localStorage.setItem(
          DRAFT_KEY,
          JSON.stringify(draft)
        );

        // Preserve the original draft-name key.
        var orgName = getField('org-name');

        if (orgName) {
          localStorage.setItem(
            'ngoConnectDraftName',
            orgName.value || ''
          );
        }

        if (draftBanner) {
          draftBanner.removeAttribute('hidden');

          draftBanner.scrollIntoView({
            behavior: 'smooth',
            block: 'nearest'
          });
        }

        return true;
      } catch (error) {
        showError(
          'Your draft could not be saved. Please check your browser storage settings.'
        );

        return false;
      }
    }

    if (saveDraftBtn) {
      saveDraftBtn.addEventListener('click', saveDraft);
    }

    // --------------------------------------------------
    // RESTORE SAVED DRAFT
    // --------------------------------------------------

    function restoreDraft() {
      try {
        var savedDraft = localStorage.getItem(DRAFT_KEY);

        if (!savedDraft) {
          return;
        }

        var draft = JSON.parse(savedDraft);

        if (!draft || typeof draft !== 'object') {
          return;
        }

        Object.keys(draft).forEach(function (key) {
          var value = draft[key];

          // Restore ordinary form fields.
          var field = getField(key);

          if (field && field.type !== 'file' && field.type !== 'checkbox') {
            field.value = value;
          }

          // Restore checkbox groups.
          if (Array.isArray(value)) {
            var checkboxes = form.querySelectorAll(
              'input[type="checkbox"][name="' + key + '"]'
            );

            checkboxes.forEach(function (checkbox) {
              checkbox.checked = value.indexOf(
                checkbox.value || 'checked'
              ) !== -1;
            });
          }
        });

      } catch (error) {
        console.warn('Unable to restore NGO registration draft.');
      }
    }

    restoreDraft();

    // --------------------------------------------------
    // FIELD VALIDATION
    // --------------------------------------------------

    function validateFields() {
      var firstInvalid = null;
      var requiredFields = form.querySelectorAll('[required]');

      requiredFields.forEach(function (field) {
        field.classList.remove('border-light-error');
        field.removeAttribute('aria-invalid');

        var valid = true;

        if (field.type === 'checkbox') {
          valid = field.checked;
        } else if (field.type === 'file') {
          valid = field.files && field.files.length > 0;
        } else {
          valid = field.checkValidity();
        }

        if (!valid) {
          field.classList.add('border-light-error');
          field.setAttribute('aria-invalid', 'true');

          if (!firstInvalid) {
            firstInvalid = field;
          }
        }
      });

      // Validate uploaded documents.
      uploadInputs.forEach(function (input) {
        var isOptional = input.id === 'doc-80g';

        var hasFile = input.files && input.files.length > 0;

        if (!isOptional && !hasFile) {
          updateUploadStatus(input, 'Pending');

          if (!firstInvalid) {
            firstInvalid = input;
          }
        }

        if (hasFile && !isValidFile(input.files[0])) {
          updateUploadStatus(input, 'Error');

          if (!firstInvalid) {
            firstInvalid = input;
          }
        }
      });

      // Validate ordinary fields with browser constraints.
      var ordinaryFields = form.querySelectorAll(
        'input:not([type="checkbox"]):not([type="file"]), select, textarea'
      );

      ordinaryFields.forEach(function (field) {
        if (!field.checkValidity()) {
          field.classList.add('border-light-error');
          field.setAttribute('aria-invalid', 'true');

          if (!firstInvalid) {
            firstInvalid = field;
          }
        }
      });

      return {
        valid: !firstInvalid,
        firstInvalid: firstInvalid
      };
    }

    // Clear visual errors as the user corrects fields.
    form.addEventListener('input', function (event) {
      var field = event.target;

      if (
        field.matches('input, select, textarea') &&
        field.type !== 'checkbox' &&
        field.type !== 'file'
      ) {
        field.classList.remove('border-light-error');
        field.removeAttribute('aria-invalid');
      }
    });

    form.addEventListener('change', function (event) {
      var field = event.target;

      if (field.type === 'checkbox' || field.type === 'file') {
        field.classList.remove('border-light-error');
        field.removeAttribute('aria-invalid');
      }
    });

    // --------------------------------------------------
    // APPLICATION REFERENCE
    // --------------------------------------------------

    function generateReferenceId() {
      var year = new Date().getFullYear();

      var randomNumber = Math.floor(
        1000 + Math.random() * 9000
      );

      return 'NGO-APP-' + year + '-' + randomNumber;
    }

    // --------------------------------------------------
    // FORM SUBMISSION
    // --------------------------------------------------

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      hideError();

      var validation = validateFields();

      if (!validation.valid) {
        showError(
          'Please complete all required fields, correct invalid entries, and upload all mandatory documents.'
        );

        scrollToElement(validation.firstInvalid);

        return;
      }

      // This is a front-end demonstration only.
      // No application data is sent to a backend server.

      var referenceId = generateReferenceId();

      var referenceElement = getField('app-ref-id');

      if (referenceElement) {
        referenceElement.textContent = referenceId;
      }

      if (formPanel) {
        formPanel.setAttribute('hidden', '');
      }

      if (confirmPanel) {
        confirmPanel.removeAttribute('hidden');
      }

      if (submitBtn) {
        submitBtn.disabled = true;
      }

      // Clear the saved draft after successful demo submission.
      try {
        localStorage.removeItem(DRAFT_KEY);
        localStorage.removeItem('ngoConnectDraftName');
      } catch (error) {
        console.warn('Unable to clear saved draft.');
      }

      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });

  });
})();
