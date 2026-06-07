"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowLeft, LockKeyhole, X } from "lucide-react"

import { Button } from "@/components/ui/button"

export default function DialogScrollLockLeakPage() {
  const [dialogOpen, setDialogOpen] = React.useState(false)

  React.useEffect(() => {
    if (!dialogOpen) {
      return
    }

    const previousOverflow = document.body.style.overflow

    document.body.style.overflow = "hidden"

    return () => {
      document.body.style.overflow = previousOverflow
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
          <h1 className="text-3xl font-semibold">Dialog scroll lock leak</h1>
          <p className="max-w-2xl text-base leading-7 text-muted-foreground">
            Open and close a modal from a long page.
          </p>
        </header>

        <section aria-labelledby="scroll-lock-drill" className="space-y-4">
          <h2 id="scroll-lock-drill" className="text-lg font-semibold">
            Long ticket page
          </h2>
          <div className="space-y-4 rounded-lg border bg-card p-4">
            <p className="text-sm leading-6 text-muted-foreground">
              The page should be scrollable again after the modal closes.
            </p>
            <Button type="button" onClick={() => setDialogOpen(true)}>
              <LockKeyhole data-icon="inline-start" aria-hidden="true" />
              Open review dialog
            </Button>
          </div>

          <div className="grid min-h-[125dvh] content-end rounded-lg border bg-muted p-4">
            <p
              data-testid="scroll-bottom-sentinel"
              className="text-sm text-muted-foreground"
            >
              End of the long ticket page
            </p>
          </div>
        </section>
      </div>

      {dialogOpen ? (
        <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="scroll-lock-title"
            className="fixed top-1/2 left-1/2 grid w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 gap-4 rounded-lg border bg-background p-6 shadow-lg"
          >
            <div className="space-y-2">
              <h3 id="scroll-lock-title" className="text-lg font-semibold">
                Review ticket
              </h3>
              <p className="text-sm leading-6 text-muted-foreground">
                Closing this dialog should release the page scroll lock.
              </p>
            </div>

            <Button
              type="button"
              variant="outline"
              onClick={() => setDialogOpen(false)}
            >
              <X data-icon="inline-start" aria-hidden="true" />
              Close dialog
            </Button>
          </div>
        </div>
      ) : null}
    </main>
  )
}
