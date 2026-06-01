# React UI Bug Gym — practice-react-ui-systems

> Sister project to `practice-react-performance/docs/project-plan.md`. **Performance cost vs interaction correctness**: the same ticket domain, a second axis of frontend quality. A third sister project (`project-react-state.md`) covers state modeling and async chaos as a separate axis; do not start it before this one is past Phase E.

---

## Guardrail: Start Decision

**Decision update (2026-05-25): start now.** The original concern remains valid: this project can become an escape hatch from the tedious profiling work in the performance project. The mitigation is scope discipline, not blocking the repo.

Keep this project in explicit check-in phases. Do not silently run ahead into later phases just because the UI work feels more rewarding.

**Current start mode:** Phase 0 may begin now.

**Risk note:** Phase B in the performance project is intentionally tedious: profiler, memo, profiler, `useCallback`, profiler. It will move slowly and sometimes feel less like learning and more like careful optimization work. If this UI-bug project starts absorbing all momentum, pause it and return to the performance project.

---

## Tagline & Framing

**Same ticket domain, different failure mode.**

```text
Project 1 (practice-react-performance/docs/project-plan.md):
  "How much render work am I doing, and where does the frame go?"
  -> performance cost

Project 2 (this plan):
  "Does the UI behave correctly under pressure?"
  -> interaction correctness
```

These are two orthogonal axes of frontend quality over the same data model. Reusing the ticket domain and seed data keeps cognitive overhead low and makes the contrast between the two projects useful by itself.

**Anti-goal:** this is not about building a pretty app. The goal is to provoke real UI bugs and produce a reference catalog that survives the project.

---

## Learning Protocol: Drill Mode

**Decision update (2026-06-01): new bug katas should default to learner-led diagnosis.**

This project is useful only if the user builds diagnostic intuition, not if the agent silently completes the whole loop. Codex should act as a fast scaffold, test writer, and reviewer, while the user owns the diagnosis and prevention rule.

Default kata workflow:

1. Codex prepares the broken exercise: repro page, failing Playwright test, MSW/mock setup if needed, and a short symptom description.
2. Codex stops before the fix.
3. The user writes or explains the expected root cause, where they would look for the fix, and what the test should prove.
4. The user attempts the fix, or gives a concrete fix direction for Codex to type.
5. Codex reviews the fix, fills missing edge cases, runs verification, and cleans up code only after the user-led diagnosis step.
6. The user writes the `Prevention` line in `notes/ui-bug-catalog.md` in their own words.

Exceptions are allowed for boring scaffolding, dependency setup, mechanical refactors, and explicit user requests. Even then, preserve the learning loop: the agent should not turn bug katas into polished demos where the user only approves the result.

---

## Stack Decisions

```text
Next.js current stable / 16+ (App Router) + React 19 + TypeScript
pnpm@11.3.0 via Corepack, matching the performance project
shadcn/ui + Radix primitives + Tailwind
react-hook-form + Zod
Playwright (flow tests)
@axe-core/playwright (accessibility checks from day 1)
MSW (slow/error/race simulation)
faker (seed reuse from the performance project)
```

**SQLite + Drizzle + Auth.js**: same data layer as the performance project if the schema is reused.

---

## Explicit Rejections

### Storybook By Default -> Rejected

For solo learning, Storybook is too much setup up front. An internal `/gallery` route gives most of the value with far less machinery. More importantly, the gallery lives inside the real router, theme, CSS, auth assumptions, and layout constraints. Storybook's isolated context can hide the exact breakage this project is meant to reveal.

Add Storybook only if the app gallery becomes painful enough to justify it.

### MUI Comparison Phase -> Rejected

It dilutes the focus. Either the project is about shadcn/Radix ownership, or it is a library-comparison project with a different structure. Mixing both is worse than choosing either path cleanly.

If a library comparison is needed later, make it a separate two-day spike.

### Visual Regression Screenshot Diff -> Rejected As Default

For solo workflow, screenshot diffing often creates false-positive noise: font rendering, antialiasing, browser version drift, tiny layout differences. The investment is usually worth it for a team in CI, not for this learning project.

Use explicit gallery stories and periodic manual review instead.

### New Support Operations Domain -> Rejected

Reuse the ticket domain from the performance project. Same data model, same seed data, no domain switch, and a clean comparison between two UI approaches over the same material.

### React Compiler -> Rejected For Now

Keep this consistent with the performance project. Auto-memoization would make debugging render and interaction patterns harder during focus, keyboard, and overlay work.

---

## MSW Boundary Rule

MSW is a core tool here, not a minor testing add-on. Many UI bugs only appear under slow, failing, stale, or racing network behavior.

To make MSW useful, any flow that tests slow/error/race states must cross a client-visible request boundary that MSW can intercept. If a feature reads directly from the DB inside a Server Component, the browser worker cannot simulate latency, out-of-order responses, conflicts, or session expiry for that interaction.

Use client-visible API boundaries for UI bug scenarios, even if a later production-style implementation might fetch directly on the server.

First MSW scenarios:

- save takes 2 seconds
- save fails once, then succeeds on retry
- search responses return out of order
- delete returns `409 Conflict`
- session expires during form submit
- table reloads while a popover is open
- optimistic update rolls back after server rejection

---

## Project Shape

```text
practice-react-ui-systems/
  README.md
  AGENTS.md
  CLAUDE.md
  docs/
    project-plan.md                <- committed project plan
    work-log.md                    <- phase journal index
    logs/
  notes/
    ui-bug-catalog.md              <- PRIMARY ARTIFACT, grows continuously
    angular-vs-react-ui.md         <- what Angular Material/CDK handles vs what React/Radix leaves to you
  tests/
    playwright/                    <- repo-level flow tests and axe checks if kept outside the app
  01-phase-0-setup/                <- phase artifacts: screenshots, notes, traces
  02-console-shell/
  03-simple-forms/
  tickets/                         <- Next.js app folder; root stays free for docs and many phase folders
    package.json
    pnpm-lock.yaml
    pnpm-workspace.yaml            <- only if needed by tooling; otherwise omit
    next.config.ts
    tsconfig.json
    drizzle.config.ts              <- if reusing schema from perf project
    .env.example
    .env.local
    db/
      schema.ts
      client.ts
      migrate.ts
      seed.ts
      tickets.db                   <- gitignored; optional reuse from perf project
    app/
      layout.tsx
      gallery/                     <- isolated primitive showcase
        page.tsx                   <- index of all components
        buttons/page.tsx
        forms/page.tsx
        dialogs/page.tsx
        menus/page.tsx
        tables/page.tsx
        feedback/page.tsx          <- toast, alert, skeleton, progress
        composites/page.tsx        <- combobox, multi-select, date picker
        bugs/[slug]/page.tsx       <- minimal bug repro pages
      console/                     <- real flow screens
        page.tsx                   <- ticket inbox
        [id]/page.tsx              <- ticket detail
        settings/page.tsx
        _components/
          TicketInbox.tsx
          TicketDetail.tsx
          BulkActionsToolbar.tsx
          CommandPalette.tsx
      login/page.tsx
    components/                    <- shadcn-generated primitives
      ui/
        button.tsx
        dialog.tsx
        ...
    lib/
      mocks/                       <- MSW handlers per scenario
        slow-save.ts
        flaky-save.ts
        out-of-order-search.ts
        conflict-on-delete.ts
        session-expire.ts
        background-reload.ts
      a11y/
        axe-config.ts
```

---

## Dual Structure: `/gallery` vs `/console`

This split is central to the project.

- **`/gallery`**: primitives in isolation. Cheap to reproduce and fix. This is where bug katas like dialog focus return, popover z-index, or keyboard navigation are reduced to small cases.
- **`/console`**: real flows with everything composed together: ticket list, drawer detail, row actions, popover menus, toast feedback, loading states. This is where composition bugs appear.

Every phase should touch both:

- one primitive or focused scenario in `/gallery`
- one realistic usage in `/console`

---

## Phase Plan

### Phase 0: Setup (~2-3 days)

- `pnpm create next-app@latest tickets --typescript --tailwind --app`
- `cd tickets`
- `corepack use pnpm@11.3.0`
- `pnpm dlx shadcn@latest init`
- Install Playwright, `@axe-core/playwright`, MSW
- Set up `/gallery` route shell + one empty sub-route
- Set up Playwright config + first smoke test
- Set up axe helper and first axe scan
- Set up MSW integration in dev mode

End state: gallery route loads, Playwright can run a test, axe can scan, and MSW can mock a request.

### Phase A: Console Shell (~2-3 days)

- Auth + login (reuse from performance project or minimal credentials)
- Console layout: sidebar + main + tabs
- Ticket inbox page, basic list only
- Connect to DB or seed a fresh ticket dataset

End state: after login, the console layout shows a ticket inbox. No overlays, no complex forms yet.

### Phase B: Simple Forms (~3-4 days)

No overlay-based fields here. No combobox, date picker, or multi-select; those belong in Phase D.

- Button, IconButton, Toggle, ToggleGroup
- Input, Textarea, Checkbox, Radio, Switch
- Native `<select>` intentionally used as the overlay-free baseline
- Ticket edit form with react-hook-form + Zod
- Submit states: idle, submitting, success, error
- MSW handlers: slow save, flaky save, validation error from server

Expected bug katas:

- double submit during slow save
- loading button changes width and shifts layout
- validation error messages shift the layout
- disabled state is not accessible enough
- first invalid field is not focused after submit
- tab order breaks when conditional fields appear

Each bug: failing Playwright test -> fix -> passing test -> catalog entry.

### Phase C: Overlay Primitives (~1 week)

This phase is where many UI bugs live.

- Dialog, AlertDialog, Drawer/Sheet
- Popover, Tooltip, HoverCard
- DropdownMenu, ContextMenu
- Tabs, Accordion, Collapsible

Expected bug katas:

- modal focus trap does not return focus to the trigger
- Escape in a nested popover closes the parent dialog too
- body scroll lock breaks mobile scroll
- dropdown is clipped by a parent with `overflow: hidden`
- z-index order between tooltip, popover, and dialog is chaotic
- tooltip remains visible after the trigger changes
- drawer animation conflicts with focus restoration
- HoverCard is invisible to keyboard users
- outside-click detection breaks when another overlay is open

### Phase D: Composite Form Fields (~3-4 days)

Forms built from the overlay primitives learned in Phase C.

- Combobox, Autocomplete, Multi-select
- Date picker, Date range picker
- Cmd-K command palette
- File upload with drag and drop
- Color picker

Expected bug katas:

- combobox keyboard flow fails (arrows, Enter, Escape)
- multi-select chips wrap and break the layout
- date picker timezone offset issues
- command palette query state behaves incorrectly across navigation
- autocomplete race condition leaves stale results visible
- file upload progress is not visible in important states

### Phase E: Tables, Actions, Responsive, Dark Mode (~1 week)

- Data table: sorting, pagination, row selection
- Sticky header + horizontal scroll combination
- Bulk actions toolbar that appears on selection
- Row context menu, row inline actions
- Mobile responsive layout: hamburger menu, drawer navigation
- Dark mode toggle, theme token propagation

Expected bug katas:

- sticky header breaks during horizontal scroll
- bulk actions toolbar covers content
- row context menu position breaks after scroll
- mobile soft keyboard covers submit button
- hydration mismatch from theme/localStorage
- dark mode token missing in nested components
- sidebar collapse/expand causes layout jump

### Phase F: Bug Catalog Distillation (~3-5 days)

This is not the phase where bugs are discovered. The catalog is filled continuously during Phases A-E. Phase F is curation:

- take the accumulated catalog, probably 40-60 entries
- group entries by category: focus, layout, async, accessibility, responsive, overlays, forms
- make every entry readable without needing the full codebase
- cross-link entries to Playwright tests and repro pages
- distill prevention rules

End state: `ui-bug-catalog.md` is a standalone artifact. The code can be archived later; the catalog remains useful reference material.

---

## Bug Catalog Discipline

**This is the most important workflow in the project.** Without it, the catalog becomes a vague post-mortem dump.

For every UI bug:

1. **Minimal repro**: a dedicated `/gallery/bugs/[name]` page, or a focused Playwright test that reproduces it.
2. **Failing Playwright test** written before the fix.
3. **Fix** in the component, hook, or local utility.
4. **Passing test** after the fix.
5. **Catalog entry** using this structure:

```markdown
### Modal focus trap does not return focus to trigger

**Symptom:** After closing the dialog with Escape, focus lands on `<body>` instead of the trigger button.

**Root cause:** Radix Dialog needs a stable trigger/ref relationship. A memoized custom trigger component without `forwardRef` can break focus return.

**Fix:** Wrap the trigger with `forwardRef`, or use the `Dialog.Trigger asChild` pattern correctly.

**Prevention:** Use the `asChild` pattern for Radix triggers when the child is a custom component, and verify focus return in Playwright.

**Repro:** `/gallery/bugs/dialog-focus-return`
**Test:** `tests/playwright/dialog-focus-return.spec.ts`
```

The style should be operational. A future project should be able to reuse the entry without re-learning the bug from scratch.

---

## Accessibility Acceptance Criteria

Accessibility is not a late phase. It is an acceptance criterion for every component and flow.

For every interactive component, define checks like:

- keyboard can open and close it
- focus moves into the component when expected
- Escape closes the right layer only
- focus returns to the trigger after close
- icon-only buttons have accessible names
- error states are announced or reachable
- axe has no serious or critical findings for the scenario

Example for `Dialog`:

- opens via keyboard on the trigger
- initial focus lands inside the dialog
- Tab stays within the dialog while open
- Escape closes it
- focus returns to the trigger
- axe scan passes for the dialog story

---

## Angular vs React UI Notes

Create `notes/angular-vs-react-ui.md` as the project evolves.

The purpose is to compare which UI plumbing Angular Material/CDK handles for you versus what you own when using React + Radix + shadcn. Examples:

- overlay positioning
- focus trap and focus restoration
- keyboard roving focus
- scroll locking
- portal layering
- form field error announcement
- table sticky/scroll behaviors

This note should not become a framework-war essay. It is a translation table for intuition.

---

## Environment Requirements

- Windows + PowerShell
- Node.js 20 LTS+ or newer
- Corepack + `pnpm@11.3.0`
- Git
- Playwright Chromium browser install
- No Docker required

---

## First Steps In A New Chat

1. Open this doc.
2. Treat the 2026-05-25 start-now decision as authoritative.
3. Confirm that the stack and decisions still stand.
4. Follow the 2026-06-01 Drill Mode decision for new bug katas: scaffold the broken exercise, then stop for user diagnosis before fixing.
5. Use this repository root as the project root and `tickets/` as the app folder.
6. Ask whether to reuse SQLite/schema/seed data from the performance project or start fresh.
7. Start Phase 0 with `pnpm@11.3.0`.
8. After Phase 0, stop and show the working `/gallery` shell plus the first axe scan.
9. Do not take preemptive steps. Each phase gets a check-in before continuing.

---

## Cross-Reference

- **`practice-react-performance/docs/project-plan.md`**: sister project focused on React performance + RSC training.
- **`ui-bug-catalog.md`**: primary artifact of this project. Lives in `notes/`, grows continuously, and is distilled in Phase F.
- **`angular-vs-react-ui.md`**: reference doc for Angular -> React UI behavior translation. Created during the project as a side artifact.
