import { expect, test } from "@playwright/test"

test("controlled dialog returns focus to the launch control", async ({
  page,
}) => {
  await page.goto("/gallery/bugs/controlled-dialog-trigger")

  const trigger = page.getByRole("button", { name: "Start transfer" })
  await trigger.focus()
  await page.keyboard.press("Enter")

  const dialog = page.getByRole("dialog", { name: "Transfer ticket" })
  await expect(dialog).toBeVisible()
  await expect(page.getByRole("textbox", { name: "Target queue" })).toBeFocused()

  await page.keyboard.press("Escape")

  await expect(dialog).toBeHidden()
  await expect(trigger).toBeFocused()
})
