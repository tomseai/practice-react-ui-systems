import { defineConfig, devices } from "@playwright/test"

const externalServer = process.env.PLAYWRIGHT_EXTERNAL_SERVER === "1"

export default defineConfig({
  testDir: "./tests/playwright",
  timeout: 30_000,
  expect: {
    timeout: 5_000,
  },
  fullyParallel: true,
  reporter: [["list"]],
  use: {
    baseURL: "http://localhost:3101",
    trace: "on-first-retry",
  },
  webServer: externalServer
    ? undefined
    : {
        // The pnpm e2e script uses scripts/run-e2e.mjs for reliable
        // Windows cleanup; this fallback keeps direct Playwright runs usable.
        command: ".\\node_modules\\.bin\\next.CMD dev --port 3101",
        url: "http://localhost:3101/gallery",
        reuseExistingServer: false,
        stdout: "ignore",
        stderr: "ignore",
        timeout: 120_000,
      },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
})
