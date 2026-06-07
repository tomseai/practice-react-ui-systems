# Work log - index

**Current state (2026-06-07):** Phase 0 and Phase A complete. Phase B is effectively complete for simple forms: react-hook-form + Zod, `components/ui` form primitives (input/textarea/label/checkbox/radio-group/switch/toggle/toggle-group), MSW save scenarios, editable console form, overlay-free forms gallery, and the simple-form bug drills are all landed and cataloged. Phase C now includes Radix-backed `Dialog`, `Popover`, `DropdownMenu`, `AlertDialog`, `Tooltip`, `HoverCard`, and `Sheet` wrappers with gallery stories covering keyboard open/close, focus return, roving focus, least-destructive initial focus, tooltip focus/hover behavior, hover card keyboard preview, sheet focus return, mobile drawer scrolling, and axe scanning. The **dialog focus return**, **nested popover Escape**, **dialog initial focus**, **controlled dialog trigger**, **dialog custom trigger ref**, **dropdown menu action keyboard**, **dropdown alert dialog focus**, and **tooltip icon button name** drills were diagnosed by the user, fixed, and recorded in the catalog. The **sheet mobile scroll** drill was split from an accidental combined commit into proper prepare/fix commits, fixed, and recorded. The **hovercard keyboard access** drill was fixed after concrete user direction to pair mouse hover handlers with focus/blur handlers, and is now recorded in the catalog. The **dropdown clipped overflow** drill was diagnosed by the user, fixed by moving menu content outside the clipped row, and recorded in the catalog. The **stale tooltip after action** drill was diagnosed by the user, fixed by clearing controlled tooltip state before replacing the trigger, and recorded in the catalog. The **outside-click nested overlay** drill was diagnosed by the user, fixed by treating the portaled popover as part of the internal overlay tree, and recorded in the catalog. The **overlay z-index order** drill was diagnosed by the user, fixed by lowering the background tooltip below the modal layer, and recorded in the catalog. The **popover anchor stale position** drill was diagnosed by the user, fixed by moving expandable details below the active trigger area, and recorded in the catalog. The **tooltip pointer events** drill was fixed after concrete user direction by making the visible tooltip ignore pointer hit-testing, and is now recorded in the catalog. The **dialog scroll lock leak** drill remains prepared with a failing focused spec, now with explicit long-page scroll proof before the modal opens, and is awaiting user diagnosis. Agent process guidance was tightened in `AGENTS.md` and `logs/learning-mode.md`. **Next:** user diagnosis for the remaining dialog scroll lock leak drill before any fix.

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
