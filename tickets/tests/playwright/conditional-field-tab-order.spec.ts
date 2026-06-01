import { expect, test } from "@playwright/test"

test("new conditional field receives the next tab stop", async ({ page }) => {
  await page.goto("/gallery/bugs/conditional-field-tab-order")

  const escalate = page.getByLabel("Escalate ticket")
  await escalate.focus()
  await escalate.check()

  await expect(page.getByLabel("Escalation reason")).toBeVisible()

  await page.keyboard.press("Tab")
  await expect(page.getByLabel("Escalation reason")).toBeFocused()
})
