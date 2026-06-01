"use client"

import { FormEvent, useState } from "react"
import Link from "next/link"
import { ArrowLeft, LoaderCircle, Save } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

// Bug kata: double submit during a slow save.
//
// With the guard OFF, the submit button stays interactive while the 2s save is
// in flight, so an impatient double-click fires two PATCH requests. With the
// guard ON, the button is disabled and the handler is re-entrancy-safe while a
// save is pending, so only one request is ever fired.
export default function DoubleSubmitSlowSavePage() {
  const [guarded, setGuarded] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [fired, setFired] = useState(0)
  const [completed, setCompleted] = useState(0)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    // The fix: ignore a submit while one is already in flight.
    if (guarded && isSubmitting) {
      return
    }

    setIsSubmitting(true)
    setFired((count) => count + 1)

    try {
      await fetch("/api/tickets/TCK-REPRO", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "x-mock-scenario": "slow",
        },
        body: JSON.stringify({ subject: "Refund retry" }),
      })
      setCompleted((count) => count + 1)
    } finally {
      setIsSubmitting(false)
    }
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
          <h1 className="text-3xl font-semibold">Double submit during slow save</h1>
          <p className="max-w-2xl text-base leading-7 text-muted-foreground">
            The save takes two seconds. Click Save twice quickly with the guard
            off to fire two requests; turn the guard on to fire only one.
          </p>
        </header>

        <form onSubmit={handleSubmit} className="space-y-5" aria-label="Slow save">
          <div className="grid gap-2">
            <Label htmlFor="repro-subject">Subject</Label>
            <Input id="repro-subject" defaultValue="Refund retry" readOnly />
          </div>

          <Label className="w-fit">
            <input
              type="checkbox"
              className="size-4 accent-primary"
              checked={guarded}
              onChange={(event) => setGuarded(event.target.checked)}
            />
            Guard against double submit
          </Label>

          <div className="flex items-center gap-3">
            <Button
              type="submit"
              disabled={guarded && isSubmitting}
              aria-busy={isSubmitting}
            >
              {isSubmitting ? (
                <LoaderCircle
                  data-icon="inline-start"
                  className="animate-spin"
                  aria-hidden="true"
                />
              ) : (
                <Save data-icon="inline-start" aria-hidden="true" />
              )}
              {isSubmitting ? "Saving" : "Save"}
            </Button>
          </div>
        </form>

        <dl
          aria-live="polite"
          className="grid grid-cols-2 gap-3 rounded-lg border bg-card p-4 text-sm"
        >
          <div className="space-y-1">
            <dt className="text-muted-foreground">Requests fired</dt>
            <dd data-testid="fired-count" className="text-2xl font-semibold">
              {fired}
            </dd>
          </div>
          <div className="space-y-1">
            <dt className="text-muted-foreground">Saves completed</dt>
            <dd data-testid="completed-count" className="text-2xl font-semibold">
              {completed}
            </dd>
          </div>
        </dl>
      </div>
    </main>
  )
}
