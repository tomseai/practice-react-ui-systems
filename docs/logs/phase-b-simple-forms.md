# Phase B — Simple Forms

Status: **in progress** — started 2026-06-01 on branch `phase-b-simple-forms`.

## Scope decision (2026-06-01)

Data layer for Phase B forms = **static ticket data + a client-visible MSW API boundary**, not SQLite/Drizzle yet. Rationale: the Phase B bug-katas (double submit, loading width, validation focus, tab order) need a *request boundary* MSW can slow/fail/reject, not real persistence. Drizzle is deferred to ~Phase E where cross-request persistence and conflict sources actually matter. Keeps to the plan's scope-discipline guardrail.

## What landed

- **Deps:** `react-hook-form@7.77`, `@hookform/resolvers@5.4`, `zod` pinned to `~4.0.17`.
  - Gotcha: `@hookform/resolvers@5.4.0` (registry latest) is typed against zod **4.0.x** (`_zod.version.minor: 0`). Installing zod 4.4.3 (registry latest) brand-mismatches the `zodResolver` overload and fails `tsc`. Pinned zod to the 4.0.x line → clean types, no casts.
  - Gotcha: pnpm 11.3.0 ignores the relative `store-dir=.pnpm-store` in `.npmrc` (`pnpm config get store-dir` → `undefined`), defaulting to the drive-root store and erroring with `ERR_PNPM_UNEXPECTED_STORE`. Worked around per-install with `--store-dir "…\tickets\.pnpm-store"`. Committed config still points installs at the drive-root store on a clean machine; revisit (move to `pnpm-workspace.yaml`) if it bites again.
- **Form primitives** (`components/ui/`): `input.tsx`, `textarea.tsx`, `label.tsx`, matching the existing `button.tsx` conventions (`data-slot`, `cn`, shared focus/`aria-invalid` ring tokens).
- **Choice/toggle primitives** (`components/ui/`): `checkbox.tsx`, `radio-group.tsx`, `switch.tsx`, `toggle.tsx`, `toggle-group.tsx`, implemented as thin Radix wrappers with the same focus/invalid/disabled styling conventions.
- **MSW save boundary** (`lib/mocks/ticket-save.ts`): `PATCH /api/tickets/:id` with switchable scenarios (`ok` / `slow` / `flaky` / `invalid`) selected via the `x-mock-scenario` header (or `?scenario=`). Implements several of the plan's "First MSW scenarios" behind one endpoint so katas stay deterministic. Wired into `handlers.ts`.
- **Console (real usage):** `app/console/_components/ticket-edit-form.tsx` — react-hook-form + Zod edit form (subject + summary) with idle/submitting/success/error states, `aria-invalid` + `aria-describedby` wiring, server 422 → field errors, and the correct double-submit guard. Embedded in the ticket detail panel.
- **Gallery (isolation):** fleshed out `/gallery/forms` with overlay-free controls (text input idle/invalid/disabled, textarea, native select, radio group, checkbox); added a "Bug katas" section to the gallery index.
- **Review cleanup:** `zod` is actually pinned with `~4.0.17` in `package.json`/lockfile, the console scope note now reflects Phase B, and placeholder console links were removed until real destinations exist.

## First bug kata

**Double submit during a slow save** — `/gallery/bugs/double-submit-slow-save`.
Live before/after: a "Guard against double submit" toggle lets you witness the bug and the fix. Counters (`fired` / `completed`) make it testable.
- Test: `tests/playwright/double-submit-slow-save.spec.ts` — one test asserts the guard (disabled + `aria-busy` mid-flight, exactly one request), a sibling test removes the guard and proves a second request fires.
- Catalog: `notes/ui-bug-catalog.md` → Async → "Double submit during a slow save".

## Verification

- `tsc --noEmit` clean.
- `eslint` clean (only the pre-existing auto-generated `mockServiceWorker.js` warning).
- `pnpm test:e2e` — 6/6 pass (2 new + 4 existing console/gallery/axe).

## Open / next

- Drill fixed after user diagnosis: `loading-button-width-shift` keeps the `Save` label stable and swaps only the icon during loading, so adjacent actions do not move. The catalog entry now includes the user's prevention wording.
- Drill fixed after user diagnosis: `validation-error-layout-shift` reserves error-message space before submit, so validation feedback does not push the action row. The catalog entry now includes the user's prevention wording.
- Drill fixed after user diagnosis: `server-validation-focus` applies RHF `setError(..., { shouldFocus: true })` only to the first server-returned field error, so the first rejected field receives focus. The catalog entry now includes the user's prevention wording.
- Drill fixed after user diagnosis: `conditional-field-tab-order` keeps the conditional field before the action row in DOM order and removes CSS `order-*`, so the next Tab stop matches the visual form flow. The catalog entry now includes the user's prevention wording.
- Drill fixed after user diagnosis: `flaky-save-retry` disables Save only while `status === "saving"`, not after a recoverable `failed` result, so the user keeps a visible retry path with the same form data. The catalog entry now includes the user's prevention wording.
- Remaining Phase B primitives are now represented as `components/ui` wrappers and gallery stories with basic interaction coverage.
- Remaining katas: none currently queued for Phase B async/form failure drills.
- Decide whether to migrate per-bug repros to the planned `gallery/bugs/[slug]` dynamic route before Phase C grows the bug gallery further.
