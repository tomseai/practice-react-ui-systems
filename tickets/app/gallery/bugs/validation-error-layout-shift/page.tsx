"use client"

import { FormEvent, useState } from "react"
import Link from "next/link"
import { ArrowLeft, Send } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

// Drill kata: validation error layout shift.
//
// This page is intentionally broken. The validation error is inserted only
// after submit, so the field grows and pushes the action row down.
export default function ValidationErrorLayoutShiftPage() {
  const [showError, setShowError] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setShowError(true)
  }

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
            Validation error layout shift
          </h1>
          <p className="max-w-2xl text-base leading-7 text-muted-foreground">
            Submit the empty form. The error appears below the field and moves
            the actions, which is the bug to diagnose.
          </p>
        </header>

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
          aria-label="Validation shift form"
          noValidate
        >
          <div className="grid gap-2">
            <Label htmlFor="shift-subject">Subject</Label>
            <Input
              id="shift-subject"
              aria-invalid={showError ? true : undefined}
              aria-describedby={showError ? "shift-subject-error" : undefined}
              placeholder="Leave this empty"
            />
            {showError && (
              <p
                id="shift-subject-error"
                role="alert"
                className="text-xs text-destructive"
              >
                Subject is required before this ticket can be saved.
              </p>
            )}
          </div>

          <div data-testid="action-row" className="flex items-center gap-3">
            <Button type="submit">
              <Send data-icon="inline-start" aria-hidden="true" />
              Save ticket
            </Button>
            <Button type="button" variant="outline">
              Cancel
            </Button>
          </div>
        </form>

        <p className="rounded-md border bg-card p-4 text-sm leading-6 text-muted-foreground">
          Expected behavior: validation feedback should be announced without
          surprising layout movement around primary actions.
        </p>
      </div>
    </main>
  )
}
