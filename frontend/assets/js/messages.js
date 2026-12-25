
(function () {
  'use strict';

  // =========================================================
  // DOM HELPERS
  // =========================================================

  function getElement(id) {
    return document.getElementById(id);
  }

  function setText(id, value) {
    var el = getElement(id);
    if (el) el.textContent = String(value);
  }

  function showElement(el) {
    if (el) el.removeAttribute('hidden');
  }

  function hideElement(el) {
    if (el) el.setAttribute('hidden', '');
  }

  function addListener(el, event, callback) {
    if (el) el.addEventListener(event, callback);
  }

  // =========================================================
  // RESPONSIVE SIDEBAR
  // =========================================================

  var sidebar = getElement('dashboard-sidebar');
  var backdrop = getElement('sidebar-backdrop');
  var openBtn = getElement('open-sidebar-btn');
  var closeBtn = getElement('close-sidebar-btn');
  var collapseBtn = getElement('collapse-sidebar-btn');

  function openSidebar() {
    if (!sidebar || !backdrop) return;

    sidebar.classList.remove('-translate-x-full');
    backdrop.removeAttribute('hidden');
  }

  function closeSidebar() {
    if (!sidebar || !backdrop) return;

    sidebar.classList.add('-translate-x-full');
    backdrop.setAttribute('hidden', '');
  }

  addListener(openBtn, 'click', openSidebar);
  addListener(closeBtn, 'click', closeSidebar);
  addListener(backdrop, 'click', closeSidebar);

  addListener(collapseBtn, 'click', function () {
    if (!sidebar) return;
    sidebar.classList.toggle('lg:hidden');
  });

  // =========================================================
  // ACCOUNT DROPDOWN
  // =========================================================

  var accountBtn = getElement('account-menu-btn');
  var accountDropdown = getElement('account-dropdown');

  function closeAccountDropdown() {
    if (!accountDropdown) return;

    hideElement(accountDropdown);

    if (accountBtn) {
      accountBtn.setAttribute('aria-expanded', 'false');
    }
  }

  addListener(accountBtn, 'click', function () {
    if (!accountDropdown) return;

    var isHidden = accountDropdown.hasAttribute('hidden');

    if (isHidden) {
      showElement(accountDropdown);
      accountBtn.setAttribute('aria-expanded', 'true');
    } else {
      closeAccountDropdown();
    }
  });

  document.addEventListener('click', function (event) {
    if (!accountBtn || !accountDropdown) return;

    if (
      !accountBtn.contains(event.target) &&
      !accountDropdown.contains(event.target)
    ) {
      closeAccountDropdown();
    }
  });

  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape') return;

    if (accountDropdown && !accountDropdown.hasAttribute('hidden')) {
      closeAccountDropdown();

      if (accountBtn) accountBtn.focus();
      return;
    }

    if (
      sidebar &&
      !sidebar.classList.contains('-translate-x-full') &&
      window.innerWidth < 1024
    ) {
      closeSidebar();

      if (openBtn) openBtn.focus();
    }
  });

  // =========================================================
  // TOAST NOTIFICATION
  // =========================================================

  var toast = getElement('proto-toast');
  var toastMsg = getElement('proto-toast-msg');
  var closeToastBtn = getElement('close-proto-toast');

  function showToast(message) {
    if (!toast || !toastMsg) return;

    toastMsg.textContent = message;
    showElement(toast);
  }

  addListener(closeToastBtn, 'click', function () {
    hideElement(toast);
  });

  // =========================================================
  // SAMPLE CONVERSATIONS DATA
  // =========================================================

  var conversations = [
    {
      id: 'conv-1',
      repName: 'Meera Nair',
      repInitials: 'MN',
      avatar: 'https://lh3.googleusercontent.com/aida/ALJJyrAG_bWq7xAtpEk-0Jm524yCElI-Y3c7Im8Mh47Mk63k6TlyL_G7XHY6NH8SMIas-gjUIUIlreRu_l5HHX3Zo3v3C2m15S7Qtpb-C6KUI5q7A0ZkzateEMrOzgbXg2455SHDdSnvQVBGV8UNgp7C39jZ0otcD0OvRooLo-GnI476VCG3BjSgOuq76Xi8j4bPIyXW_m44jtj2gSp2OXKHCfIzf4aYJbtqTzKHVKDs6Uoujsxe99PYwG_6SHKEhMqtlho',
      ngo: 'Vidya Setu Foundation',
      topic: 'Digital Literacy Workshop · 19 Dec Shift',
      availability: 'Available (Sample)',
      unread: 2,
      archived: false,
      lastTime: '10:30 AM',
      messages: [
        {
          sender: 'coordinator',
          text: 'Hello! Thank you for confirming your slot for the Digital Literacy Workshop on Saturday, 19 Dec.',
          time: 'Yesterday · 4:15 PM',
          status: 'Read'
        },
        {
          sender: 'volunteer',
          text: 'Happy to help! Should I bring any printed lab exercises for the students?',
          time: 'Yesterday · 5:02 PM',
          status: 'Read'
        },
        {
          sender: 'coordinator',
          text: 'No need to print anything—all worksheets are ready at the Malleswaram centre. Please arrive 15 minutes early at 9:45 AM.',
          time: 'Today · 10:28 AM',
          status: 'Unread'
        },
        {
          sender: 'coordinator',
          text: 'I have also shared the coordinator check-in desk details on your schedule.',
          time: 'Today · 10:30 AM',
          status: 'Unread'
        }
      ]
    },
    {
      id: 'conv-2',
      repName: 'Dr. Kavita Rao',
      repInitials: 'KR',
      avatar: '',
      ngo: 'Arogya Gramin Trust',
      topic: 'Community Health Awareness · Application Update',
      availability: 'Offline (Sample)',
      unread: 1,
      archived: false,
      lastTime: 'Yesterday',
      messages: [
        {
          sender: 'volunteer',
          text: 'Hello Dr. Rao, I submitted my application for the Davangere preventive hygiene workshop.',
          time: '14 Dec · 11:10 AM',
          status: 'Read'
        },
        {
          sender: 'coordinator',
          text: 'Thank you for applying! Your application is currently shortlisted, and we will confirm the final volunteer batch by tomorrow afternoon.',
          time: 'Yesterday · 3:45 PM',
          status: 'Unread'
        }
      ]
    },
    {
      id: 'conv-3',
      repName: 'Ananya Deshmukh',
      repInitials: 'AD',
      avatar: 'https://lh3.googleusercontent.com/aida/ALJJyrAylTL1ycYBroA6w6rF8jsnLN1YHzRreL-DT4eBpcECgy_dHLpq0a41JS9iIk8Bk8xZGRJASUvWbGrP-HFH5x5fxtxGNc0KCEGlwhciPS6s6R-pFJxut7jOQf0p5o6ZzQdRgKmZJPhdw92k5K89MLuy7c-7NZDAGiDFuYhxnH19735Xq8KEiygUkHEdivCllmptCJnibz1KVyoswUN6u3sNiON1xAf6GEGHycm8nzzWBgYp6neeIWG-cJxlHgc',
      ngo: 'Harit Kranti Collective',
      topic: 'Watershed Survey · Schedule Change',
      availability: 'Available (Sample)',
      unread: 0,
      archived: false,
      lastTime: '12 Dec',
      messages: [
        {
          sender: 'coordinator',
          text: 'Quick update: Due to the regional weather advisory, the online Watershed Survey briefing on 10 Dec was cancelled.',
          time: '10 Dec · 1:20 PM',
          status: 'Read'
        },
        {
          sender: 'volunteer',
          text: 'Understood, thank you for the heads-up. Looking forward to the Environmental Awareness Drive on 27 Dec.',
          time: '12 Dec · 9:15 AM',
          status: 'Read'
        }
      ]
    },
    {
      id: 'conv-4',
      repName: 'Rohan Kulkarni',
      repInitials: 'RK',
      avatar: 'https://lh3.googleusercontent.com/aida/ALJJyrA4zYCfhSm6dbVYQNuXpz78qpBaowsdjUHkNPfB_7DfgkXbRC38Y8TG9-YEIqXUvr9uXNzSq4ejvf6b8KBdDkmLILJv9d7lRGOSMknsABrzVfaepY1iUB8Qgsk1eN-umVBvie5o1ygIDfm7rGkAbtcrO6sSLyUd9N0QqkD6nXySBsD61cf1nrrSyPM8n_6rRyJAYTeChx9SBuXzo6JVsadyffKCRfZDVU4zWZUcnYyPM5OR9FtVqLBt9jPXrQ',
      ngo: 'Seva Sadan Community Trust',
      topic: 'Community Food Distribution · Hours Verification',
      availability: 'Available (Sample)',
      unread: 0,
      archived: false,
      lastTime: '08 Dec',
      messages: [
        {
          sender: 'volunteer',
          text: 'Hi Rohan, could you confirm whether the 5.0 hours from the 15 Nov food distribution drive are verified?',
          time: '07 Dec · 2:00 PM',
          status: 'Read'
        },
        {
          sender: 'coordinator',
          text: 'Yes! I have verified all 5.0 hours in your volunteer log. You should see them under Verified Hours now.',
          time: '08 Dec · 11:05 AM',
          status: 'Read'
        }
      ]
    },
    {
      id: 'conv-5',
      repName: 'Priya Sharma',
      repInitials: 'PS',
      avatar: '',
      ngo: 'Gramin Kaushal Kendra',
      topic: 'Annual Fair Setup · Certificate Query',
      availability: 'Offline (Sample)',
      unread: 0,
      archived: true,
      lastTime: '18 Nov',
      messages: [
        {
          sender: 'volunteer',
          text: 'Hello Priya, thank you for verifying my 4.0 hours from the September fair. Will a summary certificate be available?',
          time: '17 Nov · 4:30 PM',
          status: 'Read'
        },
        {
          sender: 'coordinator',
          text: 'Yes, once you complete 8 hours across community welfare drives, the combined certificate unlocks automatically.',
          time: '18 Nov · 10:15 AM',
          status: 'Read'
        }
      ]
    }
  ];

  // =========================================================
  // STATE
  // =========================================================

  var activeFilter = 'all';
  var activeConvoId = 'conv-1';

  var listPanel = getElement('convo-list-panel');
  var threadPanel = getElement('convo-thread-panel');

  // =========================================================
  // SUMMARY STATISTICS
  // =========================================================

  function updateSummaryStats() {
    var total = conversations.length;

    var unreadTotal = conversations.reduce(function (sum, convo) {
      return sum + convo.unread;
    }, 0);

    var activeNgos = conversations.filter(function (convo) {
      return !convo.archived;
    }).length;

    setText('stat-total-convos', total);
    setText('stat-unread-msgs', unreadTotal);
    setText('stat-active-ngos', activeNgos);
  }

  // =========================================================
  // FILTER CONVERSATIONS
  // =========================================================

  function getFilteredConversations() {
    var searchInput = getElement('convo-search');
    var query = searchInput ? searchInput.value.trim().toLowerCase() : '';

    return conversations.filter(function (convo) {
      var matchQuery =
        !query ||
        convo.repName.toLowerCase().includes(query) ||
        convo.ngo.toLowerCase().includes(query) ||
        convo.topic.toLowerCase().includes(query);

      var matchFilter = true;

      if (activeFilter === 'unread') {
        matchFilter = convo.unread > 0 && !convo.archived;
      } else if (activeFilter === 'archived') {
        matchFilter = convo.archived;
      } else {
        matchFilter = !convo.archived;
      }

      return matchQuery && matchFilter;
    });
  }

  // =========================================================
  // CONVERSATION LIST RENDERING
  // =========================================================

  function renderConversationList() {
    updateSummaryStats();

    var listEl = getElement('convo-list');
    var emptyEl = getElement('convo-empty');

    if (!listEl || !emptyEl) return;

    var filtered = getFilteredConversations();

    listEl.innerHTML = '';

    if (filtered.length === 0) {
      activeConvoId = null;

      hideElement(listEl);
      showElement(emptyEl);

      renderActiveThread();
      return;
    }

    var stillVisible = filtered.some(function (convo) {
      return convo.id === activeConvoId;
    });

    if (!stillVisible) {
      activeConvoId = filtered[0].id;
    }

    hideElement(emptyEl);
    showElement(listEl);

    filtered.forEach(function (convo) {
      var isActive = convo.id === activeConvoId;
      var lastMessage = convo.messages[convo.messages.length - 1];

      var button = document.createElement('button');

      button.type = 'button';
      button.setAttribute('aria-pressed', isActive ? 'true' : 'false');

      button.className =
        'w-full text-left p-gutter-md flex items-start gap-3 transition-colors ' +
        (isActive
          ? 'bg-light-primary-container/60 border-l-4 border-light-primary'
          : 'hover:bg-light-surface-container-low');

      // Avatar
      var avatarBox = document.createElement('div');

      avatarBox.className =
        'w-10 h-10 rounded-full bg-light-primary text-light-on-primary font-label text-label-md flex items-center justify-center overflow-hidden shrink-0';

      if (convo.avatar) {
        var image = document.createElement('img');

        image.src = convo.avatar;
        image.alt = convo.repName;
        image.className = 'w-full h-full object-cover';
        image.loading = 'lazy';

        image.onerror = function () {
          avatarBox.textContent = convo.repInitials;
        };

        avatarBox.appendChild(image);
      } else {
        avatarBox.textContent = convo.repInitials;
      }

      // Conversation body
      var body = document.createElement('div');
      body.className = 'flex-1 min-w-0';

      var topRow = document.createElement('div');
      topRow.className = 'flex items-center justify-between gap-2';

      var nameEl = document.createElement('span');
      nameEl.className = 'font-label text-label-md text-light-on-surface truncate';
      nameEl.textContent = convo.repName;

      var timeEl = document.createElement('span');
      timeEl.className = 'font-label text-label-sm text-light-on-surface-variant shrink-0';
      timeEl.textContent = convo.lastTime;

      topRow.appendChild(nameEl);
      topRow.appendChild(timeEl);

      var ngoEl = document.createElement('p');
      ngoEl.className = 'font-label text-label-sm text-light-primary truncate';
      ngoEl.textContent = convo.ngo;

      var previewRow = document.createElement('div');
      previewRow.className = 'flex items-center justify-between gap-2 mt-0.5';

      var previewEl = document.createElement('p');
      previewEl.className = 'font-body text-body-sm text-light-on-surface-variant truncate';
      previewEl.textContent = lastMessage ? lastMessage.text : '';

      previewRow.appendChild(previewEl);

      if (convo.unread > 0) {
        var badge = document.createElement('span');

        badge.className =
          'px-2 py-0.5 rounded-full bg-accent text-on-accent font-mono text-label-sm shrink-0';

        badge.textContent = String(convo.unread);

        previewRow.appendChild(badge);
      }

      body.appendChild(topRow);
      body.appendChild(ngoEl);
      body.appendChild(previewRow);

      button.appendChild(avatarBox);
      button.appendChild(body);

      button.addEventListener('click', function () {
        activeConvoId = convo.id;

        renderConversationList();
        renderActiveThread();

        // Switch to the thread on mobile screens.
        if (window.innerWidth < 768) {
          if (listPanel) listPanel.classList.add('hidden');

          if (threadPanel) {
            threadPanel.classList.remove('hidden');
            threadPanel.classList.add('flex');
          }
        }
      });

      listEl.appendChild(button);
    });

    renderActiveThread();
  }

  // =========================================================
  // ACTIVE THREAD RENDERING
  // =========================================================

  function renderActiveThread() {
    var activeContent = getElement('thread-active-content');
    var emptyThread = getElement('thread-empty');

    if (!activeContent || !emptyThread) return;

    var convo = activeConvoId
      ? conversations.find(function (item) {
          return item.id === activeConvoId;
        })
      : null;

    if (!convo) {
      hideElement(activeContent);
      showElement(emptyThread);
      return;
    }

    hideElement(emptyThread);
    showElement(activeContent);

    // Avatar
    var avatarWrap = getElement('thread-avatar-wrap');

    if (avatarWrap) {
      avatarWrap.innerHTML = '';

      if (convo.avatar) {
        var image = document.createElement('img');

        image.src = convo.avatar;
        image.alt = convo.repName;
        image.className = 'w-full h-full object-cover';

        image.onerror = function () {
          avatarWrap.textContent = convo.repInitials;
        };

        avatarWrap.appendChild(image);
      } else {
        avatarWrap.textContent = convo.repInitials;
      }
    }

    setText('thread-rep-name', convo.repName);
    setText('thread-availability', convo.availability);
    setText('thread-ngo-topic', convo.ngo + ' · ' + convo.topic);

    // Mark as read button
    var markBtn = getElement('mark-read-btn');

    if (markBtn) {
      markBtn.toggleAttribute('hidden', convo.unread === 0);
    }

    // Archive button
    var archiveBtn = getElement('archive-convo-btn');

    if (archiveBtn) {
      archiveBtn.textContent = convo.archived ? 'Unarchive' : 'Archive';
    }

    // Messages
    var messageContainer = getElement('thread-messages');

    if (!messageContainer) return;

    messageContainer.innerHTML = '';

    convo.messages.forEach(function (message) {
      var isVolunteer = message.sender === 'volunteer';

      var wrapper = document.createElement('div');

      wrapper.className =
        'flex flex-col max-w-[85%] sm:max-w-[75%] ' +
        (isVolunteer
          ? 'self-end items-end'
          : 'self-start items-start');

      var bubble = document.createElement('div');

      bubble.className =
        'px-4 py-2.5 rounded-xl font-body text-body-sm ' +
        (isVolunteer
          ? 'bg-light-primary text-light-on-primary'
          : 'bg-light-surface-container-low text-light-on-surface border border-light-outline-variant');

      bubble.textContent = message.text;

      var meta = document.createElement('span');

      meta.className =
        'font-label text-label-sm text-light-on-surface-variant mt-1';

      meta.textContent =
        message.time +
        (isVolunteer && message.status
          ? ' · ' + message.status
          : '');

      wrapper.appendChild(bubble);
      wrapper.appendChild(meta);

      messageContainer.appendChild(wrapper);
    });

    messageContainer.scrollTop = messageContainer.scrollHeight;
  }

  // =========================================================
  // MOBILE BACK BUTTON
  // =========================================================

  addListener(getElement('mobile-back-btn'), 'click', function () {
    if (threadPanel) {
      threadPanel.classList.add('hidden');
      threadPanel.classList.remove('flex');
    }

    if (listPanel) {
      listPanel.classList.remove('hidden');
    }
  });

  // =========================================================
  // MARK CONVERSATION AS READ
  // =========================================================

  addListener(getElement('mark-read-btn'), 'click', function () {
    var convo = conversations.find(function (item) {
      return item.id === activeConvoId;
    });

    if (!convo) return;

    convo.unread = 0;

    convo.messages.forEach(function (message) {
      if (message.status === 'Unread') {
        message.status = 'Read';
      }
    });

    renderConversationList();

    showToast(
      'Marked conversation with ' + convo.repName + ' as read.'
    );
  });

  // =========================================================
  // ARCHIVE / UNARCHIVE CONVERSATION
  // =========================================================

  addListener(getElement('archive-convo-btn'), 'click', function () {
    var convo = conversations.find(function (item) {
      return item.id === activeConvoId;
    });

    if (!convo) return;

    convo.archived = !convo.archived;

    var message = convo.archived
      ? 'Archived conversation with ' + convo.ngo + ' (prototype preview).'
      : 'Restored conversation with ' + convo.ngo + ' (prototype preview).';

    renderConversationList();

    showToast(message);
  });

  // =========================================================
  // FILE ATTACHMENT DEMO
  // =========================================================

  addListener(getElement('attach-file-btn'), 'click', function () {
    showToast(
      'Prototype notice: File attachment upload will be handled securely by the Flask backend.'
    );
  });

  // =========================================================
  // SEND MESSAGE
  // =========================================================

  var messageForm = getElement('message-form');

  addListener(messageForm, 'submit', function (event) {
    event.preventDefault();

    var input = getElement('message-input');

    if (!input) return;

    var messageText = input.value.trim();

    if (!messageText) {
      input.focus();
      return;
    }

    var convo = conversations.find(function (item) {
      return item.id === activeConvoId;
    });

    if (!convo) {
      showToast('Select a conversation before sending a message.');
      return;
    }

    convo.messages.push({
      sender: 'volunteer',
      text: messageText,
      time: 'Just now',
      status: 'Sent (Demo)'
    });

    convo.lastTime = 'Just now';

    input.value = '';

    renderConversationList();

    showToast(
      'Sample message added to conversation with ' +
      convo.repName +
      ' (local prototype only).'
    );

    input.focus();
  });

  // =========================================================
  // SEARCH
  // =========================================================

  addListener(getElement('convo-search'), 'input', function () {
    renderConversationList();
  });

  // =========================================================
  // RESET FILTERS
  // =========================================================

  function resetConversationFilters() {
    var searchInput = getElement('convo-search');

    if (searchInput) {
      searchInput.value = '';
    }

    activeFilter = 'all';

    document.querySelectorAll('.convo-filter-btn').forEach(function (button) {
      var isAll = button.getAttribute('data-convo-filter') === 'all';

      button.className =
        'convo-filter-btn px-3 py-1 rounded-full font-label text-label-sm ' +
        (isAll
          ? 'bg-light-primary text-light-on-primary'
          : 'bg-light-surface-container-low text-light-on-surface-variant hover:text-light-primary');

      button.setAttribute('aria-pressed', isAll ? 'true' : 'false');
    });

    if (window.innerWidth < 768) {
      if (threadPanel) {
        threadPanel.classList.add('hidden');
        threadPanel.classList.remove('flex');
      }

      if (listPanel) {
        listPanel.classList.remove('hidden');
      }
    }

    renderConversationList();
  }

  addListener(
    getElement('reset-convo-search'),
    'click',
    resetConversationFilters
  );

  addListener(
    getElement('thread-empty-reset'),
    'click',
    resetConversationFilters
  );

  // =========================================================
  // FILTER BUTTONS
  // =========================================================

  document.querySelectorAll('.convo-filter-btn').forEach(function (button) {
    button.addEventListener('click', function () {
      activeFilter = button.getAttribute('data-convo-filter') || 'all';

      document.querySelectorAll('.convo-filter-btn').forEach(function (item) {
        item.className =
          'convo-filter-btn px-3 py-1 rounded-full font-label text-label-sm bg-light-surface-container-low text-light-on-surface-variant hover:text-light-primary';

        item.setAttribute('aria-pressed', 'false');
      });

      button.className =
        'convo-filter-btn px-3 py-1 rounded-full font-label text-label-sm bg-light-primary text-light-on-primary';

      button.setAttribute('aria-pressed', 'true');

      renderConversationList();

      // On mobile, return to the conversation list when changing filters.
      if (window.innerWidth < 768) {
        if (threadPanel) {
          threadPanel.classList.add('hidden');
          threadPanel.classList.remove('flex');
        }

        if (listPanel) {
          listPanel.classList.remove('hidden');
        }
      }
    });
  });

  // =========================================================
  // VOLUNTEER IDENTITY
  // =========================================================

  function computeInitials(fullName) {
    var parts = String(fullName || '')
      .trim()
      .split(/\s+/)
      .filter(Boolean);

    if (parts.length === 0) return 'VA';

    if (parts.length === 1) {
      return parts[0].slice(0, 2).toUpperCase();
    }

    return (
      parts[0][0] +
      parts[parts.length - 1][0]
    ).toUpperCase();
  }

  function applyVolunteerIdentity(fullName) {
    var cleanName = String(fullName || '').trim() || 'Volunteer Account';
    var initials = computeInitials(cleanName);

    document
      .querySelectorAll('[data-flask-field="user.full_name"]')
      .forEach(function (element) {
        element.textContent = cleanName;
      });

    document
      .querySelectorAll('[data-flask-field="user.initials"]')
      .forEach(function (element) {
        element.textContent = initials;
      });
  }

  function initDynamicVolunteer() {
    var nameElement = document.querySelector(
      '[data-flask-field="user.full_name"]'
    );

    var serverName = nameElement
      ? nameElement.textContent.trim()
      : '';

    applyVolunteerIdentity(serverName || 'Volunteer Account');
  }

  // =========================================================
  // INITIALIZE PAGE
  // =========================================================

  function initMessagesPage() {
    initDynamicVolunteer();
    updateSummaryStats();
    renderConversationList();

    // Default mobile view: show conversation list first.
    if (window.innerWidth < 768) {
      if (listPanel) {
        listPanel.classList.remove('hidden');
      }

      if (threadPanel) {
        threadPanel.classList.add('hidden');
        threadPanel.classList.remove('flex');
      }
    }
  }

  initMessagesPage();

})();
