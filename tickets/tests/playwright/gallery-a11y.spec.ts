import AxeBuilder from "@axe-core/playwright"
import { expect, test } from "@playwright/test"

test("gallery routes have no serious or critical axe findings", async ({
  page,
}) => {
  for (const path of [
    "/gallery",
    "/gallery/forms",
    "/gallery/composites",
    "/gallery/dialogs",
    "/gallery/popovers",
    "/gallery/dropdown-menus",
    "/gallery/alert-dialogs",
    "/gallery/tooltips",
    "/gallery/hover-cards",
    "/gallery/sheets",
  ]) {
    await page.goto(path)

    if (path === "/gallery") {
      await expect(page.getByRole("status")).toContainText("MSW ready")
    }

    const results = await new AxeBuilder({ page }).analyze()
    const seriousOrCritical = results.violations.filter((violation) =>
      ["serious", "critical"].includes(violation.impact ?? "")
    )

    expect(seriousOrCritical).toEqual([])
  }
})
