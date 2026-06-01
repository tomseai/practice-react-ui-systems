import { expect, test } from "@playwright/test"

const reproPath = "/gallery/bugs/double-submit-slow-save"

// Visit the gallery index first so the MSW service worker is registered and
// controlling the page before the slow-save scenario runs.
async function gotoRepro(page: import("@playwright/test").Page) {
  await page.goto("/gallery")
  await expect(page.getByText("MSW ready")).toBeVisible()
  await page.goto(reproPath)
}

test("guard stops a second request during a slow save", async ({ page }) => {
  await gotoRepro(page)

  const save = page.getByRole("button", { name: /sav/i })
  await save.click()

  // While the 2s save is in flight the button is disabled and busy.
  await expect(save).toBeDisabled()
  await expect(save).toHaveAttribute("aria-busy", "true")

  // An impatient second click is ignored.
  await save.click({ force: true }).catch(() => {})

  await expect(page.getByTestId("completed-count")).toHaveText("1")
  await expect(page.getByTestId("fired-count")).toHaveText("1")
})

test("without the guard a slow save fires twice (the bug)", async ({ page }) => {
  await gotoRepro(page)

  await page.getByLabel("Guard against double submit").uncheck()

  const save = page.getByRole("button", { name: /sav/i })
  await save.click()
  await save.click()

  await expect(page.getByTestId("fired-count")).toHaveText("2")
})
