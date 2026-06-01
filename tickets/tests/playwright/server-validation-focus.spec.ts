import { expect, test } from "@playwright/test"

const reproPath = "/gallery/bugs/server-validation-focus"

// Visit the gallery index first so the MSW service worker is registered and
// controlling the page before the server-validation scenario runs.
async function gotoRepro(page: import("@playwright/test").Page) {
  await page.goto("/gallery")
  await expect(page.getByText("MSW ready")).toBeVisible()
  await page.goto(reproPath)
}

test("server validation focuses the first rejected field", async ({ page }) => {
  await gotoRepro(page)

  await page.getByRole("button", { name: "Save changes" }).click()
  await expect(page.getByText("The server rejected this subject.")).toBeVisible()

  await expect(page.getByLabel("Subject")).toBeFocused()
})
