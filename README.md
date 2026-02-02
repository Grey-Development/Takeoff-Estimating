# Site Work Estimating Workflow

## Overview

This folder contains documentation for the automated site work estimating workflow developed for Grey Development. The workflow takes a preliminary/conceptual site plan and generates:

1. **Excel Takeoff** - Formula-driven spreadsheet with quantities and costs
2. **PDF Markups** - Annotated plan overlays showing quantity assumptions
3. **Scope Presentation** - Professional PowerPoint for owner review

## Workflow Diagram

```
┌─────────────────┐
│  Site Plan PDF  │
│  (Conceptual)   │
└────────┬────────┘
         │
         ▼
┌─────────────────────────────────────────────────────────┐
│                    ANALYSIS PHASE                        │
│  • Extract site data (parking count, building SF)        │
│  • Identify plan scale and dimensions                    │
│  • Note buffer requirements and setbacks                 │
│  • Map feature locations for markup coordinates          │
└────────┬────────────────────────┬───────────────────────┘
         │                        │
         ▼                        ▼
┌─────────────────┐    ┌─────────────────┐
│ Quantity Calcs  │    │ Coordinate Map  │
│ (Derivation     │    │ (PDF positions) │
│  Rules)         │    │                 │
└────────┬────────┘    └────────┬────────┘
         │                      │
         ▼                      ▼
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│  Excel Takeoff  │    │   PDF Markups   │    │  Presentation   │
│  (ExcelJS)      │    │   (pdf-lib)     │    │  (pptxgenjs)    │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                      │                      │
         ▼                      ▼                      ▼
┌─────────────────────────────────────────────────────────┐
│                    OUTPUT FILES                          │
│  • [Date]_[Project]_Takeoff.xlsx                        │
│  • Markups/01-07_[System]-Basis.pdf                     │
│  • [Date]_[Project]_ScopePresentation.pptx              │
└─────────────────────────────────────────────────────────┘
```

## Documentation Files

| File | Description |
|------|-------------|
| [01_ExcelTakeoffGeneration.md](01_ExcelTakeoffGeneration.md) | Excel workbook creation with formulas and formatting |
| [02_PDFMarkupCreation.md](02_PDFMarkupCreation.md) | Annotated PDF overlays with coordinate mapping |
| [03_ScopePresentationGeneration.md](03_ScopePresentationGeneration.md) | PowerPoint presentation with tables and disclaimers |

## Quick Start

### Prerequisites
```bash
npm install exceljs pdf-lib pptxgenjs
```

### Input Requirements
- Site plan PDF (conceptual or construction)
- Project information:
  - Project name and location
  - Owner/developer name
  - Plan date and scale
- Site data from plan:
  - Total parking spaces
  - Building square footages
  - Buffer requirements

### Output Location
```
Project Folder/
├── Plans and Specs/
│   └── [Date]_SitePlan-[ProjectName].pdf
└── Estimate/
    ├── [Date]_[ProjectName]_Takeoff.xlsx
    ├── [Date]_[ProjectName]_ScopePresentation.pptx
    └── Markups/
        ├── 01_Estimator-Overview.pdf
        ├── 02_Earthwork-Basis.pdf
        ├── 03_Paving-Concrete-Basis.pdf
        ├── 04_Storm-Drainage-Basis.pdf
        ├── 05_Water-Sewer-Basis.pdf
        ├── 06_ESC-Landscape-Basis.pdf
        └── 07_Site-Lighting-Basis.pdf
```

## Quantity Derivation Rules

Standard calculations used when civil engineering documents are not available:

| Quantity | Derivation Method |
|----------|-------------------|
| Paved Area | Parking spaces × 180 SF + 60% for drives |
| Storm Inlets | 1 per 10-12 parking spaces |
| Storm Pipe | Inlets × 75 LF average run |
| Curb & Gutter | Perimeter + (spaces/12 × 180 LF/island) |
| Light Poles | Paved area ÷ 6,400 SF (80'×80' grid) |
| Fire Hydrants | Water main LF ÷ 300' spacing |
| Manholes | Main LF ÷ 400' + junction count |
| Mass Grading | Site acres × 43,560 SF × avg depth ÷ 27 |

## Key Principles

### Excel Modeling Best Practices
- **Inputs Only**: Yellow sheet for quantities, Blue sheet for unit costs
- **No Hardcoding**: All output cells use formulas
- **Cross-References**: `=Quantities!C2`, `='Unit Costs'!D2`
- **Color Coding**: Input sheets vs. calculated sheets

### PDF Markup Accuracy
- **Coordinate System**: Origin at bottom-left, Y increases upward
- **Feature Mapping**: Analyze plan layout before placing annotations
- **System Colors**: Consistent colors per utility/system
- **Transparency**: Use opacity for area highlights

### Presentation Disclaimers
- **Every Quantity Table**: Footnote about conceptual nature
- **Scope Slide**: Warning banner
- **Dedicated Slide**: Full assumptions and exclusions list

## Project History

| Date | Project | Notes |
|------|---------|-------|
| 2026-02-01 | Washington Rd - Lowes Foods | Initial workflow development |

## Lessons Learned

1. **SheetJS vs ExcelJS**: SheetJS (xlsx) does not reliably persist formulas; use ExcelJS
2. **PDF Coordinates**: Always verify page dimensions and map features before coding
3. **Iteration Required**: PDF markup placement often needs adjustment based on actual plan layout
4. **Disclaimers Critical**: Conceptual estimates must clearly state assumptions throughout

## Contact

Grey Development
Prepared by: Darian
Reference: CLAUDE.md for automation configuration
