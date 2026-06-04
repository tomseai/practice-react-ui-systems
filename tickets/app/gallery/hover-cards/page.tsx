"use client"

import Link from "next/link"
import { ArrowLeft, BadgeCheck, UserRound } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card"

export default function HoverCardsPage() {
  return (
    <main className="min-h-dvh bg-background text-foreground">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-6 py-8 sm:px-8 lg:px-10">
        <header className="space-y-2 border-b pb-6">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/gallery">
              <ArrowLeft data-icon="inline-start" aria-hidden="true" />
              Gallery
            </Link>
          </Button>
          <h1 className="text-3xl font-semibold">Hover cards</h1>
          <p className="max-w-2xl text-base leading-7 text-muted-foreground">
            Rich previews for customer and ticket metadata without opening a
            modal workflow.
          </p>
        </header>

        <section aria-labelledby="customer-preview" className="space-y-4">
          <h2 id="customer-preview" className="text-lg font-semibold">
            Customer preview
          </h2>
          <div className="rounded-lg border bg-card p-4">
            <HoverCard openDelay={0} closeDelay={0}>
              <HoverCardTrigger asChild>
                <Button variant="outline">
                  <UserRound data-icon="inline-start" aria-hidden="true" />
                  Ada Lovelace
                </Button>
              </HoverCardTrigger>
              <HoverCardContent align="start">
                <div className="flex gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                    <BadgeCheck className="size-5" aria-hidden="true" />
                  </span>
                  <div className="space-y-1">
                    <h3 className="text-sm font-medium">VIP customer</h3>
                    <p className="text-sm leading-6 text-muted-foreground">
                      Subscription owner with two open refund tickets and a
                      same-day callback preference.
                    </p>
                  </div>
                </div>
              </HoverCardContent>
            </HoverCard>
          </div>
        </section>
      </div>
    </main>
  )
}
