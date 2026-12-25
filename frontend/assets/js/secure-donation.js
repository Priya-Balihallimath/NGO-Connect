(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {

    // ==========================================
    // MOBILE NAVIGATION
    // ==========================================

    var toggle = document.getElementById('mobile-menu-toggle');
    var menu = document.getElementById('mobile-menu');

    if (toggle && menu) {
      toggle.addEventListener('click', function () {
        var isHidden = menu.hasAttribute('hidden');

        if (isHidden) {
          menu.removeAttribute('hidden');
          toggle.setAttribute('aria-expanded', 'true');
        } else {
          menu.setAttribute('hidden', '');
          toggle.setAttribute('aria-expanded', 'false');
        }
      });
    }

    // ==========================================
    // DONATION STATE
    // ==========================================

    var state = {
      amount: 1000,
      recurring: false,
      rep: 'Meera Nair — Project Coordinator',
      donorName: '',
      donorEmail: '',
      donorMobile: '',
      anonymous: false,
      method: 'UPI'
    };

    // ==========================================
    // ELEMENT REFERENCES
    // ==========================================

    var panels = {
      1: document.getElementById('step-panel-1'),
      2: document.getElementById('step-panel-2'),
      3: document.getElementById('step-panel-3'),
      processing: document.getElementById('state-processing'),
      failure: document.getElementById('state-failure'),
      success: document.getElementById('state-success')
    };

    var indicators = [
      document.getElementById('step-ind-1'),
      document.getElementById('step-ind-2'),
      document.getElementById('step-ind-3'),
      document.getElementById('step-ind-4')
    ];

    // ==========================================
    // HELPER FUNCTIONS
    // ==========================================

    function getElement(id) {
      return document.getElementById(id);
    }

    function setText(id, value) {
      var element = getElement(id);

      if (element) {
        element.textContent = value;
      }
    }

    function showError(element) {
      if (element) {
        element.removeAttribute('hidden');
      }
    }

    function hideError(element) {
      if (element) {
        element.setAttribute('hidden', '');
      }
    }

    function formatINR(amount) {
      var number = Number(amount);

      if (!Number.isFinite(number)) {
        number = 0;
      }

      return '₹' + number.toLocaleString('en-IN', {
        maximumFractionDigits: 2
      });
    }

    function updateSummary() {
      var formatted = state.amount >= 50
        ? formatINR(state.amount)
        : '—';

      setText('summary-amount', formatted);
      setText('summary-total', formatted);

      setText(
        'summary-recurring',
        state.recurring
          ? 'Monthly (Subject to gateway)'
          : 'One-time'
      );

      setText(
        'summary-rep',
        state.rep.split(' — ')[0]
      );
    }

    function showPanel(key, activeStepNum) {
      Object.keys(panels).forEach(function (panelKey) {
        var panel = panels[panelKey];

        if (!panel) {
          return;
        }

        if (panelKey === String(key)) {
          panel.removeAttribute('hidden');
        } else {
          panel.setAttribute('hidden', '');
        }
      });

      indicators.forEach(function (indicator, index) {
        if (!indicator) {
          return;
        }

        var numberElement = indicator.querySelector('.step-num');

        if (!numberElement) {
          return;
        }

        var isActive = (index + 1) === activeStepNum;

        if (isActive) {
          indicator.classList.add(
            'bg-light-primary-container',
            'text-light-on-primary-container'
          );

          indicator.classList.remove(
            'bg-light-surface-container-low',
            'text-light-on-surface-variant'
          );

          numberElement.classList.add(
            'bg-light-primary',
            'text-light-on-primary'
          );

          numberElement.classList.remove(
            'bg-light-surface-container',
            'text-light-on-surface'
          );
        } else {
          indicator.classList.remove(
            'bg-light-primary-container',
            'text-light-on-primary-container'
          );

          indicator.classList.add(
            'bg-light-surface-container-low',
            'text-light-on-surface-variant'
          );

          numberElement.classList.remove(
            'bg-light-primary',
            'text-light-on-primary'
          );

          numberElement.classList.add(
            'bg-light-surface-container',
            'text-light-on-surface'
          );
        }
      });

      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }

    function addClickListener(id, callback) {
      var element = getElement(id);

      if (element) {
        element.addEventListener('click', callback);
      }
    }

    // ==========================================
    // DONATION AMOUNT SELECTION
    // ==========================================

    var amountCards = Array.prototype.slice.call(
      document.querySelectorAll('.donate-amount-card')
    );

    var customInput = getElement('custom-amount');
    var amountError = getElement('amount-error');

    function clearAmountCards() {
      amountCards.forEach(function (card) {
        card.setAttribute('aria-pressed', 'false');

        card.classList.remove(
          'border-2',
          'border-light-primary',
          'bg-light-primary-container'
        );

        card.classList.add(
          'border',
          'border-light-outline-variant',
          'bg-light-surface-container-low'
        );
      });
    }

    amountCards.forEach(function (card) {
      card.addEventListener('click', function () {
        var selectedAmount = Number(
          card.getAttribute('data-amount')
        );

        if (!Number.isFinite(selectedAmount) || selectedAmount < 50) {
          showError(amountError);
          return;
        }

        clearAmountCards();

        card.setAttribute('aria-pressed', 'true');

        card.classList.remove(
          'border',
          'border-light-outline-variant',
          'bg-light-surface-container-low'
        );

        card.classList.add(
          'border-2',
          'border-light-primary',
          'bg-light-primary-container'
        );

        state.amount = selectedAmount;

        if (customInput) {
          customInput.value = '';
        }

        hideError(amountError);
        updateSummary();
      });
    });

    if (customInput) {
      customInput.addEventListener('input', function () {
        var value = customInput.value.trim();

        clearAmountCards();

        if (value === '') {
          state.amount = 0;
          hideError(amountError);
          updateSummary();
          return;
        }

        var number = Number(value);

        if (
          Number.isFinite(number) &&
          number >= 50
        ) {
          state.amount = number;
          hideError(amountError);
        } else {
          state.amount = 0;
          showError(amountError);
        }

        updateSummary();
      });
    }

    // ==========================================
    // RECURRING DONATION
    // ==========================================

    var recurringCheckbox = getElement('recurring-checkbox');

    if (recurringCheckbox) {
      recurringCheckbox.addEventListener('change', function () {
        state.recurring = recurringCheckbox.checked;
        updateSummary();
      });
    }

    // ==========================================
    // REPRESENTATIVE SELECTION
    // ==========================================

    var repCards = Array.prototype.slice.call(
      document.querySelectorAll('.rep-card')
    );

    repCards.forEach(function (card) {
      card.addEventListener('click', function () {
        repCards.forEach(function (item) {
          item.setAttribute('aria-checked', 'false');

          item.classList.remove(
            'border-2',
            'border-light-primary',
            'bg-light-primary-container'
          );

          item.classList.add(
            'border',
            'border-light-outline-variant',
            'bg-light-surface-container-low'
          );
        });

        card.setAttribute('aria-checked', 'true');

        card.classList.remove(
          'border',
          'border-light-outline-variant',
          'bg-light-surface-container-low'
        );

        card.classList.add(
          'border-2',
          'border-light-primary',
          'bg-light-primary-container'
        );

        state.rep = card.getAttribute('data-rep') ||
          state.rep;

        updateSummary();
      });
    });

    // ==========================================
    // STEP 1 → STEP 2
    // ==========================================

    addClickListener('to-step-2-btn', function () {
      if (
        !Number.isFinite(state.amount) ||
        state.amount < 50
      ) {
        showError(amountError);
        return;
      }

      hideError(amountError);
      showPanel(2, 2);
    });

    // ==========================================
    // STEP 2 → STEP 1
    // ==========================================

    addClickListener('back-to-step-1-btn', function () {
      showPanel(1, 1);
    });

    // ==========================================
    // DONOR DETAILS
    // ==========================================

    var donorNameEl = getElement('donor-name');
    var donorEmailEl = getElement('donor-email');
    var donorMobileEl = getElement('donor-mobile');
    var anonEl = getElement('anonymous-checkbox');
    var donorErrorEl = getElement('donor-error');

    // ==========================================
    // STEP 2 → STEP 3
    // ==========================================

    addClickListener('to-step-3-btn', function () {
      if (
        !donorNameEl ||
        !donorEmailEl ||
        !donorMobileEl
      ) {
        return;
      }

      var name = donorNameEl.value.trim();
      var email = donorEmailEl.value.trim();
      var mobile = donorMobileEl.value.trim();

      var validEmail =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      var validMobile =
        /^[6-9]\d{9}$/.test(mobile);

      if (!name || !validEmail || !validMobile) {
        showError(donorErrorEl);
        return;
      }

      hideError(donorErrorEl);

      state.donorName = name;
      state.donorEmail = email;
      state.donorMobile = mobile;
      state.anonymous = anonEl ? anonEl.checked : false;

      setText(
        'review-donor',
        state.anonymous
          ? state.donorName + ' (Anonymous on public pages)'
          : state.donorName + ' (+91 ' + state.donorMobile + ')'
      );

      setText('review-amount', formatINR(state.amount));
      setText('review-rep', state.rep);
      setText('review-method', state.method);

      showPanel(3, 3);
    });

    // ==========================================
    // PAYMENT METHOD SELECTION
    // ==========================================

    var payCards = Array.prototype.slice.call(
      document.querySelectorAll('.pay-method-card')
    );

    payCards.forEach(function (card) {
      card.addEventListener('click', function () {
        payCards.forEach(function (item) {
          item.setAttribute('aria-checked', 'false');

          item.classList.remove(
            'border-2',
            'border-light-primary',
            'bg-light-primary-container'
          );

          item.classList.add(
            'border',
            'border-light-outline-variant',
            'bg-light-surface-container-low'
          );
        });

        card.setAttribute('aria-checked', 'true');

        card.classList.remove(
          'border',
          'border-light-outline-variant',
          'bg-light-surface-container-low'
        );

        card.classList.add(
          'border-2',
          'border-light-primary',
          'bg-light-primary-container'
        );

        state.method = card.getAttribute('data-method') ||
          state.method;

        setText('review-method', state.method);
      });
    });

    // ==========================================
    // STEP 3 → EDIT DONATION DETAILS
    // ==========================================

    addClickListener('back-to-edit-btn', function () {
      showPanel(1, 1);
    });

    // ==========================================
    // PAYMENT CONSENT
    // ==========================================

    var consentEl = getElement('consent-checkbox');
    var consentErrorEl = getElement('consent-error');

    // ==========================================
    // STEP 3 → PROCESSING
    // ==========================================

    addClickListener('proceed-payment-btn', function () {
      if (!consentEl || !consentEl.checked) {
        showError(consentErrorEl);
        return;
      }

      hideError(consentErrorEl);
      showPanel('processing', 3);
    });

    // PROCESSING → SUCCESS
 
    addClickListener('sim-success-btn', function () {
      setText('success-amount', formatINR(state.amount));
      setText('rcpt-amount', formatINR(state.amount));

      setText(
        'rcpt-donor',
        state.anonymous
          ? 'Anonymous Donor (Recorded privately)'
          : state.donorName
      );

      var receiptBox = getElement('receipt-preview-box');

      if (receiptBox) {
        receiptBox.setAttribute('hidden', '');
      }

      showPanel('success', 4);
    });

   // PROCESSING → FAILURE
 
    addClickListener('sim-fail-btn', function () {
      showPanel('failure', 3);
    });
  // RETRY PAYMENT
  
    addClickListener('retry-payment-btn', function () {
      showPanel('processing', 3);
    });

   // RETURN TO DONATION DETAILS
  
    addClickListener('return-details-btn', function () {
      showPanel(1, 1);
    });

   // RECEIPT PREVIEW TOGGLE
   
    addClickListener('toggle-receipt-btn', function () {
      var receiptBox = getElement('receipt-preview-box');

      if (!receiptBox) {
        return;
      }

      if (receiptBox.hasAttribute('hidden')) {
        receiptBox.removeAttribute('hidden');
      } else {
        receiptBox.setAttribute('hidden', '');
      }
    });
 // INITIALIZE
   
    updateSummary();

  });

})();