(function () {
  'use strict';

  var OUR_NGO = 'Vidya Setu Foundation';

  function todayISO() {
    var d = new Date();
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function todayPlusDays(days) {
    var d = new Date();
    d.setDate(d.getDate() + days);
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function formatTimestamp(d) {
    var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return String(d.getDate()).padStart(2, '0') + ' ' + months[d.getMonth()] + ' ' + d.getFullYear() + ', ' +
      String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function appendDetailRow(parent, label, value) {
    var p = document.createElement('p');
    var strong = document.createElement('strong');
    strong.textContent = label + ' ';
    p.appendChild(strong);
    p.appendChild(document.createTextNode(String(value)));
    parent.appendChild(p);
  }

  var CITY_DISTANCE_KM = {
    'Pune': 0,
    'Satara': 112,
    'Mumbai': 148,
    'Nashik': 210,
    'Nagpur': 705
  };

  function getDistanceKm(city) {
    return Object.prototype.hasOwnProperty.call(CITY_DISTANCE_KM, city) ? CITY_DISTANCE_KM[city] : 150;
  }

  // Sidebar & Header Controls
  var sidebar = document.getElementById('admin-sidebar');
  var backdrop = document.getElementById('sidebar-backdrop');
  var openBtn = document.getElementById('open-sidebar-btn');
  var closeBtn = document.getElementById('close-sidebar-btn');
  var collapseBtn = document.getElementById('collapse-sidebar-btn');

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

  if (openBtn) openBtn.addEventListener('click', openSidebar);
  if (closeBtn) closeBtn.addEventListener('click', closeSidebar);
  if (backdrop) backdrop.addEventListener('click', closeSidebar);

  if (collapseBtn && sidebar) {
    collapseBtn.addEventListener('click', function () {
      sidebar.classList.toggle('lg:hidden');
    });
  }

  var notifBtn = document.getElementById('notif-menu-btn');
  var notifDrop = document.getElementById('notif-dropdown');
  var accountBtn = document.getElementById('account-menu-btn');
  var accountDrop = document.getElementById('account-dropdown');

  if (notifBtn && notifDrop && accountBtn && accountDrop) {
    notifBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      var show = notifDrop.hasAttribute('hidden');
      notifDrop.toggleAttribute('hidden', !show);
      notifBtn.setAttribute('aria-expanded', show ? 'true' : 'false');
      accountDrop.setAttribute('hidden', '');
      accountBtn.setAttribute('aria-expanded', 'false');
    });

    accountBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      var show = accountDrop.hasAttribute('hidden');
      accountDrop.toggleAttribute('hidden', !show);
      accountBtn.setAttribute('aria-expanded', show ? 'true' : 'false');
      notifDrop.setAttribute('hidden', '');
      notifBtn.setAttribute('aria-expanded', 'false');
    });

    document.addEventListener('click', function (e) {
      if (!notifDrop.contains(e.target) && !notifBtn.contains(e.target)) {
        notifDrop.setAttribute('hidden', '');
        notifBtn.setAttribute('aria-expanded', 'false');
      }

      if (!accountDrop.contains(e.target) && !accountBtn.contains(e.target)) {
        accountDrop.setAttribute('hidden', '');
        accountBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Status Banner
  var banner = document.getElementById('status-banner');
  var bannerIcon = document.getElementById('status-banner-icon');
  var bannerMsg = document.getElementById('status-banner-msg');
  var bannerTimer = null;

  function showBanner(msg, isError) {
    if (!banner || !bannerIcon || !bannerMsg) return;

    bannerMsg.textContent = msg;
    banner.className = 'mx-gutter-lg md:mx-10 mt-4 p-3.5 rounded-xl border flex items-center justify-between gap-3 ' + (
      isError
        ? 'bg-light-error-container text-light-on-error-container border-light-error'
        : 'bg-light-secondary-container text-light-on-secondary-container border-light-outline-variant'
    );

    bannerIcon.textContent = isError ? 'error' : 'check_circle';
    bannerIcon.className = 'material-symbols-outlined text-title-md shrink-0 ' + (
      isError ? 'text-light-error' : 'text-light-primary'
    );

    banner.removeAttribute('hidden');

    if (bannerTimer) clearTimeout(bannerTimer);

    bannerTimer = setTimeout(function () {
      banner.setAttribute('hidden', '');
    }, 5500);
  }

  var closeBannerBtn = document.getElementById('close-status-banner');

  if (closeBannerBtn && banner) {
    closeBannerBtn.addEventListener('click', function () {
      banner.setAttribute('hidden', '');
    });
  }

  // Sample Cross-NGO Exchange Data (Fictional)
  var offers = [
    {
      id: 'OFR-101',
      name: 'Primary Science & Numeracy Kits',
      category: 'Educational Materials',
      totalQty: 85,
      reservedQty: 0,
      unit: 'Kits',
      ngo: OUR_NGO,
      ngoSummary: 'Education & rural school outreach NGO based in Pune (Sample NGO).',
      verifiedLabel: 'Verified Sample NGO',
      location: 'Pune, Maharashtra',
      city: 'Pune',
      availDate: todayISO(),
      expiryDate: 'N/A',
      condition: 'New',
      image: 'https://lh3.googleusercontent.com/aida/ALJJyrBTl5-6Q44Rnpjv7nOLLVKuF5BVgtKmbTPCwIorVp5JbA9PScOkPuyW1Z3D_9HaN_0tX9cG1r_Ca2BcO_8JadXSAYFacu1X6geE_D7m18gMwUT69DBLSMdafC7cO_v2bVS-Dca9Q9mLmwGud3CiQgr24Hx56oLD8JO9iKrcE9EgWSAhE7MR3Qfk1SAiELaxTZj07kqVzhrZ8QqzrL9-h0M8tXnPj0nKKzynnWt75mirBvNSkwgU-szIt8zeeKOcWc6Fvw',
      isLocalPreview: false,
      desc: 'Surplus bilingual STEM workbooks and lab kits ready for rural partner schools.',
      arrangements: 'Pickup from Pune Central Hub or shared van within 60km.',
      terms: 'Handover receipt signed by school coordinator.',
      contact: 'Rohan Mehta (Operations Lead)'
    },
    {
      id: 'OFR-102',
      name: 'Sterile Maternal & First-Aid Packs',
      category: 'Medical Supplies',
      totalQty: 55,
      reservedQty: 15,
      unit: 'Packs',
      ngo: 'Arogya Seva Trust',
      ngoSummary: 'Community healthcare & mobile clinic network operating across Western Maharashtra (Sample NGO).',
      verifiedLabel: 'Verified Sample NGO',
      location: 'Mumbai, Maharashtra',
      city: 'Mumbai',
      availDate: todayISO(),
      expiryDate: todayPlusDays(240),
      condition: 'New',
      image: 'https://lh3.googleusercontent.com/aida/ALJJyrAEtvTjP9jVcOqJ7qbRJEYQ-9GLbpHttSjZBhPBOh8F5a_u2srptO1v1bTR71rZYpnEIioG6C1kE_6_E32pBOBpVPpRbGwlGXnIP7gVi2niCg62N3BkCfWJdeST61xWVlXyF_2baDy9a9bjcJT5zJKzXIdD-8wE9kyUhk9gxZGFqMlFxyCBxMLVDCaAe1bPMN_cAyYnUvl7P8XQ2mDjhpJaWOLQ9wEby7DNa34LdjSbOWcHRZ1Oih2L0FsodVL8Vw',
      isLocalPreview: false,
      desc: 'Sealed maternal wellness and primary first-aid kits with 8+ months shelf life.',
      arrangements: 'Courier dispatch or pickup from Dadar clinic depot.',
      terms: 'For registered health camps and clinic outreach only.',
      contact: 'Dr. Sneha Kulkarni'
    },
    {
      id: 'OFR-103',
      name: 'Fortified Dry Grain & Pulse Rations',
      category: 'Food & Nutrition',
      totalQty: 180,
      reservedQty: 40,
      unit: 'Sacks',
      ngo: 'Annapurna Relief Collective',
      ngoSummary: 'Food security and disaster nutrition partner serving Nashik and Palghar blocks (Sample NGO).',
      verifiedLabel: 'Verified Sample NGO',
      location: 'Nashik, Maharashtra',
      city: 'Nashik',
      availDate: todayISO(),
      expiryDate: todayPlusDays(120),
      condition: 'Good',
      image: 'https://lh3.googleusercontent.com/aida/ALJJyrCxEMo0Cc3Z8RTfIiAhSggy0XX4KhRGHIf9ZeJILCkkYtYBpXQfrhowg4r4JLHCL2wve1T_0CGISBeROrfLZFXi5WH2SI4RY_4KXC03AcdmPTGBl-F1Vx-BCyVr1yCCx4TolXk7ClhZWtp73qlyAL87NMweLgBH196BgJXmsQOaDgIS8ooLpkU6AhwHqLxP_L5HO8wTGH5VeAlHq0OUO9olzWdhj4a1De2f5sFzhxCsZkEhDRCzsxHJgLoWDOkvG9s',
      isLocalPreview: false,
      desc: '10kg sealed grain and dal ration sacks available for winter nutrition drives.',
      arrangements: 'Loading dock pickup in Nashik; palletised for tempo transport.',
      terms: 'Must be collected within 10 days of approval.',
      contact: 'Vikram Joshi'
    },
    {
      id: 'OFR-104',
      name: 'Refurbished Classroom Tablets',
      category: 'Electronics & Equipment',
      totalQty: 18,
      reservedQty: 0,
      unit: 'Devices',
      ngo: 'Akshara Digital Mission',
      ngoSummary: 'Digital literacy and community learning lab collective (Sample NGO).',
      verifiedLabel: 'Verified Sample NGO',
      location: 'Pune, Maharashtra',
      city: 'Pune',
      availDate: todayISO(),
      expiryDate: 'N/A',
      condition: 'Good',
      image: 'https://lh3.googleusercontent.com/aida/ALJJyrC0GYcJhJQUJ52HJJANIrPJ31ko_xbu6-ZjAgW_aNESxJWAKQcXeXRokWAGOyYnPCbfmivgqr5wRfunfwHjk4a7yPVapkI5xs8FlypwM4fhmN-RfW5Nce89Iv7mJRl9YaloYGwX_fIQdxdAT7I_D5tbhpUIu3fkUyDKs37GcWKq5JtGtmTWzeo5Kru2BQ033TDGCRl_8IC41wAnXDzGcOOGpCvAFHX4VJISKItiyzGRK6CbLQtul9m-S3J2ZUCIPGHvdLN9',
      isLocalPreview: false,
      desc: 'Tested 10-inch Android tablets preloaded with offline curriculum and chargers.',
      arrangements: 'Handover at Shivajinagar hub with asset serial list.',
      terms: 'Priority for learning centres serving 30+ students.',
      contact: 'Meera Deshpande'
    },
    {
      id: 'OFR-105',
      name: 'Insulated Winter Blankets & Sweaters',
      category: 'Clothing',
      totalQty: 120,
      reservedQty: 0,
      unit: 'Bundles',
      ngo: 'Karuna Shelter Alliance',
      ngoSummary: 'Urban night-shelter and winter relief coalition (Sample NGO).',
      verifiedLabel: 'Verified Sample NGO',
      location: 'Nagpur, Maharashtra',
      city: 'Nagpur',
      availDate: todayISO(),
      expiryDate: 'N/A',
      condition: 'New',
      image: 'https://lh3.googleusercontent.com/aida/ALJJyrBMhLvA0w4Cig-L9xd0XqzXUuMOtvMSYwtnX30-TEyMU8N-rNQgHC_MnSDGVzCAHl7zLvgv4gnZu62JK_xhAnSxnh4bklXZru073J6gk8e_38BZDEPNr1WvjBZP6SRlslw_6aQwpSJITtuAfGjJDZWvkLhJAzaI25H5GHl3N3OBwOmJmhjnA3oPjCpOxt-Qy3DU5D8TWQjDDIqpgg-tP2LkLHPpJqI4Tx1FAd-7sqA3YUbiLYkxSZi7jVyKH6nvJWtz2Q',
      isLocalPreview: false,
      desc: 'Clean, bundled woollen blankets and youth sweaters packed in waterproof sacks.',
      arrangements: 'Regional rail parcel or Nagpur depot pickup.',
      terms: 'Distribution photos optional; handover note required.',
      contact: 'Arjun Deshmukh'
    },
    {
      id: 'OFR-106',
      name: 'Solar Lanterns & Tarpaulin Kits',
      category: 'Shelter & Construction',
      totalQty: 24,
      reservedQty: 12,
      unit: 'Sets',
      ngo: 'Sahyadri Rural Trust',
      ngoSummary: 'Rural resilience and off-grid village support trust (Sample NGO).',
      verifiedLabel: 'Verified Sample NGO',
      location: 'Satara, Maharashtra',
      city: 'Satara',
      availDate: todayISO(),
      expiryDate: 'N/A',
      condition: 'Fair',
      image: 'https://lh3.googleusercontent.com/aida/ALJJyrBYb6UR6xSywKR7fTgwyQlIeUdYGjLUNrdjXH_Hh5h7JWXAtW9noywD2CqLYAdCnQWKAq1c7oBGtJJ78hTcbNiicJafxKS01b-Qk6MZn_yVjunPAlcu9uneYq-KCtGGfpt151TmxqQjAjKC2LW194P9WA3IySzHS_wisPgtfNLLgoYJELHTIJzhWM_pyHnCenbjFxlkqQjfg4t4w1dWQ1Qlj8Cr871FzoNBdYDB0FpoHgniZXgHk-SU4ddg',
      isLocalPreview: false,
      desc: 'Gently used emergency tarpaulins paired with tested rechargeable solar lanterns.',
      arrangements: 'Pickup from Satara field office.',
      terms: 'Inspected before handover.',
      contact: 'Prakash Patil'
    },
    {
      id: 'OFR-107',
      name: 'Solar Study Lamps (Surplus Batch)',
      category: 'Electronics & Equipment',
      totalQty: 45,
      reservedQty: 0,
      unit: 'Lamps',
      ngo: OUR_NGO,
      ngoSummary: 'Education & rural school outreach NGO based in Pune (Sample NGO).',
      verifiedLabel: 'Verified Sample NGO',
      location: 'Pune, Maharashtra',
      city: 'Pune',
      availDate: todayISO(),
      expiryDate: 'N/A',
      condition: 'New',
      image: 'https://lh3.googleusercontent.com/aida/ALJJyrC0g6o3AlrtEo4OhAxEerfNYd4VIVogXluXZF_-d-Qk8g2wmY2VPOWONJs8jFJYxQaPHwFfCxGz7WawUL96Oob1EpbdnQ-yQJD3qwRfhYLWD7mIcwKiIpSE_ZytEbcnZG6t8NAWtcEr69n2OfaLLby7VqNPkQV5s2_BZieHfHMCWwGP7a9OsBAJ76DfZISovcQ9wN085gKOKC7-ZOeLLizDxgo86Cw_7YOMD20o5_t4EFbqUNGjYyYiwLRsHtZXIw',
      isLocalPreview: false,
      desc: 'Rechargeable LED solar study lamps ready for partner evening study centres.',
      arrangements: 'Pickup from Pune Central Hub.',
      terms: 'Signed handover sheet required.',
      contact: 'Rohan Mehta (Operations Lead)'
    }
  ];

  function isOfferExpired(o) {
    return o.expiryDate && o.expiryDate !== 'N/A' && o.expiryDate < todayISO();
  }

  function getOfferRemaining(o) {
    return Math.max(0, o.totalQty - o.reservedQty);
  }

  function getOfferStatus(o) {
    if (isOfferExpired(o)) return 'Expired';

    var rem = getOfferRemaining(o);

    if (rem <= 0) return 'Reserved';
    if (rem <= 15 || rem <= Math.round(o.totalQty * 0.25)) return 'Limited';

    return 'Available';
  }

  var partnerRequests = [
    {
      id: 'PRQ-201',
      ngo: 'Sahyadri Rural Trust',
      resource: 'Solar Study Lamps',
      category: 'Electronics & Equipment',
      qty: 30,
      unit: 'Lamps',
      purpose: 'Evening study centres in 4 off-grid Satara hamlets',
      location: 'Satara, Maharashtra',
      urgency: 'High',
      requiredBy: todayPlusDays(9),
      status: 'Open',
      linkedExchangeId: null
    },
    {
      id: 'PRQ-202',
      ngo: 'Nirmal Jal Foundation',
      resource: 'Water Testing & Filtration Kits',
      category: 'Medical Supplies',
      qty: 25,
      unit: 'Kits',
      purpose: 'Post-monsoon school drinking water checks',
      location: 'Nashik, Maharashtra',
      urgency: 'Urgent',
      requiredBy: todayPlusDays(5),
      status: 'Open',
      linkedExchangeId: null
    },
    {
      id: 'PRQ-203',
      ngo: 'Udaan Youth Collective',
      resource: 'Primary Science & Numeracy Kits',
      category: 'Educational Materials',
      qty: 25,
      unit: 'Kits',
      purpose: 'Girls STEM & numeracy weekend bridge cohort',
      location: 'Pune, Maharashtra',
      urgency: 'Medium',
      requiredBy: todayPlusDays(18),
      status: 'Open',
      linkedExchangeId: null
    },
    {
      id: 'PRQ-204',
      ngo: 'Arogya Seva Trust',
      resource: 'Community Transport Van Slot',
      category: 'Transportation',
      qty: 2,
      unit: 'Trips',
      purpose: 'Mobile medical camp equipment transfer',
      location: 'Mumbai, Maharashtra',
      urgency: 'Medium',
      requiredBy: todayPlusDays(12),
      status: 'Open',
      linkedExchangeId: null
    }
  ];

  var incomingRequests = [
    {
      id: 'INC-501',
      offerId: 'OFR-101',
      requestingNgo: 'Sahyadri Rural Trust',
      resource: 'Primary Science & Numeracy Kits',
      qty: 30,
      unit: 'Kits',
      purpose: 'Term 2 tribal ashram school outreach',
      date: todayISO(),
      status: 'Pending',
      exchangeId: null
    },
    {
      id: 'INC-502',
      offerId: 'OFR-101',
      requestingNgo: 'Udaan Youth Collective',
      resource: 'Primary Science & Numeracy Kits',
      qty: 20,
      unit: 'Kits',
      purpose: 'Weekend community learning bridge',
      date: todayISO(),
      status: 'Pending',
      exchangeId: null
    },
    {
      id: 'INC-503',
      offerId: 'OFR-107',
      requestingNgo: 'Karuna Shelter Alliance',
      resource: 'Solar Study Lamps (Surplus Batch)',
      qty: 15,
      unit: 'Lamps',
      purpose: 'Youth night-shelter study desks',
      date: todayISO(),
      status: 'Pending',
      exchangeId: null
    }
  ];

  var exchanges = [
    {
      id: 'EXC-401',
      offerId: 'OFR-102',
      partnerNgo: 'Arogya Seva Trust',
      resource: 'Sterile Maternal & First-Aid Packs',
      qty: 15,
      unit: 'Packs',
      direction: 'Incoming',
      status: 'Approved',
      updated: todayISO(),
      sender: 'Arogya Seva Trust',
      receiver: OUR_NGO,
      dispatchInfo: 'Scheduled for dispatch from Dadar depot.',
      logistics: 'Partner Courier',
      notes: 'Approved by Dr. Sneha Kulkarni.',
      stageTimestamps: {
        submitted: '15 Dec 2026, 10:15',
        reviewed: '15 Dec 2026, 14:20',
        approved: '16 Dec 2026, 09:30',
        dispatched: null,
        received: null,
        completed: null
      }
    },
    {
      id: 'EXC-402',
      offerId: 'OFR-103',
      partnerNgo: 'Annapurna Relief Collective',
      resource: 'Fortified Dry Grain & Pulse Rations',
      qty: 40,
      unit: 'Sacks',
      direction: 'Incoming',
      status: 'In Transit',
      updated: todayISO(),
      sender: 'Annapurna Relief Collective',
      receiver: OUR_NGO,
      dispatchInfo: 'Dispatched via Tempo MH-15-TR-4412.',
      logistics: 'Shared Tempo Transport',
      notes: 'Driver contact shared in exchange messages.',
      stageTimestamps: {
        submitted: '14 Dec 2026, 11:00',
        reviewed: '14 Dec 2026, 15:45',
        approved: '15 Dec 2026, 09:10',
        dispatched: '16 Dec 2026, 11:20',
        received: null,
        completed: null
      }
    },
    {
      id: 'EXC-403',
      offerId: null,
      partnerNgo: 'Akshara Digital Mission',
      resource: 'Refurbished Classroom Tablets',
      qty: 10,
      unit: 'Devices',
      direction: 'Incoming',
      status: 'Received',
      updated: todayISO(),
      sender: 'Akshara Digital Mission',
      receiver: OUR_NGO,
      dispatchInfo: 'Collected from Shivajinagar hub.',
      logistics: 'Pickup by Our Team',
      notes: 'Receipt confirmed by Rohan Mehta; ready to mark Completed.',
      stageTimestamps: {
        submitted: '12 Dec 2026, 09:00',
        reviewed: '12 Dec 2026, 13:15',
        approved: '13 Dec 2026, 10:00',
        dispatched: '14 Dec 2026, 11:30',
        received: '15 Dec 2026, 16:05',
        completed: null
      }
    },
    {
      id: 'EXC-404',
      offerId: null,
      partnerNgo: 'Udaan Youth Collective',
      resource: 'Primary Science & Numeracy Kits',
      qty: 25,
      unit: 'Kits',
      direction: 'Outgoing',
      status: 'Completed',
      updated: '2026-12-12',
      sender: OUR_NGO,
      receiver: 'Udaan Youth Collective',
      dispatchInfo: 'Handed over at Pune Central Hub.',
      logistics: 'Pickup by Partner',
      notes: 'Receipt confirmed by Udaan coordinator.',
      stageTimestamps: {
        submitted: '09 Dec 2026, 10:00',
        reviewed: '09 Dec 2026, 14:00',
        approved: '10 Dec 2026, 09:30',
        dispatched: '11 Dec 2026, 11:15',
        received: '11 Dec 2026, 16:40',
        completed: '12 Dec 2026, 17:30'
      }
    },
    {
      id: 'EXC-405',
      offerId: null,
      partnerNgo: 'Karuna Shelter Alliance',
      resource: 'Insulated Winter Blankets & Sweaters',
      qty: 30,
      unit: 'Bundles',
      direction: 'Incoming',
      status: 'Completed',
      updated: '2026-12-10',
      sender: 'Karuna Shelter Alliance',
      receiver: OUR_NGO,
      dispatchInfo: 'Delivered via regional parcel.',
      logistics: 'Regional Parcel',
      notes: 'Verified and closed.',
      stageTimestamps: {
        submitted: '06 Dec 2026, 10:20',
        reviewed: '06 Dec 2026, 16:00',
        approved: '07 Dec 2026, 11:10',
        dispatched: '08 Dec 2026, 09:45',
        received: '09 Dec 2026, 15:20',
        completed: '10 Dec 2026, 12:00'
      }
    },
    {
      id: 'EXC-406',
      offerId: 'OFR-106',
      partnerNgo: 'Sahyadri Rural Trust',
      resource: 'Solar Lanterns & Tarpaulin Kits',
      qty: 12,
      unit: 'Sets',
      direction: 'Incoming',
      status: 'Pending',
      updated: todayISO(),
      sender: 'Sahyadri Rural Trust',
      receiver: OUR_NGO,
      dispatchInfo: 'Awaiting partner review.',
      logistics: 'Pickup by Our Team',
      notes: 'Requested for Satara winter camp.',
      stageTimestamps: {
        submitted: '17 Dec 2026, 09:15',
        reviewed: null,
        approved: null,
        dispatched: null,
        received: null,
        completed: null
      }
    }
  ];

  var messagesByExchange = {
    'EXC-401': [
      { sender: 'Arogya Seva Trust', text: 'Your request for 15 Maternal & First-Aid Packs is approved. Packing now.', time: '16 Dec, 14:10', mine: false },
      { sender: OUR_NGO, text: 'Thank you! Please share the courier tracking once dispatched.', time: '16 Dec, 14:35', mine: true }
    ],
    'EXC-402': [
      { sender: 'Annapurna Relief Collective', text: '40 ration sacks loaded onto Tempo MH-15-TR-4412. Driver arrives by 6 PM.', time: '16 Dec, 11:20', mine: false },
      { sender: OUR_NGO, text: 'Our Nashik field coordinator is ready at the depot to receive and sign.', time: '16 Dec, 11:45', mine: true }
    ],
    'EXC-403': [
      { sender: OUR_NGO, text: 'All 10 tablets received in good working order. Handover sheet signed.', time: '15 Dec, 16:05', mine: true }
    ]
  };

  var conversationThreads = [];
  var reports = [];

  var activityLog = [
    { text: 'Dispatch update: EXC-402 (40 Grain & Pulse Sacks) marked In Transit by Annapurna Relief Collective', time: '16 Dec 2026, 11:20' },
    { text: 'Incoming request INC-501 received from Sahyadri Rural Trust for 30 Science Kits', time: '16 Dec 2026, 09:45' },
    { text: 'Receipt confirmed for EXC-403 (10 Refurbished Classroom Tablets)', time: '15 Dec 2026, 16:05' },
    { text: 'Exchange EXC-404 completed with Udaan Youth Collective', time: '12 Dec 2026, 17:30' }
  ];

  var currentExchangeTab = 'All';
  var activeOffer = null;
  var activeExchangeId = 'EXC-402';
  var activeModalExchangeId = null;
  var activePartnerReq = null;
  var activeReportOffer = null;
  var pendingImageDataUrl = null;
  var nextExchangeNum = 407;
  var nextOfferNum = 108;

  function nextExchangeId() {
    var id = 'EXC-' + nextExchangeNum;
    nextExchangeNum += 1;
    return id;
  }

  function nextOfferId() {
    var id = 'OFR-' + nextOfferNum;
    nextOfferNum += 1;
    return id;
  }

  function badgeClass(status) {
    if (
      status === 'Available' ||
      status === 'Approved' ||
      status === 'Completed' ||
      status === 'New' ||
      status === 'Good' ||
      status === 'Open' ||
      status === 'Supported'
    ) {
      return 'bg-light-primary-container text-light-on-primary-container';
    }

    if (
      status === 'Limited' ||
      status === 'Pending' ||
      status === 'In Transit' ||
      status === 'Received' ||
      status === 'Fair' ||
      status === 'Medium'
    ) {
      return 'bg-light-tertiary-container text-light-on-tertiary-container';
    }

    if (
      status === 'Rejected' ||
      status === 'Urgent' ||
      status === 'High' ||
      status === 'Expired' ||
      status === 'Reserved'
    ) {
      return 'bg-light-error-container text-light-on-error-container';
    }

    return 'bg-light-surface-container-high text-light-on-surface-variant';
  }

  function addActivity(text) {
    activityLog.unshift({
      text: text,
      time: formatTimestamp(new Date())
    });

    renderActivity();
  }

  function updateKPIs() {
    var genuinelyAvailable = offers.filter(function (o) {
      var st = getOfferStatus(o);
      return (st === 'Available' || st === 'Limited') && getOfferRemaining(o) > 0;
    }).length;

    document.getElementById('kpi-offers').textContent = String(genuinelyAvailable);

    document.getElementById('kpi-open-requests').textContent = String(
      partnerRequests.filter(function (r) {
        return r.status === 'Open';
      }).length
    );

    document.getElementById('kpi-incoming-requests').textContent = String(
      incomingRequests.filter(function (r) {
        return r.status === 'Pending';
      }).length
    );

    document.getElementById('kpi-active-exchanges').textContent = String(
      exchanges.filter(function (x) {
        return x.status === 'Approved' || x.status === 'In Transit' || x.status === 'Received';
      }).length
    );

    document.getElementById('kpi-completed-exchanges').textContent = String(
      exchanges.filter(function (x) {
        return x.status === 'Completed';
      }).length
    );
  }

  function populateNgoFilter() {
    var sel = document.getElementById('filter-ngo');
    var prev = sel.value;

    sel.textContent = '';

    var defaultOption = document.createElement('option');
    defaultOption.value = 'all';
    defaultOption.textContent = 'All Offering NGOs';
    sel.appendChild(defaultOption);

    var seen = {};

    offers.forEach(function (o) {
      if (!seen[o.ngo]) {
        seen[o.ngo] = true;

        var opt = document.createElement('option');
        opt.value = o.ngo;
        opt.textContent = o.ngo;
        sel.appendChild(opt);
      }
    });

    if (seen[prev]) {
      sel.value = prev;
    }
  }

  function renderOffers() {
    var q = document.getElementById('offer-search').value.trim().toLowerCase();
    var cat = document.getElementById('filter-category').value;
    var loc = document.getElementById('filter-location').value;
    var cond = document.getElementById('filter-condition').value;
    var avail = document.getElementById('filter-availability').value;
    var ngo = document.getElementById('filter-ngo').value;
    var qtyRange = document.getElementById('filter-qty').value;
    var sort = document.getElementById('offer-sort').value;

    var filtered = offers.filter(function (o) {
      var st = getOfferStatus(o);
      var rem = getOfferRemaining(o);

      if (cat !== 'all' && o.category !== cat) return false;
      if (loc !== 'all' && o.city !== loc) return false;
      if (cond !== 'all' && o.condition !== cond) return false;
      if (avail !== 'all' && st !== avail) return false;
      if (ngo !== 'all' && o.ngo !== ngo) return false;

      if (qtyRange === '1-25' && (rem < 1 || rem > 25)) return false;
      if (qtyRange === '26-100' && (rem < 26 || rem > 100)) return false;
      if (qtyRange === '100+' && rem <= 100) return false;

      if (
        q &&
        (o.name + ' ' + o.ngo + ' ' + o.location + ' ' + o.category)
          .toLowerCase()
          .indexOf(q) === -1
      ) {
        return false;
      }

      return true;
    });

    filtered.sort(function (a, b) {
      if (sort === 'qty-desc') {
        return getOfferRemaining(b) - getOfferRemaining(a);
      }

      if (sort === 'nearest') {
        return getDistanceKm(a.city) - getDistanceKm(b.city);
      }

      return b.availDate.localeCompare(a.availDate);
    });

    var grid = document.getElementById('offers-grid');
    var empty = document.getElementById('offers-empty');

    document.getElementById('offers-count-label').textContent =
      'Showing ' + filtered.length + ' offer' + (filtered.length === 1 ? '' : 's');

    grid.textContent = '';

    if (filtered.length === 0) {
      empty.removeAttribute('hidden');
      return;
    }

    empty.setAttribute('hidden', '');

    filtered.forEach(function (o) {
      var st = getOfferStatus(o);
      var rem = getOfferRemaining(o);

      var card = document.createElement('article');
      card.className = 'h-full rounded-xl bg-light-surface-container-lowest border border-light-outline-variant shadow-sm overflow-hidden flex flex-col justify-between';

      var top = el('div', 'flex flex-col');

      var media = el('div', 'relative h-40 bg-light-surface-container overflow-hidden');

      var img = document.createElement('img');
      img.src = o.image;
      img.alt = o.name;
      img.className = 'w-full h-full object-cover';

      media.appendChild(img);

      media.appendChild(
        el(
          'span',
          'absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-light-surface-container-lowest/95 font-label text-label-sm text-light-primary',
          o.category
        )
      );

      media.appendChild(
        el(
          'span',
          'absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full font-label text-label-sm ' + badgeClass(st),
          st
        )
      );

      if (o.isLocalPreview) {
        media.appendChild(
          el(
            'span',
            'absolute bottom-2 left-2 px-2 py-0.5 rounded-full bg-light-inverse-surface/85 text-light-inverse-on-surface font-label text-label-sm',
            'Local demo preview'
          )
        );
      }

      top.appendChild(media);

      var body = el('div', 'p-gutter-md flex flex-col gap-2');
      var headRow = el('div', 'flex items-start justify-between gap-2');

      headRow.appendChild(
        el('h3', 'font-headline text-title-lg text-light-on-surface leading-snug', o.name)
      );

      headRow.appendChild(
        el('span', 'font-mono text-label-md text-light-primary tabular-nums shrink-0', rem + ' ' + o.unit)
      );

      body.appendChild(headRow);

      var ngoRow = el('div', 'flex flex-wrap items-center gap-1.5 font-label text-label-sm');

      ngoRow.appendChild(el('span', 'text-light-on-surface', o.ngo));

      var verBadge = el(
        'span',
        'inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container'
      );

      var verIcon = el('span', 'material-symbols-outlined text-label-sm', 'verified');
      verIcon.setAttribute('aria-hidden', 'true');

      verBadge.appendChild(verIcon);
      verBadge.appendChild(document.createTextNode(' ' + o.verifiedLabel));
      ngoRow.appendChild(verBadge);

      body.appendChild(ngoRow);

      body.appendChild(
        el('p', 'font-body text-body-sm text-light-on-surface-variant line-clamp-2', o.desc)
      );

      var metaRow = el(
        'div',
        'flex flex-wrap items-center justify-between gap-2 pt-1 font-label text-label-sm text-light-on-surface-variant'
      );

      var locSpan = el('span', 'inline-flex items-center gap-1');
      var locIcon = el('span', 'material-symbols-outlined text-label-md', 'location_on');

      locIcon.setAttribute('aria-hidden', 'true');

      locSpan.appendChild(locIcon);
      locSpan.appendChild(
        document.createTextNode(o.location + ' (' + getDistanceKm(o.city) + ' km)')
      );

      metaRow.appendChild(locSpan);

      metaRow.appendChild(
        el('span', 'px-2 py-0.5 rounded-full ' + badgeClass(o.condition), o.condition)
      );

      body.appendChild(metaRow);

      var qtyMeta = o.reservedQty > 0
        ? 'Available from ' + o.availDate + ' · ' + o.reservedQty + ' reserved of ' + o.totalQty
        : 'Available from ' + o.availDate;

      body.appendChild(
        el('p', 'font-mono text-label-sm text-light-on-surface-variant', qtyMeta)
      );

      top.appendChild(body);
      card.appendChild(top);

      var actions = el(
        'div',
        'px-gutter-md pb-gutter-md pt-2 border-t border-light-outline-variant flex items-center justify-between gap-2'
      );

      var detBtn = el(
        'button',
        'px-3.5 py-1.5 rounded-full border border-light-outline-variant font-label text-label-sm text-light-on-surface hover:bg-light-surface-container',
        'View Details'
      );

      detBtn.type = 'button';
      detBtn.addEventListener('click', function () {
        openOfferModal(o, false);
      });

      var canRequest =
        (st === 'Available' || st === 'Limited') &&
        rem > 0 &&
        o.ngo !== OUR_NGO;

      var reqBtn = el(
        'button',
        'px-3.5 py-1.5 rounded-full font-label text-label-sm ' +
          (canRequest
            ? 'bg-light-primary text-light-on-primary hover:opacity-95'
            : 'bg-light-surface-container text-light-on-surface-variant cursor-not-allowed'),
        o.ngo === OUR_NGO ? 'Your NGO Offer' : (canRequest ? 'Request Resource' : st)
      );

      reqBtn.type = 'button';
      reqBtn.disabled = !canRequest;

      reqBtn.addEventListener('click', function () {
        openOfferModal(o, true);
      });

      actions.appendChild(detBtn);
      actions.appendChild(reqBtn);

      card.appendChild(actions);
      grid.appendChild(card);
    });
  }

  function renderPartnerRequests() {
    var grid = document.getElementById('partner-requests-grid');
    grid.textContent = '';

    partnerRequests.forEach(function (pr) {
      var card = el(
        'article',
        'h-full rounded-xl bg-light-surface-container-lowest border border-light-outline-variant shadow-sm p-gutter-md flex flex-col justify-between gap-3'
      );

      var top = el('div', 'flex flex-col gap-2');
      var head = el('div', 'flex items-start justify-between gap-2');
      var left = document.createElement('div');

      left.appendChild(
        el('p', 'font-label text-label-sm text-light-secondary', pr.ngo)
      );

      left.appendChild(
        el('h3', 'font-headline text-title-lg text-light-on-surface', pr.resource)
      );

      var badges = el('div', 'flex items-center gap-1.5 shrink-0');

      badges.appendChild(
        el('span', 'px-2 py-0.5 rounded-full font-label text-label-sm ' + badgeClass(pr.urgency), pr.urgency)
      );

      badges.appendChild(
        el('span', 'px-2 py-0.5 rounded-full font-label text-label-sm ' + badgeClass(pr.status), pr.status)
      );

      head.appendChild(left);
      head.appendChild(badges);
      top.appendChild(head);

      top.appendChild(
        el('p', 'font-body text-body-sm text-light-on-surface-variant', pr.purpose)
      );

      var meta = el(
        'div',
        'flex flex-wrap items-center justify-between gap-2 font-label text-label-sm text-light-on-surface-variant pt-1'
      );

      meta.appendChild(
        el('span', 'font-mono text-light-primary tabular-nums', 'Needed: ' + pr.qty + ' ' + pr.unit)
      );

      meta.appendChild(el('span', '', pr.location));
      meta.appendChild(el('span', 'font-mono tabular-nums', 'By ' + pr.requiredBy));

      top.appendChild(meta);
      card.appendChild(top);

      var row = el(
        'div',
        'flex items-center justify-end gap-2 pt-2 border-t border-light-outline-variant'
      );

      var vBtn = el(
        'button',
        'px-3.5 py-1.5 rounded-full border border-light-outline-variant font-label text-label-sm text-light-on-surface hover:bg-light-surface-container',
        'View Request'
      );

      vBtn.type = 'button';
      vBtn.addEventListener('click', function () {
        openPartnerReqModal(pr);
      });

      var sBtn = el(
        'button',
        'px-3.5 py-1.5 rounded-full font-label text-label-sm ' +
          (pr.status === 'Supported'
            ? 'bg-light-surface-container text-light-on-surface-variant cursor-not-allowed'
            : 'bg-light-primary text-light-on-primary hover:opacity-95'),
        pr.status === 'Supported' ? 'Support Offered' : 'Offer Support'
      );

      sBtn.type = 'button';

      if (pr.status === 'Supported') {
        sBtn.disabled = true;
      }

      sBtn.addEventListener('click', function () {
        openPartnerReqModal(pr);
      });

      row.appendChild(vBtn);
      row.appendChild(sBtn);

      card.appendChild(row);
      grid.appendChild(card);
    });
  }

  function findOfferById(offerId) {
    var found = null;

    offers.forEach(function (o) {
      if (o.id === offerId) found = o;
    });

    return found;
  }

  function renderIncomingRequests() {
    var tbody = document.getElementById('incoming-tbody');
    tbody.textContent = '';

    incomingRequests.forEach(function (ir) {
      var tr = el('tr', 'hover:bg-light-surface-container-low');

      tr.appendChild(
        el('td', 'py-3 px-3 font-label text-label-md text-light-on-surface', ir.requestingNgo)
      );

      tr.appendChild(
        el('td', 'py-3 px-3 font-body text-body-sm text-light-on-surface', ir.resource)
      );

      tr.appendChild(
        el('td', 'py-3 px-3 text-right font-mono text-label-md text-light-primary tabular-nums whitespace-nowrap', ir.qty + ' ' + ir.unit)
      );

      tr.appendChild(
        el('td', 'py-3 px-3 font-body text-body-sm text-light-on-surface-variant', ir.purpose)
      );

      tr.appendChild(
        el('td', 'py-3 px-3 font-mono text-label-sm text-light-on-surface-variant tabular-nums whitespace-nowrap', ir.date)
      );

      var tdSt = el('td', 'py-3 px-3');

      tdSt.appendChild(
        el('span', 'px-2.5 py-0.5 rounded-full font-label text-label-sm whitespace-nowrap ' + badgeClass(ir.status), ir.status)
      );

      tr.appendChild(tdSt);

      var tdAct = el('td', 'py-3 px-3 text-right whitespace-nowrap');

      if (ir.status === 'Pending') {
        var appBtn = el(
          'button',
          'font-label text-label-sm text-light-primary hover:underline mr-2.5',
          'Approve'
        );

        appBtn.type = 'button';

        appBtn.addEventListener('click', function () {
          var offer = findOfferById(ir.offerId);

          if (!offer) {
            showBanner('Cannot approve ' + ir.id + ': the linked offer could not be found.', true);
            return;
          }

          if (isOfferExpired(offer)) {
            showBanner('Cannot approve ' + ir.id + ': the linked offer has expired.', true);
            return;
          }

          if (getOfferRemaining(offer) < ir.qty) {
            showBanner(
              'Cannot approve ' + ir.id + ': remaining offer quantity (' +
              getOfferRemaining(offer) + ' ' + offer.unit +
              ') is less than requested (' + ir.qty + ').',
              true
            );
            return;
          }

          offer.reservedQty += ir.qty;
          ir.status = 'Approved';

          var newExId = nextExchangeId();
          ir.exchangeId = newExId;

          var nowTs = formatTimestamp(new Date());

          exchanges.unshift({
            id: newExId,
            offerId: ir.offerId,
            partnerNgo: ir.requestingNgo,
            resource: ir.resource,
            qty: ir.qty,
            unit: ir.unit,
            direction: 'Outgoing',
            status: 'Approved',
            updated: todayISO(),
            sender: OUR_NGO,
            receiver: ir.requestingNgo,
            dispatchInfo: 'Approved; awaiting dispatch confirmation by ' + OUR_NGO + '.',
            logistics: 'To be scheduled',
            notes: 'Approved from incoming request ' + ir.id + '. Internal inventory not deducted.',
            stageTimestamps: {
              submitted: ir.date + ', 09:30',
              reviewed: nowTs,
              approved: nowTs,
              dispatched: null,
              received: null,
              completed: null
            }
          });

          messagesByExchange[newExId] = [
            {
              sender: OUR_NGO,
              text: 'We have approved your request for ' + ir.qty + ' ' + ir.unit + ' of ' + ir.resource + '.',
              time: nowTs,
              mine: true
            }
          ];

          activeExchangeId = newExId;

          addActivity(
            'Approved incoming request ' + ir.id + ' from ' + ir.requestingNgo +
            ' (' + newExId + ') — internal stock unchanged.'
          );

          refreshAll();

          showBanner(
            'Approved ' + ir.id + ' and created exchange ' + newExId +
            '. Internal inventory was not deducted.',
            false
          );
        });

        var rejBtn = el(
          'button',
          'font-label text-label-sm text-light-error hover:underline mr-2.5',
          'Reject'
        );

        rejBtn.type = 'button';

        rejBtn.addEventListener('click', function () {
          ir.status = 'Rejected';

          addActivity(
            'Rejected incoming request ' + ir.id + ' from ' + ir.requestingNgo + '.'
          );

          refreshAll();

          showBanner(
            'Rejected incoming request ' + ir.id + '. No stock was reserved.',
            false
          );
        });

        tdAct.appendChild(appBtn);
        tdAct.appendChild(rejBtn);
      }

      var msgBtn = el(
        'button',
        'font-label text-label-sm text-light-on-surface hover:text-light-primary',
        'Message NGO'
      );

      msgBtn.type = 'button';

      msgBtn.addEventListener('click', function () {
        openConversationContext(
          ir.exchangeId || ir.id,
          ir.requestingNgo,
          ir.resource
        );
      });

      tdAct.appendChild(msgBtn);
      tr.appendChild(tdAct);
      tbody.appendChild(tr);
    });
  }

  function renderExchanges() {
    var filtered = exchanges.filter(function (x) {
      return currentExchangeTab === 'All' || x.status === currentExchangeTab;
    });

    var tbody = document.getElementById('exchanges-tbody');
    var empty = document.getElementById('exchanges-empty');

    tbody.textContent = '';

    if (filtered.length === 0) {
      empty.removeAttribute('hidden');
      return;
    }

    empty.setAttribute('hidden', '');

    filtered.forEach(function (x) {
      var tr = el('tr', 'hover:bg-light-surface-container-low');

      tr.appendChild(
        el('td', 'py-3 px-3 font-mono text-label-md text-light-on-surface whitespace-nowrap', x.id)
      );

      tr.appendChild(
        el('td', 'py-3 px-3 font-label text-label-md text-light-on-surface', x.partnerNgo)
      );

      tr.appendChild(
        el('td', 'py-3 px-3 font-body text-body-sm text-light-on-surface', x.resource)
      );

      tr.appendChild(
        el('td', 'py-3 px-3 text-right font-mono text-label-md text-light-primary tabular-nums whitespace-nowrap', x.qty + ' ' + x.unit)
      );

      tr.appendChild(
        el('td', 'py-3 px-3 font-label text-label-sm text-light-on-surface-variant', x.direction)
      );

      var tdSt = el('td', 'py-3 px-3');

      tdSt.appendChild(
        el('span', 'px-2.5 py-0.5 rounded-full font-label text-label-sm whitespace-nowrap ' + badgeClass(x.status), x.status)
      );

      tr.appendChild(tdSt);

      tr.appendChild(
        el('td', 'py-3 px-3 font-mono text-label-sm text-light-on-surface-variant tabular-nums whitespace-nowrap', x.updated)
      );

      var tdAct = el('td', 'py-3 px-3 text-right whitespace-nowrap');

      var btn = el(
        'button',
        'font-label text-label-sm text-light-primary hover:underline',
        'View Details'
      );

      btn.type = 'button';

      btn.addEventListener('click', function () {
        openExchangeModal(x.id);
      });

      tdAct.appendChild(btn);
      tr.appendChild(tdAct);
      tbody.appendChild(tr);
    });
  }

  function getAllConversationContexts() {
    var list = [];
    var seen = {};

    exchanges.forEach(function (x) {
      seen[x.id] = true;

      list.push({
        id: x.id,
        label: x.id + ' · ' + x.partnerNgo,
        partner: x.partnerNgo,
        status: x.status
      });
    });

    conversationThreads.forEach(function (t) {
      if (!seen[t.id]) {
        seen[t.id] = true;
        list.push(t);
      }
    });

    return list;
  }

  function openConversationContext(contextId, partnerNgo, resourceName) {
    var contexts = getAllConversationContexts();

    var exists = contexts.some(function (c) {
      return c.id === contextId;
    });

    if (!exists) {
      conversationThreads.unshift({
        id: contextId,
        label: contextId + ' · ' + partnerNgo,
        partner: partnerNgo,
        status: 'Inquiry (' + resourceName + ')'
      });
    }

    activeExchangeId = contextId;

    populateCommSelect();
    renderCommThread();

    var communicationSection = document.getElementById('exchange-communication');

    if (communicationSection) {
      communicationSection.scrollIntoView({ behavior: 'smooth' });
    }

    var commInput = document.getElementById('comm-input');

    if (commInput) {
      commInput.focus();
    }

    showBanner(
      'Opened conversation thread ' + contextId + ' with ' + partnerNgo + '.',
      false
    );
  }

  function populateCommSelect() {
    var sel = document.getElementById('comm-exchange-select');
    var contexts = getAllConversationContexts();

    sel.textContent = '';

    contexts.forEach(function (c) {
      var opt = document.createElement('option');
      opt.value = c.id;
      opt.textContent = c.label;
      sel.appendChild(opt);
    });

    if (
      !contexts.some(function (c) {
        return c.id === activeExchangeId;
      }) &&
      contexts.length
    ) {
      activeExchangeId = contexts[0].id;
    }

    sel.value = activeExchangeId;
  }

  function renderCommThread() {
    var contexts = getAllConversationContexts();
    var ctx = null;

    contexts.forEach(function (c) {
      if (c.id === activeExchangeId) ctx = c;
    });

    var sub = document.getElementById('comm-partner-subtitle');
    var thread = document.getElementById('comm-thread');

    thread.textContent = '';

    if (!ctx) return;

    sub.textContent =
      ctx.id + ' · Partner: ' + ctx.partner + ' (' + ctx.status + ')';

    var msgs = messagesByExchange[ctx.id] || [];

    if (msgs.length === 0) {
      var empty = el(
        'p',
        'font-body text-body-sm text-light-on-surface-variant py-6 text-center',
        'No messages yet for ' + ctx.id + ' with ' + ctx.partner + '. Start coordinating below.'
      );

      thread.appendChild(empty);
      return;
    }

    msgs.forEach(function (m) {
      var bubble = el(
        'div',
        'p-3 rounded-xl max-w-[90%] ' +
          (m.mine
            ? 'self-end bg-light-primary-container text-light-on-primary-container'
            : 'self-start bg-light-surface-container-low text-light-on-surface border border-light-outline-variant')
      );

      var header = el('div', 'flex items-center justify-between gap-3 mb-1');

      header.appendChild(
        el('span', 'font-label text-label-sm', m.sender)
      );

      header.appendChild(
        el('span', 'font-mono text-label-sm opacity-75', m.time)
      );

      bubble.appendChild(header);

      bubble.appendChild(
        el('p', 'font-body text-body-sm', m.text)
      );

      thread.appendChild(bubble);
    });
  }

  function renderActivity() {
    var list = document.getElementById('exchange-activity-list');
    list.textContent = '';

    activityLog.slice(0, 7).forEach(function (a) {
      var row = el(
        'div',
        'py-2.5 first:pt-0 last:pb-0 flex flex-col gap-0.5'
      );

      row.appendChild(
        el('p', 'font-body text-body-sm text-light-on-surface', a.text)
      );

      row.appendChild(
        el('span', 'font-mono text-label-sm text-light-on-surface-variant tabular-nums', a.time)
      );

      list.appendChild(row);
    });
  }

  function refreshAll() {
    updateKPIs();
    populateNgoFilter();
    renderOffers();
    renderPartnerRequests();
    renderIncomingRequests();
    renderExchanges();
    populateCommSelect();
    renderCommThread();
    renderActivity();
  }

  // Modals & Focus Trap
  var offerModal = document.getElementById('offer-detail-modal');
  var postModal = document.getElementById('post-offer-modal');
  var exModal = document.getElementById('exchange-detail-modal');
  var reportModal = document.getElementById('report-modal');
  var prModal = document.getElementById('partner-req-modal');

  var lastFocused = null;
  var reportReturnToOffer = false;

  function getFocusable(container) {
    return Array.prototype.slice.call(
      container.querySelectorAll(
        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    );
  }

  function openOfferModal(o, focusQty) {
    lastFocused = document.activeElement;
    activeOffer = o;

    var st = getOfferStatus(o);
    var rem = getOfferRemaining(o);

    document.getElementById('offer-detail-badge').textContent =
      o.category + ' · ' + st;

    document.getElementById('offer-detail-title').textContent = o.name;

    var info = document.getElementById('offer-detail-info');
    info.textContent = '';

    appendDetailRow(info, 'Offering NGO:', o.ngo + ' (' + o.verifiedLabel + ')');
    appendDetailRow(info, 'NGO Profile:', o.ngoSummary);

    appendDetailRow(
      info,
      'Remaining / Total:',
      rem + ' ' + o.unit + ' remaining (' + o.reservedQty + ' reserved of ' + o.totalQty + ')'
    );

    appendDetailRow(
      info,
      'Condition & Expiry:',
      o.condition + ' · Expiry: ' + o.expiryDate
    );

    appendDetailRow(
      info,
      'Location & Availability:',
      o.location + ' (' + getDistanceKm(o.city) + ' km from Pune Hub) · Available from ' + o.availDate
    );

    appendDetailRow(info, 'Pickup / Delivery:', o.arrangements);
    appendDetailRow(info, 'Additional Terms:', o.terms);

    var reqForm = document.getElementById('request-resource-form');

    var canRequest =
      (st === 'Available' || st === 'Limited') &&
      rem > 0 &&
      o.ngo !== OUR_NGO;

    reqForm.toggleAttribute('hidden', !canRequest);

    document.getElementById('req-res-date').value = todayPlusDays(7);
    document.getElementById('req-res-date').min = todayISO();

    document.getElementById('err-req-res').setAttribute('hidden', '');

    offerModal.removeAttribute('hidden');

    if (focusQty && canRequest) {
      document.getElementById('req-res-qty').focus();
    } else {
      document.getElementById('offer-detail-title').focus();
    }
  }

  function closeOfferModal() {
    offerModal.setAttribute('hidden', '');

    if (lastFocused && document.contains(lastFocused)) {
      lastFocused.focus();
    }

    lastFocused = null;
    activeOffer = null;
  }

  function openPostModal() {
    lastFocused = document.activeElement;
    pendingImageDataUrl = null;

    document.getElementById('post-avail-date').value = todayISO();
    document.getElementById('post-avail-date').min = todayISO();
    document.getElementById('post-expiry-date').min = todayISO();

    document.getElementById('err-post-offer').setAttribute('hidden', '');

    postModal.removeAttribute('hidden');

    document.getElementById('post-name').focus();
  }

  function closePostModal() {
    postModal.setAttribute('hidden', '');

    if (lastFocused && document.contains(lastFocused)) {
      lastFocused.focus();
    }

    lastFocused = null;
  }

  function openExchangeModal(exId) {
    lastFocused = document.activeElement;
    activeModalExchangeId = exId;

    var ex = null;

    exchanges.forEach(function (x) {
      if (x.id === exId) ex = x;
    });

    if (!ex) return;

    document.getElementById('exchange-detail-badge').textContent =
      ex.id + ' · ' + ex.status + ' (' + ex.direction + ')';

    document.getElementById('exchange-detail-title').textContent =
      ex.resource + ' (' + ex.qty + ' ' + ex.unit + ')';

    var ts = ex.stageTimestamps || {};

    var stages = [
      { key: 'submitted', label: 'Submitted', time: ts.submitted },
      { key: 'reviewed', label: 'Reviewed', time: ts.reviewed },
      { key: 'approved', label: 'Approved', time: ts.approved },
      { key: 'dispatched', label: 'Dispatch Initiated', time: ts.dispatched },
      { key: 'received', label: 'Received', time: ts.received },
      { key: 'completed', label: 'Completed', time: ts.completed }
    ];

    var tl = document.getElementById('exchange-timeline');
    tl.textContent = '';

    stages.forEach(function (st, idx) {
      var occurred = Boolean(st.time);

      var box = el(
        'div',
        'p-2 rounded-lg text-center border ' +
          (occurred
            ? 'bg-light-primary-container border-light-primary text-light-on-primary-container'
            : 'bg-light-surface-container-lowest border-light-outline-variant text-light-on-surface-variant')
      );

      box.appendChild(
        el('p', 'font-mono text-label-sm', String(idx + 1))
      );

      box.appendChild(
        el('p', 'font-label text-label-sm', st.label)
      );

      box.appendChild(
        el('p', 'font-mono text-label-sm opacity-80', occurred ? st.time : 'Pending')
      );

      tl.appendChild(box);
    });

    var body = document.getElementById('exchange-detail-body');
    body.textContent = '';

    appendDetailRow(
      body,
      'Sender NGO:',
      ex.sender + (ex.sender === OUR_NGO ? ' (Our NGO)' : '')
    );

    appendDetailRow(
      body,
      'Receiving NGO:',
      ex.receiver + (ex.receiver === OUR_NGO ? ' (Our NGO)' : '')
    );

    appendDetailRow(body, 'Dispatch Info:', ex.dispatchInfo);
    appendDetailRow(body, 'Delivery / Pickup:', ex.logistics);
    appendDetailRow(body, 'Notes:', ex.notes);

    var roleNote = document.getElementById('exchange-role-note');
    var stepBtn = document.getElementById('exchange-step-btn');

    stepBtn.removeAttribute('hidden');

    if (ex.status === 'Rejected') {
      stepBtn.setAttribute('hidden', '');
      roleNote.textContent =
        'This request was rejected and remains separate from active or completed exchanges.';

    } else if (ex.status === 'Pending') {
      stepBtn.setAttribute('hidden', '');

      roleNote.textContent = ex.direction === 'Incoming'
        ? 'Awaiting review and approval by ' + ex.sender + '.'
        : 'Use the Incoming Requests table to approve or reject this request.';

    } else if (ex.status === 'Approved') {
      if (ex.sender === OUR_NGO) {
        stepBtn.textContent = 'Confirm Dispatch Initiated';

        roleNote.textContent =
          'Our NGO is the sender. Confirm dispatch once supplies leave your hub.';
      } else {
        stepBtn.setAttribute('hidden', '');

        roleNote.textContent =
          'Awaiting dispatch confirmation from sending NGO (' + ex.sender + '). Receiving NGO cannot skip dispatch.';
      }

    } else if (ex.status === 'In Transit') {
      if (ex.receiver === OUR_NGO) {
        stepBtn.textContent = 'Confirm Receipt';

        roleNote.textContent =
          'Our NGO is the receiver. Confirm receipt once supplies arrive in good condition.';
      } else {
        stepBtn.setAttribute('hidden', '');

        roleNote.textContent =
          'Dispatched by our NGO. Awaiting receipt confirmation from receiving NGO (' + ex.receiver + ').';
      }

    } else if (ex.status === 'Received') {
      if (ts.dispatched && ts.received) {
        stepBtn.textContent = 'Complete Exchange';

        roleNote.textContent =
          'Both dispatch and receipt are confirmed. You may now mark this exchange Completed.';
      } else {
        stepBtn.setAttribute('hidden', '');

        roleNote.textContent =
          'Completion requires both dispatch and receipt confirmations.';
      }

    } else {
      stepBtn.setAttribute('hidden', '');

      roleNote.textContent =
        'Exchange completed with verified dispatch and receipt timestamps.';
    }

    exModal.removeAttribute('hidden');

    document.getElementById('exchange-detail-title').focus();
  }

  function closeExchangeModal() {
    exModal.setAttribute('hidden', '');
    activeModalExchangeId = null;

    if (lastFocused && document.contains(lastFocused)) {
      lastFocused.focus();
    }

    lastFocused = null;
  }

  // Corrected report modal handling
  function openReportModal(offer) {
    activeReportOffer = offer;
    reportReturnToOffer = true;

    document.getElementById('report-target-label').textContent =
      'Reporting listing: "' + offer.name + '" by ' + offer.ngo + ' (' + offer.id + ').';

    document.getElementById('err-report').setAttribute('hidden', '');

    offerModal.setAttribute('hidden', '');
    reportModal.removeAttribute('hidden');

    document.getElementById('report-reason').focus();
  }

  function closeReportModal() {
    reportModal.setAttribute('hidden', '');

    if (reportReturnToOffer && activeOffer) {
      offerModal.removeAttribute('hidden');

      var reportBtn = document.getElementById('offer-report-btn');

      if (reportBtn) {
        reportBtn.focus();
      } else {
        document.getElementById('offer-detail-title').focus();
      }

      reportReturnToOffer = false;
      activeReportOffer = null;
      return;
    }

    if (lastFocused && document.contains(lastFocused)) {
      lastFocused.focus();
    }

    lastFocused = null;
    activeReportOffer = null;
    reportReturnToOffer = false;
  }

  function openPartnerReqModal(pr) {
    lastFocused = document.activeElement;
    activePartnerReq = pr;

    document.getElementById('partner-req-badge').textContent =
      pr.urgency + ' · ' + pr.status;

    document.getElementById('partner-req-title').textContent =
      pr.resource + ' (' + pr.qty + ' ' + pr.unit + ')';

    var body = document.getElementById('partner-req-body');
    body.textContent = '';

    appendDetailRow(body, 'Requesting NGO:', pr.ngo);
    appendDetailRow(body, 'Category Needed:', pr.category);
    appendDetailRow(body, 'Purpose / Project:', pr.purpose);
    appendDetailRow(body, 'Location:', pr.location);
    appendDetailRow(body, 'Required By:', pr.requiredBy);

    var sel = document.getElementById('partner-req-offer-select');
    var errEl = document.getElementById('err-partner-support');

    errEl.setAttribute('hidden', '');
    sel.textContent = '';

    var ourActiveOffers = offers.filter(function (o) {
      return o.ngo === OUR_NGO && !isOfferExpired(o) && getOfferRemaining(o) > 0;
    });

    if (ourActiveOffers.length === 0) {
      var noOpt = document.createElement('option');

      noOpt.value = '';
      noOpt.textContent = 'No active offers posted by ' + OUR_NGO;

      sel.appendChild(noOpt);

    } else {
      ourActiveOffers.forEach(function (o) {
        var opt = document.createElement('option');

        opt.value = o.id;

        opt.textContent =
          o.name + ' (' + getOfferRemaining(o) + ' ' + o.unit +
          ' remaining · ' + o.category + ')';

        sel.appendChild(opt);
      });
    }

    var supBtn = document.getElementById('partner-req-support-btn');

    supBtn.disabled = pr.status === 'Supported';

    supBtn.textContent =
      pr.status === 'Supported' ? 'Support Already Offered' : 'Offer Support';

    prModal.removeAttribute('hidden');

    document.getElementById('partner-req-title').focus();
  }

  function closePartnerReqModal() {
    prModal.setAttribute('hidden', '');
    activePartnerReq = null;

    if (lastFocused && document.contains(lastFocused)) {
      lastFocused.focus();
    }

    lastFocused = null;
  }

  document.getElementById('partner-req-support-btn').addEventListener('click', function () {
    if (!activePartnerReq) return;

    var pr = activePartnerReq;
    var errEl = document.getElementById('err-partner-support');
    var offerId = document.getElementById('partner-req-offer-select').value;
    var offer = findOfferById(offerId);

    if (!offer) {
      errEl.textContent =
        'Please post a matching resource offer from ' + OUR_NGO + ' before offering support.';

      errEl.removeAttribute('hidden');
      return;
    }

    if (isOfferExpired(offer)) {
      errEl.textContent = 'The selected offer has expired.';
      errEl.removeAttribute('hidden');
      return;
    }

    var reqLower = pr.resource.toLowerCase();
    var offLower = offer.name.toLowerCase();

    var sameCategory = offer.category === pr.category;

    var nameMatches =
      offLower.indexOf(reqLower) !== -1 ||
      reqLower.indexOf(offLower.split(' ')[0]) !== -1;

    if (!sameCategory && !nameMatches) {
      errEl.textContent =
        'Selected offer ("' + offer.name +
        '") does not match the requested resource ("' + pr.resource + '").';

      errEl.removeAttribute('hidden');
      return;
    }

    if (offer.unit.toLowerCase() !== pr.unit.toLowerCase()) {
      errEl.textContent =
        'The selected offer uses "' + offer.unit +
        '" but the partner request requires "' + pr.unit + '".';

      errEl.removeAttribute('hidden');
      return;
    }

    var rem = getOfferRemaining(offer);

    if (rem < pr.qty) {
      errEl.textContent =
        'Insufficient remaining quantity on "' + offer.name +
        '" (' + rem + ' ' + offer.unit +
        ' available vs ' + pr.qty + ' ' + pr.unit + ' needed).';

      errEl.removeAttribute('hidden');
      return;
    }

    errEl.setAttribute('hidden', '');

    offer.reservedQty += pr.qty;
    pr.status = 'Supported';

    var newExId = nextExchangeId();
    pr.linkedExchangeId = newExId;

    var nowTs = formatTimestamp(new Date());

    exchanges.unshift({
      id: newExId,
      offerId: offer.id,
      partnerNgo: pr.ngo,
      resource: offer.name,
      qty: pr.qty,
      unit: pr.unit,
      direction: 'Outgoing',
      status: 'Approved',
      updated: todayISO(),
      sender: OUR_NGO,
      receiver: pr.ngo,
      dispatchInfo: 'Matched with ' + offer.id + '; ready for dispatch by ' + OUR_NGO + '.',
      logistics: 'To be coordinated',
      notes: pr.purpose,
      stageTimestamps: {
        submitted: nowTs,
        reviewed: nowTs,
        approved: nowTs,
        dispatched: null,
        received: null,
        completed: null
      }
    });

    messagesByExchange[newExId] = [
      {
        sender: OUR_NGO,
        text:
          'We matched your request (' + pr.id + ') with our offer ' +
          offer.id + ' (' + pr.qty + ' ' + pr.unit + ' of ' + offer.name + ').',
        time: nowTs,
        mine: true
      }
    ];

    activeExchangeId = newExId;

    addActivity(
      'Matched ' + pr.id + ' from ' + pr.ngo +
      ' with ' + offer.id + ' (' + newExId + ').'
    );

    closePartnerReqModal();
    refreshAll();

    showBanner(
      'Support confirmed for ' + pr.ngo +
      ' via ' + offer.id + ' (' + newExId + ').',
      false
    );
  });

  // Form Handlers

  document.getElementById('request-resource-form').addEventListener('submit', function (e) {
    e.preventDefault();

    if (!activeOffer) return;

    var qtyRaw = Number(document.getElementById('req-res-qty').value);
    var dt = document.getElementById('req-res-date').value;
    var logistics = document.getElementById('req-res-logistics').value;
    var project = document.getElementById('req-res-project').value.trim();
    var msg = document.getElementById('req-res-msg').value.trim();
    var errEl = document.getElementById('err-req-res');

    if (!Number.isInteger(qtyRaw) || qtyRaw <= 0) {
      errEl.textContent = 'Requested quantity must be a positive whole number.';
      errEl.removeAttribute('hidden');
      return;
    }

    var rem = getOfferRemaining(activeOffer);

    if (qtyRaw > rem) {
      errEl.textContent =
        'Requested quantity (' + qtyRaw +
        ') exceeds remaining offer quantity (' + rem + ' ' + activeOffer.unit + ').';

      errEl.removeAttribute('hidden');
      return;
    }

    if (!dt || dt < todayISO()) {
      errEl.textContent = 'Required date must be today or a future date.';
      errEl.removeAttribute('hidden');
      return;
    }

    if (project.length < 3) {
      errEl.textContent = 'Please specify the intended project or purpose.';
      errEl.removeAttribute('hidden');
      return;
    }

    var duplicate = exchanges.some(function (x) {
      return (
        x.offerId === activeOffer.id &&
        x.status !== 'Rejected' &&
        x.status !== 'Completed' &&
        x.notes.indexOf(project) !== -1
      );
    });

    if (duplicate) {
      errEl.textContent =
        'An active request already exists for this offer and project.';

      errEl.removeAttribute('hidden');
      return;
    }

    errEl.setAttribute('hidden', '');

    // Do not reserve another NGO's stock while our request is still pending.
    var requestedOffer = activeOffer;

    var newExId = nextExchangeId();
    var nowTs = formatTimestamp(new Date());

    exchanges.unshift({
      id: newExId,
      offerId: requestedOffer.id,
      partnerNgo: requestedOffer.ngo,
      resource: requestedOffer.name,
      qty: qtyRaw,
      unit: requestedOffer.unit,
      direction: 'Incoming',
      status: 'Pending',
      updated: todayISO(),
      sender: requestedOffer.ngo,
      receiver: OUR_NGO,
      dispatchInfo: 'Awaiting review by ' + requestedOffer.ngo + '.',
      logistics: logistics,
      notes: 'Project: ' + project + (msg ? ' · ' + msg : ''),
      stageTimestamps: {
        submitted: nowTs,
        reviewed: null,
        approved: null,
        dispatched: null,
        received: null,
        completed: null
      }
    });

    messagesByExchange[newExId] = [
      {
        sender: OUR_NGO,
        text:
          'Requested ' + qtyRaw + ' ' + requestedOffer.unit +
          ' for ' + project + ' (needed by ' + dt + ').',
        time: nowTs,
        mine: true
      }
    ];

    activeExchangeId = newExId;

    addActivity(
      'Submitted resource request ' + newExId +
      ' to ' + requestedOffer.ngo +
      ' for ' + qtyRaw + ' ' + requestedOffer.unit +
      ' of ' + requestedOffer.name + '.'
    );

    document.getElementById('request-resource-form').reset();

    closeOfferModal();
    refreshAll();

    showBanner(
      'Resource request ' + newExId +
      ' submitted to ' + requestedOffer.ngo +
      '. Stock will only be reserved after approval.',
      false
    );
  });

  document.getElementById('post-image-file').addEventListener('change', function (e) {
    var f = e.target.files && e.target.files[0];

    if (!f) {
      pendingImageDataUrl = null;

      document.getElementById('post-image-label').textContent =
        'Select a local image for demo preview (not persisted)';

      return;
    }

    if (!f.type || f.type.indexOf('image/') !== 0) {
      pendingImageDataUrl = null;
      e.target.value = '';

      document.getElementById('post-image-label').textContent =
        'Please select a valid image file.';

      showBanner('Please select a valid image file.', true);
      return;
    }

    document.getElementById('post-image-label').textContent =
      f.name + ' (Local demo preview)';

    var reader = new FileReader();

    reader.onload = function (ev) {
      pendingImageDataUrl = ev.target.result;
    };

    reader.onerror = function () {
      pendingImageDataUrl = null;
      showBanner('Unable to read the selected image.', true);
    };

    reader.readAsDataURL(f);
  });

  document.getElementById('post-offer-form').addEventListener('submit', function (e) {
    e.preventDefault();

    var name = document.getElementById('post-name').value.trim();
    var cat = document.getElementById('post-category').value;
    var desc = document.getElementById('post-desc').value.trim();
    var qty = Number(document.getElementById('post-qty').value);
    var unit = document.getElementById('post-unit').value.trim();
    var cond = document.getElementById('post-condition').value;
    var loc = document.getElementById('post-location').value.trim();
    var avail = document.getElementById('post-avail-date').value || todayISO();
    var exp = document.getElementById('post-expiry-date').value || 'N/A';
    var arr = document.getElementById('post-arrangements').value.trim();
    var contact = document.getElementById('post-contact').value.trim();
    var terms = document.getElementById('post-terms').value.trim() || 'Signed NGO handover receipt.';
    var errEl = document.getElementById('err-post-offer');

    if (
      name.length < 2 ||
      desc.length < 5 ||
      !Number.isInteger(qty) ||
      qty <= 0 ||
      unit.length < 1 ||
      loc.length < 2 ||
      arr.length < 3 ||
      contact.length < 2
    ) {
      errEl.textContent =
        'Please complete all required fields with a positive whole-number quantity.';

      errEl.removeAttribute('hidden');
      return;
    }

    if (avail < todayISO()) {
      errEl.textContent = 'Availability date cannot be in the past.';
      errEl.removeAttribute('hidden');
      return;
    }

    if (exp !== 'N/A' && (exp < todayISO() || exp < avail)) {
      errEl.textContent =
        'Expiry date must be today or later and not before availability date.';

      errEl.removeAttribute('hidden');
      return;
    }

    errEl.setAttribute('hidden', '');

    var city = loc.split(',')[0].trim() || 'Pune';

    offers.unshift({
      id: nextOfferId(),
      name: name,
      category: cat,
      totalQty: qty,
      reservedQty: 0,
      unit: unit,
      ngo: OUR_NGO,
      ngoSummary: 'Education, health, and community resilience NGO based in Pune (Sample NGO).',
      verifiedLabel: 'Verified Sample NGO',
      location: loc,
      city: city,
      availDate: avail,
      expiryDate: exp,
      condition: cond,
      image: pendingImageDataUrl ||
        'https://lh3.googleusercontent.com/aida/ALJJyrC0GYcJhJQUJ52HJJANIrPJ31ko_xbu6-ZjAgW_aNESxJWAKQcXeXRokWAGOyYnPCbfmivgqr5wRfunfwHjk4a7yPVapkI5xs8FlypwM4fhmN-RfW5Nce89Iv7mJRl9YaloYGwX_fIQdxdAT7I_D5tbhpUIu3fkUyDKs37GcWKq5JtGtmTWzeo5Kru2BQ033TDGCRl_8IC41wAnXDzGcOOGpCvAFHX4VJISKItiyzGRK6CbLQtul9m-S3J2ZUCIPGHvdLN9',
      isLocalPreview: Boolean(pendingImageDataUrl),
      desc: desc,
      arrangements: arr,
      terms: terms,
      contact: contact
    });

    pendingImageDataUrl = null;

    addActivity(
      'Published new resource offer: "' + name + '" (' + qty + ' ' + unit + ').'
    );

    document.getElementById('post-offer-form').reset();

    document.getElementById('post-image-label').textContent =
      'Select a local image for demo preview (not persisted)';

    closePostModal();
    refreshAll();

    showBanner(
      'Published "' + name + '" to the NGO Resource Exchange marketplace (local demo preview).',
      false
    );
  });

  document.getElementById('exchange-step-btn').addEventListener('click', function () {
    var ex = null;

    exchanges.forEach(function (x) {
      if (x.id === activeModalExchangeId) ex = x;
    });

    if (!ex) return;

    var nowTs = formatTimestamp(new Date());

    if (ex.status === 'Approved' && ex.sender === OUR_NGO) {
      ex.status = 'In Transit';
      ex.stageTimestamps.dispatched = nowTs;

      ex.dispatchInfo =
        'Dispatch confirmed by ' + OUR_NGO + ' at ' + nowTs + '.';

      addActivity(
        'Dispatch initiated for ' + ex.id + ' (' + ex.resource + ').'
      );

    } else if (ex.status === 'In Transit' && ex.receiver === OUR_NGO) {
      ex.status = 'Received';
      ex.stageTimestamps.received = nowTs;

      ex.notes =
        'Receipt confirmed by ' + OUR_NGO + ' at ' + nowTs + '.';

      addActivity(
        'Receipt confirmed for ' + ex.id + ' (' + ex.resource + ').'
      );

    } else if (
      ex.status === 'Received' &&
      ex.stageTimestamps.dispatched &&
      ex.stageTimestamps.received
    ) {
      ex.status = 'Completed';
      ex.stageTimestamps.completed = nowTs;

      addActivity(
        'Exchange ' + ex.id + ' marked Completed.'
      );

    } else {
      showBanner(
        'This step can only be confirmed by the responsible organisation.',
        true
      );

      return;
    }

    ex.updated = todayISO();

    refreshAll();
    openExchangeModal(ex.id);

    showBanner(
      ex.id + ' updated to ' + ex.status + '.',
      false
    );
  });

  document.getElementById('exchange-open-chat-btn').addEventListener('click', function () {
    var exId = activeModalExchangeId;
    var ex = null;

    exchanges.forEach(function (x) {
      if (x.id === exId) ex = x;
    });

    closeExchangeModal();

    if (ex) {
      openConversationContext(ex.id, ex.partnerNgo, ex.resource);
    }
  });

  document.getElementById('comm-exchange-select').addEventListener('change', function (e) {
    activeExchangeId = e.target.value;
    renderCommThread();
  });

  document.getElementById('comm-attachment').addEventListener('change', function (e) {
    var f = e.target.files && e.target.files[0];

    document.getElementById('comm-attachment-name').textContent =
      f ? 'Simulated attachment (local filename only): ' + f.name : '';
  });

  document.getElementById('comm-form').addEventListener('submit', function (e) {
    e.preventDefault();

    var input = document.getElementById('comm-input');
    var text = input.value.trim();
    var att = document.getElementById('comm-attachment-name').textContent;

    if (!text && !att) {
      showBanner(
        'Enter a message or attach a simulated document filename before sending.',
        true
      );

      return;
    }

    if (!messagesByExchange[activeExchangeId]) {
      messagesByExchange[activeExchangeId] = [];
    }

    messagesByExchange[activeExchangeId].push({
      sender: OUR_NGO,
      text: (text ? text + ' ' : '') + (att ? '[' + att + ']' : ''),
      time: formatTimestamp(new Date()),
      mine: true
    });

    input.value = '';

    document.getElementById('comm-attachment').value = '';
    document.getElementById('comm-attachment-name').textContent = '';

    renderCommThread();

    showBanner(
      'Demonstration message recorded in thread ' + activeExchangeId + '.',
      false
    );
  });

  document.getElementById('report-form').addEventListener('submit', function (e) {
    e.preventDefault();

    var reason = document.getElementById('report-reason').value;
    var details = document.getElementById('report-details').value.trim();
    var errEl = document.getElementById('err-report');

    if (details.length < 5) {
      errEl.textContent =
        'Please provide brief details about your report.';

      errEl.removeAttribute('hidden');
      return;
    }

    errEl.setAttribute('hidden', '');

    var repId = 'RPT-' + (101 + reports.length);
    var nowTs = formatTimestamp(new Date());

    reports.unshift({
      id: repId,
      offerId: activeReportOffer ? activeReportOffer.id : 'N/A',
      offerName: activeReportOffer ? activeReportOffer.name : 'Listing',
      partnerNgo: activeReportOffer ? activeReportOffer.ngo : 'Unknown',
      reason: reason,
      details: details,
      timestamp: nowTs
    });

    addActivity(
      'Trust & Safety report ' + repId +
      ' logged for ' +
      (activeReportOffer ? activeReportOffer.id : 'listing') +
      ' (' + reason + ').'
    );

    document.getElementById('report-form').reset();

    closeReportModal();

    showBanner(
      'Report ' + repId +
      ' recorded in local Trust & Safety log (' + reason + ').',
      false
    );
  });

  // Exchange Tabs
  document.querySelectorAll('.exchange-tab').forEach(function (tab) {
    tab.addEventListener('click', function () {
      currentExchangeTab = tab.getAttribute('data-tab');

      document.querySelectorAll('.exchange-tab').forEach(function (t) {
        var active = t === tab;

        t.setAttribute('aria-selected', active ? 'true' : 'false');

        t.className =
          'exchange-tab px-3 py-1.5 rounded-full font-label text-label-sm ' +
          (active
            ? 'bg-light-primary text-light-on-primary'
            : 'bg-light-surface-container text-light-on-surface-variant hover:bg-light-secondary-container');
      });

      renderExchanges();
    });
  });

  // Search & Filter Listeners
  var headerSearch = document.getElementById('header-search-input');

  if (headerSearch) {
    headerSearch.addEventListener('input', function (e) {
      document.getElementById('offer-search').value = e.target.value;
      renderOffers();
    });
  }

  [
    'offer-search',
    'filter-category',
    'filter-location',
    'filter-condition',
    'filter-availability',
    'filter-ngo',
    'filter-qty',
    'offer-sort'
  ].forEach(function (id) {
    var field = document.getElementById(id);

    if (!field) return;

    field.addEventListener('input', renderOffers);
    field.addEventListener('change', renderOffers);
  });

  document.getElementById('reset-offer-filters').addEventListener('click', function () {
    document.getElementById('offer-search').value = '';

    if (headerSearch) {
      headerSearch.value = '';
    }

    document.getElementById('filter-category').value = 'all';
    document.getElementById('filter-location').value = 'all';
    document.getElementById('filter-condition').value = 'all';
    document.getElementById('filter-availability').value = 'all';
    document.getElementById('filter-ngo').value = 'all';
    document.getElementById('filter-qty').value = 'all';
    document.getElementById('offer-sort').value = 'newest';

    renderOffers();
  });

  // Modal Triggers & Close Listeners
  document.getElementById('open-post-offer-btn').addEventListener('click', openPostModal);
  document.getElementById('post-offer-close').addEventListener('click', closePostModal);
  document.getElementById('post-offer-cancel').addEventListener('click', closePostModal);

  postModal.addEventListener('click', function (e) {
    if (e.target === postModal) closePostModal();
  });

  document.getElementById('offer-detail-close').addEventListener('click', closeOfferModal);
  document.getElementById('offer-detail-cancel').addEventListener('click', closeOfferModal);

  offerModal.addEventListener('click', function (e) {
    if (e.target === offerModal) closeOfferModal();
  });

  document.getElementById('offer-contact-btn').addEventListener('click', function () {
    var o = activeOffer;

    closeOfferModal();

    if (o) {
      openConversationContext('INQ-' + o.id, o.ngo, o.name);
    }
  });

  document.getElementById('offer-report-btn').addEventListener('click', function () {
    if (activeOffer) {
      openReportModal(activeOffer);
    }
  });

  document.getElementById('exchange-detail-close').addEventListener('click', closeExchangeModal);
  document.getElementById('exchange-detail-cancel').addEventListener('click', closeExchangeModal);

  exModal.addEventListener('click', function (e) {
    if (e.target === exModal) closeExchangeModal();
  });

  document.getElementById('report-modal-close').addEventListener('click', closeReportModal);
  document.getElementById('report-cancel-btn').addEventListener('click', closeReportModal);

  reportModal.addEventListener('click', function (e) {
    if (e.target === reportModal) closeReportModal();
  });

  document.getElementById('partner-req-close').addEventListener('click', closePartnerReqModal);
  document.getElementById('partner-req-cancel').addEventListener('click', closePartnerReqModal);

  prModal.addEventListener('click', function (e) {
    if (e.target === prModal) closePartnerReqModal();
  });

  // Keyboard Focus Trap & Escape
  document.addEventListener('keydown', function (e) {
    var modals = [
      offerModal,
      postModal,
      exModal,
      reportModal,
      prModal
    ];

    var activeModal = null;

    modals.forEach(function (m) {
      if (!m.hasAttribute('hidden')) {
        activeModal = m;
      }
    });

    if (activeModal) {
      if (e.key === 'Escape') {
        e.preventDefault();

        if (activeModal === offerModal) {
          closeOfferModal();
        } else if (activeModal === postModal) {
          closePostModal();
        } else if (activeModal === exModal) {
          closeExchangeModal();
        } else if (activeModal === reportModal) {
          closeReportModal();
        } else {
          closePartnerReqModal();
        }

        return;
      }

      if (e.key === 'Tab') {
        var focusable = getFocusable(activeModal);

        if (focusable.length === 0) return;

        var first = focusable[0];
        var last = focusable[focusable.length - 1];

        if (e.shiftKey) {
          if (
            document.activeElement === first ||
            !activeModal.contains(document.activeElement)
          ) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (
            document.activeElement === last ||
            !activeModal.contains(document.activeElement)
          ) {
            e.preventDefault();
            first.focus();
          }
        }

        return;
      }
    }

    if (e.key === 'Escape') {
      closeSidebar();

      if (notifDrop && notifBtn) {
        notifDrop.setAttribute('hidden', '');
        notifBtn.setAttribute('aria-expanded', 'false');
      }

      if (accountDrop && accountBtn) {
        accountDrop.setAttribute('hidden', '');
        accountBtn.setAttribute('aria-expanded', 'false');
      }
    }
  });

  refreshAll();

})();