
(function () {
  'use strict';
 // 1. Mobile Navigation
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

  // 2. Default Transaction Data
  var defaults = {
    donorName: 'Sample Donor',
    donorEmail: 'donor@example.in',
    donorMobile: '+91 98765 00000',
    ngoName: 'Vidya Setu Foundation',
    ngoLocation: 'Bengaluru, Karnataka',
    projectName: 'Digital Learning for Rural Students',
    projectLocation: 'Ramanagara, Karnataka',
    amount: 1000,
    frequency: 'One-time',
    representative: 'Sample NGO Representative',
    paymentMethod: 'UPI',
    txnId: 'TXN-2026-009',
    receiptNo: 'RCP-2026-009',
    paymentDateTime: '15 December 2026',
    paymentDateShort: '15 December 2026'
  };

 // 3. Read Saved Transaction Data
  var stored = {};

  try {
    var raw = sessionStorage.getItem('ngoConnectLastDonation');

    if (raw) {
      var parsed = JSON.parse(raw);

      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        stored = parsed;
      }
    }
  } catch (error) {
    console.warn('Unable to read saved donation data:', error);
  }

  var params = new URLSearchParams(window.location.search);

  var amountFromUrl = params.get('amount');
  var amountFromStorage = stored.amount;

  var parsedAmount = Number(
    amountFromUrl || amountFromStorage || defaults.amount
  );

  if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
    parsedAmount = defaults.amount;
  }

 // 4. Prepare Transaction Information
 var data = {
    donorName: stored.donorName || defaults.donorName,
    donorEmail: stored.donorEmail || defaults.donorEmail,
    donorMobile: stored.donorMobile || defaults.donorMobile,

    ngoName: stored.ngoName || defaults.ngoName,
    ngoLocation: stored.ngoLocation || defaults.ngoLocation,

    projectName: stored.projectName || defaults.projectName,
    projectLocation: stored.projectLocation || defaults.projectLocation,

    amountFormatted: '₹' + parsedAmount.toLocaleString('en-IN'),

    amountDecimal: '₹' + parsedAmount.toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }),

    frequency: stored.frequency || defaults.frequency,
    representative: stored.representative || defaults.representative,
    paymentMethod: stored.paymentMethod || defaults.paymentMethod,

    txnId:
      params.get('transaction_id') ||
      params.get('txnId') ||
      stored.txnId ||
      defaults.txnId,

    receiptNo: stored.receiptNo || defaults.receiptNo,

    paymentDateTime: stored.paymentDateTime || defaults.paymentDateTime,
    paymentDateShort: stored.paymentDateShort || defaults.paymentDateShort
  };

  // 5. Update All Transaction Fields
  Object.keys(data).forEach(function (key) {
    var nodes = document.querySelectorAll('[data-field="' + key + '"]');

    nodes.forEach(function (element) {
      element.textContent = data[key];
    });
  });

 // 6. Payment Status Elements
  var statusBanners = {
    successful: document.getElementById('status-banner-successful'),
    processing: document.getElementById('status-banner-processing'),
    failed: document.getElementById('status-banner-failed')
  };

  var stateCards = {
    successful: document.getElementById('receipt-card'),
    processing: document.getElementById('processing-notice-card'),
    failed: document.getElementById('failed-notice-card')
  };

  var stateBtns = Array.prototype.slice.call(
    document.querySelectorAll('[data-state-btn]')
  );

  // 7. Change Payment Status
  function setPaymentState(state) {
    var normalized = ['successful', 'processing', 'failed'].indexOf(state) !== -1
      ? state
      : 'successful';

    ['successful', 'processing', 'failed'].forEach(function (key) {
      var banner = statusBanners[key];
      var card = stateCards[key];

      if (banner) {
        banner.hidden = key !== normalized;
      }

      if (card) {
        card.hidden = key !== normalized;
      }
    });

    stateBtns.forEach(function (button) {
      var isActive = button.getAttribute('data-state-btn') === normalized;

      button.setAttribute('aria-pressed', isActive ? 'true' : 'false');

      if (isActive) {
        button.classList.add(
          'bg-light-primary',
          'text-light-on-primary'
        );

        button.classList.remove('text-light-on-surface-variant');
      } else {
        button.classList.remove(
          'bg-light-primary',
          'text-light-on-primary'
        );

        button.classList.add('text-light-on-surface-variant');
      }
    });
  }

 // 8. Payment Status Button Events
  stateBtns.forEach(function (button) {
    button.addEventListener('click', function () {
      var selectedState = button.getAttribute('data-state-btn');

      setPaymentState(selectedState);
    });
  });

  // 9. Initial Payment Status
  var initialStatus = (params.get('status') || 'successful').toLowerCase();

  setPaymentState(initialStatus);

  // 10. Receipt Action Toast
  var toast = document.getElementById('receipt-action-toast');
  var toastMsg = document.getElementById('receipt-action-msg');
  var closeToast = document.getElementById('close-action-toast');

  function showNotice(message) {
    if (!toast || !toastMsg) {
      return;
    }

    toastMsg.textContent = message;
    toast.hidden = false;
  }

  function hideNotice() {
    if (toast) {
      toast.hidden = true;
    }
  }

  // 11. Download Receipt as PDF
  var downloadButton = document.getElementById('download-pdf-btn');

  if (downloadButton) {
    downloadButton.addEventListener('click', function () {
      var receiptCard = document.getElementById('receipt-card');

      if (!receiptCard || receiptCard.hidden) {
        showNotice('A receipt is available only when the payment status is successful.');
        return;
      }

      showNotice('Choose "Save as PDF" in the print window to save your receipt.');

      window.print();
    });
  }

  // 12. Print Receipt
   var printButton = document.getElementById('print-receipt-btn');

  if (printButton) {
    printButton.addEventListener('click', function () {
      var receiptCard = document.getElementById('receipt-card');

      if (!receiptCard || receiptCard.hidden) {
        showNotice('A receipt is available only when the payment status is successful.');
        return;
      }

      window.print();
    });
  }

  // 13. Close Toast
  if (closeToast) {
    closeToast.addEventListener('click', hideNotice);
  }

 // 14. Keyboard Accessibility
 if (toast) {
    toast.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        hideNotice();
      }
    });
  }

})();
