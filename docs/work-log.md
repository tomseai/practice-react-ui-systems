# Work log - index

**Current state (2026-06-14):** Phase 0 and Phase A complete. Phase B is effectively complete for simple forms and the simple-form bug drills are landed and cataloged. Phase C is closed for project flow: Radix-backed `Dialog`, `Popover`, `DropdownMenu`, `AlertDialog`, `Tooltip`, `HoverCard`, and `Sheet` wrappers plus overlay bug drills now cover focus return, nested Escape, initial focus, custom triggers, menu roving focus, dropdown-to-dialog focus return, tooltip naming/lifecycle/pointer behavior, mobile sheet scroll, dropdown clipping, outside-click with portaled children, z-index order, popover anchor stability, and scroll lock cleanup. Phase D is now in progress for composite form fields built from those overlay primitives. `/gallery/composites` is started, and the **combobox keyboard flow** drill is prepared with a failing focused spec. Public visibility hygiene now ignores local Claude settings. **Next:** user diagnosis for `combobox-keyboard-flow` before any fix.

Each entry points to a detail file under `logs/`. Index stays lightweight.

Status convention: `planned` -> `in progress` -> `done`.
After each commit, update the **Current state** line above + the relevant index row + write/append the matching `logs/<feature>.md`.

## Phase 0 - Setup

- [bootstrap](logs/phase-0-bootstrap.md) - **done** - 2026-05-25
- [repo-guidance](logs/phase-0-repo-guidance.md) - **done** - 2026-06-14
- [gallery-test-setup](logs/phase-0-gallery-test-setup.md) - **done** - 2026-05-25

## Phase A - Console Shell

- [console-shell](logs/phase-a-console-shell.md) - **done** - 2026-06-01

## Phase B - Simple Forms

- [simple-forms](logs/phase-b-simple-forms.md) - **done** - 2026-06-01

## Phase C - Overlay Primitives

- [overlay-primitives](logs/phase-c-overlay-primitives.md) - **done** - 2026-06-01

## Phase D - Composite Form Fields

- [composite-form-fields](logs/phase-d-composite-form-fields.md) - **in progress** - 2026-06-13

## Project Process

- [learning-mode](logs/learning-mode.md) - **done** - 2026-06-01
