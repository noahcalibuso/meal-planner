# Handoff: Mise — Meal Planner Redesign

## Overview

**Mise** is a weekly meal-planning app inspired by an editorial / cookbook aesthetic ("the Sunday paper of food planning"). It lets a user:

1. Build a **cookbook** of meals with ingredients, macros, and tags.
2. **Plan a week** by dragging meals from a cookbook rail onto each day, tracking calories + macros against daily and weekly targets.
3. Generate three **kitchen sheets** from the plan — a grocery list, a batch-prep sheet, and a portioning table — and **print** them on paper.
4. Adjust **settings** (targets, units, week-start day, etc.).

The visual identity is intentionally non-tech: ivory paper background, terracotta accents, serif headlines (Newsreader), a small monospace caption, and a rule-driven editorial layout.

## About the Design Files

The files in this bundle are **design references created in HTML** — a high-fidelity prototype showing intended look and behavior, not production code to copy directly. The task is to **recreate this design in your target codebase's existing environment** (React, Vue, SwiftUI, native, etc.) using its established patterns, libraries, state management, and design system primitives. If no environment exists yet, choose the most appropriate framework and implement the designs there.

The HTML prototype uses inline JSX transpiled by Babel-standalone for prototyping speed — that is **not** how this should ship. Treat the JSX as readable pseudo-code for components, layout, and state.

## Fidelity

**High-fidelity.** All colors, type, spacing, and interactions are intentional and final. Pixel-match the prototype where possible; substitute equivalents from the target codebase's design system only when no exact match exists.

---

## Screens / Views

The app shell is always: sticky masthead (logo + nav pill + week vol/no + settings) → main content area centered at `--maxw: 1280px`.

### 1. Planner (`route === 'planner'`)

The primary screen. Two-column layout (`.planner-grid`):
- **Left:** Today hero (only on the live week) + Timeline of remaining days
- **Right:** Library rail (cookbook sidebar, ~320px) with search + drag-to-plan meal chips

**Page head:** "The Week of" eyebrow + `<WeekNav>` (prev/today/next pill) + h1 with serif date range + sub paragraph.

**Week balance ribbon** (`.balance`): Calories / Protein / Carbs / Fat cards with mini progress bars + a "Balance" score (0–100%) + a deficit pill (kcal +/- per week, per day avg). Tone classes: `tone-good` (sage), `tone-over` (terracotta), `tone-under` (mustard).

**Today Hero** (`.today-hero`): Large date headline, inline gauge rings for each macro, drop zone for the day's meals (auto-fills as the user drags). Empty state is a dashed serif italic invitation.

**Timeline** (`.timeline`): Vertical stack of `.day-row`s.
- Each row is a 3-col grid: `124px | 1fr | 220px` — rail with serif day-of-month + dow eyebrow, drop zone for meals, summary column.
- Summary column shows `kcal current / target`, a horizontal kcal bar (terracotta when over), three macro mini-bars (P / C / F), and a control strip with copy + clear buttons + meal count.
- **States:** `.is-today` (warm gradient + pulsing "Today" pill), `.is-past` (62% opacity), `.copy-source` (terracotta dashed outline), `.copy-target` (cursor: copy, hover highlights).
- **Day-summary column is vertically centered** via `justify-content: center` so it stays balanced as meal rows grow taller.

#### Copy mode (new)

Clicking the copy icon on any day enters **copy mode**:
- A sticky **terracotta banner** appears at the top of the page: "Copy mode · Copying [DAY] · Click a day to copy meals into it · Esc to cancel · [Cancel button]".
- The source day row gets a dashed terracotta outline + small "Copying" tag in the rail.
- All other day rows become clickable targets (cursor: copy). On hover they show a terracotta dashed outline and a "→ Paste here" hint in the rail.
- Clicking a target invokes `copyDayToDay(source, target)` and exits the mode. Pressing Escape or Cancel exits without copying.
- The TodayHero also participates as a target if it is not the source.

### 2. Cookbook / Library (`route === 'library'`)

Full library view with search, tag filters, and a grid of `<LibraryCard>`s. Each card has a serif name, a `<FoodIllustration>` thumb, macro chips, prep time, serving count, and edit/delete actions. New meal → opens `<MealEditor>` modal.

### 3. Kitchen sheets / Outputs (`route === 'outputs'`)

Three-tab page that derives sheets from the current plan:
- **Grocery list** — ingredients deduped across all planned meals, grouped by category (protein / produce / grains / dairy / pantry / frozen / condiments / beverages). Each item is checkable.
- **Prep sheet** — meals grouped by inferred cooking method (Oven, Stovetop, Slow Cooker, Instant Pot, Grill, Air Fryer, No-Cook), with batch count, total yield, and total prep minutes per group.
- **Portioning** — per-meal card showing yield vs. needed vs. extra, and how many containers to divide each batch into.

**Print button** (top-right of page head, next to WeekNav) now opens a dedicated **print preview** rather than calling `window.print()` directly on the live UI. See "Print preview" below.

### 4. Settings (`route === 'settings'`)

Daily kcal target, macro split, week-start day, units, and theme/aesthetic preferences.

---

## Print Preview (new)

When the user clicks **Print** on the Kitchen page, the OutputsPage switches its render to `<PrintSheets>` instead of the tabbed dashboard.

### Structure

- A sticky **dark toolbar** at the top with: "Print preview · 3 sheets, ready to print" + a Close button (exits back to the tabbed view) + a "Print again" button (calls `window.print()`).
- Three **paper sheets** stacked vertically, each in a white card with subtle shadow on screen:
  1. **Sheet 1 of 3 — Grocery list** — 2-column ruled list, mono category headings, hollow checkbox squares, mono quantity captions.
  2. **Sheet 2 of 3 — Prep sheet** — per-method groups with batch headers; ingredient lines in 2 columns with checkboxes.
  3. **Sheet 3 of 3 — Portioning** — clean table with mono headers and tabular numerics.
- Each sheet has a **header** (brand + sheet meta + totals) and a **footer** (mono caption: `Mise · Grocery · {range}`).
- `page-break-after: always` between sheets so each prints to its own page.

### Print-only behavior (`@media print`)

- `@page { size: Letter; margin: 0.45in; }`
- Hides masthead, library rail, tabs, page head, toolbar, toast, decorative pseudo-elements.
- Strips card shadows, borders, paddings, and zebra rows — everything renders as plain black ink on white paper.
- The PrintSheets component is the **only thing on the page** when actually printing.

### Lifecycle

```
click Print → setPrinting(true)
            → React renders <PrintSheets> instead of dashboard
            → useEffect adds body.printing, listens for 'afterprint',
              calls window.print() after 60ms
window's afterprint event → setPrinting(false) → back to dashboard
Close button → manually dispatches 'afterprint' to exit
```

---

## Interactions & Behavior

- **Drag and drop:** `useDraggable` / `useDroppable` custom hooks (see `src/components.jsx`). Meal chips can be dragged from the library rail onto any day; planned chips can be dragged between days; dragging a planned chip outside any drop zone removes it.
- **Week navigation:** WeekNav prev/today/next; "today" jumps back to the live week. The live week is the only one with a Today Hero.
- **Copy mode:** see Planner → Copy mode above. Escape cancels.
- **Tabs (Outputs):** simple `useState` switch.
- **Print:** see Print Preview above.
- **Toasts:** `<Toaster>` for transient feedback.
- **Modals:** `<Modal>` + `<MealEditor>` for creating/editing meals.

## State Management

A single Zustand-style store via React Context (`src/store.jsx`) exposes:

- `route`, `setRoute`
- `weekStart`, `setWeekStart`, `jumpWeek`, `jumpToToday`, `isLiveWeek`, `todayDow`
- `meals`, `createMeal`, `updateMeal`, `deleteMeal`, `getMeal`, `placedCounts`
- `planned`, `addMealToDay`, `removePlannedAt`, `movePlannedToDay`, `copyDayToDay`, `clearDay`, `plannedForDay`
- `dayTotals`, `targetFor`, `weekTotals`
- `targets` (daily kcal + macro split), `setTargets`

State is persisted to `localStorage` under a single key.

---

## Design Tokens

All tokens are declared as CSS custom properties in `src/main.css` at the top of the file. Use these — do not invent new colors.

### Colors

| Token | Value | Use |
|---|---|---|
| `--paper` | `#f8f1e0` | Page background (warm ivory) |
| `--paper-2` | `#f0e8d2` | Subtle card / sunken backgrounds |
| `--card` | `#fdf9ed` | Default card surface |
| `--card-warm` | `#fbf2dc` | Warm card variant (tips, today gradient) |
| `--ink` | `#1a140d` | Primary text, dark surfaces |
| `--ink-2` | `#3d352a` | Secondary text |
| `--ink-3` | `#7a6e5d` | Tertiary / caption |
| `--muted` | `#9a8e7c` | Disabled / placeholder |
| `--rule` | `#d8d1c2` | Solid rules + borders |
| `--rule-soft` | `#e6dfcf` | Hairline dividers |
| `--terracotta` | `#c25a3c` | Primary accent (CTA, today, over-target) |
| `--terracotta-2` | `#a84a30` | Hover / pressed terracotta |
| `--terracotta-pale` | `rgba(194,90,60,0.10)` | Tints |
| `--sage` | `#8a9a5b` | Positive / on-plan |
| `--sage-2` | `#6f7d4a` | Sage hover |
| `--mustard` | `#d4a429` | Carbs / under-target / warning-ish |
| `--mustard-2` | `#c98a1f` | Mustard hover |
| `--plum` | `#7c4a64` | Fat / dairy / condiments |
| `--plum-2` | `#5e3349` | Plum hover |

Macro chart colors are also exported as JS constants in `MACRO_COLORS`:
```js
{ cal: ink, protein: terracotta, carbs: mustard, fat: plum }
```

### Typography

| Family | Use | Weights |
|---|---|---|
| **Newsreader** (serif, Google Fonts) | Headlines, numerals, italic accents | 400–800 + italic |
| **Geist** (sans, Google Fonts) | Body, UI, buttons | 300–800 |
| **Geist Mono** (mono, Google Fonts) | Eyebrows, captions, code-ish labels, quantities | 400–500 |

Common patterns:
- `.eyebrow`: Geist Mono, 10px, `letter-spacing: 0.22em`, uppercase, `--ink-3`.
- `h1`: Newsreader 600, ~48–64px, `letter-spacing: -0.015em`. Italic spans are emphasis.
- `.kcal` / `.date`: Newsreader 600, tabular-nums, slightly negative tracking.
- Buttons: Geist 500/600, 12–13px.

### Spacing

Layout uses 4-px scale via utility classes `.gap-1` (4), `.gap-2` (8), `.gap-3` (12), `.gap-4` (16), `.gap-6` (24); same for `.mt-*` / `.mb-*`.

### Radii

| Token | Value |
|---|---|
| `--r-sm` | 6px (chips, pills) |
| `--r-md` | 10px (cards, banners) |
| `--r-lg` | 14px (large cards) |
| `--r-xl` | 22px (hero / empty states) |

Pills/circular: `border-radius: 999px`.

### Shadows

| Token | Value | Use |
|---|---|---|
| `--shadow-sm` | `0 1px 3px rgba(26,20,13,0.06)` | Resting cards |
| `--shadow-md` | `0 6px 18px -8px rgba(26,20,13,0.18)` | Modal / hover |
| `--shadow-lg` | `0 18px 40px -20px rgba(26,20,13,0.28)` | Toasts, focused panels |

---

## Assets

- **Fonts:** Newsreader, Geist, Geist Mono — all from Google Fonts.
- **Icons:** Custom SVG components in `src/icons.jsx` (Lucide-style, 1.6 stroke). Replace with your codebase's icon library if available.
- **Food illustrations:** `<FoodIllustration>` in `src/foodicons.jsx` — hand-drawn-style SVG that picks an illustration based on meal tags. Treat these as placeholders; in production they should be either real food photography or your design system's illustration library.

No raster assets — everything is SVG + CSS.

---

## Files

Source lives in `src/`:

| File | Purpose |
|---|---|
| `app.jsx` | Root `<App>` + routing switch |
| `store.jsx` | Context + reducers; localStorage persistence |
| `data.js` | Seed cookbook + helpers (`fmt`, `addDays`, day-label constants) |
| `icons.jsx` | SVG icon set |
| `foodicons.jsx` | `<FoodIllustration>` placeholder |
| `components.jsx` | Shell, masthead, nav, WeekNav, MealChip, LibraryRail, LibraryCard, Modal, Toaster, MacroBar, Ring, drag-drop primitives |
| `planner.jsx` | PlannerPage, WeekBalance, TodayHero, Timeline, DayRow (+ copy mode) |
| `library.jsx` | LibraryPage |
| `editor.jsx` | MealEditor modal |
| `outputs.jsx` | OutputsPage + GrocerySection / PrepSection / PortionSection + **PrintSheets** |
| `settings.jsx` | SettingsPage |
| `main.css` | All component styles + design tokens + **print styles** |
| `styles.css` | Legacy stylesheet (kept for reference; main.css supersedes most of it) |

Entry point is `Mise - Meal Planner.html` — it loads React 18 + Babel-standalone and pulls the JSX files in dependency order. **Do not ship the Babel-standalone setup**; transpile JSX at build time in your real codebase.

---

## Recent Changes (this update)

1. **Copy mode on the planner** — `src/planner.jsx`, `src/main.css` (.copy-banner, .copy-source, .copy-target, .copy-source-tag, .copy-target-hint). New props on `<Timeline>`, `<DayRow>`, `<TodayHero>`: `copyMode`, `onStartCopy`, `onCompleteCopy`, `onCancelCopy`. State is owned by `<PlannerPage>`.
2. **Vertically center day-summary** — `src/main.css` `.day-summary { justify-content: center; }` so the summary column stays centered as meal chips grow taller.
3. **Print-friendly version** — `src/outputs.jsx` new `<PrintSheets>` component + `printing` state in `<OutputsPage>`; `src/main.css` new `.print-sheets`, `.print-toolbar`, `.print-sheet`, `.print-head`, `.print-grocery`, `.print-prep`, `.print-portion`, `.print-foot`, `body.printing`, and a `@media print` block.
