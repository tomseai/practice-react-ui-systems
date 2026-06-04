import { expect, test } from "@playwright/test"

test("hover card preview opens for keyboard focus", async ({ page }) => {
  await page.goto("/gallery/bugs/hovercard-keyboard-access")

  const trigger = page.getByRole("button", { name: "Customer details" })
  await trigger.focus()

  await expect(trigger).toBeFocused()
  await expect(page.getByText("VIP customer")).toBeVisible()
})
