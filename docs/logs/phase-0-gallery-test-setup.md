# Phase 0 - gallery and test setup

Date: 2026-05-25

## What changed

- Initialized shadcn/Radix config with the Nova preset and added the `Button` primitive.
- Added shadcn utility plumbing in `tickets/lib/utils.ts`.
- Replaced the generated landing page with a redirect to `/gallery`.
- Added `/gallery`, `/gallery/buttons`, and `/gallery/forms`.
- Added Tailwind v4 theme tokens needed by the generated shadcn button styles.
- Installed Playwright, `@axe-core/playwright`, and MSW.
- Added the MSW browser worker and a first `/api/mock-status` browser-intercepted handler.
- Added a gallery smoke test and a serious/critical axe scan.
- Added `tickets/scripts/run-e2e.mjs` so `pnpm run test:e2e` starts Next dev on port `3101`, runs Playwright, and explicitly cleans up the server process tree on Windows.

## Verification

- `pnpm run build` passes.
- `pnpm run test:e2e` passes: 2 tests, Chromium.

## Notes

The default Playwright `webServer` lifecycle left an open handle in this Next 16 setup on Windows after the tests had already passed, so the project now uses a local runner that owns server startup and cleanup.

MSW initially raced with the status fetch. The status component now waits for the shared `startMockWorker()` promise before requesting `/api/mock-status`.
