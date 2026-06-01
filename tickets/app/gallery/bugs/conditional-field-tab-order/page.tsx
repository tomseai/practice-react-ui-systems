"use client"

import { FormEvent, useState } from "react"
import Link from "next/link"
import { ArrowLeft, Send } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export default function ConditionalFieldTabOrderPage() {
  const [escalated, setEscalated] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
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
            Conditional field tab order
          </h1>
          <p className="max-w-2xl text-base leading-7 text-muted-foreground">
            Turn on escalation, then continue through the form with the
            keyboard.
          </p>
        </header>

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
          aria-label="Conditional field form"
        >
          <div className="grid gap-2">
            <Label htmlFor="tab-subject">Subject</Label>
            <Input id="tab-subject" defaultValue="Escalation ordering" />
          </div>

          <Label className="w-fit font-normal">
            <input
              type="checkbox"
              className="size-4 accent-primary"
              checked={escalated}
              onChange={(event) => setEscalated(event.target.checked)}
            />
            Escalate ticket
          </Label>

          <div className="flex flex-col gap-5">
            <div
              data-testid="action-row"
              className="order-2 flex items-center gap-3"
            >
              <Button type="submit">
                <Send data-icon="inline-start" aria-hidden="true" />
                Save ticket
              </Button>
              <Button type="button" variant="outline">
                Cancel
              </Button>
            </div>

            {escalated && (
              <div className="order-1 grid gap-2 rounded-md border bg-card p-4">
                <Label htmlFor="escalation-reason">Escalation reason</Label>
                <Textarea
                  id="escalation-reason"
                  placeholder="Why does this need escalation?"
                  rows={3}
                />
              </div>
            )}
          </div>
        </form>

        {submitted && (
          <p role="status" className="rounded-md border bg-card p-4 text-sm">
            Submitted
          </p>
        )}
      </div>
    </main>
  )
}
