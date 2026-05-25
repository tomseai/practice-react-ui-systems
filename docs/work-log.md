# Work log - index

**Current state (2026-05-25):** Phase 0 core setup is complete. The Next.js app lives under `tickets/` with `pnpm@11.3.0`, shadcn/Radix initialized, a `/gallery` shell, `/gallery/buttons`, `/gallery/forms`, MSW browser worker integration, and Playwright + axe tests. `pnpm run build` passes. `pnpm run test:e2e` runs a gallery smoke test plus a serious/critical axe scan and exits cleanly through a small Windows-safe runner. **Next:** inspect the working `/gallery` route in-browser, then check in before moving to Phase A.

Each entry points to a detail file under `logs/`. Index stays lightweight.

Status convention: `planned` -> `in progress` -> `done`.
After each commit, update the **Current state** line above + the relevant index row + write/append the matching `logs/<feature>.md`.

## Phase 0 - Setup

- [bootstrap](logs/phase-0-bootstrap.md) - **done** - 2026-05-25
- [repo-guidance](logs/phase-0-repo-guidance.md) - **done** - 2026-05-25
- [gallery-test-setup](logs/phase-0-gallery-test-setup.md) - **done** - 2026-05-25
