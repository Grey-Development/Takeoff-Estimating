const PptxGenJS = require('pptxgenjs');
const path = require('path');

// Create presentation
const pptx = new PptxGenJS();

// Set presentation properties
pptx.author = 'Grey Development';
pptx.title = 'Washington Road - Lowes Foods Site Work Estimate';
pptx.subject = 'Conceptual Site Work Takeoff';
pptx.company = 'Grey Development';

// Define colors
const colors = {
  darkBlue: '1a365d',
  mediumBlue: '2c5282',
  lightBlue: 'e6f0fa',
  darkGray: '2d3748',
  mediumGray: '4a5568',
  lightGray: 'f7fafc',
  orange: 'c05621',
  gold: 'b7791f',
  green: '276749',
  white: 'ffffff',
  black: '000000'
};

// ============================================================
// SLIDE 1: TITLE SLIDE
// ============================================================
let slide = pptx.addSlide();
slide.background = { color: colors.darkBlue };

slide.addText('SITE WORK ESTIMATE', {
  x: 0.5, y: 2.0, w: 9, h: 0.8,
  fontSize: 44, fontFace: 'Arial', bold: true, color: colors.white
});

slide.addText('Washington Road - Lowes Foods', {
  x: 0.5, y: 2.8, w: 9, h: 0.6,
  fontSize: 28, fontFace: 'Arial', color: colors.white
});

slide.addText('4410 Washington Road, Evans, Georgia 30809', {
  x: 0.5, y: 3.4, w: 9, h: 0.4,
  fontSize: 16, fontFace: 'Arial', color: 'a0aec0'
});

slide.addText('CONCEPTUAL ESTIMATE', {
  x: 0.5, y: 4.2, w: 9, h: 0.5,
  fontSize: 20, fontFace: 'Arial', bold: true, color: colors.gold
});

slide.addText('Based on Preliminary Site Plan Only', {
  x: 0.5, y: 4.7, w: 9, h: 0.4,
  fontSize: 14, fontFace: 'Arial', italic: true, color: 'a0aec0'
});

slide.addText('Prepared by Grey Development', {
  x: 0.5, y: 5.1, w: 4, h: 0.3,
  fontSize: 12, fontFace: 'Arial', color: 'a0aec0'
});

slide.addText(new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }), {
  x: 5.5, y: 5.1, w: 4, h: 0.3,
  fontSize: 12, fontFace: 'Arial', color: 'a0aec0', align: 'right'
});

// ============================================================
// SLIDE 2: PROJECT OVERVIEW
// ============================================================
slide = pptx.addSlide();
slide.background = { color: colors.white };

// Header
slide.addShape(pptx.shapes.RECTANGLE, {
  x: 0, y: 0, w: 10, h: 1.0,
  fill: { color: colors.darkBlue }
});
slide.addText('PROJECT OVERVIEW', {
  x: 0.5, y: 0.3, w: 9, h: 0.5,
  fontSize: 24, fontFace: 'Arial', bold: true, color: colors.white
});

// Project details
const projectDetails = [
  { label: 'Project Name:', value: 'Washington Road - Lowes Foods' },
  { label: 'Location:', value: '4410 Washington Road, Evans, GA 30809' },
  { label: 'Owner/Developer:', value: 'Intrepid Development Company' },
  { label: 'Site Plan Date:', value: 'January 8, 2026' },
  { label: 'Plan Scale:', value: '1" = 60\'-0"' },
  { label: 'Plan Status:', value: 'Conceptual / Test Fit (Not for Construction)' }
];

let yPos = 1.3;
projectDetails.forEach(item => {
  slide.addText(item.label, {
    x: 0.5, y: yPos, w: 2, h: 0.35,
    fontSize: 12, fontFace: 'Arial', bold: true, color: colors.darkGray
  });
  slide.addText(item.value, {
    x: 2.5, y: yPos, w: 5, h: 0.35,
    fontSize: 12, fontFace: 'Arial', color: colors.mediumGray
  });
  yPos += 0.35;
});

// Site Data Box
slide.addShape(pptx.shapes.RECTANGLE, {
  x: 0.5, y: 3.5, w: 4.25, h: 2.3,
  fill: { color: colors.lightBlue },
  line: { color: colors.mediumBlue, width: 1 }
});
slide.addText('SITE DATA (from plan)', {
  x: 0.6, y: 3.6, w: 4, h: 0.35,
  fontSize: 12, fontFace: 'Arial', bold: true, color: colors.darkBlue
});

const siteData = [
  'Total Parking: 566 spaces',
  'Anchor: Lowes Foods Grocery - 51,814 SF',
  'Outparcels: 3 QSR, Restaurant, Retail, Bank',
  'Additional: Office, Dental, Day Care',
  'Required Buffers: 30\' all property lines',
  'Estimated Site Area: ~18 acres'
];
yPos = 4.0;
siteData.forEach(item => {
  slide.addText('• ' + item, {
    x: 0.7, y: yPos, w: 4, h: 0.28,
    fontSize: 10, fontFace: 'Arial', color: colors.darkGray
  });
  yPos += 0.28;
});

// Building Summary Box
slide.addShape(pptx.shapes.RECTANGLE, {
  x: 5.25, y: 3.5, w: 4.25, h: 2.3,
  fill: { color: colors.lightGray },
  line: { color: colors.mediumGray, width: 1 }
});
slide.addText('BUILDING SUMMARY', {
  x: 5.35, y: 3.6, w: 4, h: 0.35,
  fontSize: 12, fontFace: 'Arial', bold: true, color: colors.darkGray
});

const buildingData = [
  'Lowes Foods Grocery: 51,814 SF',
  'QSR Pads (3): 7,200 SF total',
  'Restaurant: 3,600 SF',
  'Retail: 11,760 SF total',
  'Bank: 3,000 SF',
  'Office/Medical (2-story): 20,000 SF',
  'Dental Office: 4,989 SF',
  'Day Care Option: 6,000 SF'
];
yPos = 4.0;
buildingData.forEach(item => {
  slide.addText('• ' + item, {
    x: 5.45, y: yPos, w: 4, h: 0.26,
    fontSize: 9, fontFace: 'Arial', color: colors.darkGray
  });
  yPos += 0.26;
});

// ============================================================
// SLIDE 3: SCOPE OF WORK
// ============================================================
slide = pptx.addSlide();
slide.background = { color: colors.white };

// Header
slide.addShape(pptx.shapes.RECTANGLE, {
  x: 0, y: 0, w: 10, h: 1.0,
  fill: { color: colors.darkBlue }
});
slide.addText('SCOPE OF WORK', {
  x: 0.5, y: 0.3, w: 9, h: 0.5,
  fontSize: 24, fontFace: 'Arial', bold: true, color: colors.white
});

// Warning banner
slide.addShape(pptx.shapes.RECTANGLE, {
  x: 0.5, y: 1.15, w: 9, h: 0.5,
  fill: { color: 'fef3c7' },
  line: { color: colors.gold, width: 1 }
});
slide.addText('⚠ CONCEPTUAL ESTIMATE - Based on preliminary site plan assumptions only', {
  x: 0.6, y: 1.25, w: 8.8, h: 0.35,
  fontSize: 11, fontFace: 'Arial', bold: true, color: colors.orange
});

// Scope description
slide.addText('General Scope Description', {
  x: 0.5, y: 1.8, w: 9, h: 0.35,
  fontSize: 14, fontFace: 'Arial', bold: true, color: colors.darkBlue
});

const scopeText =
  'This conceptual estimate covers site work for the proposed Lowes Foods anchored retail development ' +
  'at 4410 Washington Road, Evans, Georgia. The scope includes mass grading and earthwork, storm drainage ' +
  'infrastructure, domestic water and fire protection systems, sanitary sewer collection, asphalt paving ' +
  'and concrete flatwork, site lighting, landscaping, irrigation, and erosion control measures.\n\n' +
  'All quantities are derived from the preliminary "Test Fit" site plan dated January 8, 2026. This plan ' +
  'is conceptual only and was prepared without the benefit of a boundary survey, topographic survey, ' +
  'geotechnical report, traffic study, or utility availability analysis. Final quantities will change ' +
  'significantly when civil engineering design documents are completed.';

slide.addText(scopeText, {
  x: 0.5, y: 2.15, w: 9, h: 1.5,
  fontSize: 10, fontFace: 'Arial', color: colors.darkGray, valign: 'top'
});

// Work categories
slide.addText('Work Categories Included:', {
  x: 0.5, y: 3.7, w: 9, h: 0.3,
  fontSize: 12, fontFace: 'Arial', bold: true, color: colors.darkBlue
});

const categories = [
  ['Earthwork & Grading', 'Clearing, grubbing, mass grading, fine grading, detention excavation'],
  ['Storm Drainage', 'Inlets, pipe (RCP), manholes, headwalls, outlet structures'],
  ['Water System', 'Ductile iron mains, fire hydrants, valves, services, meters'],
  ['Sanitary Sewer', 'PVC mains and laterals, manholes, cleanouts, grease traps'],
  ['Paving & Concrete', 'Aggregate base, asphalt, curb & gutter, sidewalks, ADA ramps'],
  ['Site Lighting', 'Light poles, LED fixtures, foundations, conduit, electrical'],
  ['Landscaping', 'Trees, shrubs, sod, mulch, buffer plantings'],
  ['Irrigation', 'Controllers, main lines, lateral lines, spray heads'],
  ['Erosion Control', 'Silt fence, inlet protection, construction entrances']
];

yPos = 4.0;
categories.forEach(([cat, desc]) => {
  slide.addText('• ' + cat + ':', {
    x: 0.6, y: yPos, w: 2, h: 0.25,
    fontSize: 9, fontFace: 'Arial', bold: true, color: colors.darkGray
  });
  slide.addText(desc, {
    x: 2.6, y: yPos, w: 6.8, h: 0.25,
    fontSize: 9, fontFace: 'Arial', color: colors.mediumGray
  });
  yPos += 0.25;
});

// ============================================================
// SLIDE 4: QUANTITY SUMMARY - EARTHWORK & UTILITIES
// ============================================================
slide = pptx.addSlide();
slide.background = { color: colors.white };

// Header
slide.addShape(pptx.shapes.RECTANGLE, {
  x: 0, y: 0, w: 10, h: 1.0,
  fill: { color: colors.darkBlue }
});
slide.addText('QUANTITY SUMMARY', {
  x: 0.5, y: 0.2, w: 9, h: 0.4,
  fontSize: 24, fontFace: 'Arial', bold: true, color: colors.white
});
slide.addText('Earthwork, Storm Drainage & Utilities', {
  x: 0.5, y: 0.6, w: 9, h: 0.3,
  fontSize: 14, fontFace: 'Arial', color: 'a0aec0'
});

// Earthwork table
const earthworkData = [
  ['EARTHWORK', '', ''],
  ['Clearing & Grubbing', '18', 'AC'],
  ['Strip & Stockpile Topsoil', '15,000', 'CY'],
  ['Mass Grading', '116,000', 'CY'],
  ['Fine Grading', '87,000', 'SY'],
  ['Detention Excavation', '8,000', 'CY'],
  ['Rock Excavation (allowance)', '5,000', 'CY'],
  ['Import/Export (allowance)', '10,000', 'CY']
];

slide.addTable(earthworkData, {
  x: 0.5, y: 1.1, w: 4.25,
  fontFace: 'Arial',
  fontSize: 9,
  color: colors.darkGray,
  rowH: 0.28,
  colW: [2.25, 1.0, 1.0],
  border: { type: 'solid', pt: 0.5, color: 'cccccc' },
  fill: { color: colors.white },
  align: 'left',
  valign: 'middle'
});

// Storm drainage table
const stormData = [
  ['STORM DRAINAGE', '', ''],
  ['Standard Inlets', '35', 'EA'],
  ['Curb Inlets', '25', 'EA'],
  ['18" RCP', '2,000', 'LF'],
  ['24" RCP', '1,500', 'LF'],
  ['36" RCP', '900', 'LF'],
  ['Manholes (4\' dia)', '12', 'EA'],
  ['Headwalls', '4', 'EA'],
  ['Outlet Structures', '2', 'EA'],
  ['Rip Rap', '500', 'TN']
];

slide.addTable(stormData, {
  x: 5.25, y: 1.1, w: 4.25,
  fontFace: 'Arial',
  fontSize: 9,
  color: colors.darkGray,
  rowH: 0.28,
  colW: [2.25, 1.0, 1.0],
  border: { type: 'solid', pt: 0.5, color: 'cccccc' },
  fill: { color: colors.white },
  align: 'left',
  valign: 'middle'
});

// Water system table
const waterData = [
  ['WATER SYSTEM', '', ''],
  ['8" DIP Water Main', '2,200', 'LF'],
  ['6" DIP Water Main', '800', 'LF'],
  ['Fire Hydrant Assembly', '12', 'EA'],
  ['8" Gate Valve', '15', 'EA'],
  ['6" Gate Valve', '12', 'EA'],
  ['Water Service (1")', '12', 'EA'],
  ['Water Meter', '12', 'EA'],
  ['Main Connection', '2', 'EA']
];

slide.addTable(waterData, {
  x: 0.5, y: 4.1, w: 4.25,
  fontFace: 'Arial',
  fontSize: 9,
  color: colors.darkGray,
  rowH: 0.28,
  colW: [2.25, 1.0, 1.0],
  border: { type: 'solid', pt: 0.5, color: 'cccccc' },
  fill: { color: colors.white },
  align: 'left',
  valign: 'middle'
});

// Sanitary sewer table
const sewerData = [
  ['SANITARY SEWER', '', ''],
  ['8" PVC Sewer Main', '1,800', 'LF'],
  ['6" PVC Lateral', '1,200', 'LF'],
  ['Manholes (4\' dia)', '18', 'EA'],
  ['Cleanouts', '24', 'EA'],
  ['Grease Traps', '4', 'EA'],
  ['Sewer Connection', '2', 'EA']
];

slide.addTable(sewerData, {
  x: 5.25, y: 4.1, w: 4.25,
  fontFace: 'Arial',
  fontSize: 9,
  color: colors.darkGray,
  rowH: 0.28,
  colW: [2.25, 1.0, 1.0],
  border: { type: 'solid', pt: 0.5, color: 'cccccc' },
  fill: { color: colors.white },
  align: 'left',
  valign: 'middle'
});

// Footnote
slide.addText('* All quantities are conceptual estimates based on preliminary site plan assumptions. Verify against final civil engineering documents.', {
  x: 0.5, y: 5.35, w: 9, h: 0.25,
  fontSize: 8, fontFace: 'Arial', italic: true, color: colors.orange
});

// ============================================================
// SLIDE 5: QUANTITY SUMMARY - PAVING & SITE IMPROVEMENTS
// ============================================================
slide = pptx.addSlide();
slide.background = { color: colors.white };

// Header
slide.addShape(pptx.shapes.RECTANGLE, {
  x: 0, y: 0, w: 10, h: 1.0,
  fill: { color: colors.darkBlue }
});
slide.addText('QUANTITY SUMMARY', {
  x: 0.5, y: 0.2, w: 9, h: 0.4,
  fontSize: 24, fontFace: 'Arial', bold: true, color: colors.white
});
slide.addText('Paving, Concrete & Site Improvements', {
  x: 0.5, y: 0.6, w: 9, h: 0.3,
  fontSize: 14, fontFace: 'Arial', color: 'a0aec0'
});

// Asphalt paving table
const asphaltData = [
  ['ASPHALT PAVING', '', ''],
  ['Aggregate Base (6")', '72,000', 'SY'],
  ['Heavy Duty Asphalt (4")', '25,000', 'SY'],
  ['Standard Asphalt (3")', '47,000', 'SY'],
  ['Surface Course (1.5")', '72,000', 'SY']
];

slide.addTable(asphaltData, {
  x: 0.5, y: 1.1, w: 4.25,
  fontFace: 'Arial',
  fontSize: 9,
  color: colors.darkGray,
  rowH: 0.28,
  colW: [2.25, 1.0, 1.0],
  border: { type: 'solid', pt: 0.5, color: 'cccccc' },
  fill: { color: colors.white },
  align: 'left',
  valign: 'middle'
});

// Concrete table
const concreteData = [
  ['CONCRETE', '', ''],
  ['Sidewalk (4\' wide)', '8,500', 'SF'],
  ['Sidewalk (6\' wide)', '6,000', 'SF'],
  ['Drive Approaches', '4,500', 'SF'],
  ['ADA Ramps', '45', 'EA'],
  ['Dumpster Pads', '8', 'EA'],
  ['Curb & Gutter', '12,500', 'LF'],
  ['Wheel Stops', '566', 'EA']
];

slide.addTable(concreteData, {
  x: 5.25, y: 1.1, w: 4.25,
  fontFace: 'Arial',
  fontSize: 9,
  color: colors.darkGray,
  rowH: 0.28,
  colW: [2.25, 1.0, 1.0],
  border: { type: 'solid', pt: 0.5, color: 'cccccc' },
  fill: { color: colors.white },
  align: 'left',
  valign: 'middle'
});

// Site lighting table
const lightingData = [
  ['SITE LIGHTING', '', ''],
  ['Light Poles (30\')', '55', 'EA'],
  ['LED Fixtures', '55', 'EA'],
  ['Pole Foundations', '55', 'EA'],
  ['Bollard Lights', '25', 'EA'],
  ['Primary Conduit (2")', '5,500', 'LF'],
  ['Secondary Conduit', '3,000', 'LF'],
  ['Electrical Panels', '6', 'EA'],
  ['Transformers', '3', 'EA']
];

slide.addTable(lightingData, {
  x: 0.5, y: 2.7, w: 4.25,
  fontFace: 'Arial',
  fontSize: 9,
  color: colors.darkGray,
  rowH: 0.28,
  colW: [2.25, 1.0, 1.0],
  border: { type: 'solid', pt: 0.5, color: 'cccccc' },
  fill: { color: colors.white },
  align: 'left',
  valign: 'middle'
});

// Erosion control table
const erosionData = [
  ['EROSION CONTROL', '', ''],
  ['Silt Fence', '4,000', 'LF'],
  ['Inlet Protection', '60', 'EA'],
  ['Construction Entrance', '2', 'EA'],
  ['Permanent Seeding', '1', 'LS']
];

slide.addTable(erosionData, {
  x: 5.25, y: 2.7, w: 4.25,
  fontFace: 'Arial',
  fontSize: 9,
  color: colors.darkGray,
  rowH: 0.28,
  colW: [2.25, 1.0, 1.0],
  border: { type: 'solid', pt: 0.5, color: 'cccccc' },
  fill: { color: colors.white },
  align: 'left',
  valign: 'middle'
});

// Landscaping table
const landscapeData = [
  ['LANDSCAPING', '', ''],
  ['Shade Trees (3" cal)', '85', 'EA'],
  ['Ornamental Trees', '60', 'EA'],
  ['Evergreen Trees', '45', 'EA'],
  ['Large Shrubs', '350', 'EA'],
  ['Small Shrubs', '600', 'EA'],
  ['Sod', '45,000', 'SF'],
  ['Mulch (4" depth)', '450', 'CY']
];

slide.addTable(landscapeData, {
  x: 0.5, y: 4.3, w: 4.25,
  fontFace: 'Arial',
  fontSize: 9,
  color: colors.darkGray,
  rowH: 0.26,
  colW: [2.25, 1.0, 1.0],
  border: { type: 'solid', pt: 0.5, color: 'cccccc' },
  fill: { color: colors.white },
  align: 'left',
  valign: 'middle'
});

// Irrigation table
const irrigationData = [
  ['IRRIGATION', '', ''],
  ['Controllers', '4', 'EA'],
  ['Main Line', '3,500', 'LF'],
  ['Lateral Line', '8,000', 'LF'],
  ['Spray Heads', '450', 'EA'],
  ['Rotor Heads', '125', 'EA']
];

slide.addTable(irrigationData, {
  x: 5.25, y: 4.3, w: 4.25,
  fontFace: 'Arial',
  fontSize: 9,
  color: colors.darkGray,
  rowH: 0.26,
  colW: [2.25, 1.0, 1.0],
  border: { type: 'solid', pt: 0.5, color: 'cccccc' },
  fill: { color: colors.white },
  align: 'left',
  valign: 'middle'
});

// Footnote
slide.addText('* All quantities are conceptual estimates based on preliminary site plan assumptions. Verify against final civil engineering documents.', {
  x: 0.5, y: 5.35, w: 9, h: 0.25,
  fontSize: 8, fontFace: 'Arial', italic: true, color: colors.orange
});

// ============================================================
// SLIDE 6: ASSUMPTIONS & DISCLAIMERS
// ============================================================
slide = pptx.addSlide();
slide.background = { color: colors.white };

// Header
slide.addShape(pptx.shapes.RECTANGLE, {
  x: 0, y: 0, w: 10, h: 1.0,
  fill: { color: colors.darkBlue }
});
slide.addText('ASSUMPTIONS & DISCLAIMERS', {
  x: 0.5, y: 0.3, w: 9, h: 0.5,
  fontSize: 24, fontFace: 'Arial', bold: true, color: colors.white
});

// Warning box
slide.addShape(pptx.shapes.RECTANGLE, {
  x: 0.5, y: 1.15, w: 9, h: 0.6,
  fill: { color: 'fee2e2' },
  line: { color: 'dc2626', width: 1 }
});
slide.addText('IMPORTANT: This is a CONCEPTUAL estimate for budgeting purposes only.', {
  x: 0.6, y: 1.25, w: 8.8, h: 0.2,
  fontSize: 11, fontFace: 'Arial', bold: true, color: 'dc2626'
});
slide.addText('Final quantities will change when civil engineering design documents are completed.', {
  x: 0.6, y: 1.5, w: 8.8, h: 0.2,
  fontSize: 10, fontFace: 'Arial', color: 'dc2626'
});

// Key assumptions
slide.addText('Key Assumptions:', {
  x: 0.5, y: 1.9, w: 9, h: 0.3,
  fontSize: 14, fontFace: 'Arial', bold: true, color: colors.darkBlue
});

const assumptions = [
  'Earthwork based on assumed 4\' average cut/fill depth - no topographic survey available',
  'Storm drainage quantities based on 1 inlet per 12 parking spaces (industry standard)',
  'Pipe lengths estimated at 75 LF average run between structures',
  'Water system designed as looped system for fire protection per typical code requirements',
  'Sewer quantities based on 12 buildings with average 150 LF main runs',
  'Paving quantities derived from 566 parking spaces at 180 SF per space plus 60% for drives',
  'Lighting based on 80\' x 80\' pole spacing grid (commercial standard)',
  'Landscaping assumes compliance with 30\' buffer requirements shown on plan',
  'No geotechnical data available - rock excavation is an allowance only'
];

yPos = 2.2;
assumptions.forEach(item => {
  slide.addText('• ' + item, {
    x: 0.6, y: yPos, w: 8.8, h: 0.28,
    fontSize: 9, fontFace: 'Arial', color: colors.darkGray
  });
  yPos += 0.28;
});

// Items NOT included
slide.addText('Items NOT Included in This Estimate:', {
  x: 0.5, y: 4.8, w: 9, h: 0.3,
  fontSize: 12, fontFace: 'Arial', bold: true, color: 'dc2626'
});

const exclusions = [
  'Building construction, foundations, or building utilities',
  'Offsite utility extensions or improvements',
  'Traffic signals, turn lanes, or road widening',
  'Environmental remediation or wetland mitigation',
  'Permitting fees, engineering fees, or testing',
  'Retaining walls (pending grading design)',
  'Dry utilities (electric, gas, telecom)'
];

yPos = 5.1;
exclusions.forEach(item => {
  slide.addText('✗ ' + item, {
    x: 0.6, y: yPos, w: 4.3, h: 0.22,
    fontSize: 8, fontFace: 'Arial', color: colors.mediumGray
  });
  yPos += 0.22;
});

// ============================================================
// SLIDE 7: CLOSING / CONTACT
// ============================================================
slide = pptx.addSlide();
slide.background = { color: colors.darkBlue };

slide.addText('QUESTIONS?', {
  x: 0.5, y: 1.8, w: 9, h: 0.8,
  fontSize: 40, fontFace: 'Arial', bold: true, color: colors.white, align: 'center'
});

slide.addText('This conceptual estimate is provided for budgeting and planning purposes.', {
  x: 0.5, y: 2.8, w: 9, h: 0.4,
  fontSize: 14, fontFace: 'Arial', color: 'a0aec0', align: 'center'
});

slide.addText('Final pricing will be based on completed civil engineering documents.', {
  x: 0.5, y: 3.2, w: 9, h: 0.4,
  fontSize: 14, fontFace: 'Arial', color: 'a0aec0', align: 'center'
});

slide.addShape(pptx.shapes.RECTANGLE, {
  x: 3, y: 4.0, w: 4, h: 1.2,
  fill: { color: '2d3748' },
  line: { color: '4a5568', width: 1 }
});

slide.addText('Grey Development', {
  x: 3, y: 4.15, w: 4, h: 0.35,
  fontSize: 16, fontFace: 'Arial', bold: true, color: colors.white, align: 'center'
});

slide.addText('Prepared: ' + new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }), {
  x: 3, y: 4.6, w: 4, h: 0.3,
  fontSize: 11, fontFace: 'Arial', color: 'a0aec0', align: 'center'
});

slide.addText('Reference: 2-1-2026_WashingtonRd-LowesFoods_Takeoff.xlsx', {
  x: 3, y: 4.9, w: 4, h: 0.25,
  fontSize: 9, fontFace: 'Arial', color: '718096', align: 'center'
});

// Save presentation
const outputPath = 'G:/Shared drives/Estimates & Projects/00.0_Estimating/001_Estimate_in_Progress/014_2026_WashingtonRd-LowesFoods/Bid Items/Estimate/2-1-2026_WashingtonRd-LowesFoods_ScopePresentation.pptx';

pptx.writeFile({ fileName: outputPath })
  .then(() => {
    console.log('');
    console.log('==============================================');
    console.log('PRESENTATION CREATED SUCCESSFULLY');
    console.log('==============================================');
    console.log('');
    console.log('Output:', outputPath);
    console.log('');
    console.log('Slides:');
    console.log('  1. Title Slide');
    console.log('  2. Project Overview');
    console.log('  3. Scope of Work');
    console.log('  4. Quantity Summary - Earthwork & Utilities');
    console.log('  5. Quantity Summary - Paving & Site Improvements');
    console.log('  6. Assumptions & Disclaimers');
    console.log('  7. Closing / Contact');
  })
  .catch(err => console.error('Error:', err));
