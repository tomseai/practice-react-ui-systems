"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowLeft, Info, Save } from "lucide-react"

import { Button } from "@/components/ui/button"

export default function OverlayZIndexOrderPage() {
  const [dialogOpen, setDialogOpen] = React.useState(false)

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
          <h1 className="text-3xl font-semibold">Overlay z-index order</h1>
          <p className="max-w-2xl text-base leading-7 text-muted-foreground">
            Open a modal while a background hint is still visible.
          </p>
        </header>

        <section aria-labelledby="z-index-order-drill" className="space-y-4">
          <h2 id="z-index-order-drill" className="text-lg font-semibold">
            Ticket review
          </h2>
          <div className="space-y-4 rounded-lg border bg-card p-4">
            <p className="text-sm leading-6 text-muted-foreground">
              The background hint should sit below the modal layer once the
              dialog opens.
            </p>
            <Button type="button" onClick={() => setDialogOpen(true)}>
              Open review dialog
            </Button>
          </div>
        </section>
      </div>

      <div
        role="tooltip"
        data-testid="background-tooltip"
        className="fixed top-1/2 left-1/2 z-[70] inline-flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-md border bg-popover px-3 py-2 text-sm font-medium text-popover-foreground shadow-lg"
      >
        <Info data-icon="inline-start" aria-hidden="true" />
        Background hint
      </div>

      {dialogOpen ? (
        <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="review-dialog-title"
            data-testid="dialog-panel"
            className="fixed top-1/2 left-1/2 grid w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 gap-4 rounded-lg border bg-background p-6 shadow-lg"
          >
            <div className="space-y-2">
              <h3 id="review-dialog-title" className="text-lg font-semibold">
                Review ticket
              </h3>
              <p className="text-sm leading-6 text-muted-foreground">
                Confirm the ticket summary before saving changes.
              </p>
            </div>

            <Button type="button" onClick={() => setDialogOpen(false)}>
              <Save data-icon="inline-start" aria-hidden="true" />
              Save changes
            </Button>
          </div>
        </div>
      ) : null}
    </main>
  )
}
