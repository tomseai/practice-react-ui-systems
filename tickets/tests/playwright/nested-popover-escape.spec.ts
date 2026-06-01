import { expect, test } from "@playwright/test"

test("Escape closes only the nested popover before the parent dialog", async ({
  page,
}) => {
  await page.goto("/gallery/bugs/nested-popover-escape")

  const dialogTrigger = page.getByRole("button", { name: "Open routing" })
  await dialogTrigger.focus()
  await page.keyboard.press("Enter")

  const dialog = page.getByRole("dialog", { name: "Ticket routing" })
  await expect(dialog).toBeVisible()

  const popoverTrigger = page.getByRole("button", { name: "Filters" })
  await popoverTrigger.focus()
  await page.keyboard.press("Enter")

  await expect(page.getByRole("radio", { name: "Refunds" })).toBeVisible()

  await page.keyboard.press("Escape")

  await expect(page.getByRole("radio", { name: "Refunds" })).toBeHidden()
  await expect(dialog).toBeVisible()
  await expect(popoverTrigger).toBeFocused()

  await page.keyboard.press("Escape")

  await expect(dialog).toBeHidden()
  await expect(dialogTrigger).toBeFocused()
})
