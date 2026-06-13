# Phase C - Overlay Primitives

Status: **done** - started 2026-06-01 on `main`, closed 2026-06-13.

## What landed

- Started the overlay baseline with a thin Radix-backed `Dialog` wrapper in `components/ui/dialog.tsx`.
- Added `/gallery/dialogs` with a basic edit-ticket modal that exercises trigger, content, title/description, close controls, form fields, and footer actions.
- Added a thin Radix-backed `Popover` wrapper in `components/ui/popover.tsx`.
- Added `/gallery/popovers` with a ticket filter popover that exercises trigger, anchored content, radio items, checkbox, and action controls.
- Added a thin Radix-backed `DropdownMenu` wrapper in `components/ui/dropdown-menu.tsx`.
- Added `/gallery/dropdown-menus` with action, checkbox, radio, destructive, and icon-trigger menu examples.
- Added a thin Radix-backed `AlertDialog` wrapper in `components/ui/alert-dialog.tsx`.
- Added `/gallery/alert-dialogs` with a destructive confirmation story that exercises least-destructive initial focus and focus return.
- Added a thin Radix-backed `Tooltip` wrapper in `components/ui/tooltip.tsx`.
- Added `/gallery/tooltips` with icon-action tooltip examples for keyboard focus and hover.
- Added a thin Radix-backed `HoverCard` wrapper in `components/ui/hover-card.tsx`.
- Added `/gallery/hover-cards` with a customer preview story that opens from keyboard focus.
- Added a thin Radix-backed `Sheet` wrapper in `components/ui/sheet.tsx`.
- Added `/gallery/sheets` with a basic side-panel story for right-side drawer focus and actions.
- Linked Dialogs and Popovers from the gallery index as the first Phase C component stories.
- Popover story is intentionally a client page so the Radix root, trigger, and content stay in one client-rendered overlay boundary. Splitting this story across the server/client boundary caused hydration mismatch during the first pass.
- Sheet story is intentionally a client page for the same Radix overlay boundary reason; the first server-page pass produced a hydration mismatch and dropped the trigger after client regeneration.

## Verification focus

- Playwright covers keyboard open via focused trigger + Enter, initial focus inside the dialog, Escape close, and focus restoration to the trigger.
- Playwright covers keyboard open/close and focus return for the popover story.
- Playwright covers roving focus and Escape focus return for the dropdown menu story.
- Playwright covers least-destructive initial focus and Escape focus return for the alert dialog story.
- Playwright covers tooltip visibility on keyboard focus and hover.
- Playwright covers HoverCard preview visibility on keyboard focus.
- Playwright covers keyboard open/close and focus return for the sheet story.
- Axe coverage now includes `/gallery/dialogs`, `/gallery/popovers`, `/gallery/dropdown-menus`, `/gallery/alert-dialogs`, `/gallery/tooltips`, `/gallery/hover-cards`, and `/gallery/sheets` alongside `/gallery` and `/gallery/forms`.

## Drill log

- Drill fixed after user diagnosis: `dialog-focus-return` removes the `onCloseAutoFocus` override and lets Radix restore focus to `DialogTrigger` by default. The catalog entry now includes the user's prevention wording.
- Drill fixed after user diagnosis: `nested-popover-escape` removes the parent `setDialogOpen(false)` call from the inner popover Escape handler, so Escape closes only the innermost overlay first. The catalog entry now includes the user's prevention wording.
- Drill fixed after user diagnosis: `dialog-initial-focus` removes the `onOpenAutoFocus` override and lets Radix move focus into the dialog by default. The catalog entry now includes the user's prevention wording.
- Drill fixed after user diagnosis: `controlled-dialog-trigger` keeps the dialog controlled but uses `DialogTrigger asChild` for the opener, so Radix can restore focus after Escape. The catalog entry now includes the user's prevention wording.
- Drill fixed after user diagnosis: `dialog-custom-trigger-ref` renders the custom trigger through the `Button` primitive and forwards Radix `asChild` props, so keyboard activation and focus lifecycle work. The catalog entry now includes the user's prevention wording.
- Drill fixed after user diagnosis: `dropdown-menu-action-keyboard` replaces the hand-written `div role="menuitem"` with `DropdownMenuItem`, so Radix owns roving focus and Enter selection.
- Drill fixed after user diagnosis: `dropdown-alertdialog-focus` stores a ref to the stable `Actions` dropdown trigger and restores focus there from `AlertDialogContent.onCloseAutoFocus` after the confirmation closes.
- Drill fixed after user diagnosis: `tooltip-icon-button-name` gives the icon-only trigger its own `aria-label`, while keeping the tooltip as supplemental visual help.
- Drill fixed during process correction: `sheet-mobile-scroll` replaces `SheetContent` overflow clipping with vertical overflow scrolling, so a long mobile drawer can reach its footer actions. This was split out of a previous combined prepare+fix commit to restore the intended drill history.
- Drill fixed after concrete user direction: `hovercard-keyboard-access` pairs the mouse-only preview handlers with `onFocus` and `onBlur`, so the customer preview opens from keyboard focus.
- Drill fixed after user diagnosis: `dropdown-clipped-overflow` moves the menu content outside the `overflow-hidden` row into a positioned wrapper, so the lower menu item is hit-testable.
- Drill fixed after user diagnosis: `stale-tooltip-after-action` closes the controlled tooltip state before replacing the Copy trigger with the copied status.
- Drill fixed after user diagnosis: `outside-click-nested-overlay` treats the portaled popover root as part of the internal overlay tree before closing on document `pointerdown`.
- Drill fixed after user diagnosis: `overlay-z-index-order` lowers the background tooltip from `z-[70]` to `z-40`, so the modal `z-50` layer stays above transient background hints.
- Drill fixed after concrete user direction: `tooltip-pointer-events-block-click` sets the visible tooltip to `pointerEvents: "none"`, so pointer hit-testing reaches the trigger action.
- Drill fixed after user diagnosis: `popover-anchor-stale-position` moves the expandable details after the filter trigger/popover area, so expanding details no longer moves the active anchor.
- Drill fixed after user diagnosis: `dialog-scroll-lock-leak` stores the previous `body.style.overflow` and restores it from the effect cleanup when the modal closes.
- Drill prepare corrected after user feedback: `dialog-scroll-lock-leak` now includes an explicit long-page sentinel, and the focused spec first proves the page can scroll before opening the modal.
- Start `notes/angular-vs-react-ui.md` entries as overlay behavior differences become concrete.

## Handoff

- Phase C covered the overlay primitives needed for Phase D composite fields: modal and non-modal overlays, focus return, Escape scoping, outside-click handling, z-index order, overflow clipping, tooltip lifecycle, anchor stability, and scroll lock cleanup.
- Deferred from the original Phase C breadth: ContextMenu, Tabs, Accordion, and Collapsible. These can still be added later if a Phase D/E scenario needs them, but they are not blocking composite form fields.
- Next: Phase D starts with composite form fields built from the overlay behavior learned here.
