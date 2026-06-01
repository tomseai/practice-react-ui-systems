import { expect, test } from "@playwright/test"

test("focus returns to the dialog trigger after Escape closes it", async ({
  page,
}) => {
  await page.goto("/gallery/bugs/dialog-focus-return")

  const trigger = page.getByRole("button", { name: "Open settings" })
  await trigger.focus()
  await page.keyboard.press("Enter")

  const dialog = page.getByRole("dialog", { name: "Ticket settings" })
  await expect(dialog).toBeVisible()
  await expect(page.getByLabel("Team")).toBeFocused()

  await page.keyboard.press("Escape")

  await expect(dialog).toBeHidden()
  await expect(trigger).toBeFocused()
})
