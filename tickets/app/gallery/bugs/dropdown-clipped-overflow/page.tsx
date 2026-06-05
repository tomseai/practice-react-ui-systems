"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowLeft, MoreHorizontal } from "lucide-react"

import { Button } from "@/components/ui/button"

const actions = [
  "Assign to me",
  "Reply with macro",
  "Snooze until tomorrow",
  "Close ticket",
]

export default function DropdownClippedOverflowPage() {
  const [open, setOpen] = React.useState(false)

  return (
    <main className="min-h-dvh bg-background text-foreground">
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-8 px-6 py-8 sm:px-8 lg:px-10">
        <header className="space-y-2 border-b pb-6">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/gallery">
              <ArrowLeft data-icon="inline-start" aria-hidden="true" />
              Gallery
            </Link>
          </Button>
          <h1 className="text-3xl font-semibold">
            Dropdown clipped by overflow
          </h1>
          <p className="max-w-2xl text-base leading-7 text-muted-foreground">
            Open row actions from a clipped ticket card.
          </p>
        </header>

        <section aria-labelledby="clipped-menu-drill" className="space-y-4">
          <h2 id="clipped-menu-drill" className="text-lg font-semibold">
            Ticket row
          </h2>
          <div className="relative">
            <div
              data-testid="clipped-panel"
              className="h-28 overflow-hidden rounded-lg border bg-card p-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0 space-y-1">
                  <h3 className="font-medium">Refund retry failed</h3>
                  <p className="truncate text-sm text-muted-foreground">
                    Parent row clips overflow to keep long ticket summaries tidy.
                  </p>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  aria-haspopup="menu"
                  aria-expanded={open}
                  onClick={() => setOpen((current) => !current)}
                >
                  <MoreHorizontal data-icon="inline-start" aria-hidden="true" />
                  Actions
                </Button>
              </div>
            </div>

            {open ? (
              <div
                role="menu"
                aria-label="Ticket actions"
                className="absolute top-16 right-4 z-20 w-56 rounded-md border bg-popover p-1 text-popover-foreground shadow-md"
              >
                {actions.map((action) => (
                  <button
                    key={action}
                    type="button"
                    role="menuitem"
                    className="flex h-8 w-full items-center rounded-sm px-2 text-left text-sm outline-none focus:bg-accent focus:text-accent-foreground"
                  >
                    {action}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        </section>
      </div>
    </main>
  )
}
