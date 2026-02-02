const ExcelJS = require('exceljs');

async function generateTakeoff() {
  const workbook = new ExcelJS.Workbook();

  // Color definitions
  const colors = {
    inputFill: 'FFF2CC',     // Light yellow
    formulaFill: 'E2EFDA',   // Light green
    headerFill: '4472C4',    // Blue
    subtotalFill: 'D9E2F3',  // Light blue
    grandTotalFill: '203764', // Dark blue
    categoryFill: 'F4B183',  // Orange
  };

  // ============ QUANTITIES SHEET ============
  const qtySheet = workbook.addWorksheet('Quantities', { tabColor: { argb: 'FFFFC000' } });
  qtySheet.columns = [
    { header: 'Row', key: 'row', width: 8 },
    { header: 'Description', key: 'desc', width: 35 },
    { header: 'Quantity', key: 'qty', width: 14 },
    { header: 'Unit', key: 'unit', width: 10 },
    { header: 'Notes', key: 'notes', width: 25 },
  ];

  // Style header
  qtySheet.getRow(1).font = { bold: true, color: { argb: 'FFFFFFFF' } };
  qtySheet.getRow(1).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF4472C4' } };

  const qtyData = [
    [5, 'Mobilization', 1, 'LS', ''],
    [6, 'Erosion Control', 1, 'LS', ''],
    [7, 'Clear & Grub', 18, 'AC', 'Total site'],
    [8, 'Tree Removal', 45, 'EA', ''],
    [9, 'Strip Topsoil', 28000, 'CY', ''],
    [10, 'Remove Pavement', 5000, 'SY', ''],
    [11, 'Excavation', 35000, 'CY', ''],
    [12, 'Structural Fill', 25000, 'CY', ''],
    [13, 'Fine Grade Paving', 650000, 'SF', ''],
    [14, 'Fine Grade Pads', 104000, 'SF', ''],
    [15, 'Compaction Test', 1, 'LS', ''],
    [16, 'Inlet Standard', 35, 'EA', ''],
    [17, 'Inlet Curb', 25, 'EA', ''],
    [18, '18" RCP', 1500, 'LF', ''],
    [19, '24" RCP', 1200, 'LF', ''],
    [20, '36" RCP', 600, 'LF', ''],
    [21, 'Manhole', 12, 'EA', ''],
    [22, 'Headwall', 6, 'EA', ''],
    [23, 'Detention Exc', 8000, 'CY', ''],
    [24, 'Outlet Structure', 2, 'EA', ''],
    [25, 'Rip Rap', 800, 'TN', ''],
    [26, '8" Water Main', 2200, 'LF', ''],
    [27, '6" Water Main', 800, 'LF', ''],
    [28, 'Fire Hydrant', 12, 'EA', ''],
    [29, 'Gate Valve 8"', 15, 'EA', ''],
    [30, 'Gate Valve 6"', 12, 'EA', ''],
    [31, 'Water Service', 12, 'EA', ''],
    [32, 'Water Meter', 12, 'EA', ''],
    [33, 'Main Connection', 2, 'EA', ''],
    [34, '8" Sewer', 1800, 'LF', ''],
    [35, '6" Lateral', 1200, 'LF', ''],
    [36, 'Sewer Manhole', 18, 'EA', ''],
    [37, 'Cleanout', 24, 'EA', ''],
    [38, 'Grease Trap', 4, 'EA', ''],
    [39, 'Sewer Connection', 2, 'EA', ''],
    [40, 'Aggregate Base', 72000, 'SY', ''],
    [41, 'Prime Coat', 72000, 'SY', ''],
    [42, '4" Asphalt HD', 25000, 'SY', ''],
    [43, '3" Asphalt Std', 47000, 'SY', ''],
    [44, '1.5" Surface', 72000, 'SY', ''],
    [45, 'Tack Coat', 72000, 'SY', ''],
    [46, 'Sidewalk 4\'', 8500, 'SF', ''],
    [47, 'Sidewalk 6\'', 6000, 'SF', ''],
    [48, 'Drive Approach', 4500, 'SF', ''],
    [49, 'ADA Ramps', 45, 'EA', ''],
    [50, 'Dumpster Pad', 8, 'EA', ''],
    [51, 'Drive-Thru', 6500, 'SF', ''],
    [52, 'Patio/Plaza', 3500, 'SF', ''],
    [53, 'Std C&G', 12500, 'LF', ''],
    [54, 'Valley Gutter', 800, 'LF', ''],
    [55, 'Mountable Curb', 600, 'LF', ''],
    [56, 'Wheel Stops', 566, 'EA', ''],
    [57, 'Parking Stripe', 566, 'EA', ''],
    [58, 'Handicap Stripe', 24, 'EA', ''],
    [59, 'Fire Lane', 1500, 'LF', ''],
    [60, 'Stop Bar', 35, 'EA', ''],
    [61, 'Arrows', 40, 'EA', ''],
    [62, 'Crosswalk', 18, 'EA', ''],
    [63, 'Stop Sign', 25, 'EA', ''],
    [64, 'Yield Sign', 8, 'EA', ''],
    [65, 'Handicap Sign', 24, 'EA', ''],
    [66, 'Wayfinding', 20, 'EA', ''],
    [67, 'Speed Limit', 6, 'EA', ''],
    [68, 'Fine Grade LS', 72465, 'SF', ''],
    [69, 'Shade Trees', 85, 'EA', ''],
    [70, 'Ornamental Trees', 60, 'EA', ''],
    [71, 'Evergreen Trees', 45, 'EA', ''],
    [72, 'Large Shrubs', 350, 'EA', ''],
    [73, 'Small Shrubs', 600, 'EA', ''],
    [74, 'Orn Grasses', 400, 'EA', ''],
    [75, 'Groundcover', 250, 'FLAT', ''],
    [76, 'Sod', 45000, 'SF', ''],
    [77, 'Seed/Mulch', 15000, 'SF', ''],
    [78, 'Mulch', 450, 'CY', ''],
    [79, 'Edging', 3500, 'LF', ''],
    [80, 'Controller', 4, 'EA', ''],
    [81, 'Main Line', 3500, 'LF', ''],
    [82, 'Lateral Line', 8000, 'LF', ''],
    [83, 'Spray Heads', 450, 'EA', ''],
    [84, 'Rotor Heads', 125, 'EA', ''],
    [85, 'Drip Zones', 12, 'EA', ''],
    [86, 'Backflow', 4, 'EA', ''],
    [87, 'Sleeves', 25, 'EA', ''],
    [88, 'Light Pole', 55, 'EA', ''],
    [89, 'LED Fixture', 55, 'EA', ''],
    [90, 'Pole Foundation', 55, 'EA', ''],
    [91, 'Bollard Light', 25, 'EA', ''],
    [92, 'Primary Conduit', 5500, 'LF', ''],
    [93, 'Secondary Conduit', 3000, 'LF', ''],
    [94, 'Elec Panel', 6, 'EA', ''],
    [95, 'Transformer Pad', 3, 'EA', ''],
    [96, 'CMU Enclosure', 8, 'EA', ''],
    [97, 'Steel Gate', 8, 'EA', ''],
    [98, 'Bollards', 32, 'EA', ''],
    [99, 'Monument Fnd', 3, 'EA', ''],
    [100, 'Flagpole Fnd', 1, 'EA', ''],
    [101, 'Bike Rack', 6, 'EA', ''],
    [102, 'Bench', 8, 'EA', ''],
    [103, 'Trash Recept', 12, 'EA', ''],
    [104, 'Cart Corral', 8, 'EA', ''],
    [105, 'Silt Fence', 5000, 'LF', ''],
    [106, 'Inlet Protect', 60, 'EA', ''],
    [107, 'Const Entrance', 2, 'EA', ''],
    [108, 'Perm Seeding', 1, 'LS', ''],
  ];

  const qtyRowMap = {};
  qtyData.forEach((row, i) => {
    const excelRow = i + 2;
    qtyRowMap[row[0]] = excelRow;
    qtySheet.addRow({ row: row[0], desc: row[1], qty: row[2], unit: row[3], notes: row[4] });
    // Color the quantity cell yellow (input)
    qtySheet.getCell(`C${excelRow}`).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFFF2CC' } };
    qtySheet.getCell(`C${excelRow}`).numFmt = '#,##0';
  });

  // ============ UNIT COSTS SHEET ============
  const ucSheet = workbook.addWorksheet('Unit Costs', { tabColor: { argb: 'FF00B0F0' } });
  ucSheet.columns = [
    { header: 'Row', key: 'row', width: 8 },
    { header: 'Description', key: 'desc', width: 25 },
    { header: 'Unit', key: 'unit', width: 8 },
    { header: 'Mat Low', key: 'matLow', width: 12 },
    { header: 'Mat High', key: 'matHigh', width: 12 },
    { header: 'Labor', key: 'labor', width: 12 },
  ];

  ucSheet.getRow(1).font = { bold: true, color: { argb: 'FFFFFFFF' } };
  ucSheet.getRow(1).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF4472C4' } };

  const ucData = [
    [5, 'Mobilization', 'LS', 15000, 25000, 10000],
    [6, 'Erosion Control', 'LS', 8000, 15000, 5000],
    [7, 'Clear & Grub', 'AC', 2500, 4500, 1500],
    [8, 'Tree Removal', 'EA', 350, 800, 450],
    [9, 'Strip Topsoil', 'CY', 2.5, 4, 3.5],
    [10, 'Remove Pavement', 'SY', 3, 6, 4],
    [11, 'Excavation', 'CY', 4, 8, 6],
    [12, 'Structural Fill', 'CY', 12, 20, 5],
    [13, 'Fine Grade Paving', 'SF', 0.15, 0.3, 0.2],
    [14, 'Fine Grade Pads', 'SF', 0.2, 0.4, 0.25],
    [15, 'Compaction Test', 'LS', 8000, 15000, 0],
    [16, 'Inlet Standard', 'EA', 1800, 3000, 1200],
    [17, 'Inlet Curb', 'EA', 1500, 2500, 1000],
    [18, '18" RCP', 'LF', 45, 75, 35],
    [19, '24" RCP', 'LF', 65, 100, 45],
    [20, '36" RCP', 'LF', 95, 150, 65],
    [21, 'Manhole', 'EA', 3500, 6000, 2000],
    [22, 'Headwall', 'EA', 2500, 4500, 1500],
    [23, 'Detention Exc', 'CY', 6, 10, 8],
    [24, 'Outlet Structure', 'EA', 8000, 15000, 5000],
    [25, 'Rip Rap', 'TN', 45, 75, 35],
    [26, '8" Water Main', 'LF', 45, 70, 40],
    [27, '6" Water Main', 'LF', 35, 55, 35],
    [28, 'Fire Hydrant', 'EA', 3500, 5500, 1800],
    [29, 'Gate Valve 8"', 'EA', 1200, 2000, 600],
    [30, 'Gate Valve 6"', 'EA', 800, 1400, 500],
    [31, 'Water Service', 'EA', 2500, 4000, 1500],
    [32, 'Water Meter', 'EA', 1500, 2500, 800],
    [33, 'Main Connection', 'EA', 5000, 10000, 3000],
    [34, '8" Sewer', 'LF', 40, 65, 45],
    [35, '6" Lateral', 'LF', 30, 50, 35],
    [36, 'Sewer Manhole', 'EA', 3500, 5500, 2000],
    [37, 'Cleanout', 'EA', 350, 600, 250],
    [38, 'Grease Trap', 'EA', 8000, 15000, 4000],
    [39, 'Sewer Connection', 'EA', 4000, 8000, 3000],
    [40, 'Aggregate Base', 'SY', 8, 14, 3],
    [41, 'Prime Coat', 'SY', 0.4, 0.7, 0.15],
    [42, '4" Asphalt HD', 'SY', 12, 18, 4],
    [43, '3" Asphalt Std', 'SY', 9, 14, 3.5],
    [44, '1.5" Surface', 'SY', 6, 10, 3],
    [45, 'Tack Coat', 'SY', 0.25, 0.45, 0.1],
    [46, 'Sidewalk 4\'', 'SF', 5.5, 9, 4.5],
    [47, 'Sidewalk 6\'', 'SF', 5.5, 9, 4.5],
    [48, 'Drive Approach', 'SF', 8, 13, 6],
    [49, 'ADA Ramps', 'EA', 450, 800, 350],
    [50, 'Dumpster Pad', 'EA', 1800, 3000, 1200],
    [51, 'Drive-Thru', 'SF', 9, 14, 6.5],
    [52, 'Patio/Plaza', 'SF', 7, 12, 5],
    [53, 'Std C&G', 'LF', 18, 28, 12],
    [54, 'Valley Gutter', 'LF', 14, 22, 10],
    [55, 'Mountable Curb', 'LF', 16, 25, 11],
    [56, 'Wheel Stops', 'EA', 45, 75, 25],
    [57, 'Parking Stripe', 'EA', 8, 15, 12],
    [58, 'Handicap Stripe', 'EA', 75, 125, 100],
    [59, 'Fire Lane', 'LF', 1.5, 2.5, 1],
    [60, 'Stop Bar', 'EA', 45, 80, 55],
    [61, 'Arrows', 'EA', 35, 65, 45],
    [62, 'Crosswalk', 'EA', 150, 275, 125],
    [63, 'Stop Sign', 'EA', 175, 300, 150],
    [64, 'Yield Sign', 'EA', 150, 275, 125],
    [65, 'Handicap Sign', 'EA', 125, 225, 100],
    [66, 'Wayfinding', 'EA', 200, 400, 150],
    [67, 'Speed Limit', 'EA', 150, 275, 125],
    [68, 'Fine Grade LS', 'SF', 0.15, 0.3, 0.2],
    [69, 'Shade Trees', 'EA', 350, 600, 200],
    [70, 'Ornamental Trees', 'EA', 250, 450, 175],
    [71, 'Evergreen Trees', 'EA', 300, 500, 175],
    [72, 'Large Shrubs', 'EA', 35, 65, 25],
    [73, 'Small Shrubs', 'EA', 18, 35, 15],
    [74, 'Orn Grasses', 'EA', 12, 22, 10],
    [75, 'Groundcover', 'FLAT', 25, 45, 20],
    [76, 'Sod', 'SF', 0.45, 0.75, 0.3],
    [77, 'Seed/Mulch', 'SF', 0.15, 0.3, 0.12],
    [78, 'Mulch', 'CY', 45, 75, 35],
    [79, 'Edging', 'LF', 3.5, 6, 2.5],
    [80, 'Controller', 'EA', 1500, 3000, 800],
    [81, 'Main Line', 'LF', 3, 5, 2.5],
    [82, 'Lateral Line', 'LF', 1.5, 2.75, 1.75],
    [83, 'Spray Heads', 'EA', 8, 15, 12],
    [84, 'Rotor Heads', 'EA', 25, 45, 18],
    [85, 'Drip Zones', 'EA', 350, 650, 275],
    [86, 'Backflow', 'EA', 800, 1500, 400],
    [87, 'Sleeves', 'EA', 150, 300, 125],
    [88, 'Light Pole', 'EA', 2500, 4500, 1500],
    [89, 'LED Fixture', 'EA', 800, 1500, 350],
    [90, 'Pole Foundation', 'EA', 600, 1000, 450],
    [91, 'Bollard Light', 'EA', 450, 850, 275],
    [92, 'Primary Conduit', 'LF', 8, 14, 6],
    [93, 'Secondary Conduit', 'LF', 5, 9, 4],
    [94, 'Elec Panel', 'EA', 1500, 2800, 800],
    [95, 'Transformer Pad', 'EA', 800, 1500, 600],
    [96, 'CMU Enclosure', 'EA', 6500, 12000, 4500],
    [97, 'Steel Gate', 'EA', 1200, 2200, 600],
    [98, 'Bollards', 'EA', 250, 450, 175],
    [99, 'Monument Fnd', 'EA', 2500, 5000, 2000],
    [100, 'Flagpole Fnd', 'EA', 1500, 3000, 1000],
    [101, 'Bike Rack', 'EA', 350, 650, 150],
    [102, 'Bench', 'EA', 600, 1200, 250],
    [103, 'Trash Recept', 'EA', 450, 850, 150],
    [104, 'Cart Corral', 'EA', 800, 1500, 400],
    [105, 'Silt Fence', 'LF', 1.5, 2.5, 1],
    [106, 'Inlet Protect', 'EA', 75, 150, 50],
    [107, 'Const Entrance', 'EA', 2500, 4500, 1500],
    [108, 'Perm Seeding', 'LS', 8000, 15000, 6000],
  ];

  const ucRowMap = {};
  ucData.forEach((row, i) => {
    const excelRow = i + 2;
    ucRowMap[row[0]] = excelRow;
    ucSheet.addRow({ row: row[0], desc: row[1], unit: row[2], matLow: row[3], matHigh: row[4], labor: row[5] });
    // Color input cells yellow
    ['D', 'E', 'F'].forEach(col => {
      ucSheet.getCell(`${col}${excelRow}`).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFFF2CC' } };
      ucSheet.getCell(`${col}${excelRow}`).numFmt = '"$"#,##0.00';
    });
  });

  // ============ FULL SITE TAKEOFF SHEET ============
  const tkSheet = workbook.addWorksheet('Full Site Takeoff', { tabColor: { argb: 'FF00B050' } });
  tkSheet.columns = [
    { header: 'Category', width: 22 },
    { header: 'Description', width: 30 },
    { header: 'Qty', width: 12 },
    { header: 'Unit', width: 8 },
    { header: 'Mat Low', width: 12 },
    { header: 'Mat High', width: 12 },
    { header: 'Mat Ext Low', width: 14 },
    { header: 'Mat Ext High', width: 14 },
    { header: 'Labor Rate', width: 12 },
    { header: 'Labor Total', width: 14 },
    { header: 'Total Low', width: 14 },
    { header: 'Total High', width: 14 },
  ];

  // Header styling
  const headerRow = tkSheet.getRow(1);
  headerRow.font = { bold: true, color: { argb: 'FFFFFFFF' } };
  headerRow.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF4472C4' } };

  let tkRow = 2;
  const subtotals = [];

  function addCategory(name) {
    const row = tkSheet.getRow(tkRow);
    row.getCell(1).value = name;
    row.font = { bold: true };
    row.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF4B183' } };
    tkRow++;
  }

  function addItem(desc, qtyKey) {
    const r = tkRow;
    const qr = qtyRowMap[qtyKey];
    const ur = ucRowMap[qtyKey];

    const row = tkSheet.getRow(r);
    row.getCell(2).value = desc;
    row.getCell(3).value = { formula: `Quantities!C${qr}` };
    row.getCell(4).value = { formula: `'Unit Costs'!C${ur}` };
    row.getCell(5).value = { formula: `'Unit Costs'!D${ur}` };
    row.getCell(6).value = { formula: `'Unit Costs'!E${ur}` };
    row.getCell(7).value = { formula: `C${r}*E${r}` };
    row.getCell(8).value = { formula: `C${r}*F${r}` };
    row.getCell(9).value = { formula: `'Unit Costs'!F${ur}` };
    row.getCell(10).value = { formula: `C${r}*I${r}` };
    row.getCell(11).value = { formula: `G${r}+J${r}` };
    row.getCell(12).value = { formula: `H${r}+J${r}` };

    // Format currency columns
    [5, 6, 7, 8, 9, 10, 11, 12].forEach(col => {
      row.getCell(col).numFmt = '"$"#,##0';
    });
    // Color formula cells green
    [7, 8, 10, 11, 12].forEach(col => {
      row.getCell(col).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFE2EFDA' } };
    });

    tkRow++;
    return r;
  }

  function addSubtotal(name, startRow, endRow) {
    const r = tkRow;
    const row = tkSheet.getRow(r);
    row.getCell(2).value = name;
    row.getCell(7).value = { formula: `SUM(G${startRow}:G${endRow})` };
    row.getCell(8).value = { formula: `SUM(H${startRow}:H${endRow})` };
    row.getCell(10).value = { formula: `SUM(J${startRow}:J${endRow})` };
    row.getCell(11).value = { formula: `SUM(K${startRow}:K${endRow})` };
    row.getCell(12).value = { formula: `SUM(L${startRow}:L${endRow})` };

    row.font = { bold: true };
    row.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFD9E2F3' } };
    [7, 8, 10, 11, 12].forEach(col => {
      row.getCell(col).numFmt = '"$"#,##0';
    });

    subtotals.push(r);
    tkRow++;
    return r;
  }

  // Build takeoff sections
  // Site Clearing
  addCategory('SITE CLEARING');
  const sc1 = addItem('Mobilization', 5);
  addItem('Erosion Control', 6);
  addItem('Clear & Grub', 7);
  addItem('Tree Removal', 8);
  addItem('Strip Topsoil', 9);
  const sc2 = addItem('Remove Pavement', 10);
  addSubtotal('SUBTOTAL - SITE CLEARING', sc1, sc2);
  tkRow++;

  // Earthwork
  addCategory('EARTHWORK');
  const ew1 = addItem('Excavation', 11);
  addItem('Structural Fill', 12);
  addItem('Fine Grade Paving', 13);
  addItem('Fine Grade Pads', 14);
  const ew2 = addItem('Compaction Test', 15);
  addSubtotal('SUBTOTAL - EARTHWORK', ew1, ew2);
  tkRow++;

  // Storm Drainage
  addCategory('STORM DRAINAGE');
  const sd1 = addItem('Inlet Standard', 16);
  addItem('Inlet Curb', 17);
  addItem('18" RCP', 18);
  addItem('24" RCP', 19);
  addItem('36" RCP', 20);
  addItem('Manhole', 21);
  addItem('Headwall', 22);
  addItem('Detention Exc', 23);
  addItem('Outlet Structure', 24);
  const sd2 = addItem('Rip Rap', 25);
  addSubtotal('SUBTOTAL - STORM', sd1, sd2);
  tkRow++;

  // Water
  addCategory('WATER SYSTEM');
  const ws1 = addItem('8" Water Main', 26);
  addItem('6" Water Main', 27);
  addItem('Fire Hydrant', 28);
  addItem('Gate Valve 8"', 29);
  addItem('Gate Valve 6"', 30);
  addItem('Water Service', 31);
  addItem('Water Meter', 32);
  const ws2 = addItem('Main Connection', 33);
  addSubtotal('SUBTOTAL - WATER', ws1, ws2);
  tkRow++;

  // Sewer
  addCategory('SANITARY SEWER');
  const ss1 = addItem('8" Sewer', 34);
  addItem('6" Lateral', 35);
  addItem('Sewer Manhole', 36);
  addItem('Cleanout', 37);
  addItem('Grease Trap', 38);
  const ss2 = addItem('Sewer Connection', 39);
  addSubtotal('SUBTOTAL - SEWER', ss1, ss2);
  tkRow++;

  // Asphalt
  addCategory('ASPHALT PAVING');
  const ap1 = addItem('Aggregate Base', 40);
  addItem('Prime Coat', 41);
  addItem('4" Asphalt HD', 42);
  addItem('3" Asphalt Std', 43);
  addItem('1.5" Surface', 44);
  const ap2 = addItem('Tack Coat', 45);
  addSubtotal('SUBTOTAL - ASPHALT', ap1, ap2);
  tkRow++;

  // Concrete
  addCategory('CONCRETE PAVING');
  const cp1 = addItem('Sidewalk 4\'', 46);
  addItem('Sidewalk 6\'', 47);
  addItem('Drive Approach', 48);
  addItem('ADA Ramps', 49);
  addItem('Dumpster Pad', 50);
  addItem('Drive-Thru', 51);
  const cp2 = addItem('Patio/Plaza', 52);
  addSubtotal('SUBTOTAL - CONCRETE', cp1, cp2);
  tkRow++;

  // Curb
  addCategory('CURB & GUTTER');
  const cg1 = addItem('Std C&G', 53);
  addItem('Valley Gutter', 54);
  addItem('Mountable Curb', 55);
  const cg2 = addItem('Wheel Stops', 56);
  addSubtotal('SUBTOTAL - CURB', cg1, cg2);
  tkRow++;

  // Markings
  addCategory('MARKINGS & SIGNAGE');
  const ms1 = addItem('Parking Stripe', 57);
  addItem('Handicap Stripe', 58);
  addItem('Fire Lane', 59);
  addItem('Stop Bar', 60);
  addItem('Arrows', 61);
  addItem('Crosswalk', 62);
  addItem('Stop Sign', 63);
  addItem('Yield Sign', 64);
  addItem('Handicap Sign', 65);
  addItem('Wayfinding', 66);
  const ms2 = addItem('Speed Limit', 67);
  addSubtotal('SUBTOTAL - MARKINGS', ms1, ms2);
  tkRow++;

  // Landscaping
  addCategory('LANDSCAPING');
  const ls1 = addItem('Fine Grade LS', 68);
  addItem('Shade Trees', 69);
  addItem('Ornamental Trees', 70);
  addItem('Evergreen Trees', 71);
  addItem('Large Shrubs', 72);
  addItem('Small Shrubs', 73);
  addItem('Orn Grasses', 74);
  addItem('Groundcover', 75);
  addItem('Sod', 76);
  addItem('Seed/Mulch', 77);
  addItem('Mulch', 78);
  const ls2 = addItem('Edging', 79);
  addSubtotal('SUBTOTAL - LANDSCAPE', ls1, ls2);
  tkRow++;

  // Irrigation
  addCategory('IRRIGATION');
  const ir1 = addItem('Controller', 80);
  addItem('Main Line', 81);
  addItem('Lateral Line', 82);
  addItem('Spray Heads', 83);
  addItem('Rotor Heads', 84);
  addItem('Drip Zones', 85);
  addItem('Backflow', 86);
  const ir2 = addItem('Sleeves', 87);
  addSubtotal('SUBTOTAL - IRRIGATION', ir1, ir2);
  tkRow++;

  // Lighting
  addCategory('SITE LIGHTING');
  const sl1 = addItem('Light Pole', 88);
  addItem('LED Fixture', 89);
  addItem('Pole Foundation', 90);
  addItem('Bollard Light', 91);
  addItem('Primary Conduit', 92);
  addItem('Secondary Conduit', 93);
  addItem('Elec Panel', 94);
  const sl2 = addItem('Transformer Pad', 95);
  addSubtotal('SUBTOTAL - LIGHTING', sl1, sl2);
  tkRow++;

  // Dumpster
  addCategory('DUMPSTER ENCLOSURES');
  const de1 = addItem('CMU Enclosure', 96);
  addItem('Steel Gate', 97);
  const de2 = addItem('Bollards', 98);
  addSubtotal('SUBTOTAL - DUMPSTER', de1, de2);
  tkRow++;

  // Misc
  addCategory('MISCELLANEOUS');
  const mi1 = addItem('Monument Fnd', 99);
  addItem('Flagpole Fnd', 100);
  addItem('Bike Rack', 101);
  addItem('Bench', 102);
  addItem('Trash Recept', 103);
  const mi2 = addItem('Cart Corral', 104);
  addSubtotal('SUBTOTAL - MISC', mi1, mi2);
  tkRow++;

  // Erosion
  addCategory('EROSION CONTROL');
  const ec1 = addItem('Silt Fence', 105);
  addItem('Inlet Protect', 106);
  addItem('Const Entrance', 107);
  const ec2 = addItem('Perm Seeding', 108);
  addSubtotal('SUBTOTAL - EROSION', ec1, ec2);
  tkRow++;
  tkRow++;

  // Grand Total
  const gtRow = tkRow;
  const gtRowObj = tkSheet.getRow(gtRow);
  gtRowObj.getCell(1).value = 'GRAND TOTAL - SITE WORK';
  gtRowObj.getCell(11).value = { formula: subtotals.map(r => `K${r}`).join('+') };
  gtRowObj.getCell(12).value = { formula: subtotals.map(r => `L${r}`).join('+') };
  gtRowObj.font = { bold: true, color: { argb: 'FFFFFFFF' } };
  gtRowObj.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF203764' } };
  [11, 12].forEach(col => {
    gtRowObj.getCell(col).numFmt = '"$"#,##0';
  });

  // ============ DASHBOARD SHEET ============
  const dbSheet = workbook.addWorksheet('Dashboard', { tabColor: { argb: 'FFFF0000' } });
  dbSheet.getColumn(1).width = 30;
  dbSheet.getColumn(2).width = 18;
  dbSheet.getColumn(3).width = 18;

  dbSheet.getCell('A1').value = 'WASHINGTON ROAD - LOWES FOODS';
  dbSheet.getCell('A1').font = { bold: true, size: 16 };
  dbSheet.getCell('A2').value = 'SITE WORK ESTIMATE DASHBOARD';
  dbSheet.getCell('A2').font = { bold: true, size: 14 };

  dbSheet.getCell('A4').value = 'Category';
  dbSheet.getCell('B4').value = 'Low Estimate';
  dbSheet.getCell('C4').value = 'High Estimate';
  dbSheet.getRow(4).font = { bold: true };
  dbSheet.getRow(4).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF4472C4' } };
  dbSheet.getRow(4).font = { bold: true, color: { argb: 'FFFFFFFF' } };

  const catNames = ['Site Clearing', 'Earthwork', 'Storm Drainage', 'Water System', 'Sanitary Sewer', 'Asphalt Paving', 'Concrete Paving', 'Curb & Gutter', 'Markings & Signage', 'Landscaping', 'Irrigation', 'Site Lighting', 'Dumpster Enclosures', 'Miscellaneous', 'Erosion Control'];
  catNames.forEach((cat, i) => {
    const r = 5 + i;
    dbSheet.getCell(`A${r}`).value = cat;
    dbSheet.getCell(`B${r}`).value = { formula: `'Full Site Takeoff'!K${subtotals[i]}` };
    dbSheet.getCell(`C${r}`).value = { formula: `'Full Site Takeoff'!L${subtotals[i]}` };
    dbSheet.getCell(`B${r}`).numFmt = '"$"#,##0';
    dbSheet.getCell(`C${r}`).numFmt = '"$"#,##0';
  });

  const gtDashRow = 5 + catNames.length + 1;
  dbSheet.getCell(`A${gtDashRow}`).value = 'GRAND TOTAL';
  dbSheet.getCell(`B${gtDashRow}`).value = { formula: `'Full Site Takeoff'!K${gtRow}` };
  dbSheet.getCell(`C${gtDashRow}`).value = { formula: `'Full Site Takeoff'!L${gtRow}` };
  dbSheet.getRow(gtDashRow).font = { bold: true };
  dbSheet.getRow(gtDashRow).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFD9E2F3' } };
  dbSheet.getCell(`B${gtDashRow}`).numFmt = '"$"#,##0';
  dbSheet.getCell(`C${gtDashRow}`).numFmt = '"$"#,##0';

  const contRow = gtDashRow + 2;
  dbSheet.getCell(`A${contRow}`).value = 'Contingency (10%)';
  dbSheet.getCell(`B${contRow}`).value = { formula: `B${gtDashRow}*0.1` };
  dbSheet.getCell(`C${contRow}`).value = { formula: `C${gtDashRow}*0.1` };
  dbSheet.getCell(`B${contRow}`).numFmt = '"$"#,##0';
  dbSheet.getCell(`C${contRow}`).numFmt = '"$"#,##0';

  const totalContRow = contRow + 1;
  dbSheet.getCell(`A${totalContRow}`).value = 'TOTAL WITH CONTINGENCY';
  dbSheet.getCell(`B${totalContRow}`).value = { formula: `B${gtDashRow}+B${contRow}` };
  dbSheet.getCell(`C${totalContRow}`).value = { formula: `C${gtDashRow}+C${contRow}` };
  dbSheet.getRow(totalContRow).font = { bold: true };
  dbSheet.getRow(totalContRow).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF203764' } };
  dbSheet.getRow(totalContRow).font = { bold: true, color: { argb: 'FFFFFFFF' } };
  dbSheet.getCell(`B${totalContRow}`).numFmt = '"$"#,##0';
  dbSheet.getCell(`C${totalContRow}`).numFmt = '"$"#,##0';

  const midRow = totalContRow + 2;
  dbSheet.getCell(`A${midRow}`).value = 'Midpoint Estimate:';
  dbSheet.getCell(`B${midRow}`).value = { formula: `(B${totalContRow}+C${totalContRow})/2` };
  dbSheet.getCell(`B${midRow}`).numFmt = '"$"#,##0';
  dbSheet.getCell(`B${midRow}`).font = { bold: true, size: 14 };

  // Save
  const outputPath = 'G:/Shared drives/Estimates & Projects/00.0_Estimating/001_Estimate_in_Progress/014_2026_WashingtonRd-LowesFoods/Bid Items/Estimate/2-1-2026_WashingtonRd-LowesFoods_Takeoff.xlsx';
  await workbook.xlsx.writeFile(outputPath);

  console.log('Takeoff saved to:', outputPath);
  console.log('');
  console.log('Subtotal rows:', subtotals);
  console.log('Grand total row:', gtRow);
  console.log('');
  console.log('Features:');
  console.log('- Color-coded sheet tabs (Yellow=Quantities, Blue=Unit Costs, Green=Takeoff, Red=Dashboard)');
  console.log('- Yellow input cells for quantities and unit costs');
  console.log('- Green formula cells for calculated values');
  console.log('- Blue headers');
  console.log('- Orange category headers');
  console.log('- Light blue subtotals');
  console.log('- Dark blue grand totals');
}

generateTakeoff().catch(console.error);
