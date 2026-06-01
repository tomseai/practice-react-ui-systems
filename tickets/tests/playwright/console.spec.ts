import AxeBuilder from "@axe-core/playwright"
import { expect, test } from "@playwright/test"

test("login lands in the console ticket inbox", async ({ page }) => {
  await page.goto("/login")

  await expect(page.getByRole("heading", { name: "Sign in" })).toBeVisible()
  await page.getByRole("textbox", { name: "Email" }).fill("agent@example.com")
  await page.getByLabel("Password").fill("practice")
  await page.getByRole("button", { name: "Sign in" }).click()

  await expect(page).toHaveURL(/\/console$/)
  await expect(
    page.getByRole("heading", { name: "Ticket inbox" })
  ).toBeVisible()
  await expect(page.getByRole("list", { name: "Ticket list" })).toContainText(
    "Refund button disappears after retry"
  )
})

test("console shell has no serious or critical axe findings", async ({
  page,
}) => {
  await page.goto("/console")

  await expect(
    page.getByRole("heading", { name: "Ticket inbox" })
  ).toBeVisible()

  const results = await new AxeBuilder({ page }).analyze()
  const seriousOrCritical = results.violations.filter((violation) =>
    ["serious", "critical"].includes(violation.impact ?? "")
  )

  expect(seriousOrCritical).toEqual([])
})
