(function () {
  'use strict';

  function initializeProjectsPage() {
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

    // Filter and sort elements
    var searchInput = document.getElementById('project-search');
    var catSelect = document.getElementById('filter-category');
    var statusSelect = document.getElementById('filter-status');
    var fundingSelect = document.getElementById('filter-funding');
    var sortSelect = document.getElementById('sort-projects');

    var clearBtn = document.getElementById('clear-filters-btn');
    var emptyClearBtn = document.getElementById('empty-clear-btn');

    var countEl = document.getElementById('projects-count');
    var grid = document.getElementById('projects-grid');
    var emptyEl = document.getElementById('projects-empty');

    var cards = Array.prototype.slice.call(
      document.querySelectorAll('.project-card')
    );

    var statusPills = Array.prototype.slice.call(
      document.querySelectorAll('.status-pill')
    );

    // Safely read a select or input value
    function getValue(element) {
      return element ? element.value || '' : '';
    }

    // Safely show or hide an element
    function setHidden(element, hidden) {
      if (!element) return;

      if (hidden) {
        element.setAttribute('hidden', '');
      } else {
        element.removeAttribute('hidden');
      }
    }

    // Update status pill appearance and accessibility state
    function syncStatusPills(activeStatus) {
      statusPills.forEach(function (pill) {
        var pillStatus = pill.getAttribute('data-status-pill');
        var isActive = activeStatus !== '' && pillStatus === activeStatus;

        pill.setAttribute('aria-pressed', isActive ? 'true' : 'false');

        if (isActive) {
          pill.classList.add(
            'border-light-primary',
            'bg-light-surface-container'
          );

          pill.classList.remove(
            'border-light-outline-variant',
            'bg-light-surface-container-lowest'
          );
        } else {
          pill.classList.remove(
            'border-light-primary',
            'bg-light-surface-container'
          );

          pill.classList.add(
            'border-light-outline-variant',
            'bg-light-surface-container-lowest'
          );
        }
      });
    }

    // Get a safe numeric value from a card attribute
    function getNumber(card, attribute) {
      var value = Number(card.getAttribute(attribute));
      return Number.isFinite(value) ? value : 0;
    }

    // Sort projects
    function sortProjects(sortBy) {
      var sortedCards = cards.slice();

      sortedCards.sort(function (a, b) {
        if (sortBy === 'most-funded') {
          return (
            getNumber(b, 'data-raised') -
            getNumber(a, 'data-raised')
          );
        }

        if (sortBy === 'closing-soon') {
          var aCompleted =
            a.getAttribute('data-status') === 'Completed';

          var bCompleted =
            b.getAttribute('data-status') === 'Completed';

          // Place completed projects after other projects
          if (aCompleted !== bCompleted) {
            return aCompleted ? 1 : -1;
          }

          var aTime =
            Date.parse(a.getAttribute('data-closing-date') || '') ||
            Number.MAX_SAFE_INTEGER;

          var bTime =
            Date.parse(b.getAttribute('data-closing-date') || '') ||
            Number.MAX_SAFE_INTEGER;

          return aTime - bTime;
        }

        // Default: newest projects first
        return (
          getNumber(b, 'data-date') -
          getNumber(a, 'data-date')
        );
      });

      return sortedCards;
    }

    // Apply filters and update the project list
    function updateProjects() {
      var keyword = getValue(searchInput).trim().toLowerCase();
      var category = getValue(catSelect);
      var status = getValue(statusSelect);
      var funding = getValue(fundingSelect);
      var sortBy = getValue(sortSelect) || 'newest';

      syncStatusPills(status);

      var sortedCards = sortProjects(sortBy);
      var visible = 0;

      sortedCards.forEach(function (card) {
        // Keep the original cards in their sorted order
        if (grid) {
          grid.appendChild(card);
        }

        var keywords =
          (card.getAttribute('data-keywords') || '').toLowerCase();

        var cardText = (card.textContent || '').toLowerCase();

        var matchKeyword =
          !keyword ||
          keywords.indexOf(keyword) !== -1 ||
          cardText.indexOf(keyword) !== -1;

        var matchCategory =
          !category ||
          card.getAttribute('data-category') === category;

        var matchStatus =
          !status ||
          card.getAttribute('data-status') === status;

        var matchFunding =
          !funding ||
          card.getAttribute('data-funding') === funding;

        var matches =
          matchKeyword &&
          matchCategory &&
          matchStatus &&
          matchFunding;

        setHidden(card, !matches);

        if (matches) {
          visible++;
        }
      });

      // Update results count
      if (countEl) {
        countEl.textContent =
          'Showing ' + visible +
          ' of ' + cards.length +
          ' illustrative projects';
      }

      // Update grid and empty state
      if (visible === 0) {
        setHidden(grid, true);
        setHidden(emptyEl, false);
      } else {
        setHidden(grid, false);
        setHidden(emptyEl, true);
      }
    }

    // Reset all filters
    function resetFilters() {
      if (searchInput) searchInput.value = '';
      if (catSelect) catSelect.value = '';
      if (statusSelect) statusSelect.value = '';
      if (fundingSelect) fundingSelect.value = '';
      if (sortSelect) sortSelect.value = 'newest';

      updateProjects();
    }

    // Status pill click events
    statusPills.forEach(function (pill) {
      pill.addEventListener('click', function () {
        if (!statusSelect) return;

        var targetStatus = pill.getAttribute('data-status-pill');

        if (statusSelect.value === targetStatus) {
          statusSelect.value = '';
        } else {
          statusSelect.value = targetStatus;
        }

        updateProjects();
      });
    });

    // Search input
    if (searchInput) {
      searchInput.addEventListener('input', updateProjects);
    }

    // Filter and sorting dropdowns
    [catSelect, statusSelect, fundingSelect, sortSelect].forEach(
      function (element) {
        if (element) {
          element.addEventListener('change', updateProjects);
        }
      }
    );

    // Clear filter buttons
    if (clearBtn) {
      clearBtn.addEventListener('click', resetFilters);
    }

    if (emptyClearBtn) {
      emptyClearBtn.addEventListener('click', resetFilters);
    }

    // Initialize the page
    updateProjects();
  }

  // Run after the HTML document is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeProjectsPage);
  } else {
    initializeProjectsPage();
  }
})();