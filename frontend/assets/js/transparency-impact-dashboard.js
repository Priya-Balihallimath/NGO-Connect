
(function () {
  'use strict';

 // DOM HELPERS
 
  function getElement(id) {
    return document.getElementById(id);
  }

  function on(id, event, callback) {
    var element = getElement(id);
    if (element) {
      element.addEventListener(event, callback);
    }
    return element;
  }

  function escapeHTML(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(msg) {
    var container = getElement('toast-container');

    if (!container) {
      console.info('Dashboard notification:', msg);
      return;
    }

    var el = document.createElement('div');
    el.className =
      'px-4 py-3 rounded-lg border border-light-primary bg-light-primary text-light-on-primary shadow-lg font-label text-label-md flex items-center gap-2';

    var icon = document.createElement('span');
    icon.className = 'material-symbols-outlined text-title-md';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = 'check_circle';

    var text = document.createElement('span');
    text.textContent = msg;

    el.appendChild(icon);
    el.appendChild(text);
    container.appendChild(el);

    window.setTimeout(function () {
      if (el.parentNode) {
        el.remove();
      }
    }, 3200);
  }

  // MOBILE NAVIGATION
 
  var mobileToggle = getElement('mobile-menu-toggle');
  var mobileMenu = getElement('mobile-menu');

  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener('click', function () {
      var isHidden = mobileMenu.hasAttribute('hidden');

      if (isHidden) {
        mobileMenu.removeAttribute('hidden');
        mobileToggle.setAttribute('aria-expanded', 'true');
      } else {
        mobileMenu.setAttribute('hidden', '');
        mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // ACCESSIBLE MODAL HELPERS

  var activeModal = null;
  var lastFocusedEl = null;

  function getModalFocusable(modal) {
    if (!modal) return [];

    return Array.prototype.slice.call(
      modal.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    ).filter(function (el) {
      return el.offsetParent !== null && !el.hasAttribute('hidden');
    });
  }

  function openModal(id) {
    var modal = getElement(id);
    if (!modal) return;

    if (activeModal && activeModal !== modal) {
      activeModal.hidden = true;
    }

    lastFocusedEl = document.activeElement;
    modal.hidden = false;
    activeModal = modal;

    var focusables = getModalFocusable(modal);

    if (focusables.length) {
      focusables[0].focus();
    } else {
      modal.setAttribute('tabindex', '-1');
      modal.focus();
    }
  }

  function closeModal(id) {
    var modal = getElement(id);
    if (!modal) return;

    modal.hidden = true;

    if (activeModal === modal) {
      activeModal = null;
    }

    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }

    lastFocusedEl = null;
  }

  document.querySelectorAll('[data-close-modal]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      closeModal(btn.getAttribute('data-close-modal'));
    });
  });

  document.querySelectorAll('[role="dialog"][aria-modal="true"]').forEach(function (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target === modal) {
        closeModal(modal.id);
      }
    });
  });

  document.addEventListener('keydown', function (e) {
    if (!activeModal || activeModal.hidden) return;

    if (e.key === 'Escape') {
      e.preventDefault();
      closeModal(activeModal.id);
      return;
    }

    if (e.key === 'Tab') {
      var focusables = getModalFocusable(activeModal);

      if (!focusables.length) {
        e.preventDefault();
        activeModal.focus();
        return;
      }

      var first = focusables[0];
      var last = focusables[focusables.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

 // REPORTING PERIOD DATA
 
  var PERIOD_DATA = {
    'FY2025-26': {
      label: 'FY 2025–26',
      lastUpdated: '15 Dec 2026',
      verified: true,
      statusText: 'Independently Audited (Sample)',
      kpis: [
        { title: 'Total Donations Received', value: '₹4.22 Cr', compare: '+14.2% vs FY 2024–25', icon: 'volunteer_activism', tone: 'primary' },
        { title: 'Total Funds Utilised', value: '₹3.84 Cr', compare: '+11.8% vs FY 2024–25', icon: 'account_balance_wallet', tone: 'primary' },
        { title: 'Available Funds', value: '₹38.0 L', compare: 'Earmarked for Q1 2027', icon: 'savings', tone: 'secondary' },
        { title: 'Administrative Expenses', value: '₹26.9 L', compare: '7.0% of total expenditure', icon: 'receipt_long', tone: 'neutral' },
        { title: 'Programme Expenses', value: '₹3.57 Cr', compare: '93.0% direct programme spend', icon: 'diversity_3', tone: 'primary' },
        { title: 'Fund Utilisation Rate', value: '91.0%', compare: '+1.6% vs FY 2024–25', icon: 'pie_chart', tone: 'accent' }
      ],
      allocationTotal: '₹3.84 Cr',
      allocation: [
        { name: 'Education', pct: 34, amount: '₹1.31 Cr', color: '#1B4332' },
        { name: 'Healthcare', pct: 24, amount: '₹92.2 L', color: '#3F665C' },
        { name: 'Food and Nutrition', pct: 18, amount: '₹69.1 L', color: '#D6A337' },
        { name: 'Community Development', pct: 13, amount: '₹49.9 L', color: '#7B5800' },
        { name: 'Emergency Assistance', pct: 7, amount: '₹26.9 L', color: '#414844' },
        { name: 'Other Programmes', pct: 4, amount: '₹15.4 L', color: '#86AF99' }
      ],
      cashflowMonthly: [
        { period: 'Apr', income: 28, spend: 24 },
        { period: 'May', income: 31, spend: 27 },
        { period: 'Jun', income: 34, spend: 30 },
        { period: 'Jul', income: 36, spend: 33 },
        { period: 'Aug', income: 33, spend: 32 },
        { period: 'Sep', income: 38, spend: 34 },
        { period: 'Oct', income: 42, spend: 37 },
        { period: 'Nov', income: 45, spend: 40 },
        { period: 'Dec', income: 41, spend: 38 },
        { period: 'Jan', income: 32, spend: 31 },
        { period: 'Feb', income: 30, spend: 29 },
        { period: 'Mar', income: 32, spend: 29 }
      ],
      cashflowYearly: [
        { period: 'FY 22–23', income: 265, spend: 242 },
        { period: 'FY 23–24', income: 318, spend: 288 },
        { period: 'FY 24–25', income: 369, spend: 343 },
        { period: 'FY 25–26', income: 422, spend: 384 }
      ],
      surplusNote: 'Surplus Reserve: ₹38.0L',
      impact: [
        { label: 'Total Beneficiaries', value: '48,620', icon: 'groups' },
        { label: 'Students Supported', value: '14,380', icon: 'school' },
        { label: 'Families Assisted', value: '9,840', icon: 'family_restroom' },
        { label: 'Communities Reached', value: '112', icon: 'location_on' },
        { label: 'Active Projects', value: '11', icon: 'folder_open' },
        { label: 'Volunteers Contributing', value: '340', icon: 'volunteer_activism' }
      ],
      outcomes: [
        { title: 'Rural School Digital & Kit Access', reached: 14380, target: 15000, status: 'Verified' },
        { title: 'Maternal & Infant Nutrition Screening', reached: 6420, target: 6500, status: 'Verified' },
        { title: 'Clean Water Biosand Filter Households', reached: 3420, target: 3800, status: 'Verified' },
        { title: 'Winter Emergency Relief Kits', reached: 2150, target: 2200, status: 'Verified' }
      ]
    },

    'FY2024-25': {
      label: 'FY 2024–25',
      lastUpdated: '18 Jun 2025',
      verified: true,
      statusText: 'Independently Audited (Sample)',
      kpis: [
        { title: 'Total Donations Received', value: '₹3.69 Cr', compare: '+16.0% vs FY 2023–24', icon: 'volunteer_activism', tone: 'primary' },
        { title: 'Total Funds Utilised', value: '₹3.43 Cr', compare: '+19.1% vs FY 2023–24', icon: 'account_balance_wallet', tone: 'primary' },
        { title: 'Available Funds', value: '₹26.0 L', compare: 'Carried forward to FY26', icon: 'savings', tone: 'secondary' },
        { title: 'Administrative Expenses', value: '₹25.7 L', compare: '7.5% of total expenditure', icon: 'receipt_long', tone: 'neutral' },
        { title: 'Programme Expenses', value: '₹3.17 Cr', compare: '92.5% direct programme spend', icon: 'diversity_3', tone: 'primary' },
        { title: 'Fund Utilisation Rate', value: '89.4%', compare: '+1.8% vs FY 2023–24', icon: 'pie_chart', tone: 'accent' }
      ],
      allocationTotal: '₹3.43 Cr',
      allocation: [
        { name: 'Education', pct: 32, amount: '₹1.10 Cr', color: '#1B4332' },
        { name: 'Healthcare', pct: 25, amount: '₹85.8 L', color: '#3F665C' },
        { name: 'Food and Nutrition', pct: 19, amount: '₹65.2 L', color: '#D6A337' },
        { name: 'Community Development', pct: 12, amount: '₹41.2 L', color: '#7B5800' },
        { name: 'Emergency Assistance', pct: 8, amount: '₹27.4 L', color: '#414844' },
        { name: 'Other Programmes', pct: 4, amount: '₹13.7 L', color: '#86AF99' }
      ],
      cashflowMonthly: [
        { period: 'Apr', income: 24, spend: 22 },
        { period: 'May', income: 27, spend: 25 },
        { period: 'Jun', income: 30, spend: 27 },
        { period: 'Jul', income: 32, spend: 29 },
        { period: 'Aug', income: 29, spend: 28 },
        { period: 'Sep', income: 34, spend: 31 },
        { period: 'Oct', income: 37, spend: 34 },
        { period: 'Nov', income: 38, spend: 35 },
        { period: 'Dec', income: 36, spend: 33 },
        { period: 'Jan', income: 28, spend: 27 },
        { period: 'Feb', income: 27, spend: 26 },
        { period: 'Mar', income: 27, spend: 26 }
      ],
      cashflowYearly: [
        { period: 'FY 22–23', income: 265, spend: 242 },
        { period: 'FY 23–24', income: 318, spend: 288 },
        { period: 'FY 24–25', income: 369, spend: 343 }
      ],
      surplusNote: 'Surplus Reserve: ₹26.0L',
      impact: [
        { label: 'Total Beneficiaries', value: '41,200', icon: 'groups' },
        { label: 'Students Supported', value: '12,150', icon: 'school' },
        { label: 'Families Assisted', value: '8,410', icon: 'family_restroom' },
        { label: 'Communities Reached', value: '96', icon: 'location_on' },
        { label: 'Active Projects', value: '9', icon: 'folder_open' },
        { label: 'Volunteers Contributing', value: '295', icon: 'volunteer_activism' }
      ],
      outcomes: [
        { title: 'Rural School Digital & Kit Access', reached: 12150, target: 12500, status: 'Verified' },
        { title: 'Maternal & Infant Nutrition Screening', reached: 5640, target: 5800, status: 'Verified' },
        { title: 'Clean Water Biosand Filter Households', reached: 2890, target: 3000, status: 'Verified' },
        { title: 'Monsoon Relief Kits Distributed', reached: 1940, target: 2000, status: 'Verified' }
      ]
    },

    'FY2023-24': {
      label: 'FY 2023–24',
      lastUpdated: '22 Jun 2024',
      verified: true,
      statusText: 'Independently Audited (Sample)',
      kpis: [
        { title: 'Total Donations Received', value: '₹3.18 Cr', compare: '+20.0% vs FY 2022–23', icon: 'volunteer_activism', tone: 'primary' },
        { title: 'Total Funds Utilised', value: '₹2.88 Cr', compare: '+19.0% vs FY 2022–23', icon: 'account_balance_wallet', tone: 'primary' },
        { title: 'Available Funds', value: '₹30.0 L', compare: 'Carried forward to FY25', icon: 'savings', tone: 'secondary' },
        { title: 'Administrative Expenses', value: '₹23.6 L', compare: '8.2% of total expenditure', icon: 'receipt_long', tone: 'neutral' },
        { title: 'Programme Expenses', value: '₹2.64 Cr', compare: '91.8% direct programme spend', icon: 'diversity_3', tone: 'primary' },
        { title: 'Fund Utilisation Rate', value: '87.6%', compare: '+1.2% vs FY 2022–23', icon: 'pie_chart', tone: 'accent' }
      ],
      allocationTotal: '₹2.88 Cr',
      allocation: [
        { name: 'Education', pct: 35, amount: '₹1.01 Cr', color: '#1B4332' },
        { name: 'Healthcare', pct: 23, amount: '₹66.2 L', color: '#3F665C' },
        { name: 'Food and Nutrition', pct: 18, amount: '₹51.8 L', color: '#D6A337' },
        { name: 'Community Development', pct: 14, amount: '₹40.3 L', color: '#7B5800' },
        { name: 'Emergency Assistance', pct: 6, amount: '₹17.3 L', color: '#414844' },
        { name: 'Other Programmes', pct: 4, amount: '₹11.5 L', color: '#86AF99' }
      ],
      cashflowMonthly: [
        { period: 'Apr', income: 21, spend: 19 },
        { period: 'May', income: 24, spend: 21 },
        { period: 'Jun', income: 26, spend: 23 },
        { period: 'Jul', income: 27, spend: 25 },
        { period: 'Aug', income: 25, spend: 23 },
        { period: 'Sep', income: 28, spend: 26 },
        { period: 'Oct', income: 31, spend: 28 },
        { period: 'Nov', income: 32, spend: 29 },
        { period: 'Dec', income: 30, spend: 27 },
        { period: 'Jan', income: 25, spend: 23 },
        { period: 'Feb', income: 24, spend: 22 },
        { period: 'Mar', income: 25, spend: 22 }
      ],
      cashflowYearly: [
        { period: 'FY 22–23', income: 265, spend: 242 },
        { period: 'FY 23–24', income: 318, spend: 288 }
      ],
      surplusNote: 'Surplus Reserve: ₹30.0L',
      impact: [
        { label: 'Total Beneficiaries', value: '34,850', icon: 'groups' },
        { label: 'Students Supported', value: '10,400', icon: 'school' },
        { label: 'Families Assisted', value: '7,120', icon: 'family_restroom' },
        { label: 'Communities Reached', value: '82', icon: 'location_on' },
        { label: 'Active Projects', value: '8', icon: 'folder_open' },
        { label: 'Volunteers Contributing', value: '240', icon: 'volunteer_activism' }
      ],
      outcomes: [
        { title: 'Rural School Digital & Kit Access', reached: 10400, target: 11000, status: 'Verified' },
        { title: 'Maternal & Infant Nutrition Screening', reached: 4820, target: 5000, status: 'Verified' },
        { title: 'Clean Water Biosand Filter Households', reached: 2240, target: 2500, status: 'Verified' },
        { title: 'Disaster Preparedness Trainings', reached: 1580, target: 1600, status: 'Verified' }
      ]
    },

    'Q3-2026': {
      label: 'Q3 FY 2026–27',
      lastUpdated: '19 Dec 2026',
      verified: false,
      statusText: 'Provisional · Awaiting Final Audit',
      kpis: [
        { title: 'Total Donations Received', value: '₹1.18 Cr', compare: 'Provisional Q3 receipts', icon: 'volunteer_activism', tone: 'primary' },
        { title: 'Total Funds Utilised', value: '₹96.4 L', compare: 'Awaiting voucher reconciliation', icon: 'account_balance_wallet', tone: 'primary' },
        { title: 'Available Funds', value: '₹21.6 L', compare: 'Active quarter balance', icon: 'savings', tone: 'secondary' },
        { title: 'Administrative Expenses', value: '₹6.5 L', compare: '6.7% provisional overhead', icon: 'receipt_long', tone: 'neutral' },
        { title: 'Programme Expenses', value: '₹89.9 L', compare: '93.3% provisional programme spend', icon: 'diversity_3', tone: 'primary' },
        { title: 'Fund Utilisation Rate', value: '81.7%', compare: 'Mid-quarter active deployment', icon: 'pie_chart', tone: 'accent' }
      ],
      allocationTotal: '₹96.4 L',
      allocation: [
        { name: 'Education', pct: 36, amount: '₹34.7 L', color: '#1B4332' },
        { name: 'Healthcare', pct: 22, amount: '₹21.2 L', color: '#3F665C' },
        { name: 'Food and Nutrition', pct: 19, amount: '₹18.3 L', color: '#D6A337' },
        { name: 'Community Development', pct: 12, amount: '₹11.6 L', color: '#7B5800' },
        { name: 'Emergency Assistance', pct: 7, amount: '₹6.7 L', color: '#414844' },
        { name: 'Other Programmes', pct: 4, amount: '₹3.9 L', color: '#86AF99' }
      ],
      cashflowMonthly: [
        { period: 'Oct', income: 39, spend: 31 },
        { period: 'Nov', income: 42, spend: 34 },
        { period: 'Dec', income: 37, spend: 31 }
      ],
      cashflowYearly: [
        { period: 'FY 24–25', income: 369, spend: 343 },
        { period: 'FY 25–26', income: 422, spend: 384 },
        { period: 'Q3 FY26–27*', income: 118, spend: 96 }
      ],
      surplusNote: 'Provisional Reserve: ₹21.6L',
      impact: [
        { label: 'Total Beneficiaries', value: '14,250', icon: 'groups' },
        { label: 'Students Supported', value: '4,890', icon: 'school' },
        { label: 'Families Assisted', value: '2,910', icon: 'family_restroom' },
        { label: 'Communities Reached', value: '48', icon: 'location_on' },
        { label: 'Active Projects', value: '11', icon: 'folder_open' },
        { label: 'Volunteers Contributing', value: '185', icon: 'volunteer_activism' }
      ],
      outcomes: [
        { title: 'Winter Learning Kits Deployment', reached: 4890, target: 6000, status: 'Awaiting Verification' },
        { title: 'Maternal Ward Check-ins', reached: 1920, target: 2400, status: 'Awaiting Verification' },
        { title: 'School WASH Station Upgrades', reached: 840, target: 1100, status: 'Verified' }
      ]
    }
  };

 // PROJECT DATA
 
  var PROJECTS = [
    {
      id: 'PRJ-EDU-01',
      name: 'Digital Learning Fellowship',
      category: 'Education',
      location: 'Chamoli & Rudraprayag, Uttarakhand',
      summary: 'Equips rural cluster schools with solar-powered tablets, winter learning kits, and local teacher fellowships.',
      byPeriod: {
        'FY2025-26': { received: '₹1.38 Cr', utilised: '₹1.31 Cr', completion: 88, beneficiaries: '14,380 Students', status: 'Active' },
        'FY2024-25': { received: '₹1.15 Cr', utilised: '₹1.10 Cr', completion: 100, beneficiaries: '12,150 Students', status: 'Completed' },
        'FY2023-24': { received: '₹1.05 Cr', utilised: '₹1.01 Cr', completion: 100, beneficiaries: '10,400 Students', status: 'Completed' },
        'Q3-2026': { received: '₹38.0 L', utilised: '₹34.7 L', completion: 62, beneficiaries: '4,890 Students', status: 'Active' }
      }
    },
    {
      id: 'PRJ-HLT-02',
      name: 'Mobile Maternal & Infant Health Clinics',
      category: 'Healthcare',
      location: 'Tehri Garhwal, Uttarakhand',
      summary: 'Operates mobile diagnostic vans with ASHA workers providing prenatal check-ups and iron supplementation.',
      byPeriod: {
        'FY2025-26': { received: '₹98.0 L', utilised: '₹92.2 L', completion: 82, beneficiaries: '6,420 Mothers & Infants', status: 'Active' },
        'FY2024-25': { received: '₹89.5 L', utilised: '₹85.8 L', completion: 100, beneficiaries: '5,640 Mothers & Infants', status: 'Completed' },
        'FY2023-24': { received: '₹70.0 L', utilised: '₹66.2 L', completion: 100, beneficiaries: '4,820 Mothers & Infants', status: 'Completed' },
        'Q3-2026': { received: '₹24.5 L', utilised: '₹21.2 L', completion: 54, beneficiaries: '1,920 Mothers & Infants', status: 'Awaiting Verification' }
      }
    },
    {
      id: 'PRJ-FNT-03',
      name: 'Mid-Day Nutrition & Kitchen Gardens',
      category: 'Food & Nutrition',
      location: 'Pauri & Almora, Uttarakhand',
      summary: 'Established community nutrition gardens and fortified meal kitchens at rural anganwadi centres.',
      byPeriod: {
        'FY2025-26': { received: '₹72.5 L', utilised: '₹69.1 L', completion: 100, beneficiaries: '4,180 Households', status: 'Completed' },
        'FY2024-25': { received: '₹68.0 L', utilised: '₹65.2 L', completion: 100, beneficiaries: '3,740 Households', status: 'Completed' },
        'FY2023-24': { received: '₹55.0 L', utilised: '₹51.8 L', completion: 100, beneficiaries: '3,120 Households', status: 'Completed' },
        'Q3-2026': { received: '₹21.0 L', utilised: '₹18.3 L', completion: 71, beneficiaries: '1,460 Households', status: 'Active' }
      }
    },
    {
      id: 'PRJ-COM-04',
      name: 'Clean Water & Biosand Filter Initiative',
      category: 'Community Development',
      location: 'Joshimath Block, Uttarakhand',
      summary: 'Installs low-maintenance household biosand water filters and trains local water-quality stewards.',
      byPeriod: {
        'FY2025-26': { received: '₹54.0 L', utilised: '₹49.9 L', completion: 91, beneficiaries: '3,420 Households', status: 'Active' },
        'FY2024-25': { received: '₹44.0 L', utilised: '₹41.2 L', completion: 100, beneficiaries: '2,890 Households', status: 'Completed' },
        'FY2023-24': { received: '₹42.5 L', utilised: '₹40.3 L', completion: 100, beneficiaries: '2,240 Households', status: 'Completed' },
        'Q3-2026': { received: '₹14.0 L', utilised: '₹11.6 L', completion: 68, beneficiaries: '840 Households', status: 'Active' }
      }
    },
    {
      id: 'PRJ-EMR-05',
      name: 'Winter Relief & Monsoon Preparedness',
      category: 'Emergency Assistance',
      location: 'Uttarkashi & Bageshwar, Uttarakhand',
      summary: 'Rapid-response thermal blankets, solar lanterns, and emergency ration packs; final field receipts under review.',
      byPeriod: {
        'FY2025-26': { received: '₹30.0 L', utilised: '₹26.9 L', completion: 74, beneficiaries: '2,150 Families', status: 'Awaiting Verification' },
        'FY2024-25': { received: '₹29.0 L', utilised: '₹27.4 L', completion: 100, beneficiaries: '1,940 Families', status: 'Completed' },
        'FY2023-24': { received: '₹19.0 L', utilised: '₹17.3 L', completion: 100, beneficiaries: '1,580 Families', status: 'Completed' },
        'Q3-2026': { received: '₹8.5 L', utilised: '₹6.7 L', completion: 48, beneficiaries: '620 Families', status: 'Awaiting Verification' }
      }
    },
    {
      id: 'PRJ-COM-06',
      name: 'Women Self-Help Micro-Enterprise Hub',
      category: 'Community Development',
      location: 'Dehradun Rural, Uttarakhand',
      summary: 'Provides collective cold-storage, bookkeeping training, and direct market linkage for hill-produce cooperatives.',
      byPeriod: {
        'FY2025-26': { received: '₹29.5 L', utilised: '₹15.4 L', completion: 56, beneficiaries: '680 Women Artisans', status: 'Active' },
        'FY2024-25': { received: '₹23.5 L', utilised: '₹13.7 L', completion: 100, beneficiaries: '540 Women Artisans', status: 'Completed' },
        'FY2023-24': { received: '₹26.5 L', utilised: '₹11.5 L', completion: 100, beneficiaries: '410 Women Artisans', status: 'Completed' },
        'Q3-2026': { received: '₹12.0 L', utilised: '₹3.9 L', completion: 34, beneficiaries: '220 Women Artisans', status: 'Active' }
      }
    }
  ];

 // DOCUMENT DATA

  var DOCUMENTS = [
    { id: 'DOC-01', title: 'Annual Impact & Accountability Report FY 2025–26', year: 'FY 2025–26', type: 'Annual Report', date: '10 Dec 2026', verified: true, periodKey: 'FY2025-26' },
    { id: 'DOC-02', title: 'Illustrative Financial Statements & Balance Sheet', year: 'FY 2025–26', type: 'Financial Statement', date: '04 Dec 2026', verified: true, periodKey: 'FY2025-26' },
    { id: 'DOC-03', title: 'Illustrative Statutory Audit Report (Form 10B)', year: 'FY 2025–26', type: 'Audit Report', date: '02 Dec 2026', verified: true, periodKey: 'FY2025-26' },
    { id: 'DOC-04', title: 'Consolidated Utilisation Certificate (Sample Grants)', year: 'FY 2025–26', type: 'Utilisation Certificate', date: '28 Nov 2026', verified: true, periodKey: 'FY2025-26' },
    { id: 'DOC-05', title: 'Digital Learning Fellowship — Field Progress Report', year: 'FY 2025–26', type: 'Project Progress Report', date: '15 Nov 2026', verified: true, periodKey: 'FY2025-26' },
    { id: 'DOC-06', title: 'Sample Outcome & Impact Assessment Study', year: 'FY 2025–26', type: 'Impact Assessment', date: '01 Nov 2026', verified: true, periodKey: 'FY2025-26' },
    { id: 'DOC-07', title: 'Annual Report & Sample Accounts FY 2024–25', year: 'FY 2024–25', type: 'Annual Report', date: '18 Jun 2025', verified: true, periodKey: 'FY2024-25' },
    { id: 'DOC-08', title: 'Illustrative Audit & Utilisation Summary FY 2024–25', year: 'FY 2024–25', type: 'Audit Report', date: '12 Jun 2025', verified: true, periodKey: 'FY2024-25' },
    { id: 'DOC-09', title: 'Annual Report & Impact Overview FY 2023–24', year: 'FY 2023–24', type: 'Annual Report', date: '22 Jun 2024', verified: true, periodKey: 'FY2023-24' },
    { id: 'DOC-10', title: 'Illustrative Financial Statement FY 2023–24', year: 'FY 2023–24', type: 'Financial Statement', date: '15 Jun 2024', verified: true, periodKey: 'FY2023-24' },
    { id: 'DOC-11', title: 'Illustrative Statutory Audit Report FY 2023–24', year: 'FY 2023–24', type: 'Audit Report', date: '10 Jun 2024', verified: true, periodKey: 'FY2023-24' },
    { id: 'DOC-12', title: 'Consolidated Utilisation Certificate FY 2023–24', year: 'FY 2023–24', type: 'Utilisation Certificate', date: '02 Jun 2024', verified: true, periodKey: 'FY2023-24' },
    { id: 'DOC-13', title: 'Q3 Provisional Expenditure Summary (Unaudited)', year: 'Q3 FY 2026–27', type: 'Project Progress Report', date: '19 Dec 2026', verified: false, periodKey: 'Q3-2026' }
  ];

 // DASHBOARD STATE
 
  var selectedPeriod = 'FY2025-26';
  var selectedGranularity = 'monthly';
  var highlightedSector = null;

  function getCurrentPeriodData() {
    return PERIOD_DATA[selectedPeriod] || PERIOD_DATA['FY2025-26'];
  }

  function getProjectForPeriod(project) {
    return project.byPeriod[selectedPeriod] ||
      project.byPeriod['FY2025-26'];
  }

  // FINANCIAL KPI RENDERING
 
  function renderFinancialKPIs() {
    var data = getCurrentPeriodData();

    var periodLabel = getElement('fin-period-label');
    var projectPeriodLabel = getElement('projects-period-label');
    var updatedDate = getElement('last-updated-date');
    var statusPill = getElement('overview-status-pill');
    var badge = getElement('period-verification-badge');
    var grid = getElement('financial-kpi-grid');

    if (periodLabel) periodLabel.textContent = data.label;
    if (projectPeriodLabel) projectPeriodLabel.textContent = data.label;
    if (updatedDate) updatedDate.textContent = data.lastUpdated;

    if (statusPill) {
      statusPill.textContent = data.verified
        ? 'Illustrative Audit Info'
        : 'Provisional Demo · Awaiting Verification';
    }

    if (badge) {
      if (data.verified) {
        badge.className =
          'inline-flex items-center gap-gutter-xs px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md';

        badge.innerHTML =
          '<span class="material-symbols-outlined text-body-sm" aria-hidden="true">info</span>' +
          '<span data-design-text-token="label-md">Demo Verification Status · Illustrative Audit</span>';
      } else {
        badge.className =
          'inline-flex items-center gap-gutter-xs px-3 py-1 rounded-full bg-light-tertiary-container text-light-on-tertiary-container border border-accent font-label text-label-md';

        badge.innerHTML =
          '<span class="material-symbols-outlined text-body-sm" aria-hidden="true">pending</span>' +
          '<span data-design-text-token="label-md">Demo Status · Awaiting Verification</span>';
      }
    }

    if (!grid) return;

    grid.innerHTML = data.kpis.map(function (kpi) {
      var iconWrap = kpi.tone === 'accent'
        ? 'bg-light-tertiary-container text-light-on-tertiary-container'
        : kpi.tone === 'secondary'
          ? 'bg-light-secondary-container text-light-on-secondary-container'
          : 'bg-light-primary-container text-light-on-primary-container';

      return '<article class="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-5 shadow-[0_4px_20px_rgba(27,67,50,0.06)] flex flex-col justify-between gap-3 h-full">' +
        '<div class="flex items-center justify-between gap-2">' +
        '<span class="font-label text-label-md text-light-on-surface-variant" data-design-text-token="label-md">' + escapeHTML(kpi.title) + '</span>' +
        '<span class="w-9 h-9 rounded-lg ' + iconWrap + ' flex items-center justify-center shrink-0">' +
        '<span class="material-symbols-outlined text-title-md" aria-hidden="true">' + escapeHTML(kpi.icon) + '</span>' +
        '</span>' +
        '</div>' +
        '<div class="flex flex-col gap-1">' +
        '<p class="font-headline text-headline-lg text-light-on-surface tabular-nums" data-design-text-token="headline-lg">' + escapeHTML(kpi.value) + '</p>' +
        '<p class="font-body text-label-sm text-light-primary" data-design-text-token="label-sm">' + escapeHTML(kpi.compare) + '</p>' +
        '</div>' +
        '</article>';
    }).join('');
  }

  // FUND ALLOCATION DONUT

  function renderFundAllocation() {
    var data = getCurrentPeriodData();
    var svg = getElement('allocation-donut-svg');
    var legend = getElement('allocation-legend');

    var radius = 78;
    var circumference = 2 * Math.PI * radius;
    var offset = 0;

    if (svg) {
      svg.innerHTML = data.allocation.map(function (item, idx) {
        var dash = (item.pct / 100) * circumference;
        var isSelected = highlightedSector === idx;
        var strokeWidth = isSelected ? 34 : 28;
        var opacity = (highlightedSector === null || isSelected) ? '1' : '0.45';

        var segment =
          '<circle data-sector-idx="' + idx +
          '" cx="110" cy="110" r="' + radius +
          '" fill="transparent" stroke="' + item.color +
          '" stroke-width="' + strokeWidth +
          '" stroke-dasharray="' + dash.toFixed(2) + ' ' + circumference.toFixed(2) +
          '" stroke-dashoffset="' + (-offset).toFixed(2) +
          '" opacity="' + opacity +
          '" class="cursor-pointer transition-opacity duration-state-change" />';

        offset += dash;
        return segment;
      }).join('');
    }

    var centerLabel = getElement('donut-center-label');
    var centerValue = getElement('donut-center-value');
    var centerSub = getElement('donut-center-sub');

    if (highlightedSector !== null && data.allocation[highlightedSector]) {
      var active = data.allocation[highlightedSector];

      if (centerLabel) centerLabel.textContent = active.name;
      if (centerValue) centerValue.textContent = active.amount;
      if (centerSub) centerSub.textContent = active.pct + '% of utilised funds';
    } else {
      if (centerLabel) centerLabel.textContent = 'Total Utilised';
      if (centerValue) centerValue.textContent = data.allocationTotal;
      if (centerSub) centerSub.textContent = '100% Allocated';
    }

    if (legend) {
      legend.innerHTML = data.allocation.map(function (item, idx) {
        var activeCls = highlightedSector === idx
          ? 'bg-light-secondary-container border-light-primary'
          : 'bg-light-surface-container-low border-light-outline-variant';

        return '<button type="button" data-sector-idx="' + idx +
          '" class="w-full text-left px-3 py-2 rounded-lg border ' + activeCls +
          ' flex items-center justify-between gap-2 hover:border-light-primary transition-colors">' +
          '<span class="flex items-center gap-2 min-w-0">' +
          '<span class="w-3 h-3 rounded-sm shrink-0" style="background-color:' + item.color + '"></span>' +
          '<span class="font-label text-label-md text-light-on-surface truncate">' + escapeHTML(item.name) + '</span>' +
          '</span>' +
          '<span class="font-mono text-label-sm text-light-on-surface-variant tabular-nums shrink-0">' +
          item.pct + '% · ' + escapeHTML(item.amount) +
          '</span>' +
          '</button>';
      }).join('');
    }

    var srSummary = getElement('allocation-sr-summary');

    if (srSummary) {
      srSummary.textContent =
        'Total utilised funds for ' + data.label + ': ' + data.allocationTotal + '. ' +
        data.allocation.map(function (item) {
          return item.name + ' ' + item.pct + '% (' + item.amount + ')';
        }).join(', ') + '.';
    }

    var srTable = document.querySelector('#allocation-sr-table tbody');

    if (srTable) {
      srTable.innerHTML = data.allocation.map(function (item) {
        return '<tr><td>' + escapeHTML(item.name) +
          '</td><td>' + item.pct +
          '%</td><td>' + escapeHTML(item.amount) +
          '</td></tr>';
      }).join('');
    }
  }

 // CASHFLOW CHART

  function renderCashflowChart() {
    var data = getCurrentPeriodData();

    var rows = selectedGranularity === 'monthly'
      ? data.cashflowMonthly
      : data.cashflowYearly;

    var summaryNote = getElement('cashflow-summary-note');
    if (summaryNote) summaryNote.textContent = data.surplusNote;

    var svg = getElement('cashflow-bar-svg');

    if (!svg) return;

    var maxVal = 0;

    rows.forEach(function (row) {
      maxVal = Math.max(maxVal, row.income, row.spend);
    });

    maxVal = Math.ceil((maxVal || 100) / 10) * 10;

    var chartLeft = 48;
    var chartRight = 660;
    var chartTop = 20;
    var chartBottom = 220;
    var chartHeight = chartBottom - chartTop;
    var groupWidth = (chartRight - chartLeft) / rows.length;
    var barWidth = Math.min(22, Math.max(10, groupWidth * 0.28));

    var gridLines = [0, 0.25, 0.5, 0.75, 1].map(function (ratio) {
      var y = chartBottom - ratio * chartHeight;
      var labelVal = Math.round(ratio * maxVal);

      return '<line x1="' + chartLeft + '" y1="' + y +
        '" x2="' + chartRight + '" y2="' + y +
        '" stroke="#C1C8C2" stroke-dasharray="3 3" stroke-width="1"/>' +
        '<text x="' + (chartLeft - 8) + '" y="' + (y + 4) +
        '" text-anchor="end" fill="#414844" font-size="11" font-family="Spline Sans Mono, monospace">₹' +
        labelVal + 'L</text>';
    }).join('');

    var bars = rows.map(function (row, index) {
      var cx = chartLeft + index * groupWidth + groupWidth / 2;
      var incomeHeight = (row.income / maxVal) * chartHeight;
      var spendHeight = (row.spend / maxVal) * chartHeight;

      return '<rect x="' + (cx - barWidth - 2) +
        '" y="' + (chartBottom - incomeHeight) +
        '" width="' + barWidth +
        '" height="' + incomeHeight +
        '" rx="4" fill="#1B4332">' +
        '<title>' + escapeHTML(row.period) + ' Donations: ₹' + row.income + 'L</title></rect>' +

        '<rect x="' + (cx + 2) +
        '" y="' + (chartBottom - spendHeight) +
        '" width="' + barWidth +
        '" height="' + spendHeight +
        '" rx="4" fill="#D6A337">' +
        '<title>' + escapeHTML(row.period) + ' Expenditure: ₹' + row.spend + 'L</title></rect>' +

        '<text x="' + cx +
        '" y="' + (chartBottom + 18) +
        '" text-anchor="middle" fill="#414844" font-size="11" font-family="Lato, sans-serif">' +
        escapeHTML(row.period) + '</text>';
    }).join('');

    svg.innerHTML = gridLines + bars;

    var srSummary = getElement('cashflow-sr-summary');

    if (srSummary) {
      srSummary.textContent =
        selectedGranularity + ' income vs expenditure for ' +
        data.label + '. ' + data.surplusNote + '.';
    }

    var srTable = document.querySelector('#cashflow-sr-table tbody');

    if (srTable) {
      srTable.innerHTML = rows.map(function (row) {
        return '<tr><td>' + escapeHTML(row.period) +
          '</td><td>₹' + row.income +
          'L</td><td>₹' + row.spend +
          'L</td></tr>';
      }).join('');
    }
  }

  // =========================================================
  // PROJECT RENDERING
  // =========================================================

  function renderProjects() {
    var categoryFilter = getElement('project-category-filter');
    var statusFilter = getElement('project-status-filter');
    var grid = getElement('projects-grid');
    var empty = getElement('projects-empty');

    if (!grid) return;

    var category = categoryFilter ? categoryFilter.value : 'ALL';
    var status = statusFilter ? statusFilter.value : 'ALL';

    var filtered = PROJECTS.filter(function (project) {
      var periodData = getProjectForPeriod(project);

      if (category !== 'ALL' && project.category !== category) return false;
      if (status !== 'ALL' && periodData.status !== status) return false;

      return true;
    });

    if (!filtered.length) {
      grid.innerHTML = '';
      if (empty) empty.hidden = false;
      return;
    }

    if (empty) empty.hidden = true;

    grid.innerHTML = filtered.map(function (project) {
      var periodData = getProjectForPeriod(project);

      var statusClass = periodData.status === 'Completed'
        ? 'bg-light-primary-container text-light-on-primary-container'
        : periodData.status === 'Awaiting Verification'
          ? 'bg-light-tertiary-container text-light-on-tertiary-container border border-accent'
          : 'bg-light-secondary-container text-light-on-secondary-container';

      var completion = Math.max(0, Math.min(100, Number(periodData.completion) || 0));

      return '<article class="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-5 flex flex-col justify-between gap-4 h-full">' +
        '<div class="flex flex-col gap-2.5">' +
        '<div class="flex flex-wrap items-center justify-between gap-2">' +
        '<span class="font-label text-label-sm text-light-primary">' + escapeHTML(project.category) + '</span>' +
        '<span class="px-2.5 py-0.5 rounded-full font-label text-label-sm ' + statusClass + '">' + escapeHTML(periodData.status) + '</span>' +
        '</div>' +
        '<h3 class="font-title text-title-lg text-light-on-surface">' + escapeHTML(project.name) + '</h3>' +
        '<p class="font-body text-body-sm text-light-on-surface-variant flex items-center gap-1">' +
        '<span class="material-symbols-outlined text-body-md" aria-hidden="true">location_on</span>' +
        '<span>' + escapeHTML(project.location) + '</span>' +
        '</p>' +
        '</div>' +
        '<div class="flex flex-col gap-3 pt-3 border-t border-light-outline-variant">' +
        '<div class="grid grid-cols-2 gap-2 text-body-sm">' +
        '<div><span class="block text-label-sm text-light-on-surface-variant">Funding Received</span>' +
        '<span class="font-mono text-label-md text-light-on-surface tabular-nums">' + escapeHTML(periodData.received) + '</span></div>' +
        '<div><span class="block text-label-sm text-light-on-surface-variant">Funds Utilised</span>' +
        '<span class="font-mono text-label-md text-light-primary tabular-nums">' + escapeHTML(periodData.utilised) + '</span></div>' +
        '</div>' +
        '<div class="space-y-1">' +
        '<div class="flex justify-between text-label-sm font-label">' +
        '<span class="text-light-on-surface-variant">Completion</span>' +
        '<span class="font-mono tabular-nums text-light-primary">' + completion + '%</span>' +
        '</div>' +
        '<div class="w-full h-2 rounded-full bg-light-surface-container-high overflow-hidden">' +
        '<div class="h-full rounded-full bg-light-primary" style="width:' + completion + '%"></div>' +
        '</div>' +
        '</div>' +
        '<div class="flex items-center justify-between gap-2 pt-1">' +
        '<span class="font-label text-label-sm text-light-on-surface-variant">' + escapeHTML(periodData.beneficiaries) + '</span>' +
        '<button type="button" data-project-id="' + escapeHTML(project.id) +
        '" class="px-3.5 py-1.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-primary font-label text-label-sm hover:bg-light-primary-container transition-colors">View Project Details</button>' +
        '</div>' +
        '</div>' +
        '</article>';
    }).join('');
  }

  // =========================================================
  // IMPACT RENDERING
  // =========================================================

  function renderImpact() {
    var data = getCurrentPeriodData();
    var counters = getElement('impact-counters-grid');
    var outcomes = getElement('impact-outcome-bars');

    if (counters) {
      counters.innerHTML = data.impact.map(function (item) {
        return '<article class="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-4 shadow-[0_4px_20px_rgba(27,67,50,0.06)] flex flex-col justify-between gap-2 h-full">' +
          '<span class="w-8 h-8 rounded-lg bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center">' +
          '<span class="material-symbols-outlined text-title-md" aria-hidden="true">' + escapeHTML(item.icon) + '</span>' +
          '</span>' +
          '<div class="pt-1">' +
          '<p class="font-headline text-headline-md text-light-primary tabular-nums">' + escapeHTML(item.value) + '</p>' +
          '<p class="font-label text-label-sm text-light-on-surface-variant">' + escapeHTML(item.label) + '</p>' +
          '</div>' +
          '</article>';
      }).join('');
    }

    if (outcomes) {
      outcomes.innerHTML = data.outcomes.map(function (outcome) {
        var target = Number(outcome.target) || 1;
        var reached = Number(outcome.reached) || 0;
        var percentage = Math.min(100, Math.max(0, Math.round((reached / target) * 100)));

        var statusLabel = outcome.status === 'Verified'
          ? 'Sample Verified'
          : outcome.status;

        var pillClass = outcome.status === 'Verified'
          ? 'bg-light-primary-container text-light-on-primary-container'
          : 'bg-light-tertiary-container text-light-on-tertiary-container';

        return '<div class="space-y-1">' +
          '<div class="flex flex-wrap items-center justify-between gap-2 text-label-sm">' +
          '<span class="font-label text-light-on-surface">' + escapeHTML(outcome.title) + '</span>' +
          '<span class="flex items-center gap-2">' +
          '<span class="px-2 py-0.5 rounded-full ' + pillClass + '">' + escapeHTML(statusLabel) + '</span>' +
          '<span class="font-mono tabular-nums text-light-on-surface-variant">' +
          reached.toLocaleString() + ' / ' + target.toLocaleString() +
          '</span>' +
          '</span>' +
          '</div>' +
          '<div class="w-full h-2.5 rounded-full bg-light-surface-container-low overflow-hidden" role="progressbar" aria-valuenow="' +
          percentage + '" aria-valuemin="0" aria-valuemax="100" aria-label="' + escapeHTML(outcome.title) + '">' +
          '<div class="h-full rounded-full bg-light-primary" style="width:' + percentage + '%"></div>' +
          '</div>' +
          '</div>';
      }).join('');
    }

    var srSummary = getElement('impact-sr-summary');

    if (srSummary) {
      srSummary.textContent =
        'Programme outcomes for ' + data.label + ': ' +
        data.outcomes.map(function (outcome) {
          return outcome.title + ' ' + outcome.reached + ' of ' + outcome.target;
        }).join('; ') + '.';
    }
  }
  // DOCUMENT RENDERING

  function renderDocuments() {
    var typeFilter = getElement('doc-type-filter');
    var grid = getElement('documents-grid');
    var empty = getElement('documents-empty');

    if (!grid) return;

    var docType = typeFilter ? typeFilter.value : 'ALL';

    var filtered = DOCUMENTS.filter(function (doc) {
      if (doc.periodKey !== selectedPeriod) return false;
      if (docType !== 'ALL' && doc.type !== docType) return false;
      return true;
    });

    if (!filtered.length) {
      grid.innerHTML = '';
      if (empty) empty.hidden = false;
      return;
    }

    if (empty) empty.hidden = true;

    grid.innerHTML = filtered.map(function (doc) {
      var badge = doc.verified
        ? '<span class="px-2 py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm">Sample Verified</span>'
        : '<span class="px-2 py-0.5 rounded-full bg-light-tertiary-container text-light-on-tertiary-container font-label text-label-sm">Awaiting Verification</span>';

      return '<article class="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-4 flex flex-col justify-between gap-3 h-full">' +
        '<div class="space-y-1.5">' +
        '<div class="flex items-center justify-between gap-2">' +
        '<span class="font-label text-label-sm text-light-primary">' + escapeHTML(doc.type) + '</span>' +
        badge +
        '</div>' +
        '<h3 class="font-title text-title-md text-light-on-surface">' + escapeHTML(doc.title) + '</h3>' +
        '<p class="font-mono text-label-sm text-light-on-surface-variant tabular-nums">' +
        escapeHTML(doc.year) + ' · Published ' + escapeHTML(doc.date) +
        '</p>' +
        '</div>' +
        '<button type="button" data-download-doc="' + escapeHTML(doc.title) +
        '" class="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-primary font-label text-label-sm hover:bg-light-primary-container transition-colors self-start">' +
        '<span class="material-symbols-outlined text-body-md" aria-hidden="true">download</span>' +
        '<span>Download PDF (Demo)</span>' +
        '</button>' +
        '</article>';
    }).join('');
  }

   // RENDER ALL DASHBOARD SECTIONS
 
  function renderAll() {
    renderFinancialKPIs();
    renderFundAllocation();
    renderCashflowChart();
    renderProjects();
    renderImpact();
    renderDocuments();
  }

  // REPORTING PERIOD SELECTOR

  on('reporting-period-select', 'change', function (e) {
    var requestedPeriod = e.target.value;

    if (!PERIOD_DATA[requestedPeriod]) {
      selectedPeriod = 'FY2025-26';
      e.target.value = selectedPeriod;
    } else {
      selectedPeriod = requestedPeriod;
    }

    highlightedSector = null;
    renderAll();

    showToast(
      'Showing illustrative data for ' +
      getCurrentPeriodData().label
    );
  });

 // REPORT DOWNLOAD DEMO
 
  on('download-org-report-btn', 'click', function () {
    showToast(
      'Prototype demo action: ' +
      getCurrentPeriodData().label +
      ' report download is not connected to a live file yet.'
    );
  });

  // FUND ALLOCATION INTERACTION

  function handleSectorClick(e) {
    var target = e.target.closest('[data-sector-idx]');

    if (!target) return;

    var index = Number(target.getAttribute('data-sector-idx'));
    var allocation = getCurrentPeriodData().allocation;

    if (!Number.isInteger(index) || !allocation[index]) return;

    highlightedSector = highlightedSector === index ? null : index;

    renderFundAllocation();
  }

  var donut = getElement('allocation-donut-svg');
  var legend = getElement('allocation-legend');

  if (donut) {
    donut.addEventListener('click', handleSectorClick);
  }

  if (legend) {
    legend.addEventListener('click', handleSectorClick);
  }

// CASHFLOW GRANULARITY BUTTONS
 
  document.querySelectorAll('.granularity-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var granularity = btn.getAttribute('data-granularity');

      if (granularity !== 'monthly' && granularity !== 'yearly') {
        return;
      }

      selectedGranularity = granularity;

      document.querySelectorAll('.granularity-btn').forEach(function (button) {
        var isActive = button === btn;

        button.className = isActive
          ? 'granularity-btn px-3.5 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md transition-colors'
          : 'granularity-btn px-3.5 py-1.5 rounded-full text-light-on-surface-variant font-label text-label-md hover:text-light-primary transition-colors';

        button.setAttribute('aria-pressed', String(isActive));
      });

      renderCashflowChart();
    });
  });

 // PROJECT FILTERS
 
  on('project-category-filter', 'change', renderProjects);
  on('project-status-filter', 'change', renderProjects);

  on('reset-project-filters-btn', 'click', function () {
    var categoryFilter = getElement('project-category-filter');
    var statusFilter = getElement('project-status-filter');

    if (categoryFilter) categoryFilter.value = 'ALL';
    if (statusFilter) statusFilter.value = 'ALL';

    renderProjects();
  });

 // PROJECT DETAIL MODAL
 
  var projectsGrid = getElement('projects-grid');

  if (projectsGrid) {
    projectsGrid.addEventListener('click', function (e) {
      var button = e.target.closest('[data-project-id]');

      if (!button) return;

      var project = PROJECTS.find(function (item) {
        return item.id === button.getAttribute('data-project-id');
      });

      if (!project) return;

      var periodData = getProjectForPeriod(project);
      var body = getElement('mpd-body');

      if (!body) return;

      body.innerHTML =
        '<div class="flex items-center justify-between gap-2">' +
        '<span class="font-label text-label-md text-light-primary">' +
        escapeHTML(project.category) + ' · ' +
        escapeHTML(getCurrentPeriodData().label) +
        '</span>' +
        '<span class="font-mono text-label-sm text-light-on-surface-variant">' +
        escapeHTML(periodData.status) +
        '</span>' +
        '</div>' +

        '<p class="font-headline text-headline-sm text-light-on-surface">' +
        escapeHTML(project.name) +
        '</p>' +

        '<p class="text-light-on-surface-variant">' +
        escapeHTML(project.summary) +
        '</p>' +

        '<div class="grid grid-cols-3 gap-2 p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant">' +

        '<div>' +
        '<span class="block text-label-sm text-light-on-surface-variant">Received</span>' +
        '<strong class="font-mono tabular-nums">' +
        escapeHTML(periodData.received) +
        '</strong>' +
        '</div>' +

        '<div>' +
        '<span class="block text-label-sm text-light-on-surface-variant">Utilised</span>' +
        '<strong class="font-mono tabular-nums text-light-primary">' +
        escapeHTML(periodData.utilised) +
        '</strong>' +
        '</div>' +

        '<div>' +
        '<span class="block text-label-sm text-light-on-surface-variant">Reached</span>' +
        '<strong class="tabular-nums">' +
        escapeHTML(periodData.beneficiaries) +
        '</strong>' +
        '</div>' +

        '</div>';

      openModal('modal-project-detail');
    });
  }
  // DOCUMENT FILTER AND DOWNLOAD DEMO
 
  on('doc-type-filter', 'change', renderDocuments);

  var documentsGrid = getElement('documents-grid');

  if (documentsGrid) {
    documentsGrid.addEventListener('click', function (e) {
      var button = e.target.closest('[data-download-doc]');

      if (!button) return;

      showToast(
        'Prototype demo action: "' +
        button.getAttribute('data-download-doc') +
        '" is not connected to a live PDF file yet.'
      );
    });
  }

 // GOVERNANCE AND FAQ ACCORDIONS
 
  function bindAccordion(selector, panelSelector) {
    document.querySelectorAll(selector).forEach(function (button) {
      button.addEventListener('click', function () {
        var expanded = button.getAttribute('aria-expanded') === 'true';

        button.setAttribute('aria-expanded', String(!expanded));

        var panel = button.parentElement
          ? button.parentElement.querySelector(panelSelector)
          : null;

        if (panel) {
          panel.hidden = expanded;
        }

        var icon = button.querySelector('.material-symbols-outlined');

        if (icon) {
          icon.textContent = expanded ? 'expand_more' : 'expand_less';
        }
      });
    });
  }

  bindAccordion('.gov-accordion-btn', '.gov-accordion-panel');
  bindAccordion('.faq-btn', '.faq-panel');

  // POLICY PREVIEW DEMO
 
  document.querySelectorAll('[data-preview-policy]').forEach(function (button) {
    button.addEventListener('click', function () {
      showToast(
        'Prototype demo action: "' +
        button.getAttribute('data-preview-policy') +
        '" document preview is not connected to a live file yet.'
      );
    });
  });

  // CONTACT MODAL
 
  on('open-contact-modal-btn', 'click', function () {
    var title = getElement('mpi-title');
    var mode = getElement('mpi-mode');
    var disclosure = getElement('mpi-disclosure');
    var submitButton = getElement('mpi-submit-btn');

    if (title) title.textContent = 'Contact Vidya Setu Foundation';
    if (mode) mode.value = 'contact';

    if (disclosure) {
      disclosure.textContent =
        'Your name and email are used only to respond to your transparency inquiry.';
    }

    if (submitButton) submitButton.textContent = 'Send Inquiry';

    openModal('modal-public-inquiry');
  });

 // TRANSPARENCY CONCERN MODAL
 
  on('open-concern-modal-btn', 'click', function () {
    var title = getElement('mpi-title');
    var mode = getElement('mpi-mode');
    var disclosure = getElement('mpi-disclosure');
    var submitButton = getElement('mpi-submit-btn');

    if (title) title.textContent = 'Report a Transparency Concern';
    if (mode) mode.value = 'concern';

    if (disclosure) {
      disclosure.textContent =
        'Confidential, not anonymous: Your name and email are required so NGO Connect compliance staff can follow up with you. Your identity is kept confidential and not shared publicly.';
    }

    if (submitButton) {
      submitButton.textContent = 'Submit Confidential Report';
    }

    openModal('modal-public-inquiry');
  });

   // PUBLIC INQUIRY FORM
 
  on('public-inquiry-form', 'submit', function (e) {
    e.preventDefault();

    var modeElement = getElement('mpi-mode');
    var mode = modeElement ? modeElement.value : 'contact';

    var form = e.target;

    closeModal('modal-public-inquiry');

    if (form && typeof form.reset === 'function') {
      form.reset();
    }

    showToast(
      mode === 'concern'
        ? 'Demo submission recorded: Confidential concern routed for review (Prototype).'
        : 'Demo submission recorded: Inquiry sent to accountability desk (Prototype).'
    );
  });

  // INITIAL DASHBOARD RENDER
 
  renderAll();

})();
