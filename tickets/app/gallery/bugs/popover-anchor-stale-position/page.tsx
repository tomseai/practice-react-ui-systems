"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowLeft, Filter, Rows3 } from "lucide-react"

import { Button } from "@/components/ui/button"

export default function PopoverAnchorStalePositionPage() {
  const [expanded, setExpanded] = React.useState(false)
  const [popoverOpen, setPopoverOpen] = React.useState(false)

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
            Popover anchor stale position
          </h1>
          <p className="max-w-2xl text-base leading-7 text-muted-foreground">
            Open filters, then expand details above the filter trigger.
          </p>
        </header>

        <section aria-labelledby="popover-anchor-drill" className="space-y-4">
          <h2 id="popover-anchor-drill" className="text-lg font-semibold">
            Ticket list
          </h2>
          <div className="relative flex min-h-96 flex-col items-start gap-4 rounded-lg border bg-card p-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setExpanded((current) => !current)}
            >
              <Rows3 data-icon="inline-start" aria-hidden="true" />
              {expanded ? "Collapse details" : "Expand details"}
            </Button>

            <Button
              type="button"
              data-testid="filter-trigger"
              aria-haspopup="dialog"
              aria-expanded={popoverOpen}
              onClick={() => setPopoverOpen((current) => !current)}
            >
              <Filter data-icon="inline-start" aria-hidden="true" />
              Filter tickets
            </Button>

            {popoverOpen ? (
              <div
                role="dialog"
                aria-label="Ticket filters"
                data-testid="filter-popover"
                className="absolute top-[6.5rem] left-4 z-50 grid w-64 gap-2 rounded-md border bg-popover p-3 text-sm text-popover-foreground shadow-md"
              >
                <span className="font-medium">Priority</span>
                <label className="flex items-center gap-2">
                  <input type="checkbox" />
                  High priority only
                </label>
              </div>
            ) : null}

            {expanded ? (
              <div className="rounded-md border bg-muted p-4 text-sm leading-6 text-muted-foreground">
                Extra ticket metadata appears after the filter trigger so it
                does not move the active popover anchor.
              </div>
            ) : null}
          </div>
        </section>
      </div>
    </main>
  )
}
