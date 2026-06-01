# Work log - index

**Current state (2026-06-01):** Phase 0 and Phase A complete. Phase B is in progress (decision: static ticket data + a client-visible MSW API boundary; SQLite/Drizzle deferred to ~Phase E). Landed: react-hook-form + Zod, `components/ui` form primitives (input/textarea/label), an MSW `PATCH /api/tickets/:id` save boundary with slow/flaky/invalid scenarios, an editable ticket form in the console, an overlay-free forms gallery, and the first bug kata (**double submit during slow save**) with repro + Playwright tests + catalog entry. Review cleanup fixed the `zod` pin and removed placeholder console links. New learning rule: future bug katas default to Drill Mode, where Codex scaffolds the broken exercise and stops for user diagnosis before fixing. The **loading button width shift** and **validation error layout shift** drills were diagnosed by the user, fixed, and recorded in the catalog with the user's prevention wording. The **server validation focus** drill was diagnosed by the user and fixed by focusing only the first server-returned field error. **Next:** write the user's `Prevention` line for the server-validation focus catalog entry, then continue Phase B.

Each entry points to a detail file under `logs/`. Index stays lightweight.

Status convention: `planned` -> `in progress` -> `done`.
After each commit, update the **Current state** line above + the relevant index row + write/append the matching `logs/<feature>.md`.

## Phase 0 - Setup

- [bootstrap](logs/phase-0-bootstrap.md) - **done** - 2026-05-25
- [repo-guidance](logs/phase-0-repo-guidance.md) - **done** - 2026-05-25
- [gallery-test-setup](logs/phase-0-gallery-test-setup.md) - **done** - 2026-05-25

## Phase A - Console Shell

- [console-shell](logs/phase-a-console-shell.md) - **done** - 2026-06-01

## Phase B - Simple Forms

- [simple-forms](logs/phase-b-simple-forms.md) - **in progress** - 2026-06-01

## Project Process

- [learning-mode](logs/learning-mode.md) - **done** - 2026-06-01
