# Phase C - Overlay Primitives

Status: **in progress** - started 2026-06-01 on `main`.

## What landed

- Started the overlay baseline with a thin Radix-backed `Dialog` wrapper in `components/ui/dialog.tsx`.
- Added `/gallery/dialogs` with a basic edit-ticket modal that exercises trigger, content, title/description, close controls, form fields, and footer actions.
- Linked Dialogs from the gallery index as the first Phase C component story.

## Verification focus

- Playwright covers keyboard open via focused trigger + Enter, initial focus inside the dialog, Escape close, and focus restoration to the trigger.
- Axe coverage now includes `/gallery/dialogs` alongside `/gallery` and `/gallery/forms`.

## Open / next

- Drill prepared: `dialog-focus-return` is intentionally broken and has a failing Playwright test. It demonstrates a dialog that closes without returning focus to the trigger and should stop for user diagnosis before fixing it.
- Continue overlay primitives after Dialog: AlertDialog, Sheet/Drawer, Popover, Tooltip, DropdownMenu.
- Start `notes/angular-vs-react-ui.md` entries as overlay behavior differences become concrete.
