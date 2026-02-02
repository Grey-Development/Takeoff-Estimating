# PDF Site Plan Markup Creation

## Agent Task
Create annotated PDF markups overlaid on the original site plan showing estimator's quantity assumptions and reasoning, allowing cross-reference validation of the takeoff.

## Overview
This workflow generates system-specific PDF markup files by loading the original site plan and adding annotation overlays using the pdf-lib library. Each markup shows where quantities came from and the calculation methodology.

## Prerequisites
- Node.js installed
- pdf-lib package: `npm install pdf-lib`
- Original site plan PDF
- Completed takeoff quantities for reference

## File Structure
```
Project Folder/
├── Plans and Specs/
│   └── [Date]_SitePlan-[ProjectName].pdf
└── Estimate/
    └── Markups/
        ├── 01_Estimator-Overview.pdf
        ├── 02_Earthwork-Basis.pdf
        ├── 03_Paving-Concrete-Basis.pdf
        ├── 04_Storm-Drainage-Basis.pdf
        ├── 05_Water-Sewer-Basis.pdf
        ├── 06_ESC-Landscape-Basis.pdf
        └── 07_Site-Lighting-Basis.pdf
```

## Critical: Coordinate System

### PDF Coordinate System
- **Origin (0,0)**: Bottom-left corner
- **X-axis**: Increases to the RIGHT
- **Y-axis**: Increases UPWARD
- **Units**: Points (72 points = 1 inch)

### Determining Page Dimensions
```javascript
const { PDFDocument } = require('pdf-lib');
const fs = require('fs');

const pdfBytes = fs.readFileSync('sitePlan.pdf');
const pdfDoc = await PDFDocument.load(pdfBytes);
const page = pdfDoc.getPages()[0];
const { width, height } = page.getSize();

console.log(`Page: ${width} x ${height} points`);
console.log(`Page: ${width/72}" x ${height/72}"`);
```

### Common Sheet Sizes
| Size | Dimensions (inches) | Dimensions (points) |
|------|--------------------|--------------------|
| ARCH D | 36" × 24" | 2592 × 1728 |
| ARCH E | 48" × 36" | 3456 × 2592 |
| ANSI D | 34" × 22" | 2448 × 1584 |

### Mapping Features to Coordinates

**CRITICAL**: Before placing annotations, analyze the actual plan layout:

1. Identify the title block location (usually right side)
2. Locate Washington Road / main street (usually top)
3. Find the anchor building (grocery, retail center)
4. Map parking areas relative to buildings
5. Note property line locations

**Example Coordinate Mapping (36" × 24" ARCH D):**
```
Title block:      x > 2100 (right edge - AVOID)
Drawing area:     x = 80 to 2050, y = 150 to 1550
Washington Road:  y ≈ 1350-1450 (top of site)
Grocery store:    x = 400-750, y = 550-800 (center-left)
Main parking:     x = 300-900, y = 350-600 (in front of grocery)
Outparcels:       y = 1100-1350 (along road frontage)
```

## Key Code Pattern

```javascript
const { PDFDocument, rgb, StandardFonts } = require('pdf-lib');
const fs = require('fs');

async function createMarkup() {
  // Load original PDF
  const pdfBytes = fs.readFileSync('sitePlan.pdf');
  const pdfDoc = await PDFDocument.load(pdfBytes);
  const page = pdfDoc.getPages()[0];
  const { width, height } = page.getSize();

  // Embed fonts
  const font = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const fontReg = await pdfDoc.embedFont(StandardFonts.Helvetica);

  // Add title banner (top-left, above drawing)
  page.drawRectangle({
    x: 80, y: height - 100,
    width: 400, height: 80,
    color: rgb(0.1, 0.2, 0.4),
    opacity: 0.95
  });

  page.drawText('MARKUP TITLE', {
    x: 95, y: height - 50,
    size: 20, font,
    color: rgb(1, 1, 1)
  });

  // Highlight a feature (e.g., parking area)
  page.drawRectangle({
    x: 300, y: 350,        // Bottom-left of area
    width: 600, height: 250,
    borderColor: rgb(0.5, 0.5, 0.5),
    borderWidth: 3,
    color: rgb(0.5, 0.5, 0.5),
    opacity: 0.15          // Semi-transparent fill
  });

  // Add callout label
  page.drawRectangle({
    x: 400, y: 620,
    width: 200, height: 50,
    color: rgb(1, 1, 1),
    opacity: 0.95
  });
  page.drawText('MAIN PARKING', {
    x: 410, y: 650,
    size: 12, font,
    color: rgb(0.3, 0.3, 0.3)
  });

  // Draw symbols (e.g., inlets as circles)
  page.drawCircle({
    x: 500, y: 400,
    size: 10,
    color: rgb(0.8, 0, 0),
    opacity: 0.7
  });

  // Draw lines (e.g., pipe routes)
  page.drawLine({
    start: { x: 300, y: 400 },
    end: { x: 600, y: 400 },
    thickness: 4,
    color: rgb(0, 0.4, 0.8),
    opacity: 0.6
  });

  // Save markup
  const outputBytes = await pdfDoc.save();
  fs.writeFileSync('markup.pdf', outputBytes);
}
```

## Standard Markup Set (7 Files)

### 01_Estimator-Overview.pdf
**Purpose:** Master summary of all assumptions
**Content:**
- Title banner with "CONCEPTUAL" warning
- Site data box (parking count, building SF, scale)
- Key assumptions summary
- Callouts to major features (grocery, parking count note)

### 02_Earthwork-Basis.pdf
**Purpose:** Grading and excavation assumptions
**Content:**
- Outline of grading limits (entire site)
- Detention pond location (assumed)
- Calculation box showing: Area × Depth = Volume
- Label: "NO TOPO AVAILABLE"

### 03_Paving-Concrete-Basis.pdf
**Purpose:** Paving quantity derivation
**Content:**
- Highlight main parking area
- Highlight heavy-duty areas (truck routes)
- Show sidewalk locations
- Calculation: Spaces × 180 SF + drives

### 04_Storm-Drainage-Basis.pdf
**Purpose:** Drainage system assumptions
**Content:**
- Inlet locations (circles in parking)
- Conceptual pipe routing
- Flow direction arrows to detention
- Calculation: 1 inlet per 12 spaces

### 05_Water-Sewer-Basis.pdf
**Purpose:** Utility system routing
**Content:**
- Water main loop (green lines)
- Fire hydrant locations (red circles, 300' spacing)
- Sewer main (brown line behind buildings)
- Building count for services

### 06_ESC-Landscape-Basis.pdf
**Purpose:** Erosion control and landscaping
**Content:**
- Silt fence perimeter (orange line)
- 30' buffer areas (green shading)
- Parking island locations
- Street tree spacing

### 07_Site-Lighting-Basis.pdf
**Purpose:** Lighting layout assumptions
**Content:**
- Light pole grid (yellow circles)
- Distribution by area (main, outparcels, etc.)
- Calculation: Area / 6,400 SF per pole

## Annotation Best Practices

### Colors by System
| System | Color | RGB Values |
|--------|-------|------------|
| Storm Drainage | Blue | rgb(0, 0.4, 0.8) |
| Water | Green | rgb(0, 0.6, 0.3) |
| Sewer | Brown | rgb(0.5, 0.3, 0.1) |
| Erosion Control | Orange | rgb(0.9, 0.5, 0) |
| Paving | Gray | rgb(0.5, 0.5, 0.5) |
| Lighting | Yellow | rgb(1, 0.8, 0) |
| Landscaping | Green | rgb(0.3, 0.7, 0.3) |

### Standard Elements
- **Title Banner**: Top-left, dark background, white text
- **Calculation Box**: Left side, light background, black text
- **Quantity Summary**: Bottom-left or bottom-right
- **Disclaimer**: Footer with orange text

### Opacity Guidelines
- Shaded areas: 0.15-0.25 (semi-transparent)
- Lines/pipes: 0.5-0.7
- Symbols: 0.7-0.9
- Text boxes: 0.9-0.95

## Common Issues & Solutions

### Issue: Annotations in wrong location
**Solution:** Re-analyze the plan layout. Check:
- Is the title block on the right? (avoid x > 2100)
- Is north at the top? (street at high Y values)
- Map features visually before coding coordinates

### Issue: Text too small/large
**Solution:** Use consistent font sizes:
- Title: 18-22pt
- Section headers: 12-14pt
- Body text: 9-11pt
- Callouts: 8-10pt

### Issue: Overlapping annotations
**Solution:** Place calculation boxes in margin areas (left side), not over the drawing. Use opacity for area highlights.

## Output Verification
Open each PDF and verify:
1. Annotations are on correct plan features
2. Text is readable
3. Colors distinguish different systems
4. Calculation boxes show methodology
5. Quantities match the takeoff spreadsheet
