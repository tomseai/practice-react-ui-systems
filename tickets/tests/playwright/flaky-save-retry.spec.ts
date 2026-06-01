import { expect, test } from "@playwright/test"

const reproPath = "/gallery/bugs/flaky-save-retry"

async function gotoRepro(page: import("@playwright/test").Page) {
  await page.goto("/gallery")
  await expect(page.getByText("MSW ready")).toBeVisible()
  await page.goto(reproPath)
}

test("temporary save failure leaves a usable retry path", async ({ page }) => {
  await gotoRepro(page)

  const save = page.getByRole("button", { name: "Save" })
  await save.click()

  await expect(page.getByText("Temporary failure. Try again.")).toBeVisible()
  await expect(page.getByTestId("attempt-count")).toHaveText("1")

  await expect(save).toBeEnabled()
  await save.click()

  await expect(page.getByTestId("attempt-count")).toHaveText("2")
  await expect(page.getByTestId("save-status")).toHaveText("saved")
  await expect(page.getByRole("status")).toHaveText("Saved after retry.")
})
