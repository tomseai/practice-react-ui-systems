# UI Bug Catalog

Primary artifact for the project. Fill continuously during Phases A-E and distill in Phase F.

## Entry Template

```markdown
### Bug title

**Symptom:** What the user sees.

**Root cause:** What actually caused it.

**Fix:** What changed.

**Prevention:** Rule or test that catches it next time.

**Repro:** `/gallery/bugs/...`
**Test:** `tests/playwright/...`
```

---

## Async

### Double submit during a slow save

**Symptom:** During a save that takes ~2s, an impatient agent clicks the Save button a second time and two identical `PATCH /api/tickets/:id` requests are fired. With real persistence this races (last-write-wins, duplicate side effects); against a flaky endpoint it can also double-toast.

**Root cause:** The submit handler is not guarded against re-entrancy while a request is in flight. `react-hook-form`'s `handleSubmit` does **not** block concurrent submissions on its own, and a plain button stays clickable for the whole duration of the async `onSubmit`.

**Fix:** Disable the submit button while the request is pending and make the handler re-entrancy-safe. With react-hook-form, bind `disabled={formState.isSubmitting}` on the button (it stays `true` for the lifetime of the async `onSubmit`). In the bare-`useState` repro the same is expressed as `disabled={isSubmitting}` plus an early `if (isSubmitting) return` in the handler. Mirror the state with `aria-busy` so assistive tech is told the control is busy, not just visually spinning.

**Prevention:** Treat "button disabled + busy while a mutation is in flight" as a default for every submit. The Playwright test clicks Save, asserts the button is `disabled` and `aria-busy="true"` mid-flight, force-clicks again, and asserts exactly one request fired — and a sibling test removes the guard to prove the second request really does fire. Note: MSW must be controlling the page first, so the test gates on the gallery's "MSW ready" indicator before interacting.

**Repro:** `/gallery/bugs/double-submit-slow-save`
**Test:** `tests/playwright/double-submit-slow-save.spec.ts`

### Flaky save leaves no retry path

**Symptom:** A temporary save failure shows an error message, but the Save button stays disabled, so the user cannot retry without leaving or refreshing the page.

**Root cause:** The disabled state treated `failed` as if it were still submitting: `isSubmitting = status === "saving" || status === "failed"`. A failed mutation is a recoverable result state, not an in-flight state.

**Fix:** Disable the submit button only while the request is actually in flight: `isSubmitting = status === "saving"`. After failure, keep the error visible but re-enable Save so the same form data can be submitted again.

**Prevention:** Keep transient in-flight state separate from recoverable failure state. Failed saves should preserve the user's input and leave a visible, enabled retry path.

**Repro:** `/gallery/bugs/flaky-save-retry`
**Test:** `tests/playwright/flaky-save-retry.spec.ts`

---

## Layout

### Loading button width shift

**Symptom:** When the save enters a loading state, the primary button becomes wider and pushes the adjacent Cancel action sideways.

**Root cause:** The loading state replaced the short `Save` label with a longer phrase. Because the action row uses normal flex layout, the wider primary button changed the row geometry.

**Fix:** Keep the visible button label stable as `Save` across idle and loading states. Communicate loading by swapping the icon to a spinner and keeping `disabled` plus `aria-busy` while the request is in flight.

**Prevention:** Ensure button width remains stable across all status changes; loading, success, and error states should not change the button's layout footprint or shift adjacent actions.

**Repro:** `/gallery/bugs/loading-button-width-shift`
**Test:** `tests/playwright/loading-button-width-shift.spec.ts`

### Validation error layout shift

**Symptom:** Submitting an invalid form inserts an error message below the field and pushes the action row down.

**Root cause:** The error element is only mounted after submit, so the field group gains height after validation feedback appears.

**Fix:** Reserve the error row before submit with a stable minimum height. Keep it empty and hidden from assistive tech until validation fails, then populate it and expose it as an alert.

**Prevention:** Reserve space for validation messages up front so showing an error does not change the form layout or move nearby actions.

**Repro:** `/gallery/bugs/validation-error-layout-shift`
**Test:** `tests/playwright/validation-error-layout-shift.spec.ts`

---

## Accessibility

### Server validation does not focus first invalid field

**Symptom:** A server-side validation error appears after submit, but keyboard focus stays on the submit button instead of moving to the first rejected field.

**Root cause:** Server errors were mapped into `react-hook-form` with `setError(...)`, but the form did not request focus for the first field error.

**Fix:** Apply `setError(field, { message }, { shouldFocus: true })` only for the first server-returned field error, and set the remaining errors without focus requests.

**Prevention:** When validation errors appear after an explicit submit action, whether from server-side validation or delayed client-side validation, move focus to the first invalid field so the user can immediately correct the earliest blocking error.

**Repro:** `/gallery/bugs/server-validation-focus`
**Test:** `tests/playwright/server-validation-focus.spec.ts`

### Conditional field tab order

**Symptom:** After enabling escalation, the newly shown escalation field appears above the action row, but pressing Tab from the checkbox moves focus to the Save button instead of the new field.

**Root cause:** CSS `order-*` changed the visual order of flex children while the DOM order still placed the action row before the conditional field. Keyboard tab order follows DOM order, not the visual order created by CSS ordering.

**Fix:** Move the conditional field before the action row in JSX and remove the CSS `order-*` classes, so DOM order and visual order match.

**Prevention:** Keep form DOM order aligned with the visual reading and tab order. Do not use CSS ordering to fake form flow; place conditional fields in the DOM where keyboard users should encounter them.

**Repro:** `/gallery/bugs/conditional-field-tab-order`
**Test:** `tests/playwright/conditional-field-tab-order.spec.ts`

---

## Overlays

### Dialog does not return focus to trigger

**Symptom:** After opening a modal dialog from a button and closing it with Escape, keyboard focus does not return to the button that opened the dialog.

**Root cause:** The dialog content handled `onCloseAutoFocus` and called `event.preventDefault()`, which cancelled Radix Dialog's default focus restoration to the trigger.

**Fix:** Remove the `onCloseAutoFocus` override and let Radix restore focus to `DialogTrigger` by default.

**Prevention:** Preserve Radix Dialog's default close autofocus unless there is a deliberate alternate focus target. If `onCloseAutoFocus` calls `preventDefault()`, the code must explicitly move focus to a stable replacement element.

**Repro:** `/gallery/bugs/dialog-focus-return`
**Test:** `tests/playwright/dialog-focus-return.spec.ts`

### Nested popover Escape closes parent dialog

**Symptom:** Pressing Escape while a popover is open inside a dialog closes both the popover and the parent dialog, instead of closing only the innermost overlay first.

**Root cause:** The popover's `onEscapeKeyDown` handler updated both overlay states: `setPopoverOpen(false)` and `setDialogOpen(false)`. The inner overlay was directly closing its parent layer.

**Fix:** Remove the parent `setDialogOpen(false)` call from the popover Escape handler, so the first Escape only closes the popover. A second Escape can then close the still-focused parent dialog.

**Prevention:** Nested overlay Escape handling should be scoped to the active layer. Inner overlays must not close parent overlay state unless the UI explicitly confirms a full dismiss action.

**Repro:** `/gallery/bugs/nested-popover-escape`
**Test:** `tests/playwright/nested-popover-escape.spec.ts`

### Dialog does not focus first editable field on open

**Symptom:** Opening a modal dialog from the keyboard shows the dialog, but focus does not move to the first editable field.

**Root cause:** The dialog content handled `onOpenAutoFocus` and called `event.preventDefault()`, which cancelled Radix Dialog's default initial focus behavior without moving focus anywhere else.

**Fix:** Remove the `onOpenAutoFocus` override and let Radix move focus into the dialog by default.

**Prevention:** Preserve Radix Dialog's default open autofocus unless there is a deliberate alternate initial focus target. If `onOpenAutoFocus` calls `preventDefault()`, the code must explicitly focus a meaningful element inside the dialog.

**Repro:** `/gallery/bugs/dialog-initial-focus`
**Test:** `tests/playwright/dialog-initial-focus.spec.ts`

### Controlled dialog does not return focus to opener

**Symptom:** A controlled dialog opens and closes correctly, but after closing with Escape, focus does not return to the button that opened it.

**Root cause:** The dialog was opened by a plain button calling `setOpen(true)` instead of a `DialogTrigger`. Radix Dialog could manage the controlled `open` state, but it did not have a trigger relationship to restore focus to after close.

**Fix:** Keep the dialog controlled, but wrap the opener with `DialogTrigger asChild` so Radix can associate the trigger element with the dialog lifecycle.

**Prevention:** Prefer `DialogTrigger asChild` for modal openers, even when the dialog is controlled. If a dialog must open from a custom external control, store a stable opener ref and restore focus explicitly on close.

**Repro:** `/gallery/bugs/controlled-dialog-trigger`
**Test:** `tests/playwright/controlled-dialog-trigger.spec.ts`

### Custom dialog trigger does not behave like a button

**Symptom:** A visually button-like custom trigger is focusable and announced as a button, but pressing Enter does not open the dialog.

**Root cause:** The custom trigger rendered a `div role="button" tabIndex={0}` instead of a native button. It also did not forward the props/ref that Radix `DialogTrigger asChild` injects into its child.

**Fix:** Render the trigger through the existing `Button` primitive and spread incoming props onto it, so Radix can attach its event handlers, ARIA/data attributes, and focus lifecycle to a real button element.

**Prevention:** Components used as Radix `asChild` triggers should render a native interactive element and forward received props/ref to that element. Avoid `div role="button"` unless you also fully implement native button keyboard semantics.

**Repro:** `/gallery/bugs/dialog-custom-trigger-ref`
**Test:** `tests/playwright/dialog-custom-trigger-ref.spec.ts`

### Dropdown menu item is not part of roving focus

**Symptom:** A visually correct menu item is exposed as `role="menuitem"`, but arrow keys do not move focus to it and Enter does not select the action.

**Root cause:** The menu item was hand-written as `div role="menuitem" tabIndex={0}`. It was not registered in the Radix dropdown menu collection, so it missed roving focus, keyboard selection, and menu lifecycle behavior.

**Fix:** Render actions with `DropdownMenuItem` and attach the action through `onSelect`, so Radix owns menu item focus and selection semantics.

**Prevention:** Do not replace Radix menu items with visually similar custom elements. Use the menu primitive for menu actions, or forward through `asChild` only when the child preserves the primitive's props, ref, and keyboard contract.

**Repro:** `/gallery/bugs/dropdown-menu-action-keyboard`
**Test:** `tests/playwright/dropdown-menu-action-keyboard.spec.ts`

### Confirmation opened from a dropdown loses focus return

**Symptom:** A confirmation dialog opened from a dropdown action closes correctly, but focus does not return to the durable `Actions` trigger.

**Root cause:** The alert dialog was opened through controlled state from a dropdown menu item, not through a stable `AlertDialogTrigger`. The menu item unmounted when the dropdown closed, so the alert dialog had no durable trigger target for focus restoration.

**Fix:** Keep a ref to the stable dropdown trigger and handle `AlertDialogContent.onCloseAutoFocus` by preventing the default restore and focusing that trigger.

**Prevention:** When one overlay opens another from a transient item, define the close focus target explicitly. Return focus to a durable launcher, not to an item that disappears when the first overlay closes.

**Repro:** `/gallery/bugs/dropdown-alertdialog-focus`
**Test:** `tests/playwright/dropdown-alertdialog-focus.spec.ts`

### Tooltip text is used as an icon button name

**Symptom:** An icon-only button looks understandable after hover because a tooltip appears, but the button cannot be found or announced by its action name.

**Root cause:** The trigger only rendered an `aria-hidden` icon and relied on `TooltipContent` text for meaning. Tooltip content is not the trigger's accessible name.

**Fix:** Give the icon-only trigger its own durable name with `aria-label="Copy ticket id"` and keep the tooltip as supplemental visual help.

**Prevention:** Every icon-only interactive control needs its own accessible name on the trigger. Do not rely on tooltip text as the primary label.

**Repro:** `/gallery/bugs/tooltip-icon-button-name`
**Test:** `tests/playwright/tooltip-icon-button-name.spec.ts`

### Long sheet content is clipped on mobile

**Symptom:** A long side drawer opens on a short mobile viewport, but the bottom actions are clipped below the visible area. Scrolling does not bring `Save triage` into view.

**Root cause:** `SheetContent` used `overflow-hidden` while also constraining right/left sheets to `h-dvh`. The sheet stayed inside the viewport, but its overflowing children were clipped instead of becoming reachable through an internal scroll container.

**Fix:** Change the sheet content overflow behavior from clipping to vertical scrolling with `overflow-y-auto`.

**Prevention:** If a sheet/drawer has a viewport-bound height, do not hide overflow on the drawer body. Make the drawer content, or a deliberate inner body region, the scroll container so long mobile forms can still reach their footer actions.

**Repro:** `/gallery/bugs/sheet-mobile-scroll`
**Test:** `tests/playwright/sheet-mobile-scroll.spec.ts`

### HoverCard preview is invisible to keyboard users

**Symptom:** The customer preview opens with a mouse hover, but focusing the same trigger from the keyboard does not reveal the preview.

**Root cause:** The preview state was controlled only by pointer handlers: `onMouseEnter` opened it and `onMouseLeave` closed it. Keyboard focus never changed the `open` state.

**Fix:** Mirror the pointer behavior with focus handlers on the trigger: `onFocus` opens the preview and `onBlur` closes it.

**Prevention:** If we manually control a hover-style preview, pair the mouse handlers with focus and blur handlers so keyboard users can reach the same information.

**Repro:** `/gallery/bugs/hovercard-keyboard-access`
**Test:** `tests/playwright/hovercard-keyboard-access.spec.ts`

### Dropdown menu is clipped by an overflow-hidden parent

**Symptom:** A row action menu opens, but the lower actions are visually cut off and cannot be hit-tested because the row container clips overflow.

**Root cause:** The menu content was rendered inline inside the same `overflow-hidden` ticket row that clips long row content. The menu's DOM box existed, but the browser clipped its painted and hit-testable area to the parent.

**Fix:** Keep the row content clipped, but move the menu content outside the `overflow-hidden` element into a surrounding positioned wrapper so the overlay can extend beyond the row.

**Prevention:** Do not render overlay content inside scroll or clipping containers unless clipping is intentional. Put floating menus in a portal or at least outside the clipped element.

**Repro:** `/gallery/bugs/dropdown-clipped-overflow`
**Test:** `tests/playwright/dropdown-clipped-overflow.spec.ts`

### Tooltip remains visible after its trigger changes

**Symptom:** A tooltip opens over a Copy action. Clicking the action replaces the trigger with a `Copied` status, but the old `Copy ticket id` tooltip stays visible.

**Root cause:** The click handler explicitly kept the controlled tooltip state open with `setTooltipOpen(true)` while also replacing the trigger with `setCopied(true)`. The trigger disappeared, but the tooltip state was still `true`.

**Fix:** Close the tooltip in the same action that replaces the trigger: call `setTooltipOpen(false)` before setting the copied state.

**Prevention:** Any action that removes or replaces a tooltip trigger should also clear controlled tooltip state. Do not preserve an overlay whose anchor is no longer present.

**Repro:** `/gallery/bugs/stale-tooltip-after-action`
**Test:** `tests/playwright/stale-tooltip-after-action.spec.ts`

### Outside-click handler closes a parent dialog when a nested portaled overlay is clicked

**Symptom:** A popover opens from inside a dialog. Clicking a popover option applies the filter, but the parent dialog closes as if the click happened outside the dialog.

**Root cause:** The manual document-level `pointerdown` handler only checked `dialogRef.current.contains(target)`. The popover was portaled to `document.body`, so it was logically nested in the dialog flow but not a DOM descendant of the dialog node.

**Fix:** Track the portaled popover root with a ref and treat clicks inside either the dialog or the popover as internal overlay clicks. Only close the dialog when the target is outside both refs.

**Prevention:** Outside-click logic for composed overlays must include every active overlay root, especially portaled children. A click handler's `preventDefault()` is too late for a document `pointerdown` outside detector.

**Repro:** `/gallery/bugs/outside-click-nested-overlay`
**Test:** `tests/playwright/outside-click-nested-overlay.spec.ts`

### Background tooltip appears above a modal dialog

**Symptom:** Opening a modal dialog while a background tooltip is visible leaves the tooltip as the topmost hit-test target over the dialog.

**Root cause:** The tooltip used `z-[70]`, which placed it above the modal layer using `z-50`.

**Fix:** Lower the background tooltip to `z-40` so the modal overlay and dialog panel sit above it once the dialog opens.

**Prevention:** Keep overlay layers ordered by interaction priority: modal dialogs should sit above transient background hints. A focused Playwright hit-test at the dialog center catches accidental layer inversions.

**Repro:** `/gallery/bugs/overlay-z-index-order`
**Test:** `tests/playwright/overlay-z-index-order.spec.ts`

### Open popover drifts after layout above its trigger changes

**Symptom:** A filter popover is opened, then expanding extra details moves the filter trigger down while the already-open popover stays at its old visual position.

**Root cause:** The expandable details block was rendered above the filter trigger, so toggling it changed the trigger's layout position while the popover stayed at a fixed absolute top offset.

**Fix:** Move the expandable details after the trigger/popover area so the active trigger keeps a stable position, and align the popover offset to sit below that trigger.

**Prevention:** Avoid inserting layout-changing content above an active overlay trigger. If content must appear above the trigger, the overlay position needs to be recomputed from the trigger geometry after the layout change.

**Repro:** `/gallery/bugs/popover-anchor-stale-position`
**Test:** `tests/playwright/popover-anchor-stale-position.spec.ts`

### Visible tooltip intercepts clicks meant for its trigger

**Symptom:** A visible tooltip covers the `Download report` action, so the topmost hit-test target at the button center is the tooltip instead of the button.

**Root cause:** The tooltip was absolutely positioned over the trigger with `inset: 0`, a higher stacking layer, and `pointerEvents: "auto"`.

**Fix:** Keep the tooltip visible but set `pointerEvents: "none"` so pointer hit-testing passes through to the trigger action.

**Prevention:** Tooltip content should supplement a trigger, not intercept interaction with it. Focused Playwright hit-tests can catch overlays that accidentally become the topmost pointer target over their trigger.

**Repro:** `/gallery/bugs/tooltip-pointer-events-block-click`
**Test:** `tests/playwright/tooltip-pointer-events-block-click.spec.ts`

### Dialog leaves body scroll locked after close

**Symptom:** A modal opens from a long page and locks body scrolling, but after closing the modal the page still cannot scroll because `document.body.style.overflow` remains `hidden`.

**Root cause:** The effect only handled the open branch: when `dialogOpen` was true it set `document.body.style.overflow = "hidden"`, but it returned early when the dialog was closed and never restored the previous overflow value.

**Fix:** Store the previous inline `body.style.overflow` value when the dialog opens and restore it from the effect cleanup when the dialog closes or unmounts.

**Prevention:** Global DOM side effects in React effects need symmetric cleanup. For scroll locking, prefer a shared overlay primitive or reusable scroll-lock helper that preserves prior state and handles nested locks deliberately.

**Repro:** `/gallery/bugs/dialog-scroll-lock-leak`
**Test:** `tests/playwright/dialog-scroll-lock-leak.spec.ts`
