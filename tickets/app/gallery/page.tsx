import Link from "next/link"
import {
  ArrowRight,
  Boxes,
  Bug,
  ChevronsUpDown,
  FlaskConical,
  MousePointerClick,
  PanelRightOpen,
  PanelsTopLeft,
  Rows3,
  SlidersHorizontal,
  TriangleAlert,
  MessageSquareQuote,
  ContactRound,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { MswStatus } from "./_components/msw-status"

const sections = [
  {
    href: "/gallery/buttons",
    title: "Buttons",
    description: "Button variants, icon buttons, loading width, and focus rings.",
    icon: MousePointerClick,
    status: "Ready",
  },
  {
    href: "/gallery/forms",
    title: "Forms",
    description: "Overlay-free form controls before composite fields arrive.",
    icon: FlaskConical,
    status: "Ready",
  },
  {
    href: "/gallery/dialogs",
    title: "Dialogs",
    description: "Modal overlays, focus trap, Escape, and focus return.",
    icon: PanelsTopLeft,
    status: "Started",
  },
  {
    href: "/gallery/popovers",
    title: "Popovers",
    description: "Anchored overlays for lightweight contextual controls.",
    icon: SlidersHorizontal,
    status: "Started",
  },
  {
    href: "/gallery/dropdown-menus",
    title: "Dropdown menus",
    description: "Action menus, checked items, and roving focus.",
    icon: Rows3,
    status: "Started",
  },
  {
    href: "/gallery/alert-dialogs",
    title: "Alert dialogs",
    description: "Destructive confirmations and least-destructive focus.",
    icon: TriangleAlert,
    status: "Started",
  },
  {
    href: "/gallery/tooltips",
    title: "Tooltips",
    description: "Compact descriptions for icon actions and metadata.",
    icon: MessageSquareQuote,
    status: "Started",
  },
  {
    href: "/gallery/hover-cards",
    title: "Hover cards",
    description: "Rich previews that must still work from keyboard focus.",
    icon: ContactRound,
    status: "Started",
  },
  {
    href: "/gallery/sheets",
    title: "Sheets",
    description: "Side panels, mobile scroll, and focus restoration.",
    icon: PanelRightOpen,
    status: "Started",
  },
  {
    href: "/gallery/composites",
    title: "Composite fields",
    description: "Comboboxes, pickers, command palettes, and rich inputs.",
    icon: ChevronsUpDown,
    status: "Started",
  },
]

const bugKatas = [
  {
    href: "/gallery/bugs/double-submit-slow-save",
    title: "Double submit during slow save",
    description: "A 2s save fires twice without an in-flight guard.",
    category: "Async",
  },
  {
    href: "/gallery/bugs/loading-button-width-shift",
    title: "Loading button width shift",
    description: "A longer loading label pushes adjacent actions.",
    category: "Layout",
  },
  {
    href: "/gallery/bugs/validation-error-layout-shift",
    title: "Validation error layout shift",
    description: "A newly inserted field error pushes form actions down.",
    category: "Layout",
  },
  {
    href: "/gallery/bugs/server-validation-focus",
    title: "Server validation focus",
    description: "A 422 field error appears without moving focus to the field.",
    category: "Accessibility",
  },
  {
    href: "/gallery/bugs/conditional-field-tab-order",
    title: "Conditional field tab order",
    description: "A visually inserted field appears after actions in DOM order.",
    category: "Keyboard",
  },
  {
    href: "/gallery/bugs/flaky-save-retry",
    title: "Flaky save retry",
    description: "A temporary save failure leaves no usable retry path.",
    category: "Async",
  },
  {
    href: "/gallery/bugs/dialog-focus-return",
    title: "Dialog focus return",
    description: "Closing a modal does not return focus to its trigger.",
    category: "Overlay",
  },
  {
    href: "/gallery/bugs/nested-popover-escape",
    title: "Nested popover Escape",
    description: "Escape closes both nested popover and parent dialog.",
    category: "Overlay",
  },
  {
    href: "/gallery/bugs/dialog-initial-focus",
    title: "Dialog initial focus",
    description: "Opening a modal does not focus the first editable field.",
    category: "Overlay",
  },
  {
    href: "/gallery/bugs/controlled-dialog-trigger",
    title: "Controlled dialog trigger",
    description: "A manually controlled modal loses focus return to its opener.",
    category: "Overlay",
  },
  {
    href: "/gallery/bugs/dialog-custom-trigger-ref",
    title: "Dialog custom trigger ref",
    description: "A custom trigger does not behave like a native button.",
    category: "Overlay",
  },
  {
    href: "/gallery/bugs/dropdown-menu-action-keyboard",
    title: "Dropdown menu action keyboard",
    description: "A menu action looks selectable but breaks arrow key flow.",
    category: "Overlay",
  },
  {
    href: "/gallery/bugs/dropdown-alertdialog-focus",
    title: "Dropdown alert dialog focus",
    description: "A confirmation opened from a menu loses its return target.",
    category: "Overlay",
  },
  {
    href: "/gallery/bugs/tooltip-icon-button-name",
    title: "Tooltip icon button name",
    description: "An icon-only trigger relies on tooltip text for its name.",
    category: "Overlay",
  },
  {
    href: "/gallery/bugs/sheet-mobile-scroll",
    title: "Sheet mobile scroll",
    description: "A long side panel hides its bottom action on mobile.",
    category: "Overlay",
  },
  {
    href: "/gallery/bugs/hovercard-keyboard-access",
    title: "HoverCard keyboard access",
    description: "A mouse-only preview never opens from keyboard focus.",
    category: "Overlay",
  },
  {
    href: "/gallery/bugs/dropdown-clipped-overflow",
    title: "Dropdown clipped overflow",
    description: "A row menu is cut off by an overflow-hidden parent.",
    category: "Overlay",
  },
  {
    href: "/gallery/bugs/stale-tooltip-after-action",
    title: "Stale tooltip after action",
    description: "A tooltip stays visible after its trigger changes.",
    category: "Overlay",
  },
  {
    href: "/gallery/bugs/outside-click-nested-overlay",
    title: "Outside-click nested overlay",
    description: "A parent dialog closes when a portaled popover is clicked.",
    category: "Overlay",
  },
  {
    href: "/gallery/bugs/overlay-z-index-order",
    title: "Overlay z-index order",
    description: "A background tooltip appears above a modal dialog.",
    category: "Overlay",
  },
  {
    href: "/gallery/bugs/tooltip-pointer-events-block-click",
    title: "Tooltip pointer events",
    description: "A visible tooltip intercepts clicks meant for its action.",
    category: "Overlay",
  },
  {
    href: "/gallery/bugs/popover-anchor-stale-position",
    title: "Popover stale anchor",
    description: "An open popover stays behind after its trigger moves.",
    category: "Overlay",
  },
  {
    href: "/gallery/bugs/dialog-scroll-lock-leak",
    title: "Dialog scroll lock leak",
    description: "A closed modal leaves the body scroll lock behind.",
    category: "Overlay",
  },
  {
    href: "/gallery/bugs/combobox-keyboard-flow",
    title: "Combobox keyboard flow",
    description: "A searchable field ignores ArrowDown and Enter selection.",
    category: "Composite",
  },
]

export default function GalleryPage() {
  return (
    <main className="min-h-dvh bg-background text-foreground">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-8 sm:px-8 lg:px-10">
        <header className="flex flex-col gap-4 border-b pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded-md border bg-muted px-2.5 py-1 text-sm text-muted-foreground">
              <Boxes className="size-4" aria-hidden="true" />
              <span>Gallery</span>
            </div>
            <div className="space-y-2">
              <h1 className="text-3xl font-semibold sm:text-4xl">
                React UI Bug Gym
              </h1>
              <p className="max-w-2xl text-base leading-7 text-muted-foreground">
                Isolated UI scenarios for interaction correctness, accessibility,
                and async edge cases.
              </p>
            </div>
          </div>
          <Button asChild>
            <Link href="/gallery/buttons">
              Open buttons
              <ArrowRight data-icon="inline-end" aria-hidden="true" />
            </Link>
          </Button>
        </header>

        <MswStatus />

        <section aria-labelledby="gallery-sections" className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <h2 id="gallery-sections" className="text-lg font-semibold">
              Component stories
            </h2>
            <p className="text-sm text-muted-foreground">Phase 0 shell</p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {sections.map((section) => {
              const Icon = section.icon

              return (
                <Link
                  key={section.href}
                  href={section.href}
                  className="group rounded-lg border bg-card p-4 text-card-foreground outline-none transition-colors hover:bg-muted focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex min-w-0 gap-3">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                        <Icon className="size-4" aria-hidden="true" />
                      </span>
                      <span className="min-w-0 space-y-1">
                        <span className="block font-medium">{section.title}</span>
                        <span className="block text-sm leading-6 text-muted-foreground">
                          {section.description}
                        </span>
                      </span>
                    </div>
                    <span className="shrink-0 rounded-md border px-2 py-1 text-xs text-muted-foreground">
                      {section.status}
                    </span>
                  </div>
                </Link>
              )
            })}
          </div>
        </section>

        <section aria-labelledby="gallery-bugs" className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <h2 id="gallery-bugs" className="text-lg font-semibold">
              Bug katas
            </h2>
            <p className="text-sm text-muted-foreground">Minimal repros</p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {bugKatas.map((kata) => (
              <Link
                key={kata.href}
                href={kata.href}
                className="group rounded-lg border bg-card p-4 text-card-foreground outline-none transition-colors hover:bg-muted focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex min-w-0 gap-3">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                      <Bug className="size-4" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 space-y-1">
                      <span className="block font-medium">{kata.title}</span>
                      <span className="block text-sm leading-6 text-muted-foreground">
                        {kata.description}
                      </span>
                    </span>
                  </div>
                  <span className="shrink-0 rounded-md border px-2 py-1 text-xs text-muted-foreground">
                    {kata.category}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
