# UI/UX & Side Panel Detail Standard

> [!IMPORTANT]
> **All click-to-inspect details for titles, summaries, KPI cards, and table rows MUST use the reusable `DetailDrawer` slide-over panel. Before creating or modifying any UI, read and follow `.agent/skills/interactive-ui-standards/SKILL.md`.**

1. **Click-to-Inspect Side Panel Slider (`DetailDrawer`)**:
   - Use `src/components/ui/detail-drawer.tsx` (`role="dialog"`, `aria-modal="true"`, `Escape` & backdrop close, body scroll lock) whenever a user clicks a title, summary item, KPI card, metric strip item, insight alert, or table row.
   - Include: current value/status spotlight, plain-language meaning, exact calculation/data context, supporting breakdown, and a direct deep-link action button in the footer.

2. **Modularity, Reusability & Performance**:
   - Pass server-computed aggregates/records into lightweight client trigger islands (`drilldown-widgets.tsx`, `conversations-table.tsx`) for instant opening with zero extra network round-trips.
   - Never nest `<button>`/`<a>` elements inside another `<button>`; guard container clicks when cards contain secondary controls like `HelpTip`.

3. **Content Segregation & Progressive Disclosure (No Flat / Mixed UI)**:
   - Never build flat UI where all contents are mixed together; use clear elevation, section boundaries, and strict domain segregation across tabs.
   - Follow summary-first, details-on-request progressive disclosure: show scannable summaries by default and reveal full details on demand in `DetailDrawer`.

4. **Internationally Recognized Standards**:
   - Enforce international standards for Development (modular/SOLID), UI/UX & Accessibility (WCAG 2.1/2.2 AA, WAI-ARIA), Color Scheme & Themes (semantic tokens, >= 4.5:1 contrast), and Functional/Non-Functional Requirements (OWASP security, performance, reliability, scalability).
