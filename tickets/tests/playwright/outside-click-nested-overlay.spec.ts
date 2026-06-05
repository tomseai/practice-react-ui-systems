import { expect, test } from "@playwright/test"

test("clicking a nested popover option does not close the parent dialog", async ({
  page,
}) => {
  await page.goto("/gallery/bugs/outside-click-nested-overlay")

  await page.getByRole("button", { name: "Open filter dialog" }).click()
  const dialog = page.getByRole("dialog", { name: "Filter tickets" })
  await expect(dialog).toBeVisible()

  await page.getByRole("button", { name: "Priority filters" }).click()
  await expect(
    page.getByRole("dialog", { name: "Priority filters" })
  ).toBeVisible()

  await page.getByRole("button", { name: "High priority" }).click()

  await expect(dialog).toBeVisible()
  await expect(page.getByText("High priority selected")).toBeVisible()
})
