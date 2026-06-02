"use client"

import Link from "next/link"
import { ArrowLeft, Bell, MoreHorizontal } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export default function DropdownMenusPage() {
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
          <h1 className="text-3xl font-semibold">Dropdown menus</h1>
          <p className="max-w-2xl text-base leading-7 text-muted-foreground">
            Action menus with roving focus, checked items, and keyboard
            selection.
          </p>
        </header>

        <section aria-labelledby="ticket-actions-menu" className="space-y-4">
          <h2 id="ticket-actions-menu" className="text-lg font-semibold">
            Ticket actions
          </h2>
          <div className="rounded-lg border bg-card p-4">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">
                  <MoreHorizontal data-icon="inline-start" aria-hidden="true" />
                  Actions
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuLabel>Ticket actions</DropdownMenuLabel>
                <DropdownMenuItem>Assign to me</DropdownMenuItem>
                <DropdownMenuItem>Snooze until tomorrow</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuCheckboxItem checked>
                  Notify on reply
                </DropdownMenuCheckboxItem>
                <DropdownMenuSeparator />
                <DropdownMenuRadioGroup value="medium">
                  <DropdownMenuLabel>Priority</DropdownMenuLabel>
                  <DropdownMenuRadioItem value="low">Low</DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="medium">
                    Medium
                  </DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="urgent">
                    Urgent
                  </DropdownMenuRadioItem>
                </DropdownMenuRadioGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem variant="destructive">
                  Close ticket
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </section>

        <section aria-labelledby="icon-menu" className="space-y-4">
          <h2 id="icon-menu" className="text-lg font-semibold">
            Icon trigger
          </h2>
          <div className="rounded-lg border bg-card p-4">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Notifications">
                  <Bell aria-hidden="true" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuItem>Mark all as read</DropdownMenuItem>
                <DropdownMenuItem>Notification settings</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </section>
      </div>
    </main>
  )
}
