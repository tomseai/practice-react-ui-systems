import AxeBuilder from "@axe-core/playwright"
import { expect, test } from "@playwright/test"

test("gallery shell has no serious or critical axe findings", async ({
  page,
}) => {
  await page.goto("/gallery")
  await expect(page.getByRole("status")).toContainText("MSW ready")

  const results = await new AxeBuilder({ page }).analyze()
  const seriousOrCritical = results.violations.filter((violation) =>
    ["serious", "critical"].includes(violation.impact ?? "")
  )

  expect(seriousOrCritical).toEqual([])
})
