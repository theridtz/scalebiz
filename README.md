# Business Building OS

**Eleven Building Blocks. One Aligned Business.**

An interactive business playbook and strategic planning dashboard: Core Values, Beliefs, Purpose, BHAG, Core Customer, Capabilities, Brand Promise, Annual Goals (Harada Method), Critical Number, Quarterly Priorities and KPIs, assembled into a one-page Business Blueprint with a live scoreboard.

React 19 + TypeScript (strict) + Vite. No runtime dependencies beyond React, no external APIs.

## Run it

```bash
npm install
npm run dev        # local dev server
npm run build      # typecheck + production build into dist/
npm run preview    # serve the production build
```

## Deploy

- **Vercel:** import the repo. It detects Vite; build command `npm run build`, output `dist`.
- **GitHub Pages:** run `npm run build` and publish `dist/`. `vite.config.ts` uses `base: './'`, so it works from a sub-path.

## Data

- Saved automatically to the browser's `localStorage` (key `bbos:v1`). Nothing syncs across devices.
- Export / import a full JSON backup from the menu or the Export section. The file format is the same as the single-file HTML build, so blueprints move between the two.
- `src/lib/io.ts` (`loadRaw` / `saveRaw`) is the only storage seam. Swap it for an API client to add accounts, cloud storage, multiple organisations or collaboration.

## Structure

```
src/
  types.ts                    Blueprint data model (plain JSON)
  data/                       framework (layers, blocks), content, facilitator notes, example, icons, panel art
  lib/
    model.ts                  factories, blank(), normalize(), path helpers, list limits
    calc.ts                   KR progress, capability gaps/priorities, completion, summaries
    io.ts                     storage, export/import, downloads, agenda
    store.tsx                 AppProvider / useApp(): state, mode, navigation, present mode, toasts, dialogs
  components/
    ConceptualDashboard.tsx   image-accordion dashboard + StrategyLayer
    StrategySection.tsx       StrategySection, ExpandablePanel, GuidingQuestionCard, ExampleCard,
                              DeliverablePreview, FacilitatorNotes
    worksheets/identity.tsx   ValuesWorksheet + ValueCard, BeliefsWorksheet + BeliefCard, PurposeBuilder
    worksheets/advantage.tsx  BhagWorksheet + AmbitionTimeline, CapabilitiesWorksheet, BrandWorksheet
    worksheets/execution.tsx  GoalsWorksheet + HaradaGrid + GoalActionPanel, CriticalNumberWorksheet, OKRWorksheet (Quarterly Priorities) + KeyResultTracker, KPIWorksheet
    deliverables.tsx          CapabilityHeatmap, CapabilityRadarChart, BrandPromiseCard, CriticalNumberGauge, KPIScoreboard, the 10 deliverables
    BusinessBlueprint.tsx     BusinessBlueprint (KPIs absorb the old Business Health Scorecard)
    chrome.tsx                Nav, ProgressTracker, PresentBar, Toast, ConfirmDialog, shared actions
    sections.tsx              Hero, DashboardSection, LayersExplainer, BlocksSection, ReviewRhythm, ExportControls
  styles/style.css            design tokens, layout, motion, print (A4 worksheets, A3 blueprint)
```

## Notes

- Example data (Fieldwork Learning Co.) is fictional and only enters a blueprint when "Load example" is chosen.
- Printing: each deliverable prints on its own page; the blueprint prints as one A3 landscape sheet.
- Presentation Mode: ← / → to move between blocks, Esc to exit.
