"use client"

import * as React from "react"
import { createPortal } from "react-dom"
import Link from "next/link"
import { ArrowLeft, SlidersHorizontal } from "lucide-react"

import { Button } from "@/components/ui/button"

export default function OutsideClickNestedOverlayPage() {
  const [dialogOpen, setDialogOpen] = React.useState(false)
  const [popoverOpen, setPopoverOpen] = React.useState(false)
  const [status, setStatus] = React.useState("No filter selected")
  const dialogRef = React.useRef<HTMLDivElement>(null)
  const popoverRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    if (!dialogOpen) {
      return
    }

    function handlePointerDown(event: PointerEvent) {
      const target = event.target

      if (!(target instanceof Node)) {
        return
      }

      const isInsideDialog = dialogRef.current?.contains(target) ?? false
      const isInsidePopover = popoverRef.current?.contains(target) ?? false

      if (!isInsideDialog && !isInsidePopover) {
        setPopoverOpen(false)
        setDialogOpen(false)
      }
    }

    document.addEventListener("pointerdown", handlePointerDown)

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown)
    }
  }, [dialogOpen])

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
            Outside click nested overlay
          </h1>
          <p className="max-w-2xl text-base leading-7 text-muted-foreground">
            Select a filter from a popover that opens inside a dialog.
          </p>
        </header>

        <section aria-labelledby="nested-outside-click-drill" className="space-y-4">
          <h2 id="nested-outside-click-drill" className="text-lg font-semibold">
            Triage filters
          </h2>
          <div className="space-y-4 rounded-lg border bg-card p-4">
            <Button type="button" onClick={() => setDialogOpen(true)}>
              <SlidersHorizontal data-icon="inline-start" aria-hidden="true" />
              Open filter dialog
            </Button>

            <p aria-live="polite" className="text-sm text-muted-foreground">
              {status}
            </p>
          </div>
        </section>
      </div>

      {dialogOpen ? (
        <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm">
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="filter-dialog-title"
            className="fixed top-1/2 left-1/2 grid w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 gap-4 rounded-lg border bg-background p-6 shadow-lg"
          >
            <div className="space-y-2">
              <h3 id="filter-dialog-title" className="text-lg font-semibold">
                Filter tickets
              </h3>
              <p className="text-sm leading-6 text-muted-foreground">
                Add a priority filter without closing the dialog.
              </p>
            </div>

            <Button
              type="button"
              variant="outline"
              aria-haspopup="dialog"
              aria-expanded={popoverOpen}
              onClick={() => setPopoverOpen((current) => !current)}
            >
              Priority filters
            </Button>

            <Button
              type="button"
              variant="outline"
              onClick={() => setDialogOpen(false)}
            >
              Done
            </Button>
          </div>
        </div>
      ) : null}

      {typeof document !== "undefined" && popoverOpen
        ? createPortal(
            <div
              ref={popoverRef}
              role="dialog"
              aria-label="Priority filters"
              className="fixed top-[calc(50%+1.5rem)] left-[calc(50%-14rem)] z-[60] grid w-56 gap-2 rounded-md border bg-popover p-3 text-popover-foreground shadow-md"
            >
              <Button
                type="button"
                variant="ghost"
                onClick={() => setStatus("High priority selected")}
              >
                High priority
              </Button>
              <Button
                type="button"
                variant="ghost"
                onClick={() => setStatus("Low priority selected")}
              >
                Low priority
              </Button>
            </div>,
            document.body
          )
        : null}
    </main>
  )
}
