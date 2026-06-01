import Link from "next/link"
import { ArrowLeft } from "lucide-react"

import { Button } from "@/components/ui/button"
import { TicketEditForm } from "@/app/console/_components/ticket-edit-form"

// Drill kata: server validation should focus the first rejected field.
//
// This page is intentionally broken through the shared TicketEditForm behavior:
// the server returns a 422 field error, the message appears, but focus is not
// moved to the rejected input.
export default function ServerValidationFocusPage() {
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
          <h1 className="text-3xl font-semibold">Server validation focus</h1>
          <p className="max-w-2xl text-base leading-7 text-muted-foreground">
            The server rejects the subject after submit. The error is visible,
            but the first rejected field should also receive focus.
          </p>
        </header>

        <TicketEditForm
          ticketId="TCK-SERVER-VALIDATION"
          scenario="invalid"
          defaultValues={{
            subject: "Server rejected value",
            summary: "This form uses the real edit component and MSW 422.",
          }}
        />
      </div>
    </main>
  )
}
