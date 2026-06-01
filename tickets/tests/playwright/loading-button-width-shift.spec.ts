import { expect, test } from "@playwright/test"

const reproPath = "/gallery/bugs/loading-button-width-shift"

// Visit the gallery index first so the MSW service worker is registered and
// controlling the page before the slow-save scenario runs.
async function gotoRepro(page: import("@playwright/test").Page) {
  await page.goto("/gallery")
  await expect(page.getByText("MSW ready")).toBeVisible()
  await page.goto(reproPath)
}

test("loading state does not shift adjacent actions", async ({ page }) => {
  await gotoRepro(page)

  const save = page.getByTestId("save-action")
  const cancel = page.getByTestId("cancel-action")

  const cancelBefore = await cancel.boundingBox()
  expect(cancelBefore).not.toBeNull()

  await save.click()
  await expect(save).toBeDisabled()
  await expect(save).toHaveAttribute("aria-busy", "true")

  const cancelDuring = await cancel.boundingBox()
  expect(cancelDuring).not.toBeNull()

  expect(Math.abs(cancelDuring!.x - cancelBefore!.x)).toBeLessThanOrEqual(1)
})
