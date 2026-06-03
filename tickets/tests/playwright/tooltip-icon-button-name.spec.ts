import { expect, test } from "@playwright/test"

test("icon-only tooltip trigger has its own accessible name", async ({
  page,
}) => {
  await page.goto("/gallery/bugs/tooltip-icon-button-name")

  const trigger = page.getByRole("button", { name: "Copy ticket id" })
  await trigger.focus()

  await expect(trigger).toBeFocused()
  await expect(
    page.getByRole("tooltip", { name: "Copy ticket id" })
  ).toBeVisible()
})
