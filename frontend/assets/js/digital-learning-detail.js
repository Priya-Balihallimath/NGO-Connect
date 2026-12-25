(function () {
  'use strict';

  // Mobile navigation toggle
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

  // Timeline filter navigation
  var timelineBtns = Array.prototype.slice.call(
    document.querySelectorAll('.timeline-filter-btn')
  );

  var timelineItems = Array.prototype.slice.call(
    document.querySelectorAll('.timeline-item')
  );

  timelineBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var filter = btn.getAttribute('data-timeline-filter');

      timelineBtns.forEach(function (button) {
        var active = button === btn;

        button.setAttribute('aria-pressed', active ? 'true' : 'false');

        if (active) {
          button.classList.add(
            'bg-light-primary',
            'text-light-on-primary'
          );

          button.classList.remove(
            'bg-light-surface-container-lowest',
            'border',
            'border-light-outline-variant',
            'text-light-on-surface-variant'
          );
        } else {
          button.classList.remove(
            'bg-light-primary',
            'text-light-on-primary'
          );

          button.classList.add(
            'bg-light-surface-container-lowest',
            'border',
            'border-light-outline-variant',
            'text-light-on-surface-variant'
          );
        }
      });

      timelineItems.forEach(function (item) {
        var status = item.getAttribute('data-milestone-status');

        if (filter === 'all' || status === filter) {
          item.removeAttribute('hidden');
        } else {
          item.setAttribute('hidden', '');
        }
      });
    });
  });

  // Expandable financial transparency section
  var financeBtn = document.getElementById('toggle-finance-btn');
  var financeDetails = document.getElementById('finance-details');
  var financeLabel = document.getElementById('toggle-finance-label');
  var financeIcon = document.getElementById('toggle-finance-icon');

  if (financeBtn && financeDetails) {
    financeBtn.addEventListener('click', function () {
      var isHidden = financeDetails.hasAttribute('hidden');

      if (isHidden) {
        financeDetails.removeAttribute('hidden');
        financeBtn.setAttribute('aria-expanded', 'true');

        if (financeLabel) {
          financeLabel.textContent = 'Hide Detailed Breakdown';
        }

        if (financeIcon) {
          financeIcon.textContent = 'expand_less';
        }
      } else {
        financeDetails.setAttribute('hidden', '');
        financeBtn.setAttribute('aria-expanded', 'false');

        if (financeLabel) {
          financeLabel.textContent = 'Show Detailed Breakdown';
        }

        if (financeIcon) {
          financeIcon.textContent = 'expand_more';
        }
      }
    });
  }

  // Download Financial Report prototype notice
  var reportBtn = document.getElementById('download-report-btn');
  var reportToast = document.getElementById('report-toast');
  var closeToast = document.getElementById('close-report-toast');

  if (reportBtn && reportToast) {
    reportBtn.addEventListener('click', function () {
      reportToast.removeAttribute('hidden');
    });
  }

  if (closeToast && reportToast) {
    closeToast.addEventListener('click', function () {
      reportToast.setAttribute('hidden', '');
    });
  }

  // View All Updates expand/collapse
  var updatesBtn = document.getElementById('view-all-updates-btn');
  var updatesLabel = document.getElementById('view-all-updates-label');

  var extraUpdates = Array.prototype.slice.call(
    document.querySelectorAll('.extra-update')
  );

  if (updatesBtn) {
    updatesBtn.addEventListener('click', function () {
      var expanded = updatesBtn.getAttribute('aria-expanded') === 'true';

      extraUpdates.forEach(function (element) {
        if (expanded) {
          element.setAttribute('hidden', '');
        } else {
          element.removeAttribute('hidden');
        }
      });

      updatesBtn.setAttribute(
        'aria-expanded',
        expanded ? 'false' : 'true'
      );

      if (updatesLabel) {
        updatesLabel.textContent = expanded
          ? 'View All Updates'
          : 'Show Fewer Updates';
      }
    });
  }

  // Gallery image preview modal
  var galleryThumbs = Array.prototype.slice.call(
    document.querySelectorAll('.gallery-thumb')
  );

  var galleryModal = document.getElementById('gallery-modal');
  var galleryImg = document.getElementById('gallery-modal-img');
  var galleryCaption = document.getElementById('gallery-modal-caption');
  var closeGallery = document.getElementById('close-gallery-modal');

  galleryThumbs.forEach(function (thumb) {
    thumb.addEventListener('click', function () {
      if (!galleryModal || !galleryImg) return;

      var thumbImg = thumb.querySelector('img');

      var imageSource = thumbImg
        ? thumbImg.src
        : thumb.getAttribute('data-gallery-src');

      if (!imageSource) return;

      galleryImg.src = imageSource;
      galleryImg.alt = thumbImg ? thumbImg.alt : '';

      if (galleryCaption) {
        galleryCaption.textContent =
          thumb.getAttribute('data-gallery-caption') || '';
      }

      galleryModal.removeAttribute('hidden');
    });
  });

  function closeGalleryModal() {
    if (galleryModal) {
      galleryModal.setAttribute('hidden', '');
    }
  }

  if (closeGallery) {
    closeGallery.addEventListener('click', closeGalleryModal);
  }

  if (galleryModal) {
    galleryModal.addEventListener('click', function (event) {
      if (event.target === galleryModal) {
        closeGalleryModal();
      }
    });
  }

  // Donation selection, validation, and modal
  var amountBtns = Array.prototype.slice.call(
    document.querySelectorAll('.amount-btn')
  );

  var customInput = document.getElementById('custom-amount');
  var amountError = document.getElementById('amount-error');
  var selectedDisplay = document.getElementById('selected-amount-display');
  var donateBtn = document.getElementById('donate-now-btn');
  var refSelect = document.getElementById('reference-person');

  var donationModal = document.getElementById('donation-modal');
  var modalAmount = document.getElementById('modal-amount');
  var modalRefRow = document.getElementById('modal-ref-row');
  var modalRef = document.getElementById('modal-ref');

  var closeDonation = document.getElementById('close-donation-modal');
  var cancelDonation = document.getElementById('cancel-donation-modal');

  var gatewayBtn = document.getElementById('simulate-gateway-btn');
  var gatewayMsg = document.getElementById('gateway-preview-msg');

  var selectedAmount = 1000;

  function formatINR(num) {
    return '₹' + Number(num).toLocaleString('en-IN');
  }

  function clearPresetSelection() {
    amountBtns.forEach(function (button) {
      button.setAttribute('aria-pressed', 'false');

      button.classList.remove(
        'border-2',
        'border-light-primary',
        'bg-light-primary-container',
        'text-light-on-primary-container'
      );

      button.classList.add(
        'border',
        'border-light-outline-variant',
        'bg-light-surface-container-low',
        'text-light-on-surface'
      );
    });
  }

  function hideAmountError() {
    if (amountError) {
      amountError.setAttribute('hidden', '');
    }
  }

  function showAmountError() {
    if (amountError) {
      amountError.removeAttribute('hidden');
    }
  }

  amountBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      clearPresetSelection();

      btn.setAttribute('aria-pressed', 'true');

      btn.classList.remove(
        'border',
        'border-light-outline-variant',
        'bg-light-surface-container-low',
        'text-light-on-surface'
      );

      btn.classList.add(
        'border-2',
        'border-light-primary',
        'bg-light-primary-container',
        'text-light-on-primary-container'
      );

      selectedAmount = Number(btn.getAttribute('data-amount'));

      if (customInput) {
        customInput.value = '';
      }

      hideAmountError();

      if (selectedDisplay) {
        selectedDisplay.textContent = formatINR(selectedAmount);
      }
    });
  });

  if (customInput) {
    customInput.addEventListener('input', function () {
      var value = customInput.value.trim();

      clearPresetSelection();

      if (value === '') {
        selectedAmount = 0;
        hideAmountError();

        if (selectedDisplay) {
          selectedDisplay.textContent = '—';
        }

        return;
      }

      var number = Number(value);

      if (Number.isFinite(number) && number >= 50) {
        selectedAmount = number;
        hideAmountError();

        if (selectedDisplay) {
          selectedDisplay.textContent = formatINR(selectedAmount);
        }
      } else {
        selectedAmount = 0;
        showAmountError();

        if (selectedDisplay) {
          selectedDisplay.textContent = '—';
        }
      }
    });
  }

  if (donateBtn) {
    donateBtn.addEventListener('click', function () {
      if (!donationModal || !modalAmount) return;

      var customValue = customInput
        ? customInput.value.trim()
        : '';

      if (customValue !== '') {
        var number = Number(customValue);

        if (!Number.isFinite(number) || number < 50) {
          showAmountError();

          if (customInput) {
            customInput.focus();
          }

          return;
        }

        selectedAmount = number;
      }

      if (!selectedAmount || selectedAmount < 50) {
        showAmountError();

        if (customInput) {
          customInput.focus();
        }

        return;
      }

      hideAmountError();

      modalAmount.textContent = formatINR(selectedAmount);

      if (refSelect && refSelect.value) {
        if (modalRef) {
          modalRef.textContent = refSelect.value;
        }

        if (modalRefRow) {
          modalRefRow.removeAttribute('hidden');
        }
      } else if (modalRefRow) {
        modalRefRow.setAttribute('hidden', '');
      }

      if (gatewayMsg) {
        gatewayMsg.setAttribute('hidden', '');
      }

      donationModal.removeAttribute('hidden');
    });
  }

  // Donation modal close actions
  function closeDonationModal() {
    if (donationModal) {
      donationModal.setAttribute('hidden', '');
    }
  }

  if (closeDonation) {
    closeDonation.addEventListener('click', closeDonationModal);
  }

  if (cancelDonation) {
    cancelDonation.addEventListener('click', closeDonationModal);
  }

  if (donationModal) {
    donationModal.addEventListener('click', function (event) {
      if (event.target === donationModal) {
        closeDonationModal();
      }
    });
  }

  // Payment gateway prototype simulation
  if (gatewayBtn && gatewayMsg) {
    gatewayBtn.addEventListener('click', function () {
      gatewayMsg.removeAttribute('hidden');
    });
  }

})();