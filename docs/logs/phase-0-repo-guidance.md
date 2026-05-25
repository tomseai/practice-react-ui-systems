# Phase 0 - repo guidance

Date: 2026-05-25

## What changed

- Moved the project plan into `docs/project-plan.md`.
- Left `project-react-ui.md` as a compatibility pointer.
- Added root `README.md`, `AGENTS.md`, `CLAUDE.md`, `.gitignore`, and `.claude/settings.json`.
- Added gitignored private memory at `hidden/agent-context.md`.
- Added app-level `tickets/AGENTS.md` and `tickets/CLAUDE.md`.
- Rewrote `tickets/README.md` for the UI-systems project and pnpm commands.
- Removed the generated app-level `.gitignore`; the root `.gitignore` covers `tickets/`, matching the performance project shape.

## Decisions

Keep root docs and phase artifacts outside the app folder. `tickets/` should stay focused on app code and app-local config.

