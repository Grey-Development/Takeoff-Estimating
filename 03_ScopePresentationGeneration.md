# Scope of Work Presentation Generation

## Agent Task
Generate a professional PowerPoint presentation summarizing the site work estimate, including project overview, scope description, quantity tables, and appropriate disclaimers for conceptual estimates.

## Overview
This workflow creates a 7-slide PowerPoint presentation using the pptxgenjs library. The presentation is designed for owner/developer review and clearly communicates that quantities are conceptual and assumption-based.

## Prerequisites
- Node.js installed
- pptxgenjs package: `npm install pptxgenjs`
- Completed takeoff quantities
- Project information (owner, location, plan date)

## File Structure
```
Project Folder/
└── Estimate/
    ├── [Date]_[ProjectName]_Takeoff.xlsx
    ├── [Date]_[ProjectName]_ScopePresentation.pptx
    └── Markups/
```

## Slide Structure

### Slide 1: Title Slide
- Project name
- Location/address
- "CONCEPTUAL ESTIMATE" badge
- "Based on Preliminary Site Plan Only"
- Prepared by / Date

### Slide 2: Project Overview
- Project details (name, location, owner, plan date, scale)
- Site data box (parking count, buildings, buffers)
- Building summary box (SF by use type)

### Slide 3: Scope of Work
- Warning banner (assumption-based)
- General scope description paragraph
- Work categories included (bulleted list)

### Slide 4: Quantity Summary - Earthwork & Utilities
- Earthwork table
- Storm Drainage table
- Water System table
- Sanitary Sewer table
- Disclaimer footnote

### Slide 5: Quantity Summary - Paving & Site Improvements
- Asphalt Paving table
- Concrete table
- Site Lighting table
- Erosion Control table
- Landscaping table
- Irrigation table
- Disclaimer footnote

### Slide 6: Assumptions & Disclaimers
- Red warning box
- Key assumptions list (numbered)
- Items NOT included list

### Slide 7: Closing / Contact
- "Questions?" header
- Company information
- Reference to takeoff spreadsheet

## Key Code Pattern

```javascript
const PptxGenJS = require('pptxgenjs');

// Create presentation
const pptx = new PptxGenJS();

// Set properties
pptx.author = 'Grey Development';
pptx.title = 'Project Name - Site Work Estimate';
pptx.subject = 'Conceptual Site Work Takeoff';

// Define color palette
const colors = {
  darkBlue: '1a365d',
  mediumBlue: '2c5282',
  lightBlue: 'e6f0fa',
  darkGray: '2d3748',
  orange: 'c05621',
  gold: 'b7791f',
  white: 'ffffff'
};

// SLIDE 1: Title
let slide = pptx.addSlide();
slide.background = { color: colors.darkBlue };

slide.addText('SITE WORK ESTIMATE', {
  x: 0.5, y: 2.0, w: 9, h: 0.8,
  fontSize: 44, fontFace: 'Arial', bold: true, color: colors.white
});

slide.addText('Project Name', {
  x: 0.5, y: 2.8, w: 9, h: 0.6,
  fontSize: 28, fontFace: 'Arial', color: colors.white
});

slide.addText('CONCEPTUAL ESTIMATE', {
  x: 0.5, y: 4.2, w: 9, h: 0.5,
  fontSize: 20, fontFace: 'Arial', bold: true, color: colors.gold
});

// SLIDE with Table
slide = pptx.addSlide();

const tableData = [
  ['ITEM', 'QTY', 'UNIT'],
  ['Clearing', '18', 'AC'],
  ['Mass Grading', '116,000', 'CY']
];

slide.addTable(tableData, {
  x: 0.5, y: 1.0, w: 4.5,
  fontFace: 'Arial',
  fontSize: 9,
  color: colors.darkGray,
  rowH: 0.28,
  colW: [2.5, 1.0, 1.0],
  border: { type: 'solid', pt: 0.5, color: 'cccccc' },
  fill: { color: colors.white }
});

// Warning banner
slide.addShape(pptx.shapes.RECTANGLE, {
  x: 0.5, y: 5.2, w: 9, h: 0.4,
  fill: { color: 'fef3c7' },
  line: { color: colors.gold, width: 1 }
});

slide.addText('* All quantities are conceptual estimates...', {
  x: 0.6, y: 5.25, w: 8.8, h: 0.3,
  fontSize: 8, fontFace: 'Arial', italic: true, color: colors.orange
});

// Save
await pptx.writeFile({ fileName: 'output.pptx' });
```

## Standard Quantity Tables

### Earthwork
| Item | Qty | Unit |
|------|-----|------|
| Clearing & Grubbing | [value] | AC |
| Strip & Stockpile Topsoil | [value] | CY |
| Mass Grading | [value] | CY |
| Fine Grading | [value] | SY |
| Detention Excavation | [value] | CY |
| Rock Excavation (allowance) | [value] | CY |
| Import/Export (allowance) | [value] | CY |

### Storm Drainage
| Item | Qty | Unit |
|------|-----|------|
| Standard Inlets | [value] | EA |
| Curb Inlets | [value] | EA |
| 18" RCP | [value] | LF |
| 24" RCP | [value] | LF |
| 36" RCP | [value] | LF |
| Manholes (4' dia) | [value] | EA |
| Headwalls | [value] | EA |
| Outlet Structures | [value] | EA |

### Water System
| Item | Qty | Unit |
|------|-----|------|
| 8" DIP Water Main | [value] | LF |
| 6" DIP Water Main | [value] | LF |
| Fire Hydrant Assembly | [value] | EA |
| 8" Gate Valve | [value] | EA |
| 6" Gate Valve | [value] | EA |
| Water Service | [value] | EA |
| Water Meter | [value] | EA |

### Sanitary Sewer
| Item | Qty | Unit |
|------|-----|------|
| 8" PVC Sewer Main | [value] | LF |
| 6" PVC Lateral | [value] | LF |
| Manholes (4' dia) | [value] | EA |
| Cleanouts | [value] | EA |
| Grease Traps | [value] | EA |

### Asphalt Paving
| Item | Qty | Unit |
|------|-----|------|
| Aggregate Base (6") | [value] | SY |
| Heavy Duty Asphalt (4") | [value] | SY |
| Standard Asphalt (3") | [value] | SY |
| Surface Course (1.5") | [value] | SY |

### Concrete
| Item | Qty | Unit |
|------|-----|------|
| Sidewalk (4' wide) | [value] | SF |
| Sidewalk (6' wide) | [value] | SF |
| Drive Approaches | [value] | SF |
| ADA Ramps | [value] | EA |
| Dumpster Pads | [value] | EA |
| Curb & Gutter | [value] | LF |
| Wheel Stops | [value] | EA |

### Site Lighting
| Item | Qty | Unit |
|------|-----|------|
| Light Poles (30') | [value] | EA |
| LED Fixtures | [value] | EA |
| Pole Foundations | [value] | EA |
| Bollard Lights | [value] | EA |
| Primary Conduit (2") | [value] | LF |
| Secondary Conduit | [value] | LF |
| Electrical Panels | [value] | EA |

### Landscaping
| Item | Qty | Unit |
|------|-----|------|
| Shade Trees (3" cal) | [value] | EA |
| Ornamental Trees | [value] | EA |
| Evergreen Trees | [value] | EA |
| Large Shrubs | [value] | EA |
| Small Shrubs | [value] | EA |
| Sod | [value] | SF |
| Mulch (4" depth) | [value] | CY |

### Irrigation
| Item | Qty | Unit |
|------|-----|------|
| Controllers | [value] | EA |
| Main Line | [value] | LF |
| Lateral Line | [value] | LF |
| Spray Heads | [value] | EA |
| Rotor Heads | [value] | EA |

### Erosion Control
| Item | Qty | Unit |
|------|-----|------|
| Silt Fence | [value] | LF |
| Inlet Protection | [value] | EA |
| Construction Entrance | [value] | EA |
| Permanent Seeding | [value] | LS |

## Required Disclaimers

### Table Footnote (every quantity slide)
```
* All quantities are conceptual estimates based on preliminary site plan assumptions.
  Verify against final civil engineering documents.
```

### Warning Banner (Scope slide)
```
CONCEPTUAL ESTIMATE - Based on preliminary site plan assumptions only
```

### Full Disclaimer (Assumptions slide)
```
IMPORTANT: This is a CONCEPTUAL estimate for budgeting purposes only.
Final quantities will change when civil engineering design documents are completed.
```

## Standard Assumptions List

1. Earthwork based on assumed [X]' average cut/fill depth - no topographic survey available
2. Storm drainage quantities based on 1 inlet per 12 parking spaces (industry standard)
3. Pipe lengths estimated at 75 LF average run between structures
4. Water system designed as looped system for fire protection per typical code requirements
5. Sewer quantities based on [X] buildings with average 150 LF main runs
6. Paving quantities derived from [X] parking spaces at 180 SF per space plus 60% for drives
7. Lighting based on 80' x 80' pole spacing grid (commercial standard)
8. Landscaping assumes compliance with [X]' buffer requirements shown on plan
9. No geotechnical data available - rock excavation is an allowance only

## Standard Exclusions List

- Building construction, foundations, or building utilities
- Offsite utility extensions or improvements
- Traffic signals, turn lanes, or road widening
- Environmental remediation or wetland mitigation
- Permitting fees, engineering fees, or testing
- Retaining walls (pending grading design)
- Dry utilities (electric, gas, telecom)

## Design Guidelines

### Color Palette
| Use | Color | Hex |
|-----|-------|-----|
| Headers/Backgrounds | Dark Blue | #1a365d |
| Accent | Medium Blue | #2c5282 |
| Light Backgrounds | Light Blue | #e6f0fa |
| Body Text | Dark Gray | #2d3748 |
| Warnings | Orange | #c05621 |
| Highlights | Gold | #b7791f |
| Errors | Red | #dc2626 |

### Typography
- Titles: Arial Bold, 24-44pt
- Section Headers: Arial Bold, 12-14pt
- Body Text: Arial, 9-11pt
- Table Text: Arial, 9pt
- Footnotes: Arial Italic, 8pt

### Layout
- Margins: 0.5" all sides
- Table widths: 4.25" (two per row)
- Full-width elements: 9" wide
- Consistent vertical spacing

## Output Verification

After generation, verify:
1. All slides render correctly
2. Tables have correct data and formatting
3. Warning banners are visible and prominent
4. Disclaimers appear on every quantity slide
5. Company/project information is accurate
