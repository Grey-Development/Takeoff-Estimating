# Excel Site Work Takeoff Generation

## Agent Task
Generate a professionally formatted Excel takeoff spreadsheet with proper Excel modeling best practices - no hardcoded values except inputs, formula-driven calculations, color-coded sheets, and cross-sheet references.

## Overview
This workflow creates a multi-sheet Excel workbook for site work quantity takeoffs using the ExcelJS library. The workbook follows Excel modeling best practices with separated input sheets (Quantities, Unit Costs) and calculated output sheets (Full Site Takeoff, Dashboard).

## Prerequisites
- Node.js installed
- ExcelJS package: `npm install exceljs`
- Source site plan PDF for quantity extraction

## File Structure
```
Project Folder/
├── Plans and Specs/
│   └── [Date]_SitePlan-[ProjectName].pdf
└── Estimate/
    ├── [Date]_[ProjectName]_Takeoff.xlsx
    └── Markups/
```

## Sheet Structure

### Sheet 1: Quantities (Yellow Tab)
**Purpose:** Input sheet for all quantity values
**Color:** Yellow (`FFFF00`)

| Column | Content |
|--------|---------|
| A | Item Number |
| B | Description |
| C | Quantity (INPUT) |
| D | Unit |

### Sheet 2: Unit Costs (Blue Tab)
**Purpose:** Input sheet for material and labor rates
**Color:** Blue (`4472C4`)

| Column | Content |
|--------|---------|
| A | Item Number |
| B | Description |
| C | Unit |
| D | Material Cost Low (INPUT) |
| E | Material Cost High (INPUT) |
| F | Labor Cost (INPUT) |

### Sheet 3: Full Site Takeoff (Green Tab)
**Purpose:** Calculated output with all line items
**Color:** Green (`70AD47`)

| Column | Content | Formula |
|--------|---------|---------|
| A | Item # | - |
| B | Description | - |
| C | Qty | `=Quantities!C[row]` |
| D | Unit | - |
| E | Mat $ Low | `='Unit Costs'!D[row]` |
| F | Mat $ High | `='Unit Costs'!E[row]` |
| G | Mat Ext Low | `=C[row]*E[row]` |
| H | Mat Ext High | `=C[row]*F[row]` |
| I | Labor $ | `='Unit Costs'!F[row]` |
| J | Labor Ext | `=C[row]*I[row]` |
| K | Total Low | `=G[row]+J[row]` |
| L | Total High | `=H[row]+J[row]` |

### Sheet 4: Dashboard (Red Tab)
**Purpose:** Executive summary with totals by category
**Color:** Red (`C00000`)

Contains:
- Project information
- Category subtotals (formulas referencing Full Site Takeoff)
- Grand totals
- Cost per acre / cost per SF calculations

## Key Code Pattern

```javascript
const ExcelJS = require('exceljs');

async function generateTakeoff() {
  const workbook = new ExcelJS.Workbook();

  // Create sheets with tab colors
  const quantities = workbook.addWorksheet('Quantities', {
    properties: { tabColor: { argb: 'FFFFFF00' } }
  });

  const unitCosts = workbook.addWorksheet('Unit Costs', {
    properties: { tabColor: { argb: 'FF4472C4' } }
  });

  const takeoff = workbook.addWorksheet('Full Site Takeoff', {
    properties: { tabColor: { argb: 'FF70AD47' } }
  });

  const dashboard = workbook.addWorksheet('Dashboard', {
    properties: { tabColor: { argb: 'FFC00000' } }
  });

  // Add data to Quantities sheet
  quantities.getCell('C2').value = 18; // Example: Clearing acres

  // Add formulas to Takeoff sheet (cross-sheet reference)
  const row = takeoff.getRow(3);
  row.getCell(3).value = { formula: 'Quantities!C2' };           // Qty
  row.getCell(5).value = { formula: "'Unit Costs'!D2" };         // Mat Low
  row.getCell(7).value = { formula: 'C3*E3' };                   // Mat Ext Low
  row.getCell(11).value = { formula: 'G3+J3' };                  // Total Low

  // Subtotal formulas
  takeoff.getCell('K9').value = { formula: 'SUM(K3:K8)' };

  // Save workbook
  await workbook.xlsx.writeFile('output.xlsx');
}
```

## Quantity Categories (15 Standard)

1. **Earthwork** - Clearing, grubbing, grading, topsoil, detention
2. **Erosion Control** - Silt fence, inlet protection, construction entrance
3. **Storm Drainage** - Inlets, pipe (RCP), manholes, headwalls
4. **Water System** - DIP mains, hydrants, valves, services
5. **Sanitary Sewer** - PVC mains, laterals, manholes, cleanouts
6. **Asphalt Paving** - Base, binder, surface courses
7. **Concrete Paving** - Heavy duty areas
8. **Curb & Gutter** - Standard curb, mountable curb
9. **Sidewalks** - 4' and 6' widths
10. **ADA Improvements** - Ramps, truncated domes
11. **Pavement Markings** - Striping, symbols, signage
12. **Site Lighting** - Poles, fixtures, conduit
13. **Landscaping** - Trees, shrubs, sod, mulch
14. **Irrigation** - Controllers, mainline, laterals, heads
15. **Miscellaneous** - Dumpster pads, bollards, etc.

## Quantity Derivation Rules

| Item | Calculation Method |
|------|-------------------|
| Parking area | Spaces × 180 SF/space + 60% for drives |
| Inlets | 1 per 10-12 parking spaces |
| Storm pipe | Inlets × 75 LF average run |
| Curb | Perimeter + (spaces/12 × 180 LF per island) |
| Light poles | Paved area / 6,400 SF (80'×80' grid) |
| Fire hydrants | Water main LF / 300' spacing |
| Sewer manholes | Sewer main LF / 400' + junctions |

## Output Verification

After generation, verify formulas persisted:
```javascript
const verify = workbook.getWorksheet('Full Site Takeoff');
const cell = verify.getCell('K3');
console.log('Formula:', cell.formula); // Should show formula, not "NONE"
```

## Notes

- **ExcelJS Required**: SheetJS (xlsx) does not reliably persist formulas
- **Quote Sheet Names**: Use `'Unit Costs'!D2` (with quotes) for names with spaces
- **Row Mapping**: Maintain mapping between Quantities rows and Takeoff rows
- **Subtotals**: Use SUM formulas referencing line item ranges
- **Formatting**: Apply number formats after setting values/formulas
