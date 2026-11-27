---
name: interactive-ui-standards
description: Mandatory standard for building interactive, accessible, modular SaaS UI in this repository. Enforces semantic design tokens, strict data-domain segregation, click-to-inspect DetailDrawer side panels, 12px typography floor, and local verification gates. Activate whenever creating, modifying, or auditing any UI page, component, chart, table, or form.
---

# Interactive UI & Architecture Standards

Follow this skill whenever creating, modifying, or reviewing any frontend UI (`src/app/**`, `src/components/**`).

## 1. Visual System & Design Tokens

- **Semantic Tokens Only**: Use CSS custom properties from `src/app/globals.css` (`--bg`, `--surface`, `--border`, `--text-1..3`, `--accent`, `--semantic-*`) and Tailwind utilities (`bg-canvas`, `bg-surface`, `text-content-1`) rather than ad-hoc one-off hex colors.
- **Shared Surface & Button Primitives**:
  - Cards & headers: Reuse `cardSurface` and `cardHeaderBand` from `src/components/admin/surface.ts`, or `Panel` / `PanelHeader` from `src/app/dashboard/_components/primitives.tsx` / `src/components/admin/panel.tsx`.
  - Buttons & inputs: Reuse `btnPrimary`, `btnSecondary`, `btnGhost`, `input`, `select` from `src/app/dashboard/_components/ui.ts` or `buttonClasses` from `src/components/admin/button-styles.ts`.
- **12px Typography Floor**: Never use sub-12px utility classes (`text-[8px]`, `text-[9px]`, `text-[10px]`, `text-[11px]`). Minimum readable text size is `text-xs` (12px). Use `tabular-nums` on all metrics, counts, and timestamps.
- **Reasonable Spacing**: Keep compact, scannable margins (`p-3.5 sm:p-4` on cards, `space-y-3.5` to `space-y-5` between bands) so content gets maximum viewport space.

## 2. Strict Content Segregation & Progressive Disclosure (No Flat / Mixed UI)

- **No Flat or Mixed UI**: Never render flat, undifferentiated layouts where unrelated contents are mixed together. Every card and section must have clear visual depth (`cardSurface`, hairline borders, tinted header bands) and belong to one cohesive domain.
- **Summary-First, Details-On-Request**: Default views must show clean, scannable summaries (KPIs, compact table rows, concise alert lines). Reveal full details only on user request via `DetailDrawer` or Master–Detail selection — never dump all raw details upfront when the user hasn't asked to see them.
- **One Domain Grain Per Section**: Group every page into explicit `SectionBand` sections with clear uppercase headers and one-line descriptions:
  1. **Executive Summary**: Primary KPIs only.
  2. **Operational Health**: SLA, delivery, engagement depth, overdue counts.
  3. **Volume & Funnel**: Time-series and stage conversion charts.
  4. **Conversation Intelligence**: Categorical breakdowns (intent, sentiment, services, geography).
- **CRM / Transactional Workspaces**: Use a **Master–Detail Split Workspace** (compact selectable queue on the left, sticky detail inspector on the right). Do **not** sandwich analytics charts between a detail inspector and its record list.
- **Data Grids**: Prefer structured, scannable tables (`ConversationsTable` pattern) for multi-record lists instead of stacking dozens of tall multi-column cards.

## 2.1 Internationally Recognized Standards

Always design and engineer to international industry standards:
- **Development & Architecture**: SOLID principles, modular server/client separation, ISO/IEC 25010 maintainability.
- **UI/UX & Accessibility**: WCAG 2.1/2.2 Level AA, WAI-ARIA Authoring Practices, Gestalt visual grouping, progressive disclosure.
- **Color Scheme & Themes**: Semantic CSS design-token architecture, >= 4.5:1 body text contrast, >= 3:1 UI component/icon contrast, light/dark theme parity.
- **Functional & Non-Functional Requirements**: OWASP Top 10 security (RLS, formula-injection guards, secret masking), sub-second perceived latency, reliability, and horizontal scalability.

## 3. Click-to-Inspect Side Panel Slider (`DetailDrawer`)

- **Mandatory Pattern**: Whenever a user clicks a title, summary item, KPI card, metric strip item, insight alert, or table row, open the reusable slide-over panel: `src/components/ui/detail-drawer.tsx`.
- **Required Drawer Anatomy**:
  1. **Header**: Tone-matched top stripe, title, optional badge, subtitle, and accessible close button (`×`).
  2. **Value / Status Spotlight**: Highlighted current value, status badges, or summary block.
  3. **Context & Formula**: Plain-language meaning (`What it means`), exact calculation (`How it is calculated`), and recommended action.
  4. **Supporting Breakdown**: Proportional breakdown bars, key points, or transcript messages.
  5. **Sticky Footer**: Close button + primary deep-link action button (e.g., `Open Lead Pipeline →`).
- **Performance & Modularity**:
  - Pass server-computed aggregates and records into lightweight client trigger islands (`src/app/dashboard/_components/drilldown-widgets.tsx`, `conversations-table.tsx`) so opening the drawer is instantaneous with **zero extra network round-trips**.
- **Accessibility & DOM Hygiene**:
  - `DetailDrawer` enforces `role="dialog"`, `aria-modal="true"`, `Escape` key & backdrop close, and body scroll lock.
  - **Never nest interactive `<button>` or `<a>` elements inside another `<button>`**. When a clickable card contains secondary controls (like `HelpTip`), use a container click handler (`role="button"`, `tabIndex={0}`, `onKeyDown`) that ignores events originating inside `button, a, input, select, textarea`.

## 4. Charts & Visualizations

- **No Stretched SVG Text**: Never use `preserveAspectRatio="none"` on `<svg>` elements that contain `<text>` nodes. Render bar/column axis ticks and labels using standard responsive HTML/CSS (`MonthlyCallVolumeChart` pattern in `src/components/admin/3d-charts.tsx`).
- **Accessible Fallbacks**: Every chart must include an `aria-label`, `<figcaption className="sr-only">`, and a data-table view toggle (`ChartViewToggle`).
- **Zero vs. Empty State**: Distinguish between `0` values (`All values are 0.`) and empty/filtered-out datasets (`Nothing matches these filters` + `Clear filters` action).

## 5. Verification Checklist (Local-First)

Before finishing any UI change, run and verify locally (never deploy containers unless explicitly instructed):
1. `npx tsc --noEmit` — 0 TypeScript errors.
2. `npm run lint` — 0 ESLint warnings or errors.
3. `npm test` — all unit and render tests passing.
4. `npm run build` — clean Next.js production build.

Also consult `ai-architecture-standards/00-MASTER-PROMPT.md` for security (formula injection guards, RLS isolation, secret masking) and database query standards.
