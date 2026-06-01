"use client"

import { FormEvent, useState } from "react"
import Link from "next/link"
import { ArrowLeft, LoaderCircle, Save } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

type SaveStatus = "idle" | "saving" | "failed" | "saved"

export default function FlakySaveRetryPage() {
  const [ticketId] = useState(() => `TCK-FLAKY-${Date.now()}`)
  const [status, setStatus] = useState<SaveStatus>("idle")
  const [attempts, setAttempts] = useState(0)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    setStatus("saving")
    setAttempts((count) => count + 1)

    try {
      const response = await fetch(`/api/tickets/${ticketId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "x-mock-scenario": "flaky",
        },
        body: JSON.stringify({ subject: "Refund retry" }),
      })

      if (!response.ok) {
        throw new Error("Temporary failure. Try again.")
      }

      setStatus("saved")
    } catch {
      setStatus("failed")
    }
  }

  const isSubmitting = status === "saving" || status === "failed"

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
          <h1 className="text-3xl font-semibold">Flaky save retry</h1>
          <p className="max-w-2xl text-base leading-7 text-muted-foreground">
            The first save can fail temporarily. The same form data should be
            recoverable without leaving the page.
          </p>
        </header>

        <form onSubmit={handleSubmit} className="space-y-5" aria-label="Flaky save">
          <div className="grid gap-2">
            <Label htmlFor="flaky-subject">Subject</Label>
            <Input id="flaky-subject" defaultValue="Refund retry" />
          </div>

          <div className="flex items-center gap-3">
            <Button type="submit" disabled={isSubmitting} aria-busy={status === "saving"}>
              {status === "saving" ? (
                <LoaderCircle
                  data-icon="inline-start"
                  className="animate-spin"
                  aria-hidden="true"
                />
              ) : (
                <Save data-icon="inline-start" aria-hidden="true" />
              )}
              Save
            </Button>
          </div>
        </form>

        <dl className="grid grid-cols-2 gap-3 rounded-lg border bg-card p-4 text-sm">
          <div className="space-y-1">
            <dt className="text-muted-foreground">Attempts</dt>
            <dd data-testid="attempt-count" className="text-2xl font-semibold">
              {attempts}
            </dd>
          </div>
          <div className="space-y-1">
            <dt className="text-muted-foreground">Status</dt>
            <dd data-testid="save-status" className="text-2xl font-semibold">
              {status}
            </dd>
          </div>
        </dl>

        {status === "failed" && (
          <p role="alert" className="rounded-md border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">
            Temporary failure. Try again.
          </p>
        )}

        {status === "saved" && (
          <p role="status" className="rounded-md border bg-card p-4 text-sm">
            Saved after retry.
          </p>
        )}
      </div>
    </main>
  )
}
