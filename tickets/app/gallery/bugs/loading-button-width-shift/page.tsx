"use client"

import { FormEvent, useState } from "react"
import Link from "next/link"
import { ArrowLeft, LoaderCircle, Save } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

// Drill kata: loading button width shift.
//
// This page is intentionally broken. When the save starts, the primary button
// swaps "Save" for a longer loading label, so its width grows and pushes the
// adjacent Cancel button. The failing Playwright test captures that movement.
export default function LoadingButtonWidthShiftPage() {
  const [isSaving, setIsSaving] = useState(false)
  const [completed, setCompleted] = useState(0)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsSaving(true)

    try {
      await fetch("/api/tickets/TCK-WIDTH", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "x-mock-scenario": "slow",
        },
        body: JSON.stringify({ subject: "Button width shift" }),
      })
      setCompleted((count) => count + 1)
    } finally {
      setIsSaving(false)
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
          <h1 className="text-3xl font-semibold">Loading button width shift</h1>
          <p className="max-w-2xl text-base leading-7 text-muted-foreground">
            The save takes two seconds. The broken loading label grows wider
            than the idle label and shifts the adjacent action.
          </p>
        </header>

        <form onSubmit={handleSubmit} className="space-y-5" aria-label="Width shift save">
          <div className="grid gap-2">
            <Label htmlFor="width-shift-subject">Subject</Label>
            <Input
              id="width-shift-subject"
              defaultValue="Button width shift"
              readOnly
            />
          </div>

          <div className="flex items-center gap-3">
            <Button
              type="submit"
              data-testid="save-action"
              disabled={isSaving}
              aria-busy={isSaving}
            >
              {isSaving ? (
                <LoaderCircle
                  data-icon="inline-start"
                  className="animate-spin"
                  aria-hidden="true"
                />
              ) : (
                <Save data-icon="inline-start" aria-hidden="true" />
              )}
              {isSaving ? "Saving customer reply..." : "Save"}
            </Button>

            <Button type="button" variant="outline" data-testid="cancel-action">
              Cancel
            </Button>
          </div>
        </form>

        <dl
          aria-live="polite"
          className="grid grid-cols-2 gap-3 rounded-lg border bg-card p-4 text-sm"
        >
          <div className="space-y-1">
            <dt className="text-muted-foreground">Completed saves</dt>
            <dd data-testid="completed-count" className="text-2xl font-semibold">
              {completed}
            </dd>
          </div>
          <div className="space-y-1">
            <dt className="text-muted-foreground">Expected behavior</dt>
            <dd className="text-sm leading-6">
              Adjacent actions should not move when loading starts.
            </dd>
          </div>
        </dl>
      </div>
    </main>
  )
}
