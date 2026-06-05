import { expect, test } from "@playwright/test"

test("tooltip closes when its trigger changes after an action", async ({
  page,
}) => {
  await page.goto("/gallery/bugs/stale-tooltip-after-action")

  const copy = page.getByRole("button", { name: "Copy ticket id" })
  const tooltip = page.locator('[role="tooltip"]').filter({
    hasText: "Copy ticket id",
  })

  await copy.hover()
  await expect(tooltip).toBeVisible()

  await copy.click()
  await expect(page.getByText("Copied")).toBeVisible()
  await expect(tooltip).toBeHidden()
})
