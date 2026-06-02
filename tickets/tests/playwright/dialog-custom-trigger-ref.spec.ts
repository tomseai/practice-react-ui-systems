import { expect, test } from "@playwright/test"

test("custom dialog trigger opens with keyboard and receives focus return", async ({
  page,
}) => {
  await page.goto("/gallery/bugs/dialog-custom-trigger-ref")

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
