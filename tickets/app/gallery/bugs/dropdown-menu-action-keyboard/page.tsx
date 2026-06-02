"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowLeft, MoreHorizontal } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

function BrokenMenuItem({
  children,
  onSelect,
}: {
  children: React.ReactNode
  onSelect: () => void
}) {
  return (
    <div
      role="menuitem"
      tabIndex={0}
      className="flex h-8 cursor-default items-center rounded-sm px-2 text-sm outline-none select-none focus:bg-accent focus:text-accent-foreground"
      onClick={onSelect}
    >
      {children}
    </div>
  )
}

export default function DropdownMenuActionKeyboardPage() {
  const [status, setStatus] = React.useState("No action selected")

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
            Dropdown menu action keyboard
          </h1>
          <p className="max-w-2xl text-base leading-7 text-muted-foreground">
            Select a menu action with keyboard only.
          </p>
        </header>

        <section aria-labelledby="menu-action-drill" className="space-y-4">
          <h2 id="menu-action-drill" className="text-lg font-semibold">
            Ticket row actions
          </h2>
          <div className="space-y-4 rounded-lg border bg-card p-4">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">
                  <MoreHorizontal data-icon="inline-start" aria-hidden="true" />
                  Actions
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuLabel>Ticket actions</DropdownMenuLabel>
                <BrokenMenuItem onSelect={() => setStatus("Assignment queued")}>
                  Assign to me
                </BrokenMenuItem>
                <BrokenMenuItem onSelect={() => setStatus("Reminder queued")}>
                  Snooze until tomorrow
                </BrokenMenuItem>
                <DropdownMenuSeparator />
                <BrokenMenuItem onSelect={() => setStatus("Ticket closed")}>
                  Close ticket
                </BrokenMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <p aria-live="polite" className="text-sm text-muted-foreground">
              {status}
            </p>
          </div>
        </section>
      </div>
    </main>
  )
}
