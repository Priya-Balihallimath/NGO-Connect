  (function() {
    'use strict';

    // ---------- STATE & SEED DATA ----------
    let currentRole = 'Super Admin';
    let invSort = { key: 'id', dir: 'asc' };
    let invPage = 1;
    const INV_PAGE_SIZE = 6;
    let activeMovTab = 'All';
    let lastFocusedEl = null;
    let pendingConfirmFn = null;

    const CATEGORIES = [
      { id: 'Food & Nutrition Supplies', icon: 'restaurant', desc: 'Dry rations, nutrition kits, fortification packs' },
      { id: 'Medical & Healthcare Supplies', icon: 'medical_services', desc: 'First-aid, diagnostics, maternal health kits' },
      { id: 'Educational Materials', icon: 'menu_book', desc: 'STEM workbooks, bilingual primers, school kits' },
      { id: 'Clothing & Essential Goods', icon: 'checkroom', desc: 'Winter blankets, hygiene packs, dignity kits' },
      { id: 'Office Supplies', icon: 'edit_note', desc: 'Stationery, printer consumables, registers' },
      { id: 'Electronics & IT Equipment', icon: 'laptop_mac', desc: 'Laptops, tablets, solar kits, projectors' },
      { id: 'Furniture & Infrastructure', icon: 'chair', desc: 'Classroom desks, storage racks, clinic beds' },
      { id: 'Field Equipment', icon: 'handyman', desc: 'Water testing kits, GPS units, field tents' },
      { id: 'Emergency Relief Materials', icon: 'emergency', desc: 'Tarpaulins, flood response kits, water filters' },
      { id: 'Other Supplies', icon: 'category', desc: 'Packaging, spare parts, general operational stock' }
    ];

    const locations = [
      { id: 'LOC-01', name: 'Mumbai Central Warehouse', code: 'MUM-WH-01', type: 'Main Warehouse', address: 'Plot 14, Turbhe Industrial Area, Navi Mumbai', officer: 'Rohan Mehta', capacityPct: 76, status: 'Operational' },
      { id: 'LOC-02', name: 'Pune Regional Hub', code: 'PUN-RH-02', type: 'Regional Storage', address: 'Sector 8, Bhosari MIDC, Pune', officer: 'Vikram Kulkarni', capacityPct: 62, status: 'Operational' },
      { id: 'LOC-03', name: 'Vidya Setu HQ Office', code: 'MUM-HQ-03', type: 'NGO Office', address: '3rd Floor, Dadar West Civic Chambers, Mumbai', officer: 'Ananya Sharma', capacityPct: 54, status: 'Operational' },
      { id: 'LOC-04', name: 'Palghar Field Clinic Site', code: 'PLG-FC-04', type: 'Project Location', address: 'Taluka Health Annex, Palghar District', officer: 'Dr. Kavita Rao', capacityPct: 84, status: 'Near Capacity' },
      { id: 'LOC-05', name: 'Nashik Distribution Center', code: 'NSK-FD-05', type: 'Field Distribution Center', address: 'Ambad Link Road, Nashik', officer: 'Meera Nair', capacityPct: 48, status: 'Operational' }
    ];

    const STORAGE_KEY = 'ngo_connect_p39_inventory_v1';
    function todayISO() { return new Date().toISOString().slice(0, 10); }
    function nowTimestamp() {
      const d = new Date();
      return d.toISOString().slice(0, 10) + ' ' + d.toTimeString().slice(0, 5);
    }
    function syncItemTotals(item) {
      if (!item.stockByLocation) {
        item.stockByLocation = { [item.location]: { available: Number(item.available || 0), reserved: Number(item.reserved || 0) } };
      }
      let avail = 0, res = 0, topLoc = item.location, topQty = -1;
      Object.entries(item.stockByLocation).forEach(([locName, b]) => {
        const a = Math.max(0, Number(b.available || 0));
        const r = Math.max(0, Number(b.reserved || 0));
        b.available = a; b.reserved = r;
        avail += a; res += r;
        if (a + r > topQty) { topQty = a + r; topLoc = locName; }
      });
      item.available = avail;
      item.reserved = res;
      if (topLoc) item.location = topLoc;
      return item;
    }
    function getLocStock(item, locName) {
      if (!item || !item.stockByLocation) return { available: 0, reserved: 0 };
      return item.stockByLocation[locName] || { available: 0, reserved: 0 };
    }

    const SEED_INVENTORY = [
      { id: 'INV-101', name: 'Solar Classroom Power Kits (12V)', desc: 'Portable LiFePO4 solar lighting & charging kit for rural schools', cat: 'Electronics & IT Equipment', type: 'Reusable', sku: 'ELC-SOL-101', available: 18, reserved: 4, min: 10, max: 60, uom: 'Kits', location: 'Mumbai Central Warehouse', condition: 'Good', cost: 22000, po: 'PO-2026-011', supplier: 'Sahyadri Solar & Power Systems', expiry: '', updated: '2026-12-16', status: 'In Stock', img: 'https://lh3.googleusercontent.com/aida/ALJJyrC0GYcJhJQUJ52HJJANIrPJ31ko_xbu6-ZjAgW_aNESxJWAKQcXeXRokWAGOyYnPCbfmivgqr5wRfunfwHjk4a7yPVapkI5xs8FlypwM4fhmN-RfW5Nce89Iv7mJRl9YaloYGwX_fIQdxdAT7I_D5tbhpUIu3fkUyDKs37GcWKq5JtGtmTWzeo5Kru2BQ033TDGCRl_8IC41wAnXDzGcOOGpCvAFHX4VJISKItiyzGRK6CbLQtul9m-S3J2ZUCIPGHvdLN9', notes: 'Received 10 units under partial delivery DEL-01.' },
      { id: 'INV-102', name: 'Bilingual STEM Workbooks (Grade 4-6)', desc: 'Marathi-English science and maths activity workbooks', cat: 'Educational Materials', type: 'Consumable', sku: 'EDU-WBK-102', available: 1200, reserved: 200, min: 300, max: 2500, uom: 'Sets', location: 'Nashik Distribution Center', condition: 'Good', cost: 265, po: 'PO-2026-010', supplier: 'VidyaBooks Educational Press', expiry: '', updated: '2026-12-15', status: 'In Stock', img: 'https://lh3.googleusercontent.com/aida/ALJJyrBTl5-6Q44Rnpjv7nOLLVKuF5BVgtKmbTPCwIorVp5JbA9PScOkPuyW1Z3D_9HaN_0tX9cG1r_Ca2BcO_8JadXSAYFacu1X6geE_D7m18gMwUT69DBLSMdafC7cO_v2bVS-Dca9Q9mLmwGud3CiQgr24Hx56oLD8JO9iKrcE9EgWSAhE7MR3Qfk1SAiELaxTZj07kqVzhrZ8QqzrL9-h0M8tXnPj0nKKzynnWt75mirBvNSkwgU-szIt8zeeKOcWc6Fvw', notes: 'Verified against GRN-2026-118.' },
      { id: 'INV-103', name: 'Maternal Health Diagnostic Kits', desc: 'Portable hemoglobinometer, BP cuff, and prenatal strips', cat: 'Medical & Healthcare Supplies', type: 'Consumable', sku: 'MED-MAT-103', available: 6, reserved: 2, min: 15, max: 80, uom: 'Kits', location: 'Palghar Field Clinic Site', condition: 'Good', cost: 5400, po: 'PO-2026-008', supplier: 'Nanjeevan MedTech Supplies', expiry: '2027-01-18', updated: '2026-12-14', status: 'Low Stock', img: 'https://lh3.googleusercontent.com/aida/ALJJyrAEtvTjP9jVcOqJ7qbRJEYQ-9GLbpHttSjZBhPBOh8F5a_u2srptO1v1bTR71rZYpnEIioG6C1kE_6_E32pBOBpVPpRbGwlGXnIP7gVi2niCg62N3BkCfWJdeST61xWVlXyF_2baDy9a9bjcJT5zJKzXIdD-8wE9kyUhk9gxZGFqMlFxyCBxMLVDCaAe1bPMN_cAyYnUvl7P8XQ2mDjhpJaWOLQ9wEby7DNa34LdjSbOWcHRZ1Oih2L0FsodVL8Vw', notes: 'Batch expiring Jan 2027; reorder initiated via PR-2026-003.' },
      { id: 'INV-104', name: 'Emergency Water Filtration Cartridges', desc: 'Hollow-fiber community ceramic & carbon replacement filters', cat: 'Emergency Relief Materials', type: 'Consumable', sku: 'EMG-WTR-104', available: 0, reserved: 0, min: 25, max: 150, uom: 'Units', location: 'Pune Regional Hub', condition: 'Good', cost: 1400, po: 'PO-2026-007', supplier: 'Gramin Jal Infrastructure Co.', expiry: '', updated: '2026-12-12', status: 'Out of Stock', img: 'https://lh3.googleusercontent.com/aida/ALJJyrBYb6UR6xSywKR7fTgwyQlIeUdYGjLUNrdjXH_Hh5h7JWXAtW9noywD2CqLYAdCnQWKAq1c7oBGtJJ78hTcbNiicJafxKS01b-Qk6MZn_yVjunPAlcu9uneYq-KCtGGfpt151TmxqQjAjKC2LW194P9WA3IySzHS_wisPgtfNLLgoYJELHTIJzhWM_pyHnCenbjFxlkqQjfg4t4w1dWQ1Qlj8Cr871FzoNBdYDB0FpoHgniZXgHk-SU4ddg', notes: 'Depleted after Konkan flood relief dispatch.' },
      { id: 'INV-105', name: 'Fortified Nutrition Ration Packs', desc: '14-day family dry ration & micronutrient supplement pack', cat: 'Food & Nutrition Supplies', type: 'Consumable', sku: 'FOD-RAT-105', available: 45, reserved: 10, min: 40, max: 300, uom: 'Packs', location: 'Mumbai Central Warehouse', condition: 'Good', cost: 850, po: 'PO-2026-006', supplier: 'Annapurna Agro Co-op', expiry: '2026-12-10', updated: '2026-12-11', status: 'Expired', img: 'https://lh3.googleusercontent.com/aida/ALJJyrC0GYcJhJQUJ52HJJANIrPJ31ko_xbu6-ZjAgW_aNESxJWAKQcXeXRokWAGOyYnPCbfmivgqr5wRfunfwHjk4a7yPVapkI5xs8FlypwM4fhmN-RfW5Nce89Iv7mJRl9YaloYGwX_fIQdxdAT7I_D5tbhpUIu3fkUyDKs37GcWKq5JtGtmTWzeo5Kru2BQ033TDGCRl_8IC41wAnXDzGcOOGpCvAFHX4VJISKItiyzGRK6CbLQtul9m-S3J2ZUCIPGHvdLN9', notes: 'Quarantined in Bay B pending audit write-off approval.' },
      { id: 'INV-106', name: 'Winter Thermal Blankets (Heavy)', desc: 'Wool-blend relief blankets for cold-wave shelter camps', cat: 'Clothing & Essential Goods', type: 'Reusable', sku: 'CLH-BLK-106', available: 140, reserved: 20, min: 50, max: 400, uom: 'Units', location: 'Pune Regional Hub', condition: 'Good', cost: 420, po: 'PO-2026-005', supplier: 'Deccan Looms Collective', expiry: '', updated: '2026-12-10', status: 'In Stock', img: 'https://lh3.googleusercontent.com/aida/ALJJyrC0GYcJhJQUJ52HJJANIrPJ31ko_xbu6-ZjAgW_aNESxJWAKQcXeXRokWAGOyYnPCbfmivgqr5wRfunfwHjk4a7yPVapkI5xs8FlypwM4fhmN-RfW5Nce89Iv7mJRl9YaloYGwX_fIQdxdAT7I_D5tbhpUIu3fkUyDKs37GcWKq5JtGtmTWzeo5Kru2BQ033TDGCRl_8IC41wAnXDzGcOOGpCvAFHX4VJISKItiyzGRK6CbLQtul9m-S3J2ZUCIPGHvdLN9', notes: 'Cleaned and baled for winter outreach.' },
      { id: 'INV-107', name: 'Field Water Quality Testing Kits', desc: 'Digital TDS, pH, and coliform testing field kits', cat: 'Field Equipment', type: 'Reusable', sku: 'FLD-WQT-107', available: 9, reserved: 3, min: 10, max: 35, uom: 'Kits', location: 'Mumbai Central Warehouse', condition: 'Good', cost: 6800, po: 'PO-2026-004', supplier: 'Gramin Jal Infrastructure Co.', expiry: '2027-06-30', updated: '2026-12-09', status: 'Low Stock', img: 'https://lh3.googleusercontent.com/aida/ALJJyrBYb6UR6xSywKR7fTgwyQlIeUdYGjLUNrdjXH_Hh5h7JWXAtW9noywD2CqLYAdCnQWKAq1c7oBGtJJ78hTcbNiicJafxKS01b-Qk6MZn_yVjunPAlcu9uneYq-KCtGGfpt151TmxqQjAjKC2LW194P9WA3IySzHS_wisPgtfNLLgoYJELHTIJzhWM_pyHnCenbjFxlkqQjfg4t4w1dWQ1Qlj8Cr871FzoNBdYDB0FpoHgniZXgHk-SU4ddg', notes: 'Reagent strips valid through June 2027.' },
      { id: 'INV-108', name: 'A4 Recycled Paper & Printer Toner', desc: 'Office documentation paper reams and laser toner packs', cat: 'Office Supplies', type: 'Consumable', sku: 'OFF-PAP-108', available: 64, reserved: 5, min: 20, max: 150, uom: 'Boxes', location: 'Vidya Setu HQ Office', condition: 'Good', cost: 1150, po: 'PO-2026-003', supplier: 'GreenPrint Stationers', expiry: '', updated: '2026-12-08', status: 'In Stock', img: 'https://lh3.googleusercontent.com/aida/ALJJyrC0GYcJhJQUJ52HJJANIrPJ31ko_xbu6-ZjAgW_aNESxJWAKQcXeXRokWAGOyYnPCbfmivgqr5wRfunfwHjk4a7yPVapkI5xs8FlypwM4fhmN-RfW5Nce89Iv7mJRl9YaloYGwX_fIQdxdAT7I_D5tbhpUIu3fkUyDKs37GcWKq5JtGtmTWzeo5Kru2BQ033TDGCRl_8IC41wAnXDzGcOOGpCvAFHX4VJISKItiyzGRK6CbLQtul9m-S3J2ZUCIPGHvdLN9', notes: 'Standard HQ stationery stock.' },
      { id: 'INV-109', name: 'Foldable Classroom Dual-Desks', desc: 'Powder-coated steel & bamboo dual student desks', cat: 'Furniture & Infrastructure', type: 'Fixed Asset', sku: 'FRN-DSK-109', available: 32, reserved: 8, min: 15, max: 120, uom: 'Units', location: 'Nashik Distribution Center', condition: 'Good', cost: 4800, po: 'PO-2026-002', supplier: 'Sahyadri Wood & Steel', expiry: '', updated: '2026-12-05', status: 'In Stock', img: 'https://lh3.googleusercontent.com/aida/ALJJyrBTl5-6Q44Rnpjv7nOLLVKuF5BVgtKmbTPCwIorVp5JbA9PScOkPuyW1Z3D_9HaN_0tX9cG1r_Ca2BcO_8JadXSAYFacu1X6geE_D7m18gMwUT69DBLSMdafC7cO_v2bVS-Dca9Q9mLmwGud3CiQgr24Hx56oLD8JO9iKrcE9EgWSAhE7MR3Qfk1SAiELaxTZj07kqVzhrZ8QqzrL9-h0M8tXnPj0nKKzynnWt75mirBvNSkwgU-szIt8zeeKOcWc6Fvw', notes: 'Ready for Phase 2 learning center rollout.' },
      { id: 'INV-110', name: 'Heavy-Duty Storage Tarpaulins & Straps', desc: 'Weatherproof warehouse & transit packaging supplies', cat: 'Other Supplies', type: 'Reusable', sku: 'OTH-TRP-110', available: 28, reserved: 0, min: 10, max: 80, uom: 'Units', location: 'Mumbai Central Warehouse', condition: 'Good', cost: 950, po: 'PO-2026-001', supplier: 'Konkan Logistics Supply', expiry: '', updated: '2026-12-04', status: 'In Stock', img: 'https://lh3.googleusercontent.com/aida/ALJJyrC0GYcJhJQUJ52HJJANIrPJ31ko_xbu6-ZjAgW_aNESxJWAKQcXeXRokWAGOyYnPCbfmivgqr5wRfunfwHjk4a7yPVapkI5xs8FlypwM4fhmN-RfW5Nce89Iv7mJRl9YaloYGwX_fIQdxdAT7I_D5tbhpUIu3fkUyDKs37GcWKq5JtGtmTWzeo5Kru2BQ033TDGCRl_8IC41wAnXDzGcOOGpCvAFHX4VJISKItiyzGRK6CbLQtul9m-S3J2ZUCIPGHvdLN9', notes: 'Used for monsoon-safe pallet wrapping.' }
    ];

    const SEED_MOVEMENTS = [
      { id: 'TXN-501', dir: 'Inward', itemId: 'INV-101', itemName: 'Solar Classroom Power Kits (12V)', qty: 10, loc: 'Mumbai Central Warehouse', sourceOrProg: 'Sahyadri Solar & Power Systems', poOrDoc: 'PO-2026-011 / GRN-401', by: 'Rohan Mehta', date: '2026-12-16', cond: 'Good', notes: 'Partial delivery verified; 5 kits remaining on PO.' },
      { id: 'TXN-502', dir: 'Outward', itemId: 'INV-102', itemName: 'Bilingual STEM Workbooks (Grade 4-6)', qty: 150, loc: 'Nashik Distribution Center → Igatpuri Schools', sourceOrProg: 'Rural Digital Learning (Meera Nair)', poOrDoc: 'REQ-2026-88', by: 'Vikram Kulkarni', date: '2026-12-15', cond: 'Verified', notes: 'Issued for 3 cluster primary schools.' },
      { id: 'TXN-503', dir: 'Outward', itemId: 'INV-104', itemName: 'Emergency Water Filtration Cartridges', qty: 20, loc: 'Pune Regional Hub → Chiplun Relief Camp', sourceOrProg: 'Konkan Flood Response (Dr. Kavita Rao)', poOrDoc: 'REQ-2026-85', by: 'Ananya Sharma', date: '2026-12-12', cond: 'Verified', notes: 'Emergency dispatch; depleted Pune hub balance.' }
    ];

    const SEED_TRANSFERS = [
      { id: 'TRF-301', itemId: 'INV-106', itemName: 'Winter Thermal Blankets (Heavy)', qty: 40, src: 'Pune Regional Hub', dst: 'Nashik Distribution Center', reqBy: 'Meera Nair', appBy: 'Rohan Mehta', status: 'Approved & Completed', date: '2026-12-13' },
      { id: 'TRF-302', itemId: 'INV-101', itemName: 'Solar Classroom Power Kits (12V)', qty: 4, src: 'Mumbai Central Warehouse', dst: 'Palghar Field Clinic Site', reqBy: 'Dr. Kavita Rao', appBy: 'Pending Approval', status: 'Pending Approval', date: '2026-12-17' }
    ];

    const SEED_ASSETS = [
      { id: 'AST-001', name: 'Dell Latitude 5440 Field Laptop', cat: 'Laptops', serial: 'DL5440-IND-8821', purchaseDate: '2025-03-14', value: 74000, location: 'Vidya Setu HQ Office', person: 'Meera Nair', dept: 'Education Delivery', condition: 'Good', warranty: '2028-03-14', lastMaint: '2026-09-10', nextMaint: '2027-03-10', status: 'Assigned', dueReturn: '2026-12-10', timeline: [{ date: '2026-04-01', event: 'Assigned to Meera Nair (Education Delivery)' }, { date: '2026-09-10', event: 'Preventive SSD & battery check completed' }] },
      { id: 'AST-002', name: 'Mahindra Bolero Mobile Clinic Van', cat: 'Vehicles', serial: 'MH04-VS-4492', purchaseDate: '2024-06-20', value: 980000, location: 'Palghar Field Clinic Site', person: 'Dr. Kavita Rao', dept: 'Community Health', condition: 'Needs Repair', warranty: '2027-06-20', lastMaint: '2026-06-15', nextMaint: '2026-12-15', status: 'Under Maintenance', dueReturn: '', timeline: [{ date: '2024-07-01', event: 'Commissioned for Palghar Mobile Health Unit' }, { date: '2026-12-14', event: 'Reported suspension & alternator service required' }] },
      { id: 'AST-003', name: 'Epson EB-E01 Field Projector', cat: 'Projectors', serial: 'EPS-PRJ-2049', purchaseDate: '2025-08-05', value: 38500, location: 'Nashik Distribution Center', person: 'Unassigned', dept: 'Education Delivery', condition: 'Excellent', warranty: '2027-08-05', lastMaint: '2026-10-01', nextMaint: '2027-04-01', status: 'Available', dueReturn: '', timeline: [{ date: '2025-08-10', event: 'Logged into Nashik Distribution Center asset pool' }] },
      { id: 'AST-004', name: 'Philips Portable Ultrasound Scanner', cat: 'Medical equipment', serial: 'PHL-MED-9910', purchaseDate: '2025-01-12', value: 245000, location: 'Palghar Field Clinic Site', person: 'Dr. Kavita Rao', dept: 'Community Health', condition: 'Good', warranty: '2028-01-12', lastMaint: '2026-11-05', nextMaint: '2027-05-05', status: 'Assigned', dueReturn: '', timeline: [{ date: '2025-01-20', event: 'Assigned to Palghar Maternal Health Clinic' }, { date: '2026-11-05', event: 'Annual probe calibration passed' }] },
      { id: 'AST-005', name: 'Motorola VHF Field Radio Set (Pair)', cat: 'Communication devices', serial: 'MOT-VHF-3104', purchaseDate: '2024-11-18', value: 29000, location: 'Pune Regional Hub', person: 'Vikram Kulkarni', dept: 'Emergency Response', condition: 'Damaged / Unusable', warranty: '2026-11-18', lastMaint: '2026-05-20', nextMaint: '2026-11-20', status: 'Damaged / Missing', dueReturn: '2026-12-01', timeline: [{ date: '2026-12-02', event: 'Reported antenna housing cracked during Konkan drill' }] }
    ];

    const SEED_MAINT = [
      { id: 'MNT-201', assetId: 'AST-002', assetName: 'Mahindra Bolero Mobile Clinic Van', issue: 'Front suspension bushing & alternator belt replacement', cat: 'Vehicle Servicing', reportedBy: 'Dr. Kavita Rao', tech: 'Sahyadri Auto Workshop', priority: 'Critical', reportDate: '2026-12-14', expectedDate: '2026-12-16', estCost: 14500, actCost: 0, status: 'In Progress' },
      { id: 'MNT-202', assetId: 'AST-005', assetName: 'Motorola VHF Field Radio Set (Pair)', issue: 'Cracked antenna housing & battery cell replacement', cat: 'Hardware Repair', reportedBy: 'Vikram Kulkarni', tech: 'Deccan Comms Service', priority: 'High', reportDate: '2026-12-02', expectedDate: '2026-12-22', estCost: 4200, actCost: 0, status: 'Awaiting Parts' },
      { id: 'MNT-203', assetId: 'AST-004', assetName: 'Philips Portable Ultrasound Scanner', issue: 'Scheduled semi-annual probe calibration', cat: 'Calibration', reportedBy: 'Ananya Sharma', tech: 'Nanjeevan MedTech Engineers', priority: 'Medium', reportDate: '2026-11-01', expectedDate: '2026-11-05', estCost: 3500, actCost: 3500, status: 'Completed' }
    ];

    const SEED_AUDITS = [
      { id: 'AUD-2026-08', name: 'Q4 Mumbai Warehouse Cycle Count', loc: 'Mumbai Central Warehouse', scope: 'Electronics, Food & Field Equipment', auditor: 'Suresh Menon (Auditor)', planned: '2026-12-10', actual: '2026-12-11', itemId: 'INV-105', counted: 43, systemQty: 45, discrepancies: 2, status: 'Submitted for Review', report: '2 ration packs found damaged/expired in Bay B; awaiting Super Admin write-off approval.' },
      { id: 'AUD-2026-07', name: 'Nashik Center Educational Stock Audit', loc: 'Nashik Distribution Center', scope: 'Educational Materials & Furniture', auditor: 'Suresh Menon (Auditor)', planned: '2026-11-25', actual: '2026-11-25', itemId: 'INV-102', counted: 1200, systemQty: 1200, discrepancies: 0, status: 'Approved & Adjusted', report: '100% match verified against GRN-2026-118.' }
    ];

    const SEED_ACTIVITY = [
      { ts: '2026-12-17 11:20', user: 'Dr. Kavita Rao', action: 'Location Transfer', target: 'INV-101 Solar Classroom Power Kits', prev: 'Mumbai: 18', next: 'Req 4 -> Palghar', reason: 'Field clinic backup power', ref: 'TRF-302' },
      { ts: '2026-12-16 16:05', user: 'Rohan Mehta', action: 'Stock Addition', target: 'INV-101 Solar Classroom Power Kits', prev: '8 Kits', next: '18 Kits', reason: 'Partial delivery from PO-2026-011', ref: 'TXN-501' },
      { ts: '2026-12-15 14:30', user: 'Vikram Kulkarni', action: 'Stock Deduction', target: 'INV-102 Bilingual STEM Workbooks', prev: '1350 Sets', next: '1200 Sets', reason: 'Issued to Igatpuri Schools', ref: 'TXN-502' },
      { ts: '2026-12-14 09:45', user: 'Dr. Kavita Rao', action: 'Maintenance Update', target: 'AST-002 Mobile Clinic Van', prev: 'Assigned', next: 'Under Maintenance', reason: 'Suspension & alternator repair', ref: 'MNT-201' },
      { ts: '2026-12-11 17:15', user: 'Suresh Menon', action: 'Inventory Adjustment', target: 'INV-105 Fortified Ration Packs', prev: '45 Packs', next: '43 Counted (Pending)', reason: 'Q4 Cycle Count variance', ref: 'AUD-2026-08' }
    ];

    function cloneSeed(arr) { return JSON.parse(JSON.stringify(arr)); }
    function loadState() {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && Array.isArray(parsed.inventoryItems)) return parsed;
        }
      } catch (e) {}
      return {
        inventoryItems: cloneSeed(SEED_INVENTORY),
        stockMovements: cloneSeed(SEED_MOVEMENTS),
        transfers: cloneSeed(SEED_TRANSFERS),
        assets: cloneSeed(SEED_ASSETS),
        maintenanceTickets: cloneSeed(SEED_MAINT),
        audits: cloneSeed(SEED_AUDITS),
        activityLog: cloneSeed(SEED_ACTIVITY)
      };
    }
    const state = loadState();
    let inventoryItems = state.inventoryItems.map(syncItemTotals);
    let stockMovements = state.stockMovements;
    let transfers = state.transfers;
    let assets = state.assets;
    let maintenanceTickets = state.maintenanceTickets;
    let audits = state.audits;
    let activityLog = state.activityLog;

    function saveState() {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify({
          inventoryItems, stockMovements, transfers, assets, maintenanceTickets, audits, activityLog
        }));
      } catch (e) {}
    }

    // ---------- ROLE PERMISSIONS ----------
    const ROLE_CAPS = {
      'Super Admin': { view: true, editItems: true, stockMove: true, transferApprove: true, assetManage: true, maintManage: true, auditSubmit: true, auditApprove: true, archive: true, label: 'Full Operational & Approval Control' },
      'NGO Admin': { view: true, editItems: true, stockMove: true, transferApprove: true, assetManage: true, maintManage: true, auditSubmit: false, auditApprove: true, archive: true, label: 'Organisation-wide Operations & Approvals' },
      'Inventory Manager': { view: true, editItems: true, stockMove: true, transferApprove: true, assetManage: false, maintManage: false, auditSubmit: false, auditApprove: false, archive: true, label: 'Stock, Categories & Location Transfers' },
      'Warehouse Officer': { view: true, editItems: false, stockMove: true, transferApprove: false, assetManage: false, maintManage: false, auditSubmit: false, auditApprove: false, archive: false, label: 'Authorized Stock Inward & Outward' },
      'Asset Manager': { view: true, editItems: false, stockMove: false, transferApprove: false, assetManage: true, maintManage: true, auditSubmit: false, auditApprove: false, archive: false, label: 'Asset Custody, Returns & Maintenance' },
      'Finance Officer': { view: true, editItems: false, stockMove: false, transferApprove: false, assetManage: false, maintManage: false, auditSubmit: false, auditApprove: false, archive: false, label: 'Valuation, Reports & PO Reconciliation' },
      'Programme Manager': { view: true, editItems: false, stockMove: true, transferApprove: false, assetManage: false, maintManage: false, auditSubmit: false, auditApprove: false, archive: false, label: 'Programme Stock Issuance Requests' },
      'Auditor': { view: true, editItems: false, stockMove: false, transferApprove: false, assetManage: false, maintManage: false, auditSubmit: true, auditApprove: false, archive: false, label: 'Physical Audit Inspection & Findings' },
      'Read-only Viewer': { view: true, editItems: false, stockMove: false, transferApprove: false, assetManage: false, maintManage: false, auditSubmit: false, auditApprove: false, archive: false, label: 'View-Only & Export Access' }
    };

    function can(cap) { return Boolean(ROLE_CAPS[currentRole] && ROLE_CAPS[currentRole][cap]); }

    // ---------- HELPERS ----------
    function esc(v) {
      return String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }
    function fmtINR(n) { return 'INR ' + Number(n || 0).toLocaleString('en-IN'); }
    function showToast(msg) {
      const b = document.getElementById('toast-banner');
      document.getElementById('toast-text').textContent = msg;
      b.hidden = false;
      clearTimeout(b._t);
      b._t = setTimeout(() => { b.hidden = true; }, 3800);
    }
    function showErr(id, msg) {
      const el = document.getElementById(id);
      if (!el) return;
      el.textContent = msg;
      el.hidden = false;
    }
    function clearErr(id) {
      const el = document.getElementById(id);
      if (el) { el.textContent = ''; el.hidden = true; }
    }
    function logActivity(action, target, prev, next, reason, ref) {
      activityLog.unshift({
        ts: nowTimestamp(),
        user: currentRole,
        action, target, prev, next, reason, ref
      });
    }
    function computeItemStatus(item) {
      if (item.status === 'Archived') return 'Archived';
      if (item.expiry && item.expiry < todayISO()) return 'Expired';
      if (item.available <= 0) return 'Out of Stock';
      if (item.available <= item.min) return 'Low Stock';
      return 'In Stock';
    }
    function statusBadge(status) {
      const map = {
        'In Stock': 'bg-light-primary-container text-light-on-primary-container',
        'Available': 'bg-light-primary-container text-light-on-primary-container',
        'Operational': 'bg-light-primary-container text-light-on-primary-container',
        'Completed': 'bg-light-primary-container text-light-on-primary-container',
        'Approved & Completed': 'bg-light-primary-container text-light-on-primary-container',
        'Approved & Adjusted': 'bg-light-primary-container text-light-on-primary-container',
        'Low Stock': 'bg-light-tertiary-container text-light-on-tertiary-container',
        'Near Capacity': 'bg-light-tertiary-container text-light-on-tertiary-container',
        'Assigned': 'bg-light-secondary-container text-light-on-secondary-container',
        'Pending Approval': 'bg-light-tertiary-container text-light-on-tertiary-container',
        'Submitted for Review': 'bg-light-tertiary-container text-light-on-tertiary-container',
        'In Progress': 'bg-light-secondary-container text-light-on-secondary-container',
        'Awaiting Parts': 'bg-light-tertiary-container text-light-on-tertiary-container',
        'Under Maintenance': 'bg-light-tertiary-container text-light-on-tertiary-container',
        'Out of Stock': 'bg-light-error-container text-light-on-error-container',
        'Expired': 'bg-light-error-container text-light-on-error-container',
        'Damaged / Missing': 'bg-light-error-container text-light-on-error-container',
        'Archived': 'bg-light-surface-container-high text-light-on-surface-variant',
        'Retired': 'bg-light-surface-container-high text-light-on-surface-variant',
        'Cancelled': 'bg-light-surface-container-high text-light-on-surface-variant'
      };
      const cls = map[status] || 'bg-light-surface-container text-light-on-surface';
      return `<span class="inline-flex items-center px-2.5 py-0.5 rounded-full font-label text-label-sm whitespace-nowrap ${cls}">${esc(status)}</span>`;
    }

    // ---------- MODAL MANAGEMENT & ACCESSIBILITY ----------
    function openModal(id) {
      const m = document.getElementById(id);
      if (!m) return;
      lastFocusedEl = document.activeElement;
      m.hidden = false;
      const focusable = m.querySelector('button, input, select, textarea, [tabindex]:not([tabindex="-1"])');
      if (focusable) focusable.focus();
    }
    function closeModal(id) {
      const m = document.getElementById(id);
      if (!m) return;
      m.hidden = true;
      if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') lastFocusedEl.focus();
    }
    document.querySelectorAll('[data-close-modal]').forEach(btn => {
      btn.addEventListener('click', () => closeModal(btn.getAttribute('data-close-modal')));
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        const openM = Array.from(document.querySelectorAll('[role="dialog"]')).find(d => !d.hidden);
        if (openM) closeModal(openM.id);
      }
      if (e.key === 'Tab') {
        const openM = Array.from(document.querySelectorAll('[role="dialog"]')).find(d => !d.hidden);
        if (!openM) return;
        const focusables = Array.from(openM.querySelectorAll('button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href]')).filter(el => el.offsetParent !== null);
        if (!focusables.length) return;
        const first = focusables[0], last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });

    // ---------- ALERTS COMPUTATION ----------
    function computeAlerts() {
      const list = [];
      inventoryItems.forEach(it => {
        const st = computeItemStatus(it);
        if (st === 'Out of Stock') list.push({ id: 'ALT-' + it.id, priority: 'Critical', kind: 'Out of Stock', title: `${it.name} (${it.id})`, detail: `0 ${it.uom} available at ${it.location} (Min: ${it.min}).`, targetType: 'item', targetId: it.id });
        else if (st === 'Expired') list.push({ id: 'ALT-' + it.id, priority: 'Critical', kind: 'Expired Item', title: `${it.name} (${it.id})`, detail: `Expired on ${it.expiry} at ${it.location}; quarantine & audit required.`, targetType: 'item', targetId: it.id });
        else if (st === 'Low Stock') list.push({ id: 'ALT-' + it.id, priority: 'High', kind: 'Low Stock', title: `${it.name} (${it.id})`, detail: `${it.available} ${it.uom} left (Min threshold: ${it.min}) at ${it.location}.`, targetType: 'item', targetId: it.id });
        else if (it.expiry && it.expiry <= '2027-02-15') list.push({ id: 'ALT-EXP-' + it.id, priority: 'Medium', kind: 'Expiring Soon', title: `${it.name} (${it.id})`, detail: `Batch expires ${it.expiry} at ${it.location}.`, targetType: 'item', targetId: it.id });
      });
      const today = todayISO();
      assets.forEach(a => {
        if (a.status === 'Damaged / Missing') list.push({ id: 'ALT-' + a.id, priority: 'High', kind: 'Damaged Asset', title: `${a.name} (${a.id})`, detail: `Reported ${a.condition} at ${a.location}.`, targetType: 'asset', targetId: a.id });
        if (a.dueReturn && a.dueReturn < today && a.status === 'Assigned') list.push({ id: 'ALT-RET-' + a.id, priority: 'High', kind: 'Overdue Return', title: `${a.name} (${a.id})`, detail: `Assigned to ${a.person}; return was due ${a.dueReturn}.`, targetType: 'asset', targetId: a.id });
      });
      maintenanceTickets.forEach(m => {
        if (m.status !== 'Completed' && m.status !== 'Cancelled' && m.expectedDate < today) {
          list.push({ id: 'ALT-' + m.id, priority: 'Critical', kind: 'Maintenance Overdue', title: `${m.assetName} (${m.id})`, detail: `Expected completion ${m.expectedDate}; status: ${m.status}.`, targetType: 'maint', targetId: m.id });
        }
      });
      return list;
    }

    // ---------- RENDERING FUNCTIONS ----------
    function renderKPIs() {
      const activeItems = inventoryItems.filter(i => i.status !== 'Archived');
      const totalStockUnits = activeItems.reduce((s, i) => s + i.available, 0);
      const stockValue = activeItems.reduce((s, i) => s + (i.available * i.cost), 0);
      const assetValue = assets.filter(a => a.status !== 'Retired').reduce((s, a) => s + a.value, 0);
      const lowOrOut = activeItems.filter(i => ['Low Stock', 'Out of Stock', 'Expired'].includes(computeItemStatus(i))).length;
      const assignedAssets = assets.filter(a => a.status === 'Assigned').length;
      const openMaint = maintenanceTickets.filter(m => !['Completed', 'Cancelled'].includes(m.status)).length;

      const cards = [
        { label: 'Total Inventory Items', val: activeItems.length, sub: `${CATEGORIES.length} active categories`, icon: 'inventory_2', tone: 'text-light-primary', pill: 'Catalogued' },
        { label: 'Total Asset Value', val: fmtINR(stockValue + assetValue), sub: `Stock + ${assets.length} reusable assets`, icon: 'account_balance', tone: 'text-light-primary', pill: 'Verified' },
        { label: 'Available Stock', val: totalStockUnits.toLocaleString('en-IN'), sub: `${activeItems.reduce((s,i)=>s+i.reserved,0)} units reserved`, icon: 'layers', tone: 'text-light-secondary', pill: 'Across 5 Sites' },
        { label: 'Low Stock Alerts', val: lowOrOut, sub: 'Low, out-of-stock, or expired', icon: 'warning', tone: lowOrOut > 0 ? 'text-light-error' : 'text-light-primary', pill: lowOrOut > 0 ? 'Action Needed' : 'Healthy' },
        { label: 'Assets Assigned', val: `${assignedAssets} / ${assets.length}`, sub: `${assets.filter(a=>a.status==='Available').length} available in pool`, icon: 'devices', tone: 'text-light-primary', pill: 'Tracked Custody' },
        { label: 'Maintenance Required', val: openMaint, sub: `${maintenanceTickets.filter(m=>m.priority==='Critical' && m.status!=='Completed').length} critical ticket(s)`, icon: 'build_circle', tone: openMaint > 0 ? 'text-light-tertiary' : 'text-light-primary', pill: openMaint > 0 ? 'In Queue' : 'Clear' }
      ];

      document.getElementById('kpi-grid').innerHTML = cards.map(c => `
        <article class="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant p-4 flex flex-col justify-between gap-2 h-full">
          <div class="flex items-center justify-between gap-2">
            <span class="font-label text-label-sm text-light-on-surface-variant">${esc(c.label)}</span>
            <span class="material-symbols-outlined text-title-lg ${c.tone}" aria-hidden="true">${c.icon}</span>
          </div>
          <p class="font-headline text-headline-md text-light-on-surface tabular-nums">${esc(c.val)}</p>
          <div class="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-light-outline-variant/60">
            <span class="font-body text-label-sm text-light-on-surface-variant">${esc(c.sub)}</span>
            <span class="px-2 py-0.5 rounded-full bg-light-surface-container text-light-on-surface font-label text-label-sm shrink-0">${esc(c.pill)}</span>
          </div>
        </article>
      `).join('');
    }

    function renderCategories() {
      const selectedCat = document.getElementById('inv-filter-cat').value;
      document.getElementById('categories-grid').innerHTML = CATEGORIES.map(c => {
        const items = inventoryItems.filter(i => i.cat === c.id && i.status !== 'Archived');
        const units = items.reduce((s, i) => s + i.available, 0);
        const val = items.reduce((s, i) => s + (i.available * i.cost), 0);
        const isSel = selectedCat === c.id;
        return `
          <button type="button" data-cat-pick="${esc(c.id)}" class="text-left p-3.5 rounded-xl border transition-colors flex flex-col justify-between gap-2 ${isSel ? 'bg-light-primary-container border-light-primary' : 'bg-light-surface-container-low border-light-outline-variant hover:bg-light-surface-container'}">
            <div class="flex items-center justify-between gap-2">
              <span class="material-symbols-outlined text-title-lg text-light-primary" aria-hidden="true">${c.icon}</span>
              <span class="font-label text-label-sm tabular-nums text-light-on-surface-variant">${items.length} SKU(s)</span>
            </div>
            <div>
              <p class="font-label text-label-md text-light-on-surface">${esc(c.id)}</p>
              <p class="font-body text-label-sm text-light-on-surface-variant line-clamp-2">${esc(c.desc)}</p>
            </div>
            <div class="flex items-center justify-between text-label-sm font-label text-light-primary pt-1 border-t border-light-outline-variant/60 tabular-nums">
              <span>${units.toLocaleString('en-IN')} units</span>
              <span>${fmtINR(val)}</span>
            </div>
          </button>
        `;
      }).join('');

      document.querySelectorAll('[data-cat-pick]').forEach(btn => {
        btn.addEventListener('click', () => {
          document.getElementById('inv-filter-cat').value = btn.getAttribute('data-cat-pick');
          invPage = 1;
          renderCategories();
          renderInventoryTable();
          document.getElementById('inventory-table-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      });
    }

    function renderInventoryTable() {
      const q = (document.getElementById('inv-search').value || '').trim().toLowerCase();
      const fCat = document.getElementById('inv-filter-cat').value;
      const fLoc = document.getElementById('inv-filter-loc').value;
      const fType = document.getElementById('inv-filter-type').value;
      const fStatus = document.getElementById('inv-filter-status').value;

      let filtered = inventoryItems.filter(it => {
        const st = computeItemStatus(it);
        if (q && !(`${it.id} ${it.name} ${it.sku}`.toLowerCase().includes(q))) return false;
        if (fCat !== 'All' && it.cat !== fCat) return false;
        if (fLoc !== 'All' && it.location !== fLoc) return false;
        if (fType !== 'All' && it.type !== fType) return false;
        if (fStatus !== 'All' && st !== fStatus) return false;
        return true;
      });

      filtered.sort((a, b) => {
        let va = a[invSort.key], vb = b[invSort.key];
        if (invSort.key === 'available') { va = Number(a.available); vb = Number(b.available); }
        if (va < vb) return invSort.dir === 'asc' ? -1 : 1;
        if (va > vb) return invSort.dir === 'asc' ? 1 : -1;
        return 0;
      });

      const totalPages = Math.max(1, Math.ceil(filtered.length / INV_PAGE_SIZE));
      if (invPage > totalPages) invPage = totalPages;
      const start = (invPage - 1) * INV_PAGE_SIZE;
      const pageItems = filtered.slice(start, start + INV_PAGE_SIZE);

      const tbody = document.getElementById('inventory-tbody');
      if (!pageItems.length) {
        tbody.innerHTML = `<tr><td colspan="11" class="py-8 text-center text-light-on-surface-variant">No inventory items match the selected filters.</td></tr>`;
      } else {
        tbody.innerHTML = pageItems.map(it => {
          const st = computeItemStatus(it);
          return `
            <tr class="hover:bg-light-surface-container-low/60">
              <td class="py-3 px-3 font-mono text-label-sm text-light-primary whitespace-nowrap">${esc(it.id)}</td>
              <td class="py-3 px-3">
                <p class="font-label text-label-md text-light-on-surface">${esc(it.name)}</p>
                <p class="font-mono text-label-sm text-light-on-surface-variant">${esc(it.sku)} · ${fmtINR(it.cost)}/${esc(it.uom)}</p>
              </td>
              <td class="py-3 px-3">
                <p class="text-body-sm text-light-on-surface">${esc(it.cat)}</p>
                <span class="inline-block px-2 py-0.5 rounded bg-light-surface-container text-label-sm font-label text-light-on-surface-variant">${esc(it.type)}</span>
              </td>
              <td class="py-3 px-3 text-right font-label text-label-md tabular-nums">${it.available.toLocaleString('en-IN')} <span class="text-label-sm font-body text-light-on-surface-variant">${esc(it.uom)}</span></td>
              <td class="py-3 px-3 text-right tabular-nums text-light-on-surface-variant">${it.reserved}</td>
              <td class="py-3 px-3 text-right tabular-nums text-light-on-surface-variant">${it.min}</td>
              <td class="py-3 px-3 text-body-sm">${esc(it.location)}</td>
              <td class="py-3 px-3 text-body-sm">${esc(it.condition)}</td>
              <td class="py-3 px-3 text-body-sm tabular-nums whitespace-nowrap">${esc(it.updated)}</td>
              <td class="py-3 px-3">${statusBadge(st)}</td>
              <td class="py-3 px-3 text-right whitespace-nowrap">
                <div class="inline-flex items-center gap-1">
                  <button type="button" data-inv-view="${esc(it.id)}" class="px-2.5 py-1 rounded-full border border-light-outline-variant font-label text-label-sm hover:bg-light-surface-container">View</button>
                  <button type="button" data-inv-edit="${esc(it.id)}" class="px-2.5 py-1 rounded-full border border-light-outline-variant font-label text-label-sm hover:bg-light-surface-container">Edit</button>
                  <button type="button" data-inv-stock="${esc(it.id)}" class="px-2.5 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">Stock</button>
                  ${it.status !== 'Archived' ? `<button type="button" data-inv-archive="${esc(it.id)}" class="px-2.5 py-1 rounded-full text-light-error hover:bg-light-error-container font-label text-label-sm">Archive</button>` : ''}
                </div>
              </td>
            </tr>
          `;
        }).join('');
      }

      document.getElementById('inv-pagination-info').textContent = `Showing ${pageItems.length} of ${filtered.length} items`;
      document.getElementById('inv-page-num').textContent = `Page ${invPage} / ${totalPages}`;
      document.getElementById('inv-prev-page').disabled = invPage <= 1;
      document.getElementById('inv-next-page').disabled = invPage >= totalPages;

      tbody.querySelectorAll('[data-inv-view]').forEach(b => b.addEventListener('click', () => openItemDetail(b.getAttribute('data-inv-view'))));
      tbody.querySelectorAll('[data-inv-edit]').forEach(b => b.addEventListener('click', () => openEditItem(b.getAttribute('data-inv-edit'))));
      tbody.querySelectorAll('[data-inv-stock]').forEach(b => b.addEventListener('click', () => {
        if (!can('stockMove')) return showToast(`Role "${currentRole}" cannot record stock movements.`);
        document.getElementById('out-item').value = b.getAttribute('data-inv-stock');
        clearErr('out-error');
        openModal('outward-modal');
      }));
      tbody.querySelectorAll('[data-inv-archive]').forEach(b => b.addEventListener('click', () => {
        if (!can('archive')) return showToast(`Role "${currentRole}" is not authorized to archive inventory items.`);
        const id = b.getAttribute('data-inv-archive');
        const it = inventoryItems.find(x => x.id === id);
        if (!it) return;
        document.getElementById('cfm-message').textContent = `Archive ${it.name} (${it.id})? Archived items remain in audit history but are excluded from active stock counts.`;
        pendingConfirmFn = () => {
          const prev = it.status;
          it.status = 'Archived';
          it.updated = '2026-12-18';
          logActivity('Item Edit', `${it.id} ${it.name}`, prev, 'Archived', 'Item archived by authorized admin', it.id);
          refreshAll();
          showToast(`${it.id} archived.`);
        };
        openModal('confirm-modal');
      }));
    }

    function openItemDetail(id) {
      const it = inventoryItems.find(x => x.id === id);
      if (!it) return;
      syncItemTotals(it);
      const st = computeItemStatus(it);
      const locBreakdown = Object.entries(it.stockByLocation || {}).map(([locName, b]) =>
        `<li class="flex justify-between"><span>${esc(locName)}</span><strong class="tabular-nums">${b.available} avail · ${b.reserved} res</strong></li>`
      ).join('');
      document.getElementById('idm-title').textContent = `${it.name} (${it.id})`;
      document.getElementById('idm-body').innerHTML = `
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 items-start">
          <img src="${esc(it.img)}" alt="${esc(it.name)}" class="w-full h-36 object-cover rounded-lg border border-light-outline-variant">
          <div class="sm:col-span-2 space-y-2">
            <div class="flex flex-wrap items-center gap-2">${statusBadge(st)} <span class="px-2.5 py-0.5 rounded-full bg-light-surface-container font-label text-label-sm">${esc(it.type)}</span> <span class="font-mono text-label-sm text-light-on-surface-variant">${esc(it.sku)}</span></div>
            <p class="text-body-sm text-light-on-surface">${esc(it.desc)}</p>
            <div class="grid grid-cols-2 gap-2 pt-2 text-label-sm">
              <div><span class="text-light-on-surface-variant">Total Available:</span> <strong class="tabular-nums">${it.available} ${esc(it.uom)}</strong></div>
              <div><span class="text-light-on-surface-variant">Total Reserved:</span> <strong class="tabular-nums">${it.reserved} ${esc(it.uom)}</strong></div>
              <div><span class="text-light-on-surface-variant">Min / Max:</span> <strong class="tabular-nums">${it.min} / ${it.max}</strong></div>
              <div><span class="text-light-on-surface-variant">Unit Cost:</span> <strong class="tabular-nums">${fmtINR(it.cost)}</strong></div>
              <div><span class="text-light-on-surface-variant">Primary Location:</span> <strong>${esc(it.location)}</strong></div>
              <div><span class="text-light-on-surface-variant">PO / Supplier:</span> <strong>${esc(it.po || '—')} · ${esc(it.supplier || '—')}</strong></div>
              <div><span class="text-light-on-surface-variant">Expiry:</span> <strong>${esc(it.expiry || 'Non-perishable')}</strong></div>
              <div><span class="text-light-on-surface-variant">Last Updated:</span> <strong>${esc(it.updated)}</strong></div>
            </div>
            <div class="p-2.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-label-sm space-y-1">
              <strong class="block text-light-primary">Stock by Location:</strong>
              <ul class="space-y-0.5">${locBreakdown}</ul>
            </div>
            <p class="p-2.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-label-sm"><strong>Notes:</strong> ${esc(it.notes || 'No additional notes.')}</p>
          </div>
        </div>
      `;
      openModal('item-detail-modal');
    }

    function openEditItem(id) {
      if (!can('editItems')) return showToast(`Role "${currentRole}" cannot edit inventory items.`);
      const it = inventoryItems.find(x => x.id === id);
      if (!it) return;
      clearErr('item-form-error');
      document.getElementById('item-modal-title').textContent = `Edit Inventory Item — ${it.id}`;
      document.getElementById('if-edit-id').value = it.id;
      document.getElementById('if-name').value = it.name;
      document.getElementById('if-desc').value = it.desc;
      document.getElementById('if-cat').value = it.cat;
      document.getElementById('if-type').value = it.type;
      document.getElementById('if-sku').value = it.sku;
      document.getElementById('if-uom').value = it.uom;
      document.getElementById('if-qty').value = it.available;
      document.getElementById('if-qty').disabled = true;
      document.getElementById('if-loc').disabled = true;
      document.getElementById('if-qty-lock-note').hidden = false;
      document.getElementById('if-cost').value = it.cost;
      document.getElementById('if-min').value = it.min;
      document.getElementById('if-max').value = it.max;
      document.getElementById('if-loc').value = it.location;
      document.getElementById('if-expiry').value = it.expiry || '';
      document.getElementById('if-po').value = it.po || '';
      document.getElementById('if-supplier').value = it.supplier || '';
      document.getElementById('if-image').value = it.img;
      document.getElementById('if-notes').value = it.notes || '';
      openModal('item-modal');
    }

    function renderMovements() {
      const list = activeMovTab === 'All' ? stockMovements : stockMovements.filter(m => m.dir === activeMovTab);
      document.getElementById('movements-tbody').innerHTML = list.map(m => `
        <tr class="hover:bg-light-surface-container-low/60">
          <td class="py-2.5 px-3 font-mono text-label-sm text-light-primary whitespace-nowrap">${esc(m.id)}</td>
          <td class="py-2.5 px-3">${m.dir === 'Inward' ? '<span class="px-2.5 py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm">Inward</span>' : '<span class="px-2.5 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">Outward</span>'}</td>
          <td class="py-2.5 px-3"><p class="font-label text-label-md">${esc(m.itemName)}</p><p class="font-mono text-label-sm tabular-nums">${m.qty} units (${esc(m.itemId)})</p></td>
          <td class="py-2.5 px-3 text-body-sm">${esc(m.loc)}</td>
          <td class="py-2.5 px-3 text-body-sm">${esc(m.sourceOrProg)}</td>
          <td class="py-2.5 px-3 font-mono text-label-sm">${esc(m.poOrDoc)}</td>
          <td class="py-2.5 px-3 text-body-sm"><p>${esc(m.by)}</p><p class="text-label-sm text-light-on-surface-variant tabular-nums">${esc(m.date)}</p></td>
          <td class="py-2.5 px-3 text-body-sm"><span class="font-label text-label-sm">${esc(m.cond)}:</span> ${esc(m.notes)}</td>
        </tr>
      `).join('');
    }

    function renderLocationsAndTransfers() {
      document.getElementById('locations-grid').innerHTML = locations.map(l => {
        const itemsAtLoc = inventoryItems.filter(i => i.status !== 'Archived' && (getLocStock(i, l.name).available > 0 || getLocStock(i, l.name).reserved > 0));
        const totalUnits = itemsAtLoc.reduce((s, i) => s + getLocStock(i, l.name).available, 0);
        const totalVal = itemsAtLoc.reduce((s, i) => s + (getLocStock(i, l.name).available * i.cost), 0);
        return `
          <article class="p-4 rounded-xl bg-light-surface-container-low border border-light-outline-variant flex flex-col justify-between gap-3">
            <div class="flex items-start justify-between gap-2">
              <div>
                <span class="font-mono text-label-sm text-light-primary">${esc(l.code)} · ${esc(l.type)}</span>
                <h3 class="font-headline text-headline-sm text-light-on-surface">${esc(l.name)}</h3>
              </div>
              ${statusBadge(l.status)}
            </div>
            <p class="text-body-sm text-light-on-surface-variant">${esc(l.address)}</p>
            <div class="grid grid-cols-2 gap-2 text-label-sm pt-1 border-t border-light-outline-variant/60">
              <div><span class="text-light-on-surface-variant">Officer:</span> <strong>${esc(l.officer)}</strong></div>
              <div><span class="text-light-on-surface-variant">Items Stored:</span> <strong class="tabular-nums">${totalUnits.toLocaleString('en-IN')} (${itemsAtLoc.length} SKUs)</strong></div>
              <div class="col-span-2"><span class="text-light-on-surface-variant">Current Stock Value:</span> <strong class="tabular-nums text-light-primary">${fmtINR(totalVal)}</strong></div>
            </div>
            <div class="space-y-1">
              <div class="flex justify-between text-label-sm font-label"><span>Capacity Utilization</span><span class="tabular-nums">${l.capacityPct}%</span></div>
              <div class="w-full h-2 rounded-full bg-light-surface-container-high overflow-hidden"><div class="h-full bg-light-primary rounded-full" style="width:${l.capacityPct}%"></div></div>
            </div>
          </article>
        `;
      }).join('');

      document.getElementById('transfers-tbody').innerHTML = transfers.map(t => `
        <tr class="hover:bg-light-surface-container-low/60">
          <td class="py-2.5 px-3 font-mono text-label-sm text-light-primary">${esc(t.id)}</td>
          <td class="py-2.5 px-3"><p class="font-label text-label-md">${esc(t.itemName)}</p><p class="text-label-sm tabular-nums">${t.qty} units</p></td>
          <td class="py-2.5 px-3 text-body-sm">${esc(t.src)} → <strong>${esc(t.dst)}</strong></td>
          <td class="py-2.5 px-3 text-body-sm">${esc(t.reqBy)}</td>
          <td class="py-2.5 px-3 text-body-sm">${esc(t.appBy)}</td>
          <td class="py-2.5 px-3">${statusBadge(t.status)}</td>
          <td class="py-2.5 px-3 text-right whitespace-nowrap">
            ${t.status === 'Pending Approval' ? `
              <button type="button" data-trf-approve="${esc(t.id)}" class="px-2.5 py-1 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm">Approve</button>
              <button type="button" data-trf-reject="${esc(t.id)}" class="px-2.5 py-1 rounded-full text-light-error hover:bg-light-error-container font-label text-label-sm">Reject</button>
            ` : `<span class="text-label-sm text-light-on-surface-variant tabular-nums">${esc(t.date)}</span>`}
          </td>
        </tr>
      `).join('');

      document.querySelectorAll('[data-trf-approve]').forEach(b => b.addEventListener('click', () => {
        if (!can('transferApprove')) return showToast(`Role "${currentRole}" cannot approve inter-location transfers.`);
        const t = transfers.find(x => x.id === b.getAttribute('data-trf-approve'));
        if (!t || t.status !== 'Pending Approval') return;
        const item = inventoryItems.find(i => i.id === t.itemId && i.status !== 'Archived');
        if (!item) return showToast('Target inventory item not found or archived.');
        const srcBucket = item.stockByLocation[t.src] || { available: 0, reserved: 0 };
        if (srcBucket.reserved < t.qty) return showToast(`Insufficient reserved stock at ${t.src} to complete transfer.`);
        srcBucket.reserved -= t.qty;
        if (!item.stockByLocation[t.dst]) item.stockByLocation[t.dst] = { available: 0, reserved: 0 };
        item.stockByLocation[t.dst].available += t.qty;
        item.updated = todayISO();
        syncItemTotals(item);
        t.status = 'Approved & Completed';
        t.appBy = currentRole;
        logActivity('Location Transfer', `${t.itemId} (${t.qty} units)`, t.src, t.dst, 'Approved inter-location transfer', t.id);
        refreshAll();
        showToast(`Transfer ${t.id} approved and ${t.qty} units moved to ${t.dst}.`);
      }));

      document.querySelectorAll('[data-trf-reject]').forEach(b => b.addEventListener('click', () => {
        if (!can('transferApprove')) return showToast(`Role "${currentRole}" cannot reject transfers.`);
        const t = transfers.find(x => x.id === b.getAttribute('data-trf-reject'));
        if (!t || t.status !== 'Pending Approval') return;
        const item = inventoryItems.find(i => i.id === t.itemId);
        if (item && item.stockByLocation[t.src]) {
          const release = Math.min(t.qty, item.stockByLocation[t.src].reserved);
          item.stockByLocation[t.src].reserved -= release;
          item.stockByLocation[t.src].available += release;
          syncItemTotals(item);
        }
        t.status = 'Cancelled';
        t.appBy = currentRole;
        logActivity('Location Transfer', t.itemName, 'Pending Approval', 'Cancelled', 'Transfer request rejected & reservation released', t.id);
        refreshAll();
        showToast(`Transfer ${t.id} rejected and reserved stock released.`);
      }));
    }

    function renderAssets() {
      const f = document.getElementById('asset-filter-status').value;
      const list = f === 'All' ? assets : assets.filter(a => a.status === f);
      document.getElementById('assets-tbody').innerHTML = list.map(a => `
        <tr class="hover:bg-light-surface-container-low/60">
          <td class="py-2.5 px-3"><p class="font-mono text-label-sm text-light-primary">${esc(a.id)}</p><p class="font-label text-label-md">${esc(a.name)}</p></td>
          <td class="py-2.5 px-3"><p>${esc(a.cat)}</p><p class="font-mono text-label-sm text-light-on-surface-variant">${esc(a.serial)}</p></td>
          <td class="py-2.5 px-3 tabular-nums"><p>${fmtINR(a.value)}</p><p class="text-label-sm text-light-on-surface-variant">${esc(a.purchaseDate)}</p></td>
          <td class="py-2.5 px-3"><p class="font-label text-label-sm">${esc(a.person)} · ${esc(a.dept)}</p><p class="text-label-sm text-light-on-surface-variant">${esc(a.location)}</p></td>
          <td class="py-2.5 px-3"><p>${esc(a.condition)}</p><p class="text-label-sm text-light-on-surface-variant tabular-nums">Warranty: ${esc(a.warranty)}</p></td>
          <td class="py-2.5 px-3 text-label-sm tabular-nums"><p>Last: ${esc(a.lastMaint)}</p><p>Next: ${esc(a.nextMaint)}</p></td>
          <td class="py-2.5 px-3">${statusBadge(a.status)}</td>
          <td class="py-2.5 px-3 text-right whitespace-nowrap">
            <div class="inline-flex items-center gap-1">
              <button type="button" data-asset-custody="${esc(a.id)}" class="px-2.5 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">Manage</button>
              <button type="button" data-asset-timeline="${esc(a.id)}" class="px-2.5 py-1 rounded-full border border-light-outline-variant font-label text-label-sm">Timeline</button>
            </div>
          </td>
        </tr>
      `).join('');

      document.querySelectorAll('[data-asset-custody]').forEach(b => b.addEventListener('click', () => openAssetAction(b.getAttribute('data-asset-custody'))));
      document.querySelectorAll('[data-asset-timeline]').forEach(b => b.addEventListener('click', () => openAssetTimeline(b.getAttribute('data-asset-timeline'))));
    }

    function openAssetAction(id) {
      if (!can('assetManage')) return showToast(`Role "${currentRole}" is not authorized to manage asset custody.`);
      const a = assets.find(x => x.id === id);
      if (!a) return;
      clearErr('aam-error');
      document.getElementById('aam-id').value = a.id;
      document.getElementById('aam-summary').innerHTML = `<strong>${esc(a.id)} — ${esc(a.name)}</strong> (${esc(a.serial)})<br>Current Status: ${esc(a.status)} · Assigned: ${esc(a.person)} (${esc(a.dept)})`;
      document.getElementById('aam-person').value = a.person === 'Unassigned' ? '' : a.person;
      document.getElementById('aam-dept').value = a.dept;
      document.getElementById('aam-cond').value = a.condition;
      document.getElementById('aam-note').value = '';
      openModal('asset-action-modal');
    }

    function openAssetTimeline(id) {
      const a = assets.find(x => x.id === id);
      if (!a) return;
      document.getElementById('atm-title').textContent = `${a.name} (${a.id})`;
      document.getElementById('atm-body').innerHTML = `
        <div class="p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant grid grid-cols-2 gap-2 text-label-sm">
          <div>Serial: <strong class="font-mono">${esc(a.serial)}</strong></div>
          <div>Status: ${statusBadge(a.status)}</div>
          <div>Assigned: <strong>${esc(a.person)} (${esc(a.dept)})</strong></div>
          <div>Location: <strong>${esc(a.location)}</strong></div>
          <div>Purchase Value: <strong class="tabular-nums">${fmtINR(a.value)}</strong></div>
          <div>Warranty Expiry: <strong class="tabular-nums">${esc(a.warranty)}</strong></div>
        </div>
        <div class="space-y-2">
          <h3 class="font-label text-label-md text-light-primary">Custody &amp; Maintenance Timeline</h3>
          <ol class="space-y-2 border-l-2 border-light-primary/30 pl-4">
            ${a.timeline.map(ev => `<li><span class="font-mono text-label-sm text-light-on-surface-variant">${esc(ev.date)}</span><p class="text-body-sm text-light-on-surface">${esc(ev.event)}</p></li>`).join('')}
          </ol>
        </div>
      `;
      openModal('asset-timeline-modal');
    }

    function renderMaintenance() {
      const today = todayISO();
      const overdue = maintenanceTickets.filter(m => !['Completed', 'Cancelled'].includes(m.status) && m.expectedDate < today);
      const upcoming = maintenanceTickets.filter(m => !['Completed', 'Cancelled'].includes(m.status) && m.expectedDate >= today);
      document.getElementById('maint-alerts-strip').innerHTML = `
        <div class="p-3 rounded-lg bg-light-error-container/60 border border-light-error/30 flex items-center justify-between gap-2">
          <span class="font-label text-label-md text-light-on-error-container">Overdue Maintenance: ${overdue.length} ticket(s)</span>
          <span class="text-label-sm text-light-on-error-container">${overdue.map(x=>x.id).join(', ') || 'None'}</span>
        </div>
        <div class="p-3 rounded-lg bg-light-tertiary-container/70 border border-light-outline-variant flex items-center justify-between gap-2">
          <span class="font-label text-label-md text-light-on-tertiary-container">Scheduled / Awaiting Parts: ${upcoming.length} ticket(s)</span>
          <span class="text-label-sm text-light-on-tertiary-container">${upcoming.map(x=>x.id).join(', ') || 'None'}</span>
        </div>
      `;

      document.getElementById('maintenance-tbody').innerHTML = maintenanceTickets.map(m => `
        <tr class="hover:bg-light-surface-container-low/60">
          <td class="py-2.5 px-3"><p class="font-mono text-label-sm text-light-primary">${esc(m.id)}</p><p class="font-label text-label-md">${esc(m.assetName)}</p></td>
          <td class="py-2.5 px-3"><p>${esc(m.issue)}</p><span class="text-label-sm text-light-on-surface-variant">${esc(m.cat)}</span></td>
          <td class="py-2.5 px-3 text-body-sm"><p>By: ${esc(m.reportedBy)}</p><p class="text-label-sm text-light-on-surface-variant">Tech: ${esc(m.tech)}</p></td>
          <td class="py-2.5 px-3 text-label-sm tabular-nums"><p><strong>${esc(m.priority)}</strong> · Rpt: ${esc(m.reportDate)}</p><p class="text-light-on-surface-variant">Due: ${esc(m.expectedDate)}</p></td>
          <td class="py-2.5 px-3 text-right tabular-nums"><p>${fmtINR(m.estCost)}</p><p class="text-label-sm text-light-on-surface-variant">Act: ${fmtINR(m.actCost)}</p></td>
          <td class="py-2.5 px-3">${statusBadge(m.status)}</td>
          <td class="py-2.5 px-3 text-right"><button type="button" data-mnt-edit="${esc(m.id)}" class="px-2.5 py-1 rounded-full border border-light-outline-variant font-label text-label-sm">Update</button></td>
        </tr>
      `).join('');

      document.querySelectorAll('[data-mnt-edit]').forEach(b => b.addEventListener('click', () => {
        if (!can('maintManage')) return showToast(`Role "${currentRole}" cannot update maintenance tickets.`);
        const m = maintenanceTickets.find(x => x.id === b.getAttribute('data-mnt-edit'));
        if (!m) return;
        clearErr('mnt-error');
        document.getElementById('mnt-edit-id').value = m.id;
        document.getElementById('mnt-asset').value = m.assetId;
        document.getElementById('mnt-issue').value = m.issue;
        document.getElementById('mnt-cat').value = m.cat;
        document.getElementById('mnt-priority').value = m.priority;
        document.getElementById('mnt-tech').value = m.tech;
        document.getElementById('mnt-due').value = m.expectedDate;
        document.getElementById('mnt-est').value = m.estCost;
        document.getElementById('mnt-act').value = m.actCost;
        document.getElementById('mnt-status').value = m.status;
        openModal('maint-modal');
      }));
    }

    function renderAlerts() {
      const all = computeAlerts();
      const prio = document.getElementById('alert-filter-priority').value;
      const shown = prio === 'All' ? all : all.filter(a => a.priority === prio);

      document.getElementById('notif-badge').textContent = all.length;
      document.getElementById('hero-urgent-text').textContent = `${all.filter(a=>a.priority==='Critical').length} Critical · ${all.length} Total Active Alerts`;
      document.getElementById('notif-dropdown-list').innerHTML = all.slice(0, 5).map(a => `
        <button type="button" data-open-alert="${esc(a.targetType)}:${esc(a.targetId)}" class="text-left p-2 rounded-lg bg-light-surface-container-low hover:bg-light-surface-container border border-light-outline-variant">
          <p class="font-label text-label-sm text-light-primary">${esc(a.kind)} · ${esc(a.priority)}</p>
          <p class="text-label-sm text-light-on-surface truncate">${esc(a.title)}</p>
        </button>
      `).join('') || '<p class="text-label-sm text-light-on-surface-variant p-2">No active alerts.</p>';

      document.getElementById('alerts-grid').innerHTML = shown.map(a => {
        const tone = a.priority === 'Critical' ? 'bg-light-error-container/50 border-light-error/40' : (a.priority === 'High' ? 'bg-light-tertiary-container/60 border-light-outline-variant' : 'bg-light-surface-container-low border-light-outline-variant');
        return `
          <div class="p-4 rounded-xl border ${tone} flex items-start justify-between gap-3">
            <div class="space-y-1">
              <div class="flex items-center gap-2">
                <span class="px-2 py-0.5 rounded-full bg-light-surface-container-lowest font-label text-label-sm">${esc(a.priority)}</span>
                <span class="font-label text-label-sm text-light-primary">${esc(a.kind)}</span>
              </div>
              <p class="font-label text-label-md text-light-on-surface">${esc(a.title)}</p>
              <p class="text-body-sm text-light-on-surface-variant">${esc(a.detail)}</p>
            </div>
            <button type="button" data-open-alert="${esc(a.targetType)}:${esc(a.targetId)}" class="px-3 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm shrink-0">Open Record</button>
          </div>
        `;
      }).join('') || '<p class="text-body-sm text-light-on-surface-variant">No alerts for selected priority.</p>';

      document.querySelectorAll('[data-open-alert]').forEach(b => b.addEventListener('click', () => {
        const [type, id] = b.getAttribute('data-open-alert').split(':');
        if (type === 'item') openItemDetail(id);
        else if (type === 'asset') openAssetTimeline(id);
        else if (type === 'maint') {
          document.getElementById('maintenance-section').scrollIntoView({ behavior: 'smooth' });
          showToast(`Focused maintenance ticket ${id}.`);
        }
      }));
    }

    function renderAudits() {
      document.getElementById('audits-tbody').innerHTML = audits.map(a => `
        <tr class="hover:bg-light-surface-container-low/60">
          <td class="py-2.5 px-3"><p class="font-mono text-label-sm text-light-primary">${esc(a.id)}</p><p class="font-label text-label-md">${esc(a.name)}</p></td>
          <td class="py-2.5 px-3"><p>${esc(a.loc)}</p><span class="text-label-sm text-light-on-surface-variant">${esc(a.scope)}</span></td>
          <td class="py-2.5 px-3 text-body-sm">${esc(a.auditor)}</td>
          <td class="py-2.5 px-3 text-label-sm tabular-nums"><p>Plan: ${esc(a.planned)}</p><p>Actual: ${esc(a.actual)}</p></td>
          <td class="py-2.5 px-3 tabular-nums"><p class="font-label text-label-md">${a.discrepancies} unit(s)</p><p class="text-label-sm text-light-on-surface-variant">${esc(a.report)}</p></td>
          <td class="py-2.5 px-3">${statusBadge(a.status)}</td>
          <td class="py-2.5 px-3 text-right whitespace-nowrap">
            ${a.status === 'Submitted for Review' ? `<button type="button" data-aud-approve="${esc(a.id)}" class="px-3 py-1 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm">Approve Adjustment</button>` : '<span class="text-label-sm text-light-on-surface-variant">Finalized</span>'}
          </td>
        </tr>
      `).join('');

      document.querySelectorAll('[data-aud-approve]').forEach(b => b.addEventListener('click', () => {
        if (!can('auditApprove')) return showToast(`Role "${currentRole}" cannot approve inventory audit adjustments.`);
        const aud = audits.find(x => x.id === b.getAttribute('data-aud-approve'));
        if (!aud || aud.status !== 'Submitted for Review') return showToast('Audit is not in Submitted for Review state.');
        if (!Number.isFinite(Number(aud.counted)) || Number(aud.counted) < 0) return showToast('Invalid counted quantity on audit record.');
        if (!aud.report || !aud.report.trim()) return showToast('Audit findings & evidence report are required before approval.');
        const item = inventoryItems.find(i => i.id === aud.itemId && i.status !== 'Archived');
        if (!item) return showToast(`Cannot approve audit ${aud.id}: item ${aud.itemId} no longer exists or is archived.`);
        if (!item.stockByLocation) item.stockByLocation = {};
        const locBucket = item.stockByLocation[aud.loc] || { available: 0, reserved: 0 };
        const prevLocQty = locBucket.available;
        locBucket.available = Number(aud.counted);
        item.stockByLocation[aud.loc] = locBucket;
        item.updated = todayISO();
        syncItemTotals(item);
        aud.status = 'Approved & Adjusted';
        logActivity('Audit Approval', `${item.id} ${item.name} (${aud.loc})`, `${prevLocQty} ${item.uom}`, `${locBucket.available} ${item.uom}`, `Approved audit adjustment (${aud.id})`, aud.id);
        refreshAll();
        showToast(`Audit ${aud.id} approved and ${aud.loc} stock adjusted.`);
      }));
    }

    function renderReports() {
      const repLoc = document.getElementById('rep-loc').value;
      const repCat = document.getElementById('rep-cat').value;
      const repType = document.getElementById('rep-type').value;
      const repFrom = document.getElementById('rep-from').value || '2000-01-01';

      const activeItems = inventoryItems.filter(i => i.status !== 'Archived' && (repCat === 'All' || i.cat === repCat));
      const filteredItems = activeItems.filter(i => {
        if (i.updated < repFrom) return false;
        if (repLoc !== 'All' && getLocStock(i, repLoc).available <= 0 && getLocStock(i, repLoc).reserved <= 0) return false;
        return true;
      });

      const locVals = locations.map(l => {
        const val = activeItems.reduce((s, i) => s + (getLocStock(i, l.name).available * i.cost), 0);
        return { name: l.name, val };
      });
      const maxVal = Math.max(1, ...locVals.map(x => x.val));
      document.getElementById('chart-location-value').innerHTML = locVals.map(x => `
        <div class="space-y-1">
          <div class="flex justify-between text-label-sm font-label"><span>${esc(x.name)}</span><span class="tabular-nums">${fmtINR(x.val)}</span></div>
          <div class="w-full h-2.5 rounded-full bg-light-surface-container-high overflow-hidden"><div class="h-full bg-light-primary rounded-full" style="width:${Math.round((x.val / maxVal) * 100)}%"></div></div>
        </div>
      `).join('');

      const itemQtyForScope = i => repLoc === 'All' ? i.available : getLocStock(i, repLoc).available;
      const totalVal = filteredItems.reduce((s, i) => s + (itemQtyForScope(i) * i.cost), 0);
      const movFiltered = stockMovements.filter(m => m.date >= repFrom && (repLoc === 'All' || m.loc.includes(repLoc)));
      const assetsFiltered = assets.filter(a => repLoc === 'All' || a.location === repLoc);
      const maintFiltered = maintenanceTickets.filter(m => m.reportDate >= repFrom);
      const auditsFiltered = audits.filter(a => a.actual >= repFrom && (repLoc === 'All' || a.loc === repLoc));

      let m1Label = 'Matched SKUs', m1Val = String(filteredItems.length);
      let m2Label = 'Stock Valuation', m2Val = fmtINR(totalVal);
      let m3Label = 'Movements Logged', m3Val = String(movFiltered.length);
      let m4Label = 'Active Alerts', m4Val = String(filteredItems.filter(i => ['Low Stock', 'Out of Stock', 'Expired'].includes(computeItemStatus(i))).length);
      let detailLines = [];

      if (repType === 'movement') {
        const inCnt = movFiltered.filter(m => m.dir === 'Inward').reduce((s, m) => s + m.qty, 0);
        const outCnt = movFiltered.filter(m => m.dir === 'Outward').reduce((s, m) => s + m.qty, 0);
        m1Label = 'Total Movements'; m1Val = String(movFiltered.length);
        m2Label = 'Units Inward'; m2Val = String(inCnt);
        m3Label = 'Units Outward'; m3Val = String(outCnt);
        m4Label = 'Transfers'; m4Val = String(transfers.filter(t => t.date >= repFrom).length);
        detailLines = movFiltered.slice(0, 4).map(m => `${m.id} · ${m.dir}: ${m.qty}x ${m.itemName} (${m.date})`);
      } else if (repType === 'category') {
        const catRows = CATEGORIES.map(c => {
          const ci = filteredItems.filter(i => i.cat === c.id);
          return { name: c.id, val: ci.reduce((s, i) => s + itemQtyForScope(i) * i.cost, 0), cnt: ci.length };
        }).filter(r => r.cnt > 0).sort((a, b) => b.val - a.val);
        m1Label = 'Active Categories'; m1Val = String(catRows.length);
        m3Label = 'Top Category'; m3Val = catRows[0] ? catRows[0].name.split(' ')[0] : '—';
        detailLines = catRows.slice(0, 4).map(r => `${r.name}: ${r.cnt} SKUs · ${fmtINR(r.val)}`);
      } else if (repType === 'location') {
        m1Label = 'Storage Locations'; m1Val = String(locations.length);
        m3Label = 'Pending Transfers'; m3Val = String(transfers.filter(t => t.status === 'Pending Approval').length);
        detailLines = locVals.slice(0, 4).map(l => `${l.name}: ${fmtINR(l.val)}`);
      } else if (repType === 'lowstock') {
        const low = filteredItems.filter(i => ['Low Stock', 'Out of Stock'].includes(computeItemStatus(i)));
        m1Label = 'Low / Out SKUs'; m1Val = String(low.length);
        m2Label = 'Out of Stock'; m2Val = String(low.filter(i => i.available <= 0).length);
        detailLines = low.slice(0, 4).map(i => `${i.id} ${i.name}: ${i.available}/${i.min} ${i.uom}`);
      } else if (repType === 'expiry') {
        const exp = filteredItems.filter(i => Boolean(i.expiry));
        m1Label = 'Tracked Expiries'; m1Val = String(exp.length);
        m2Label = 'Expired SKUs'; m2Val = String(exp.filter(i => computeItemStatus(i) === 'Expired').length);
        detailLines = exp.slice(0, 4).map(i => `${i.id} ${i.name}: Exp ${i.expiry}`);
      } else if (repType === 'allocation') {
        m1Label = 'Total Assets'; m1Val = String(assetsFiltered.length);
        m2Label = 'Asset Value'; m2Val = fmtINR(assetsFiltered.reduce((s, a) => s + a.value, 0));
        m3Label = 'Assigned'; m3Val = String(assetsFiltered.filter(a => a.status === 'Assigned').length);
        m4Label = 'Available Pool'; m4Val = String(assetsFiltered.filter(a => a.status === 'Available').length);
        detailLines = assetsFiltered.slice(0, 4).map(a => `${a.id} ${a.name}: ${a.status} (${a.person})`);
      } else if (repType === 'maintenance') {
        m1Label = 'Tickets'; m1Val = String(maintFiltered.length);
        m2Label = 'Est. Cost'; m2Val = fmtINR(maintFiltered.reduce((s, m) => s + m.estCost, 0));
        m3Label = 'Actual Cost'; m3Val = fmtINR(maintFiltered.reduce((s, m) => s + m.actCost, 0));
        m4Label = 'Open Tickets'; m4Val = String(maintFiltered.filter(m => !['Completed', 'Cancelled'].includes(m.status)).length);
        detailLines = maintFiltered.slice(0, 4).map(m => `${m.id} ${m.assetName}: ${m.status}`);
      } else if (repType === 'discrepancy') {
        const disc = auditsFiltered.reduce((s, a) => s + a.discrepancies, 0);
        m1Label = 'Audits Since Date'; m1Val = String(auditsFiltered.length);
        m2Label = 'Total Discrepancies'; m2Val = String(disc);
        m3Label = 'Pending Review'; m3Val = String(auditsFiltered.filter(a => a.status === 'Submitted for Review').length);
        detailLines = auditsFiltered.slice(0, 4).map(a => `${a.id} (${a.loc}): ${a.discrepancies} unit(s) · ${a.status}`);
      } else if (repType === 'reconciliation') {
        const poLinked = filteredItems.filter(i => Boolean(i.po));
        m1Label = 'PO-Linked SKUs'; m1Val = String(poLinked.length);
        m2Label = 'PO-Linked Value'; m2Val = fmtINR(poLinked.reduce((s, i) => s + itemQtyForScope(i) * i.cost, 0));
        detailLines = poLinked.slice(0, 4).map(i => `${i.po} → ${i.id} ${i.name} (${i.supplier})`);
      } else {
        detailLines = filteredItems.slice(0, 4).map(i => `${i.id} ${i.name}: ${itemQtyForScope(i)} ${i.uom} (${fmtINR(itemQtyForScope(i) * i.cost)})`);
      }

      document.getElementById('report-summary-box').innerHTML = `
        <p class="font-label text-label-md text-light-primary">Active View: ${esc(document.getElementById('rep-type').selectedOptions[0].textContent)} (From ${esc(repFrom)})</p>
        <div class="grid grid-cols-2 gap-2 pt-1">
          <div class="p-2.5 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant"><span class="text-label-sm text-light-on-surface-variant block">${esc(m1Label)}</span><strong class="font-headline text-headline-sm tabular-nums">${esc(m1Val)}</strong></div>
          <div class="p-2.5 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant"><span class="text-label-sm text-light-on-surface-variant block">${esc(m2Label)}</span><strong class="font-headline text-headline-sm tabular-nums">${esc(m2Val)}</strong></div>
          <div class="p-2.5 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant"><span class="text-label-sm text-light-on-surface-variant block">${esc(m3Label)}</span><strong class="font-headline text-headline-sm tabular-nums">${esc(m3Val)}</strong></div>
          <div class="p-2.5 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant"><span class="text-label-sm text-light-on-surface-variant block">${esc(m4Label)}</span><strong class="font-headline text-headline-sm tabular-nums">${esc(m4Val)}</strong></div>
        </div>
        <ul class="text-label-sm text-light-on-surface-variant space-y-1 pt-1 list-disc pl-4">
          ${detailLines.map(l => `<li>${esc(l)}</li>`).join('') || '<li>No records match the selected date and scope filters.</li>'}
        </ul>
      `;
    }

    function renderActivity() {
      const q = (document.getElementById('act-search').value || '').trim().toLowerCase();
      const t = document.getElementById('act-filter-type').value;
      const list = activityLog.filter(a => {
        if (t !== 'All' && a.action !== t) return false;
        if (q && !(`${a.user} ${a.target} ${a.ref} ${a.reason}`.toLowerCase().includes(q))) return false;
        return true;
      });
      document.getElementById('activity-tbody').innerHTML = list.map(a => `
        <tr>
          <td class="py-2 px-3 text-label-sm"><p class="font-label text-light-on-surface">${esc(a.user)}</p><p class="text-light-on-surface-variant tabular-nums">${esc(a.ts)}</p></td>
          <td class="py-2 px-3"><p class="font-label text-label-sm text-light-primary">${esc(a.action)}</p><p class="text-body-sm">${esc(a.target)}</p></td>
          <td class="py-2 px-3 text-label-sm"><span class="text-light-on-surface-variant">${esc(a.prev)}</span> → <strong>${esc(a.next)}</strong></td>
          <td class="py-2 px-3 text-label-sm"><p>${esc(a.reason)}</p><span class="font-mono text-light-primary">${esc(a.ref)}</span></td>
        </tr>
      `).join('') || '<tr><td colspan="4" class="py-6 text-center text-light-on-surface-variant">No matching activity records.</td></tr>';
    }

    function renderRoleCard() {
      const c = ROLE_CAPS[currentRole];
      document.getElementById('hero-role-pill').textContent = `Role: ${currentRole}`;
      document.getElementById('sidebar-role-label').textContent = `${currentRole} · Demo`;
      const perms = [
        ['Edit Items & Catalog', c.editItems],
        ['Record Stock Inward / Outward', c.stockMove],
        ['Approve Location Transfers', c.transferApprove],
        ['Assign & Manage Assets', c.assetManage],
        ['Submit Physical Audits', c.auditSubmit],
        ['Approve Adjustments & Archive', c.auditApprove || c.archive]
      ];
      document.getElementById('role-permissions-card').innerHTML = `
        <p class="font-label text-label-md text-light-primary">Active: ${esc(currentRole)}</p>
        <p class="text-label-sm text-light-on-surface-variant">${esc(c.label)}</p>
        <div class="grid grid-cols-1 gap-1.5 pt-1">
          ${perms.map(([label, ok]) => `
            <div class="flex items-center justify-between text-label-sm">
              <span>${esc(label)}</span>
              <span class="px-2 py-0.5 rounded-full font-label ${ok ? 'bg-light-primary-container text-light-on-primary-container' : 'bg-light-surface-container-high text-light-on-surface-variant'}">${ok ? 'Allowed' : 'Restricted'}</span>
            </div>
          `).join('')}
        </div>
      `;
    }

    function populateSelects() {
      const catOpts = CATEGORIES.map(c => `<option value="${esc(c.id)}">${esc(c.id)}</option>`).join('');
      const locOpts = locations.map(l => `<option value="${esc(l.name)}">${esc(l.name)}</option>`).join('');
      const itemOpts = inventoryItems.filter(i => i.status !== 'Archived').map(i => `<option value="${esc(i.id)}">${esc(i.id)} — ${esc(i.name)} (${i.available} ${esc(i.uom)} avail.)</option>`).join('');
      const assetOpts = assets.map(a => `<option value="${esc(a.id)}">${esc(a.id)} — ${esc(a.name)}</option>`).join('');

      document.getElementById('inv-filter-cat').innerHTML = '<option value="All">All Categories</option>' + catOpts;
      document.getElementById('rep-cat').innerHTML = '<option value="All">All Categories</option>' + catOpts;
      document.getElementById('if-cat').innerHTML = catOpts;

      document.getElementById('inv-filter-loc').innerHTML = '<option value="All">All Locations</option>' + locOpts;
      document.getElementById('rep-loc').innerHTML = '<option value="All">All Locations</option>' + locOpts;
      document.getElementById('if-loc').innerHTML = locOpts;
      document.getElementById('inw-loc').innerHTML = locOpts;
      document.getElementById('out-loc').innerHTML = locOpts;
      document.getElementById('trf-src').innerHTML = locOpts;
      document.getElementById('trf-dst').innerHTML = locOpts;
      document.getElementById('aud-loc').innerHTML = locOpts;

      document.getElementById('inw-item').innerHTML = itemOpts;
      document.getElementById('out-item').innerHTML = itemOpts;
      document.getElementById('trf-item').innerHTML = itemOpts;
      document.getElementById('aud-item').innerHTML = itemOpts;
      document.getElementById('mnt-asset').innerHTML = assetOpts;
    }

    function refreshAll() {
      inventoryItems.forEach(syncItemTotals);
      saveState();
      populateSelects();
      renderKPIs();
      renderCategories();
      renderInventoryTable();
      renderMovements();
      renderLocationsAndTransfers();
      renderAssets();
      renderMaintenance();
      renderAlerts();
      renderAudits();
      renderReports();
      renderActivity();
      renderRoleCard();
    }

    // ---------- FORM SUBMISSIONS ----------
    document.getElementById('item-form').addEventListener('submit', e => {
      e.preventDefault();
      if (!can('editItems')) return showErr('item-form-error', `Role "${currentRole}" is not authorized to add or edit inventory items.`);
      const editId = document.getElementById('if-edit-id').value;
      const qty = Number(document.getElementById('if-qty').value);
      const cost = Number(document.getElementById('if-cost').value);
      const min = Number(document.getElementById('if-min').value);
      const max = Number(document.getElementById('if-max').value);
      const sku = document.getElementById('if-sku').value.trim();

      if (!Number.isFinite(cost) || cost < 0 || !Number.isFinite(min) || min < 0 || !Number.isFinite(max) || max < 1) {
        return showErr('item-form-error', 'Enter valid non-negative cost and stock threshold values.');
      }
      if (max < min) return showErr('item-form-error', 'Maximum stock level cannot be less than minimum stock level.');
      if (inventoryItems.some(i => i.id !== editId && i.sku.toLowerCase() === sku.toLowerCase())) {
        return showErr('item-form-error', `SKU "${sku}" already exists in the register.`);
      }

      const payload = {
        name: document.getElementById('if-name').value.trim(),
        desc: document.getElementById('if-desc').value.trim(),
        cat: document.getElementById('if-cat').value,
        type: document.getElementById('if-type').value,
        sku,
        uom: document.getElementById('if-uom').value.trim(),
        cost, min, max,
        expiry: document.getElementById('if-expiry').value,
        po: document.getElementById('if-po').value.trim(),
        supplier: document.getElementById('if-supplier').value.trim(),
        img: document.getElementById('if-image').value,
        notes: document.getElementById('if-notes').value.trim(),
        updated: todayISO()
      };

      if (editId) {
        const idx = inventoryItems.findIndex(i => i.id === editId);
        if (idx < 0) return showErr('item-form-error', 'Target item no longer exists.');
        const existing = inventoryItems[idx];
        const prevSku = existing.sku;
        inventoryItems[idx] = { ...existing, ...payload };
        logActivity('Item Edit', `${editId} ${payload.name}`, `SKU ${prevSku}`, `SKU ${payload.sku}`, 'Updated item metadata/thresholds (stock locked)', editId);
        showToast(`Updated ${editId} metadata.`);
      } else {
        if (!Number.isFinite(qty) || qty < 0) return showErr('item-form-error', 'Initial quantity must be a valid non-negative number.');
        const initLoc = document.getElementById('if-loc').value;
        const newId = 'INV-' + (111 + inventoryItems.length);
        const newItem = {
          id: newId, available: qty, reserved: 0, location: initLoc,
          stockByLocation: { [initLoc]: { available: qty, reserved: 0 } },
          condition: 'Good', status: 'In Stock', ...payload
        };
        syncItemTotals(newItem);
        inventoryItems.unshift(newItem);
        logActivity('Stock Addition', `${newId} ${payload.name}`, '0', `${qty} ${payload.uom} @ ${initLoc}`, 'New inventory item added', newId);
        showToast(`Added ${newId} to inventory.`);
      }
      closeModal('item-modal');
      refreshAll();
    });

    document.getElementById('inward-form').addEventListener('submit', e => {
      e.preventDefault();
      if (!can('stockMove')) return showErr('inw-error', `Role "${currentRole}" is not authorized to record stock inward.`);
      const itemId = document.getElementById('inw-item').value;
      const qty = Number(document.getElementById('inw-qty').value);
      const recvLoc = document.getElementById('inw-loc').value;
      const item = inventoryItems.find(i => i.id === itemId && i.status !== 'Archived');
      if (!item || !Number.isFinite(qty) || qty <= 0) return showErr('inw-error', 'Select a valid active item and positive quantity.');
      if (!item.stockByLocation) item.stockByLocation = {};
      if (!item.stockByLocation[recvLoc]) item.stockByLocation[recvLoc] = { available: 0, reserved: 0 };
      const prevLocQty = item.stockByLocation[recvLoc].available;
      item.stockByLocation[recvLoc].available += qty;
      item.updated = document.getElementById('inw-date').value || todayISO();
      syncItemTotals(item);
      const txnId = 'TXN-' + (504 + stockMovements.length);
      stockMovements.unshift({
        id: txnId, dir: 'Inward', itemId: item.id, itemName: item.name, qty,
        loc: recvLoc, sourceOrProg: document.getElementById('inw-source').value.trim(),
        poOrDoc: `${document.getElementById('inw-po').value.trim() || 'Direct'} / ${document.getElementById('inw-doc').value.trim()}`,
        by: document.getElementById('inw-by').value.trim(), date: item.updated,
        cond: document.getElementById('inw-cond').value, notes: document.getElementById('inw-notes').value.trim() || 'Stock inward logged.'
      });
      logActivity('Stock Addition', `${item.id} ${item.name} (${recvLoc})`, `${prevLocQty} ${item.uom}`, `${item.stockByLocation[recvLoc].available} ${item.uom}`, 'Stock inward receipt', txnId);
      closeModal('inward-modal');
      refreshAll();
      showToast(`Recorded ${qty} ${item.uom} inward at ${recvLoc} (${txnId}).`);
    });

    document.getElementById('outward-form').addEventListener('submit', e => {
      e.preventDefault();
      if (!can('stockMove')) return showErr('out-error', `Role "${currentRole}" is not authorized to record stock outward.`);
      const itemId = document.getElementById('out-item').value;
      const srcLoc = document.getElementById('out-loc').value;
      const qty = Number(document.getElementById('out-qty').value);
      const item = inventoryItems.find(i => i.id === itemId && i.status !== 'Archived');
      if (!item || !Number.isFinite(qty) || qty <= 0) return showErr('out-error', 'Select a valid active item and positive quantity.');
      const locAvail = getLocStock(item, srcLoc).available;
      if (qty > locAvail) return showErr('out-error', `Cannot issue ${qty} ${item.uom} from ${srcLoc}: only ${locAvail} ${item.uom} available at that location.`);
      item.stockByLocation[srcLoc].available -= qty;
      item.updated = document.getElementById('out-date').value || todayISO();
      syncItemTotals(item);
      const txnId = 'TXN-' + (504 + stockMovements.length);
      stockMovements.unshift({
        id: txnId, dir: 'Outward', itemId: item.id, itemName: item.name, qty,
        loc: `${srcLoc} → ${document.getElementById('out-dest').value.trim()}`,
        sourceOrProg: `${document.getElementById('out-prog').value.trim()} (${document.getElementById('out-rec').value.trim()})`,
        poOrDoc: `AUTH: ${document.getElementById('out-auth').value.trim()}`,
        by: document.getElementById('out-auth').value.trim(), date: item.updated,
        cond: 'Verified', notes: `${document.getElementById('out-purpose').value.trim()}. ${document.getElementById('out-notes').value.trim()}`
      });
      logActivity('Stock Deduction', `${item.id} ${item.name} (${srcLoc})`, `${locAvail} ${item.uom}`, `${item.stockByLocation[srcLoc].available} ${item.uom}`, document.getElementById('out-purpose').value.trim(), txnId);
      closeModal('outward-modal');
      refreshAll();
      showToast(`Issued ${qty} ${item.uom} from ${srcLoc} (${txnId}).`);
    });

    document.getElementById('transfer-form').addEventListener('submit', e => {
      e.preventDefault();
      if (!can('stockMove') && !can('transferApprove')) return showErr('trf-error', `Role "${currentRole}" cannot request location transfers.`);
      const itemId = document.getElementById('trf-item').value;
      const src = document.getElementById('trf-src').value;
      const dst = document.getElementById('trf-dst').value;
      const qty = Number(document.getElementById('trf-qty').value);
      const item = inventoryItems.find(i => i.id === itemId && i.status !== 'Archived');
      if (src === dst) return showErr('trf-error', 'Source and destination locations must be different.');
      const srcAvail = getLocStock(item, src).available;
      if (!item || !Number.isFinite(qty) || qty <= 0 || qty > srcAvail) {
        return showErr('trf-error', `Invalid transfer quantity for ${src} (Available at source: ${srcAvail}).`);
      }
      item.stockByLocation[src].available -= qty;
      item.stockByLocation[src].reserved += qty;
      syncItemTotals(item);
      const id = 'TRF-' + (303 + transfers.length);
      transfers.unshift({ id, itemId, itemName: item.name, qty, src, dst, reqBy: currentRole, appBy: 'Pending Approval', status: 'Pending Approval', date: todayISO() });
      logActivity('Location Transfer', `${itemId} (${qty} units reserved)`, src, dst, document.getElementById('trf-reason').value.trim(), id);
      closeModal('transfer-modal');
      refreshAll();
      showToast(`Transfer request ${id} submitted (${qty} units reserved at ${src}).`);
    });

    document.getElementById('asset-action-form').addEventListener('submit', e => {
      e.preventDefault();
      if (!can('assetManage')) return showErr('aam-error', `Role "${currentRole}" cannot modify asset custody.`);
      const a = assets.find(x => x.id === document.getElementById('aam-id').value);
      if (!a) return;
      const act = document.getElementById('aam-action').value;
      const prev = `${a.status} (${a.person})`;
      const person = document.getElementById('aam-person').value.trim() || 'Unassigned';
      const dept = document.getElementById('aam-dept').value.trim() || a.dept;
      a.condition = document.getElementById('aam-cond').value;
      const note = document.getElementById('aam-note').value.trim();

      if (act === 'Assign') { a.status = 'Assigned'; a.person = person; a.dept = dept; }
      else if (act === 'Return') { a.status = 'Available'; a.person = 'Unassigned'; }
      else if (act === 'Damaged') { a.status = 'Damaged / Missing'; }
      else if (act === 'Maintenance') { a.status = 'Under Maintenance'; }
      else if (act === 'Retire') { a.status = 'Retired'; a.person = 'Unassigned'; }

      a.timeline.unshift({ date: todayISO(), event: `${act}: ${note} (${a.person})` });
      logActivity(act === 'Return' ? 'Asset Return' : 'Asset Assignment', `${a.id} ${a.name}`, prev, `${a.status} (${a.person})`, note, a.id);
      closeModal('asset-action-modal');
      refreshAll();
      showToast(`Updated ${a.id} (${a.status}).`);
    });

    document.getElementById('maint-form').addEventListener('submit', e => {
      e.preventDefault();
      if (!can('maintManage')) return showErr('mnt-error', `Role "${currentRole}" cannot manage maintenance tickets.`);
      const editId = document.getElementById('mnt-edit-id').value;
      const assetId = document.getElementById('mnt-asset').value;
      const asset = assets.find(a => a.id === assetId);
      const issue = document.getElementById('mnt-issue').value.trim();
      const tech = document.getElementById('mnt-tech').value.trim();
      const expectedDate = document.getElementById('mnt-due').value;
      const estCost = Number(document.getElementById('mnt-est').value);
      const actCost = Number(document.getElementById('mnt-act').value || 0);
      const status = document.getElementById('mnt-status').value;
      const validStatuses = ['Reported', 'Under Review', 'Approved', 'In Progress', 'Awaiting Parts', 'Completed', 'Cancelled'];

      if (!asset) return showErr('mnt-error', 'Select a valid asset.');
      if (!issue || !tech) return showErr('mnt-error', 'Issue description and assigned technician/vendor are required.');
      if (!expectedDate || Number.isNaN(Date.parse(expectedDate))) return showErr('mnt-error', 'Provide a valid expected completion date.');
      if (!Number.isFinite(estCost) || estCost < 0 || !Number.isFinite(actCost) || actCost < 0) return showErr('mnt-error', 'Estimated and actual costs must be valid non-negative numbers.');
      if (!validStatuses.includes(status)) return showErr('mnt-error', 'Invalid maintenance ticket status.');

      const data = {
        assetId, assetName: asset.name, issue,
        cat: document.getElementById('mnt-cat').value,
        priority: document.getElementById('mnt-priority').value,
        tech, expectedDate, estCost, actCost, status
      };
      if (editId) {
        const idx = maintenanceTickets.findIndex(m => m.id === editId);
        if (idx < 0) return showErr('mnt-error', 'Maintenance ticket not found.');
        const prev = maintenanceTickets[idx].status;
        maintenanceTickets[idx] = { ...maintenanceTickets[idx], ...data };
        logActivity('Maintenance Update', `${editId} (${data.assetName})`, prev, data.status, data.issue, editId);
      } else {
        const id = 'MNT-' + (204 + maintenanceTickets.length);
        maintenanceTickets.unshift({ id, reportedBy: currentRole, reportDate: todayISO(), ...data });
        logActivity('Maintenance Update', `${id} (${data.assetName})`, 'None', data.status, data.issue, id);
      }
      closeModal('maint-modal');
      refreshAll();
      showToast('Maintenance ticket saved.');
    });

    document.getElementById('audit-form').addEventListener('submit', e => {
      e.preventDefault();
      if (!can('auditSubmit')) return showErr('aud-error', `Role "${currentRole}" cannot submit physical audit findings.`);
      const itemId = document.getElementById('aud-item').value;
      const loc = document.getElementById('aud-loc').value;
      const item = inventoryItems.find(i => i.id === itemId && i.status !== 'Archived');
      const counted = Number(document.getElementById('aud-counted').value);
      const evidence = document.getElementById('aud-evidence').value.trim();
      if (!item) return showErr('aud-error', 'Selected inventory item does not exist or is archived.');
      if (!Number.isFinite(counted) || counted < 0) return showErr('aud-error', 'Physically counted quantity must be a valid non-negative number.');
      if (!evidence) return showErr('aud-error', 'Audit explanation and evidence reference are required.');
      const sysLocQty = getLocStock(item, loc).available;
      const disc = Math.abs(sysLocQty - counted);
      const id = 'AUD-2026-' + (9 + audits.length);
      audits.unshift({
        id, name: document.getElementById('aud-name').value.trim(),
        loc, scope: document.getElementById('aud-scope').value.trim(),
        auditor: document.getElementById('aud-auditor').value.trim(),
        planned: document.getElementById('aud-date').value, actual: todayISO(),
        itemId, counted, systemQty: sysLocQty, discrepancies: disc,
        status: 'Submitted for Review', report: evidence
      });
      logActivity('Inventory Adjustment', `${id} (${itemId} @ ${loc})`, `System: ${sysLocQty}`, `Counted: ${counted}`, 'Physical audit findings submitted', id);
      closeModal('audit-modal');
      refreshAll();
      showToast(`Audit ${id} submitted for approval.`);
    });

    // ---------- UI CONTROLS & LISTENERS ----------
    document.getElementById('open-sidebar-btn').addEventListener('click', () => {
      document.getElementById('admin-sidebar').classList.remove('-translate-x-full');
      document.getElementById('sidebar-backdrop').hidden = false;
    });
    document.getElementById('close-sidebar-btn').addEventListener('click', () => {
      document.getElementById('admin-sidebar').classList.add('-translate-x-full');
      document.getElementById('sidebar-backdrop').hidden = true;
    });
    document.getElementById('sidebar-backdrop').addEventListener('click', () => {
      document.getElementById('admin-sidebar').classList.add('-translate-x-full');
      document.getElementById('sidebar-backdrop').hidden = true;
    });
    document.getElementById('collapse-sidebar-btn').addEventListener('click', () => {
      document.getElementById('admin-sidebar').classList.toggle('lg:hidden');
    });

    document.getElementById('notif-menu-btn').addEventListener('click', () => {
      const d = document.getElementById('notif-dropdown');
      d.hidden = !d.hidden;
      document.getElementById('account-dropdown').hidden = true;
    });
    document.getElementById('account-menu-btn').addEventListener('click', () => {
      const d = document.getElementById('account-dropdown');
      d.hidden = !d.hidden;
      document.getElementById('notif-dropdown').hidden = true;
    });
    document.getElementById('demo-role-select').addEventListener('change', e => {
      currentRole = e.target.value;
      renderRoleCard();
      showToast(`Switched active role to ${currentRole}`);
    });

    document.getElementById('header-search-input').addEventListener('input', e => {
      document.getElementById('inv-search').value = e.target.value;
      invPage = 1;
      renderInventoryTable();
    });
    ['inv-search', 'inv-filter-cat', 'inv-filter-loc', 'inv-filter-type', 'inv-filter-status'].forEach(id => {
      document.getElementById(id).addEventListener('input', () => { invPage = 1; renderCategories(); renderInventoryTable(); });
      document.getElementById(id).addEventListener('change', () => { invPage = 1; renderCategories(); renderInventoryTable(); });
    });
    document.getElementById('clear-category-filter-btn').addEventListener('click', () => {
      document.getElementById('inv-filter-cat').value = 'All';
      invPage = 1;
      renderCategories();
      renderInventoryTable();
    });

    document.querySelectorAll('[data-sort]').forEach(btn => btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-sort');
      if (invSort.key === key) invSort.dir = invSort.dir === 'asc' ? 'desc' : 'asc';
      else { invSort.key = key; invSort.dir = 'asc'; }
      renderInventoryTable();
    }));
    document.getElementById('inv-prev-page').addEventListener('click', () => { if (invPage > 1) { invPage--; renderInventoryTable(); } });
    document.getElementById('inv-next-page').addEventListener('click', () => { invPage++; renderInventoryTable(); });

    document.querySelectorAll('.mov-tab').forEach(tab => tab.addEventListener('click', () => {
      activeMovTab = tab.getAttribute('data-mov-tab');
      document.querySelectorAll('.mov-tab').forEach(t => {
        const active = t === tab;
        t.setAttribute('aria-selected', active ? 'true' : 'false');
        t.className = `mov-tab px-3.5 py-1.5 rounded-full font-label text-label-sm ${active ? 'bg-light-primary-container text-light-on-primary-container' : 'bg-light-surface-container text-light-on-surface-variant'}`;
      });
      renderMovements();
    }));

    document.getElementById('asset-filter-status').addEventListener('change', renderAssets);
    document.getElementById('alert-filter-priority').addEventListener('change', renderAlerts);
    ['rep-type', 'rep-loc', 'rep-cat', 'rep-from'].forEach(id => document.getElementById(id).addEventListener('change', renderReports));
    ['act-search', 'act-filter-type'].forEach(id => {
      document.getElementById(id).addEventListener('input', renderActivity);
      document.getElementById(id).addEventListener('change', renderActivity);
    });

    // Modal triggers
    const openAddItem = () => {
      if (!can('editItems')) return showToast(`Role "${currentRole}" cannot add inventory items.`);
      clearErr('item-form-error');
      document.getElementById('item-form').reset();
      document.getElementById('if-edit-id').value = '';
      document.getElementById('if-qty').disabled = false;
      document.getElementById('if-loc').disabled = false;
      document.getElementById('if-qty-lock-note').hidden = true;
      document.getElementById('item-modal-title').textContent = 'Add Inventory Item';
      openModal('item-modal');
    };
    document.getElementById('open-add-item-btn').addEventListener('click', openAddItem);
    document.getElementById('table-add-item-btn').addEventListener('click', openAddItem);

    const openInward = () => {
      if (!can('stockMove')) return showToast(`Role "${currentRole}" cannot record stock inward.`);
      clearErr('inw-error');
      document.getElementById('inw-date').value = todayISO();
      document.getElementById('inw-by').value = currentRole;
      openModal('inward-modal');
    };
    document.getElementById('open-inward-btn').addEventListener('click', openInward);
    document.getElementById('sec-inward-btn').addEventListener('click', openInward);

    const syncOutwardLocation = () => {
      const it = inventoryItems.find(x => x.id === document.getElementById('out-item').value);
      if (it && it.location) document.getElementById('out-loc').value = it.location;
    };
    document.getElementById('out-item').addEventListener('change', syncOutwardLocation);

    const openOutward = () => {
      if (!can('stockMove')) return showToast(`Role "${currentRole}" cannot record stock outward.`);
      clearErr('out-error');
      syncOutwardLocation();
      document.getElementById('out-date').value = todayISO();
      document.getElementById('out-auth').value = currentRole;
      openModal('outward-modal');
    };
    document.getElementById('open-outward-btn').addEventListener('click', openOutward);
    document.getElementById('sec-outward-btn').addEventListener('click', openOutward);

    const openTransfer = () => {
      if (!can('stockMove') && !can('transferApprove')) return showToast(`Role "${currentRole}" cannot request location transfers.`);
      clearErr('trf-error');
      openModal('transfer-modal');
    };
    document.getElementById('open-transfer-btn').addEventListener('click', openTransfer);
    document.getElementById('sec-transfer-btn').addEventListener('click', openTransfer);

    document.getElementById('open-maint-modal-btn').addEventListener('click', () => {
      if (!can('maintManage')) return showToast(`Role "${currentRole}" cannot log maintenance tickets.`);
      clearErr('mnt-error');
      document.getElementById('maint-form').reset();
      document.getElementById('mnt-edit-id').value = '';
      const due = new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10);
      document.getElementById('mnt-due').value = due;
      openModal('maint-modal');
    });

    document.getElementById('open-start-audit-btn').addEventListener('click', () => {
      if (!can('auditSubmit')) return showToast(`Role "${currentRole}" cannot start or submit physical audits.`);
      clearErr('aud-error');
      document.getElementById('audit-form').reset();
      document.getElementById('aud-date').value = todayISO();
      document.getElementById('aud-auditor').value = currentRole;
      openModal('audit-modal');
    });

    document.getElementById('open-export-report-btn').addEventListener('click', () => {
      const csvCell = v => {
        let s = String(v == null ? '' : v);
        if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
        return `"${s.replace(/"/g, '""')}"`;
      };
      const repLoc = document.getElementById('rep-loc').value;
      const repCat = document.getElementById('rep-cat').value;
      const repFrom = document.getElementById('rep-from').value || '2000-01-01';
      const exportItems = inventoryItems.filter(i =>
        i.status !== 'Archived' &&
        (repCat === 'All' || i.cat === repCat) &&
        i.updated >= repFrom &&
        (repLoc === 'All' || getLocStock(i, repLoc).available > 0 || getLocStock(i, repLoc).reserved > 0)
      );
      const headers = ['Item ID', 'Item Name', 'Category', 'Type', 'SKU', 'Available', 'Reserved', 'Min Level', 'UOM', 'Unit Cost INR', 'Location', 'Status', 'Last Updated'];
      const rows = exportItems.map(i => {
        const avail = repLoc === 'All' ? i.available : getLocStock(i, repLoc).available;
        const res = repLoc === 'All' ? i.reserved : getLocStock(i, repLoc).reserved;
        const locLabel = repLoc === 'All' ? i.location : repLoc;
        return [i.id, i.name, i.cat, i.type, i.sku, avail, res, i.min, i.uom, i.cost, locLabel, computeItemStatus(i), i.updated].map(csvCell).join(',');
      });
      document.getElementById('exp-csv-text').value = [headers.map(csvCell).join(','), ...rows].join('\r\n');
      openModal('export-modal');
    });

    document.getElementById('reset-demo-data-btn').addEventListener('click', () => {
      try { window.localStorage.removeItem(STORAGE_KEY); } catch (e) {}
      inventoryItems = cloneSeed(SEED_INVENTORY).map(syncItemTotals);
      stockMovements = cloneSeed(SEED_MOVEMENTS);
      transfers = cloneSeed(SEED_TRANSFERS);
      assets = cloneSeed(SEED_ASSETS);
      maintenanceTickets = cloneSeed(SEED_MAINT);
      audits = cloneSeed(SEED_AUDITS);
      activityLog = cloneSeed(SEED_ACTIVITY);
      refreshAll();
      document.getElementById('account-dropdown').hidden = true;
      showToast('Demo inventory data reset to initial baseline.');
    });
    document.getElementById('exp-copy-btn').addEventListener('click', () => {
      const txt = document.getElementById('exp-csv-text').value;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(() => showToast('CSV copied to clipboard.'));
      } else {
        document.getElementById('exp-csv-text').select();
        showToast('CSV selected for copying.');
      }
    });

    document.getElementById('cfm-confirm-btn').addEventListener('click', () => {
      closeModal('confirm-modal');
      if (typeof pendingConfirmFn === 'function') { pendingConfirmFn(); pendingConfirmFn = null; }
    });

    // Initial render
    refreshAll();
  })();