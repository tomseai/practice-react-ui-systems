# Phase A - console shell

Date: 2026-06-01

## What changed

- Added a local `/login` flow with prefilled practice credentials.
- Added a `/console` route with a support-style shell: sidebar, top bar, inbox stats, ticket list, and a basic selected-ticket summary.
- Added static seed ticket data in `tickets/lib/tickets/data.ts`.
- Added Playwright coverage for login -> console navigation and a serious/critical axe scan on the console shell.

## Decisions

- Phase A starts with local in-browser session state instead of full Auth.js. This keeps the first interaction correctness surface small; real auth can be added once the console shape is useful.
- Ticket data is static for this first slice. DB wiring can follow after the shell is stable.
- No overlay components were introduced in this phase slice. Search/profile buttons are intentionally inert icon buttons until later phases.

## Verification

- `pnpm run build` passes.
- `pnpm run test:e2e` passes: 4 tests, Chromium.
- Desktop screenshots were checked for `/login` and `/console`.
- Mobile screenshot was checked for `/console`.

## Open questions

- Should Phase B wire a small SQLite/Drizzle seed first, or keep static data until the first edit form workflow exists?
