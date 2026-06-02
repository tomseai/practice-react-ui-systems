import { expect, test } from "@playwright/test"

test("dialog opening moves focus to the first editable field", async ({
  page,
}) => {
  await page.goto("/gallery/bugs/dialog-initial-focus")

  const trigger = page.getByRole("button", { name: "Edit assignee" })
  await trigger.focus()
  await page.keyboard.press("Enter")

  const dialog = page.getByRole("dialog", { name: "Edit assignee" })
  await expect(dialog).toBeVisible()
  await expect(page.getByRole("textbox", { name: "Assignee" })).toBeFocused()
})
