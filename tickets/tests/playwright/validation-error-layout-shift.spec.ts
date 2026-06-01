import { expect, test } from "@playwright/test"

test("validation errors do not push the action row", async ({ page }) => {
  await page.goto("/gallery/bugs/validation-error-layout-shift")

  const actionRow = page.getByTestId("action-row")
  const before = await actionRow.boundingBox()
  expect(before).not.toBeNull()

  await page.getByRole("button", { name: "Save ticket" }).click()
  await expect(page.getByText("Subject is required before")).toBeVisible()

  const after = await actionRow.boundingBox()
  expect(after).not.toBeNull()

  expect(Math.abs(after!.y - before!.y)).toBeLessThanOrEqual(1)
})
