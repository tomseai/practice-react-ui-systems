"use client"

import { useEffect, useState } from "react"
import { RadioTower } from "lucide-react"

import { startMockWorker } from "@/lib/mocks/start-browser"

type MockStatus =
  | { state: "loading"; message: string }
  | { state: "ready"; message: string }
  | { state: "error"; message: string }

export function MswStatus() {
  const [status, setStatus] = useState<MockStatus>({
    state: "loading",
    message: "Checking MSW",
  })

  useEffect(() => {
    const controller = new AbortController()

    startMockWorker()
      .then(() => fetch("/api/mock-status", { signal: controller.signal }))
      .then(async (response) => {
        if (!response.ok) {
          throw new Error(`Request failed with ${response.status}`)
        }

        return response.json() as Promise<{ message: string }>
      })
      .then((data) => {
        setStatus({ state: "ready", message: data.message })
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) {
          return
        }

        setStatus({
          state: "error",
          message: error instanceof Error ? error.message : "MSW request failed",
        })
      })

    return () => controller.abort()
  }, [])

  return (
    <div
      role="status"
      aria-live="polite"
      className="inline-flex items-center gap-2 rounded-md border bg-card px-3 py-2 text-sm text-card-foreground"
    >
      <RadioTower className="size-4 text-primary" aria-hidden="true" />
      <span>{status.message}</span>
    </div>
  )
}
