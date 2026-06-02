import { expect, test } from "@playwright/test"

test("dropdown menu action can be selected with arrow keys and Enter", async ({
  page,
}) => {
  await page.goto("/gallery/bugs/dropdown-menu-action-keyboard")

  const trigger = page.getByRole("button", { name: "Actions" })
  await trigger.focus()
  await page.keyboard.press("Enter")

  const assign = page.getByRole("menuitem", { name: "Assign to me" })
  await expect(assign).toBeVisible()
  await expect(assign).toBeFocused()

  await page.keyboard.press("ArrowDown")
  await expect(
    page.getByRole("menuitem", { name: "Snooze until tomorrow" })
  ).toBeFocused()

  await page.keyboard.press("ArrowUp")
  await expect(assign).toBeFocused()

  await page.keyboard.press("Enter")
  await expect(page.getByText("Assignment queued")).toBeVisible()
})
