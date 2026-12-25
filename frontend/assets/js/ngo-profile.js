

    (function () {
      // Mobile menu toggle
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

      // Follow NGO toggle
      var followBtn = document.getElementById('follow-ngo-btn');
      var followIcon = document.getElementById('follow-icon');
      var followLabel = document.getElementById('follow-label');
      if (followBtn) {
        followBtn.addEventListener('click', function () {
          var isFollowing = followBtn.getAttribute('aria-pressed') === 'true';
          if (isFollowing) {
            followBtn.setAttribute('aria-pressed', 'false');
            followIcon.textContent = 'add';
            followLabel.textContent = 'Follow NGO';
            followBtn.classList.remove('bg-light-primary-container', 'text-light-on-primary-container', 'border-light-primary');
            followBtn.classList.add('border-light-outline-variant', 'text-light-primary');
          } else {
            followBtn.setAttribute('aria-pressed', 'true');
            followIcon.textContent = 'check';
            followLabel.textContent = 'Following';
            followBtn.classList.add('bg-light-primary-container', 'text-light-on-primary-container', 'border-light-primary');
            followBtn.classList.remove('border-light-outline-variant', 'text-light-primary');
          }
        });
      }

      // Detailed Transparency Report toggle
      var transBtn = document.getElementById('toggle-transparency-btn');
      var transPanel = document.getElementById('detailed-transparency-panel');
      var transLabel = document.getElementById('toggle-transparency-label');
      if (transBtn && transPanel) {
        transBtn.addEventListener('click', function () {
          var isHidden = transPanel.hasAttribute('hidden');
          if (isHidden) {
            transPanel.removeAttribute('hidden');
            transBtn.setAttribute('aria-expanded', 'true');
            transLabel.textContent = 'Hide Detailed Report';
          } else {
            transPanel.setAttribute('hidden', '');
            transBtn.setAttribute('aria-expanded', 'false');
            transLabel.textContent = 'View Detailed Transparency Report';
          }
        });
      }

      // Recent Updates expand/collapse toggle
      var updatesBtn = document.getElementById('toggle-updates-btn');
      var updatesPanel = document.getElementById('more-updates-panel');
      var updatesLabel = document.getElementById('toggle-updates-label');
      var updatesIcon = document.getElementById('toggle-updates-icon');
      if (updatesBtn && updatesPanel) {
        updatesBtn.addEventListener('click', function () {
          var isHidden = updatesPanel.hasAttribute('hidden');
          if (isHidden) {
            updatesPanel.removeAttribute('hidden');
            updatesBtn.setAttribute('aria-expanded', 'true');
            updatesLabel.textContent = 'Show Fewer Updates';
            if (updatesIcon) updatesIcon.textContent = 'expand_less';
          } else {
            updatesPanel.setAttribute('hidden', '');
            updatesBtn.setAttribute('aria-expanded', 'false');
            updatesLabel.textContent = 'View All Updates';
            if (updatesIcon) updatesIcon.textContent = 'expand_more';
          }
        });
      }

      // Contact NGO feedback
      var contactBtn = document.getElementById('contact-ngo-btn');
      var contactFeedback = document.getElementById('contact-feedback');
      if (contactBtn && contactFeedback) {
        contactBtn.addEventListener('click', function () {
          contactFeedback.removeAttribute('hidden');
        });
      }

      // Amount chips & Support Project quick-select
      var amountChips = Array.prototype.slice.call(document.querySelectorAll('.amount-chip'));
      var customAmount = document.getElementById('custom-amount');
      var amountError = document.getElementById('amount-error');
      var projectSelect = document.getElementById('donation-project');
      var repSelect = document.getElementById('donation-rep');
      var donateSubmit = document.getElementById('donate-now-submit');
      var confirmation = document.getElementById('donation-confirmation');
      var summaryText = document.getElementById('donation-summary-text');

      amountChips.forEach(function (chip) {
        chip.addEventListener('click', function () {
          var val = chip.getAttribute('data-amount');
          customAmount.value = val;
          if (amountError) amountError.setAttribute('hidden', '');
          amountChips.forEach(function (c) {
            c.classList.remove('bg-accent', 'text-on-accent', 'border-accent');
            c.classList.add('bg-light-on-primary-container', 'text-light-on-primary', 'border-light-primary-container');
          });
          chip.classList.add('bg-accent', 'text-on-accent', 'border-accent');
          chip.classList.remove('bg-light-on-primary-container', 'text-light-on-primary', 'border-light-primary-container');
        });
      });

      if (customAmount && amountError) {
        customAmount.addEventListener('input', function () {
          var parsed = Number(customAmount.value);
          if (!isNaN(parsed) && parsed >= 50) {
            amountError.setAttribute('hidden', '');
          }
        });
      }

      Array.prototype.slice.call(document.querySelectorAll('.support-project-btn')).forEach(function (btn) {
        btn.addEventListener('click', function () {
          var proj = btn.getAttribute('data-select-project');
          if (projectSelect && proj) projectSelect.value = proj;
          var donateSection = document.getElementById('donate');
          if (donateSection) donateSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      });

      if (donateSubmit && confirmation && summaryText) {
        donateSubmit.addEventListener('click', function () {
          var raw = (customAmount.value || '').trim();
          var amt = Number(raw);
          if (!raw || !isFinite(amt) || amt < 50) {
            if (amountError) amountError.removeAttribute('hidden');
            confirmation.setAttribute('hidden', '');
            customAmount.focus();
            return;
          }
          if (amountError) amountError.setAttribute('hidden', '');
          var proj = projectSelect.value;
          var rep = repSelect.value;
          summaryText.textContent = 'For ₹' + amt.toLocaleString('en-IN') + ' to "' + proj + '" (Reference: ' + rep + '), the payment gateway confirms payment to Vidya Setu Foundation\'s verified official institutional account, and NGO Connect generates your digital receipt after successful confirmation.';
          confirmation.removeAttribute('hidden');
        });
      }
    })();
 