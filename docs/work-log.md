# Work log - index

**Current state (2026-06-03):** Phase 0 and Phase A complete. Phase B is effectively complete for simple forms: react-hook-form + Zod, `components/ui` form primitives (input/textarea/label/checkbox/radio-group/switch/toggle/toggle-group), MSW save scenarios, editable console form, overlay-free forms gallery, and the simple-form bug drills are all landed and cataloged. Phase C now includes Radix-backed `Dialog`, `Popover`, `DropdownMenu`, `AlertDialog`, and `Tooltip` wrappers with gallery stories covering keyboard open/close, focus return, roving focus, least-destructive initial focus, tooltip focus/hover behavior, and axe scanning. The **dialog focus return**, **nested popover Escape**, **dialog initial focus**, **controlled dialog trigger**, **dialog custom trigger ref**, **dropdown menu action keyboard**, and **dropdown alert dialog focus** drills were diagnosed by the user, fixed, and recorded in the catalog. A **tooltip icon button name** drill is prepared intentionally broken with a failing Playwright test. **Next:** user diagnosis for the tooltip icon button kata before any fix.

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

- [simple-forms](logs/phase-b-simple-forms.md) - **done** - 2026-06-01

## Phase C - Overlay Primitives

- [overlay-primitives](logs/phase-c-overlay-primitives.md) - **in progress** - 2026-06-01

## Project Process

- [learning-mode](logs/learning-mode.md) - **done** - 2026-06-01
