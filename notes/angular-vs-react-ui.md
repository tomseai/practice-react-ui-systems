# Angular vs React UI Notes

Translation table for UI behavior intuition: what Angular Material/CDK handles for you versus what React + Radix + shadcn leaves to the app.

Keep this operational, not a framework-war essay.

## Overlay Menus

Angular Material/CDK menu APIs tend to package the trigger, item roles, roving focus, keyboard activation, and overlay lifecycle into a single convention. With React + Radix, those behaviors exist, but only for the actual Radix primitives. If a wrapper swaps a `DropdownMenuItem` for a visually similar `div role="menuitem"`, the UI may look correct while arrow-key focus and Enter selection no longer participate in the menu collection.
