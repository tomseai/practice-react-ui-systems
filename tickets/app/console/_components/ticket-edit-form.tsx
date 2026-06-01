"use client"

import { useId, useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Check, LoaderCircle, Save } from "lucide-react"
import { z } from "zod"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import type { SaveScenario } from "@/lib/mocks/ticket-save"

const ticketSchema = z.object({
  subject: z
    .string()
    .min(1, "Subject is required.")
    .max(120, "Keep the subject under 120 characters."),
  summary: z.string().max(500, "Keep the summary under 500 characters."),
})

type TicketFormValues = z.infer<typeof ticketSchema>

type SubmitStatus = "idle" | "submitting" | "success" | "error"

type ServerErrors = { errors?: Partial<Record<keyof TicketFormValues, string>> }

export function TicketEditForm({
  ticketId,
  defaultValues,
  scenario = "ok",
}: {
  ticketId: string
  defaultValues: TicketFormValues
  scenario?: SaveScenario
}) {
  const [status, setStatus] = useState<SubmitStatus>("idle")
  const [serverMessage, setServerMessage] = useState<string | null>(null)
  const subjectErrorId = useId()
  const summaryErrorId = useId()

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<TicketFormValues>({
    resolver: zodResolver(ticketSchema),
    defaultValues,
  })

  async function onSubmit(values: TicketFormValues) {
    setStatus("submitting")
    setServerMessage(null)

    try {
      const response = await fetch(`/api/tickets/${ticketId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "x-mock-scenario": scenario,
        },
        body: JSON.stringify(values),
      })

      if (response.status === 422) {
        const data = (await response.json()) as ServerErrors
        const serverErrors = Object.entries(data.errors ?? {}) as Array<
          [keyof TicketFormValues, string]
        >

        for (const [index, [field, message]] of serverErrors.entries()) {
          setError(
            field,
            { message },
            index === 0 ? { shouldFocus: true } : undefined
          )
        }
        setStatus("error")
        setServerMessage("Some fields were rejected by the server.")
        return
      }

      if (!response.ok) {
        throw new Error(`Save failed with status ${response.status}.`)
      }

      setStatus("success")
    } catch (error) {
      setStatus("error")
      setServerMessage(
        error instanceof Error ? error.message : "Something went wrong."
      )
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4"
      aria-label="Edit ticket"
      noValidate
    >
      <div className="grid gap-2">
        <Label htmlFor="ticket-subject">Subject</Label>
        <Input
          id="ticket-subject"
          aria-invalid={errors.subject ? true : undefined}
          aria-describedby={errors.subject ? subjectErrorId : undefined}
          {...register("subject")}
        />
        <p
          id={subjectErrorId}
          role="alert"
          className="min-h-4 text-xs text-destructive"
        >
          {errors.subject?.message}
        </p>
      </div>

      <div className="grid gap-2">
        <Label htmlFor="ticket-summary">Summary</Label>
        <Textarea
          id="ticket-summary"
          rows={3}
          aria-invalid={errors.summary ? true : undefined}
          aria-describedby={errors.summary ? summaryErrorId : undefined}
          {...register("summary")}
        />
        <p
          id={summaryErrorId}
          role="alert"
          className="min-h-4 text-xs text-destructive"
        >
          {errors.summary?.message}
        </p>
      </div>

      <div className="flex items-center gap-3">
        <Button type="submit" disabled={isSubmitting} aria-busy={isSubmitting}>
          {isSubmitting ? (
            <LoaderCircle
              data-icon="inline-start"
              className="animate-spin"
              aria-hidden="true"
            />
          ) : (
            <Save data-icon="inline-start" aria-hidden="true" />
          )}
          {isSubmitting ? "Saving" : "Save changes"}
        </Button>

        <p role="status" aria-live="polite" className="text-sm">
          {status === "success" && (
            <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
              <Check className="size-4" aria-hidden="true" />
              Saved
            </span>
          )}
          {status === "error" && (
            <span className="text-destructive">{serverMessage}</span>
          )}
        </p>
      </div>
    </form>
  )
}
