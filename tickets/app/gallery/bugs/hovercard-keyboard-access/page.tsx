"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, BadgeCheck, UserRound } from "lucide-react"

import { Button } from "@/components/ui/button"

export default function HoverCardKeyboardAccessPage() {
  const [open, setOpen] = useState(false)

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
            HoverCard keyboard access
          </h1>
          <p className="max-w-2xl text-base leading-7 text-muted-foreground">
            Open the customer preview without using a pointer.
          </p>
        </header>

        <section aria-labelledby="hovercard-keyboard-drill" className="space-y-4">
          <h2 id="hovercard-keyboard-drill" className="text-lg font-semibold">
            Customer preview
          </h2>
          <div className="relative rounded-lg border bg-card p-4">
            <Button
              type="button"
              variant="outline"
              onFocus={() => setOpen(true)}
              onBlur={() => setOpen(false)}
              onMouseEnter={() => setOpen(true)}
              onMouseLeave={() => setOpen(false)}
            >
              <UserRound data-icon="inline-start" aria-hidden="true" />
              Customer details
            </Button>

            {open ? (
              <div className="absolute top-16 left-4 z-50 w-80 rounded-md border bg-popover p-4 text-popover-foreground shadow-md">
                <div className="flex gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                    <BadgeCheck className="size-5" aria-hidden="true" />
                  </span>
                  <div className="space-y-1">
                    <h3 className="text-sm font-medium">VIP customer</h3>
                    <p className="text-sm leading-6 text-muted-foreground">
                      Same-day callback preference and two open refund tickets.
                    </p>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </section>
      </div>
    </main>
  )
}
