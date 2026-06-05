import { expect, test } from "@playwright/test"

test("open popover remains anchored after layout above the trigger changes", async ({
  page,
}) => {
  await page.goto("/gallery/bugs/popover-anchor-stale-position")

  const trigger = page.getByRole("button", { name: "Filter tickets" })
  await trigger.click()
  const popover = page.getByRole("dialog", { name: "Ticket filters" })
  await expect(popover).toBeVisible()

  await page.getByRole("button", { name: "Expand details" }).click()

  const triggerBox = await trigger.boundingBox()
  const popoverBox = await page.getByTestId("filter-popover").boundingBox()

  expect(triggerBox).not.toBeNull()
  expect(popoverBox).not.toBeNull()

  const expectedTop = triggerBox!.y + triggerBox!.height + 8

  expect(Math.abs(popoverBox!.y - expectedTop)).toBeLessThanOrEqual(4)
})
