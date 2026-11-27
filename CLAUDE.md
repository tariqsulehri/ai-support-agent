# Project Rules & Guidelines (Standard for All Agents)

See also `AGENTS.md` and `GEMINI.md` — all agent rule files in this repository are kept identical.

## Deployment Restriction (MANDATORY)

> [!IMPORTANT]
> **DO NOT deploy containers until the user explicitly says to.**

1. **No Autonomous Remote Deployment**:
   - Never execute remote container deployment (`deploy.sh`, `docker compose up`, `docker compose down`, `docker build`, or remote container rebuilds) on the remote VM (`161.97.110.121`) unless the user explicitly requests or confirms a deployment in their current prompt (e.g., *"deploy now"*, *"deploy container to VM"*, *"run deploy"*).
   - Do not rsync files or push deployment images to the remote server automatically upon completing a code change.

2. **Local-First Execution**:
   - All code edits, TypeScript checks (`npx tsc --noEmit`), linting (`npm run lint`), tests (`npm test`), and builds (`npm run build`) must run locally.
   - Present the changes to the user and request confirmation before performing any deployment action.

3. **Multi-Tenant VM Safety**:
   - When deployment is explicitly authorized by the user, only target the `web-ai-agent` container on port `3060`.
   - Never disrupt, restart, or alter the other 16 application containers running on the VM.

---

## UI/UX & Side Panel Detail Standard (MANDATORY)

> [!IMPORTANT]
> **Before creating or modifying any UI**, read and follow the workspace skill `.agent/skills/interactive-ui-standards/SKILL.md`.

1. **Click-to-Inspect Side Panel Slider (`DetailDrawer`)**:
   - Whenever a user clicks a summary item, KPI card, metric strip item, insight alert, or table row title, present rich drill-down details inside the reusable slide-over panel (`src/components/ui/detail-drawer.tsx`) rather than cramming dense explanations into inline cards or forcing full-page redirects.
   - Include: current value/status spotlight, plain-language meaning, exact calculation/data context, supporting breakdown, and a direct deep-link action button in the drawer footer.

2. **Modularity, Reusability & Performance**:
   - Keep `DetailDrawer` as a single shared accessible primitive (`role="dialog"`, `aria-modal="true"`, `Escape` & backdrop close, body scroll lock).
   - Pass server-computed aggregates/records into small client trigger islands (`drilldown-widgets.tsx`, `conversations-table.tsx`) so opening the slider is instantaneous with zero extra network round-trips.
   - Never nest interactive `<button>`/`<a>` elements inside another `<button>`; use container click guards when cards contain secondary controls (e.g., `HelpTip`).

3. **Content Segregation & Progressive Disclosure (No Flat / Mixed UI)**:
   - **Never build flat UI where all contents are mixed together**: Every section must have clear elevation/borders, visual hierarchy, and strict domain segregation (Executive KPIs, Operational Health, Volume & Funnel, Conversation Intelligence, Master–Detail CRM Workspace, Structured Data Grids) — avoid mixing analytics charts inside transactional workspaces.
   - **Summary-First, Details-On-Request**: Present scannable summaries by default and reveal full details on demand (e.g., via `DetailDrawer` or Master–Detail selection) rather than dumping all raw details upfront when the user has not requested them.

4. **Internationally Recognized Standards (MANDATORY)**:
   - Always adhere to internationally recognized standards across **Development** (SOLID, modular architecture, clean code), **UI/UX & Accessibility** (WCAG 2.1/2.2 AA, WAI-ARIA, Gestalt hierarchy, progressive disclosure), **Color Scheme & Themes** (semantic token system, >= 4.5:1 text contrast, >= 3:1 UI contrast, theme parity), and **Functional & Non-Functional Requirements** (OWASP security, performance, reliability, scalability, maintainability).

