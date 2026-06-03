# Angular vs React UI Notes

Translation table for UI behavior intuition: what Angular Material/CDK handles for you versus what React + Radix + shadcn leaves to the app.

Keep this operational, not a framework-war essay.

## Overlay Menus

Angular Material/CDK menu APIs tend to package the trigger, item roles, roving focus, keyboard activation, and overlay lifecycle into a single convention. With React + Radix, those behaviors exist, but only for the actual Radix primitives. If a wrapper swaps a `DropdownMenuItem` for a visually similar `div role="menuitem"`, the UI may look correct while arrow-key focus and Enter selection no longer participate in the menu collection.

When one overlay opens another overlay, the focus return target becomes a design decision. A dropdown menu item unmounts when the menu closes, so a confirmation dialog opened from that item may not have a stable element to restore focus to unless the composition deliberately captures or routes focus back to the durable trigger.

Tooltip text is not a substitute for an accessible name. Icon-only actions still need their own durable name on the trigger, usually `aria-label`, while the tooltip is a supplemental visual description that may appear only after hover or focus.
