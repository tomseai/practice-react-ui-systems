import { delay, http, HttpResponse } from "msw"

// Save scenarios for Phase B form bug-katas. The client selects one with the
// `x-mock-scenario` request header (or a `?scenario=` query param), so a single
// endpoint can drive slow-save, flaky-save, and server-validation katas
// deterministically from tests.
export type SaveScenario = "ok" | "slow" | "flaky" | "invalid"

const SCENARIOS: readonly SaveScenario[] = ["ok", "slow", "flaky", "invalid"]

// Per-ticket attempt counter so the flaky scenario can fail once, then succeed
// on retry. Module-level state is fine: the worker lives for the page session.
const flakyAttempts = new Map<string, number>()

function readScenario(request: Request): SaveScenario {
  const fromHeader = request.headers.get("x-mock-scenario")
  const fromQuery = new URL(request.url).searchParams.get("scenario")
  const value = fromHeader ?? fromQuery ?? "ok"

  return SCENARIOS.includes(value as SaveScenario)
    ? (value as SaveScenario)
    : "ok"
}

export const ticketSaveHandlers = [
  http.patch("/api/tickets/:id", async ({ request, params }) => {
    const id = String(params.id)
    const scenario = readScenario(request)
    const body = (await request.json().catch(() => ({}))) as Record<
      string,
      unknown
    >

    await delay(scenario === "slow" ? 2000 : 250)

    if (scenario === "invalid") {
      return HttpResponse.json(
        { errors: { subject: "The server rejected this subject." } },
        { status: 422 }
      )
    }

    if (scenario === "flaky") {
      const attempts = (flakyAttempts.get(id) ?? 0) + 1
      flakyAttempts.set(id, attempts)

      if (attempts === 1) {
        return HttpResponse.json(
          { message: "Temporary failure. Try again." },
          { status: 500 }
        )
      }
    }

    return HttpResponse.json({ id, ...body, savedAt: "just now" })
  }),
]
