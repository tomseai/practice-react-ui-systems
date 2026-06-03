"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowLeft, MoreHorizontal } from "lucide-react"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export default function DropdownAlertDialogFocusPage() {
  const [confirmOpen, setConfirmOpen] = React.useState(false)
  const actionsTriggerRef = React.useRef<HTMLButtonElement>(null)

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
            Dropdown alert dialog focus
          </h1>
          <p className="max-w-2xl text-base leading-7 text-muted-foreground">
            Open a confirmation dialog from a dropdown action and cancel it.
          </p>
        </header>

        <section aria-labelledby="handoff-drill" className="space-y-4">
          <h2 id="handoff-drill" className="text-lg font-semibold">
            Ticket row actions
          </h2>
          <div className="rounded-lg border bg-card p-4">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button ref={actionsTriggerRef} variant="outline">
                  <MoreHorizontal data-icon="inline-start" aria-hidden="true" />
                  Actions
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuLabel>Ticket actions</DropdownMenuLabel>
                <DropdownMenuItem>Assign to me</DropdownMenuItem>
                <DropdownMenuItem>Snooze until tomorrow</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  variant="destructive"
                  onSelect={() => setConfirmOpen(true)}
                >
                  Close ticket
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
              <AlertDialogContent
                onCloseAutoFocus={(event) => {
                  event.preventDefault()
                  actionsTriggerRef.current?.focus()
                }}
              >
                <AlertDialogHeader>
                  <AlertDialogTitle>Close this ticket?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This removes the ticket from the active queue and notifies
                    the assignee.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction>Close ticket</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </section>
      </div>
    </main>
  )
}
