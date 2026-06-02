import { expect, test } from "@playwright/test"

test("alert dialog opened from a dropdown returns focus to the actions trigger", async ({
  page,
}) => {
  await page.goto("/gallery/bugs/dropdown-alertdialog-focus")

  const trigger = page.getByRole("button", { name: "Actions" })
  await trigger.focus()
  await page.keyboard.press("Enter")

  await page.keyboard.press("End")
  await expect(page.getByRole("menuitem", { name: "Close ticket" })).toBeFocused()

  await page.keyboard.press("Enter")

  const alert = page.getByRole("alertdialog", { name: "Close this ticket?" })
  await expect(alert).toBeVisible()
  await expect(page.getByRole("button", { name: "Cancel" })).toBeFocused()

  await page.keyboard.press("Escape")

  await expect(alert).toBeHidden()
  await expect(trigger).toBeFocused()
})
