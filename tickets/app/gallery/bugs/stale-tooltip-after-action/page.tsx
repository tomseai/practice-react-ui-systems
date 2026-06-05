"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowLeft, Check, Copy } from "lucide-react"

import { Button } from "@/components/ui/button"

export default function StaleTooltipAfterActionPage() {
  const [copied, setCopied] = React.useState(false)
  const [tooltipOpen, setTooltipOpen] = React.useState(false)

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
            Stale tooltip after action
          </h1>
          <p className="max-w-2xl text-base leading-7 text-muted-foreground">
            Copy the ticket id while its tooltip is visible.
          </p>
        </header>

        <section aria-labelledby="stale-tooltip-drill" className="space-y-4">
          <h2 id="stale-tooltip-drill" className="text-lg font-semibold">
            Ticket metadata
          </h2>
          <div className="rounded-lg border bg-card p-4">
            <div className="relative inline-flex">
              {copied ? (
                <span
                  aria-live="polite"
                  className="inline-flex h-8 items-center gap-1.5 rounded-lg border bg-muted px-2.5 text-sm font-medium text-muted-foreground"
                >
                  <Check data-icon="inline-start" aria-hidden="true" />
                  Copied
                </span>
              ) : (
                <Button
                  type="button"
                  variant="outline"
                  aria-label="Copy ticket id"
                  onFocus={() => setTooltipOpen(true)}
                  onBlur={() => setTooltipOpen(false)}
                  onMouseEnter={() => setTooltipOpen(true)}
                  onMouseLeave={() => setTooltipOpen(false)}
                  onClick={() => {
                    setTooltipOpen(false)
                    setCopied(true)
                  }}
                >
                  <Copy data-icon="inline-start" aria-hidden="true" />
                  TCK-1842
                </Button>
              )}

              {tooltipOpen ? (
                <div
                  role="tooltip"
                  className="absolute top-10 left-0 z-50 rounded-md bg-foreground px-2 py-1 text-xs whitespace-nowrap text-background shadow-md"
                >
                  Copy ticket id
                </div>
              ) : null}
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
