
(function () {
  'use strict';

  function initializeExplorePage() {
   // 1. MOBILE MENU TOGGLE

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

   // 2. GET DIRECTORY ELEMENTS

    var heroForm = document.getElementById('hero-search-form');
    var heroInput = document.getElementById('hero-search-input');

    var keywordInput = document.getElementById('filter-keyword');
    var stateSelect = document.getElementById('filter-state');
    var citySelect = document.getElementById('filter-city');
    var causeSelect = document.getElementById('filter-cause');
    var statusSelect = document.getElementById('filter-status');

    var clearBtn = document.getElementById('clear-filters-btn');
    var emptyClearBtn = document.getElementById('empty-clear-btn');
    var retryBtn = document.getElementById('retry-load-btn');

    var resultsCount = document.getElementById('results-count');
    var emptyState = document.getElementById('empty-state');
    var errorState = document.getElementById('error-state');
    var loadingSkeletons = document.getElementById('loading-skeletons');
    var ngoGrid = document.getElementById('ngo-grid');

    var cards = Array.prototype.slice.call(
      document.querySelectorAll('.ngo-card')
    );

    var chips = Array.prototype.slice.call(
      document.querySelectorAll('.cause-chip')
    );

    var cityJumpBtns = Array.prototype.slice.call(
      document.querySelectorAll('.city-jump-btn')
    );

    var stateJumpBtns = Array.prototype.slice.call(
      document.querySelectorAll('.state-jump-btn')
    );

  // 3. SYNCHRONIZE CAUSE CHIPS
 
    function syncChips(activeCause) {

      chips.forEach(function (chip) {

        var isMatch =
          chip.getAttribute('data-cause') === activeCause &&
          activeCause !== '';

        chip.setAttribute(
          'aria-pressed',
          isMatch ? 'true' : 'false'
        );

        if (isMatch) {

          chip.classList.add(
            'bg-light-primary',
            'text-light-on-primary',
            'border-light-primary'
          );

          chip.classList.remove(
            'bg-light-surface-container-lowest',
            'text-light-on-surface',
            'border-light-outline-variant'
          );

        } else {

          chip.classList.remove(
            'bg-light-primary',
            'text-light-on-primary',
            'border-light-primary'
          );

          chip.classList.add(
            'bg-light-surface-container-lowest',
            'text-light-on-surface',
            'border-light-outline-variant'
          );

        }

      });

    }


   // 4. APPLY DIRECTORY FILTERS
   
    function applyFilters() {

      var keyword = keywordInput
        ? (keywordInput.value || '').trim().toLowerCase()
        : '';

      var state = stateSelect ? stateSelect.value : '';
      var city = citySelect ? citySelect.value : '';
      var cause = causeSelect ? causeSelect.value : '';
      var status = statusSelect ? statusSelect.value : '';

      var visibleCount = 0;

      cards.forEach(function (card) {

        var cardState = card.getAttribute('data-state') || '';
        var cardCity = card.getAttribute('data-city') || '';

        var cardCauses = (
          card.getAttribute('data-causes') || ''
        ).split(',');

        var cardStatuses = (
          card.getAttribute('data-status') || ''
        ).split(',');

        var cardKeywords = (
          card.getAttribute('data-keywords') || ''
        ).toLowerCase();

        var matchKeyword =
          !keyword || cardKeywords.indexOf(keyword) !== -1;

        var matchState =
          !state || cardState === state;

        var matchCity =
          !city || cardCity === city;

        var matchCause =
          !cause || cardCauses.indexOf(cause) !== -1;

        var matchStatus =
          !status || cardStatuses.indexOf(status) !== -1;


        if (
          matchKeyword &&
          matchState &&
          matchCity &&
          matchCause &&
          matchStatus
        ) {

          card.removeAttribute('hidden');
          visibleCount++;

        } else {

          card.setAttribute('hidden', '');

        }

      });


      // Update results count

      if (resultsCount) {

        resultsCount.textContent =
          'Showing ' +
          visibleCount +
          ' of ' +
          cards.length +
          ' organisations';

      }


      // Hide loading and error states

      if (errorState) {
        errorState.setAttribute('hidden', '');
      }

      if (loadingSkeletons) {
        loadingSkeletons.setAttribute('hidden', '');
      }


      // Show results or empty state

      if (visibleCount === 0) {

        if (ngoGrid) {
          ngoGrid.setAttribute('hidden', '');
        }

        if (emptyState) {
          emptyState.removeAttribute('hidden');
        }

      } else {

        if (ngoGrid) {
          ngoGrid.removeAttribute('hidden');
        }

        if (emptyState) {
          emptyState.setAttribute('hidden', '');
        }

      }


      // Update active cause chip

      syncChips(cause);

    }
   // 5. CLEAR ALL FILTERS
 
    function resetAll() {

      if (heroInput) {
        heroInput.value = '';
      }

      if (keywordInput) {
        keywordInput.value = '';
      }

      if (stateSelect) {
        stateSelect.value = '';
      }

      if (citySelect) {
        citySelect.value = '';
      }

      if (causeSelect) {
        causeSelect.value = '';
      }

      if (statusSelect) {
        statusSelect.value = '';
      }

      applyFilters();

    }


    // 6. DIRECTORY SCROLL HELPER

    function scrollToDirectory() {

      var directory = document.getElementById(
        'explore-directory'
      );

      if (directory) {

        directory.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });

      }

    }


    // 7. HERO SEARCH FORM

    if (heroForm) {

      heroForm.addEventListener('submit', function (e) {

        e.preventDefault();

        if (heroInput && keywordInput) {
          keywordInput.value = heroInput.value;
        }

        applyFilters();
        scrollToDirectory();

      });

    }


    // 8. HERO SEARCH INPUT

    if (heroInput) {

      heroInput.addEventListener('input', function () {

        if (keywordInput) {
          keywordInput.value = heroInput.value;
        }

        applyFilters();

      });

    }

    // 9. DIRECTORY KEYWORD SEARCH

    if (keywordInput) {

      keywordInput.addEventListener('input', function () {

        if (heroInput) {
          heroInput.value = keywordInput.value;
        }

        applyFilters();

      });

    }


    // 10. DROPDOWN FILTERS

    [
      stateSelect,
      citySelect,
      causeSelect,
      statusSelect

    ].forEach(function (element) {

      if (element) {

        element.addEventListener('change', applyFilters);

      }

    });


    // 11. CAUSE CATEGORY CHIPS

    chips.forEach(function (chip) {

      chip.addEventListener('click', function () {

        if (!causeSelect) {
          return;
        }

        var selected = chip.getAttribute('data-cause');

        causeSelect.value =
          causeSelect.value === selected ? '' : selected;

        applyFilters();

      });

    });

   // 12. CITY QUICK FILTERS

    cityJumpBtns.forEach(function (btn) {

      btn.addEventListener('click', function () {

        if (!citySelect) {
          return;
        }

        citySelect.value =
          btn.getAttribute('data-city-jump') || '';

        if (stateSelect) {
          stateSelect.value = '';
        }

        applyFilters();
        scrollToDirectory();

      });

    });


    // 13. STATE QUICK FILTERS
  
    stateJumpBtns.forEach(function (btn) {

      btn.addEventListener('click', function () {

        if (!stateSelect) {
          return;
        }

        stateSelect.value =
          btn.getAttribute('data-state-jump') || '';

        if (citySelect) {
          citySelect.value = '';
        }

        applyFilters();
        scrollToDirectory();

      });

    });

    // 14. RETRY BUTTON

    if (retryBtn) {

      retryBtn.addEventListener('click', function () {

        if (errorState) {
          errorState.setAttribute('hidden', '');
        }

        if (ngoGrid) {
          ngoGrid.setAttribute('hidden', '');
        }

        if (emptyState) {
          emptyState.setAttribute('hidden', '');
        }

        if (loadingSkeletons) {
          loadingSkeletons.removeAttribute('hidden');
        }

        window.setTimeout(function () {

          applyFilters();

        }, 450);

      });

    }
   // 15. CLEAR FILTER BUTTONS

    if (clearBtn) {

      clearBtn.addEventListener('click', resetAll);

    }

    if (emptyClearBtn) {

      emptyClearBtn.addEventListener('click', resetAll);

    }

   // 16. INITIALIZE DIRECTORY
 
    applyFilters();

  }

// 17. DOM READY
    
  if (document.readyState === 'loading') {

    document.addEventListener(
      'DOMContentLoaded',
      initializeExplorePage
    );

  } else {

    initializeExplorePage();

  }

})();
