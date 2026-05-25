import { delay, http, HttpResponse } from "msw"

export const handlers = [
  http.get("/api/mock-status", async () => {
    await delay(75)

    return HttpResponse.json({
      message: "MSW ready",
      source: "browser",
    })
  }),
]

