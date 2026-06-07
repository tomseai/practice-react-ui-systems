"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowLeft, Download, Info } from "lucide-react"

import { Button } from "@/components/ui/button"

export default function TooltipPointerEventsBlockClickPage() {
  const [status, setStatus] = React.useState("No report downloaded")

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
            Tooltip pointer events block click
          </h1>
          <p className="max-w-2xl text-base leading-7 text-muted-foreground">
            Download a ticket report while its helper tooltip is visible.
          </p>
        </header>

        <section aria-labelledby="tooltip-pointer-drill" className="space-y-4">
          <h2 id="tooltip-pointer-drill" className="text-lg font-semibold">
            Ticket export
          </h2>
          <div className="space-y-4 rounded-lg border bg-card p-4">
            <div className="relative inline-flex">
              <Button
                type="button"
                data-testid="download-action"
                onClick={() => setStatus("Report downloaded")}
              >
                <Download data-icon="inline-start" aria-hidden="true" />
                Download report
              </Button>

              <div
                role="tooltip"
                data-testid="blocking-tooltip"
                style={{ inset: 0, pointerEvents: "none", zIndex: 20 }}
                className="absolute inline-flex items-center justify-center gap-1.5 rounded-lg bg-foreground px-3 text-sm font-medium text-background shadow-md"
              >
                <Info className="size-4" aria-hidden="true" />
                Report export
              </div>
            </div>

            <p aria-live="polite" className="text-sm text-muted-foreground">
              {status}
            </p>
          </div>
        </section>
      </div>
    </main>
  )
}
