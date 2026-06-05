import { expect, test } from "@playwright/test"

test("closing a modal releases the body scroll lock", async ({ page }) => {
  await page.goto("/gallery/bugs/dialog-scroll-lock-leak")

  await expect
    .poll(() => page.evaluate(() => document.body.style.overflow))
    .toBe("")

  await page.getByRole("button", { name: "Open review dialog" }).click()
  await expect(page.getByRole("dialog", { name: "Review ticket" })).toBeVisible()

  await expect
    .poll(() => page.evaluate(() => document.body.style.overflow))
    .toBe("hidden")

  await page.getByRole("button", { name: "Close dialog" }).click()
  await expect(page.getByRole("dialog", { name: "Review ticket" })).toBeHidden()

  await expect
    .poll(() => page.evaluate(() => document.body.style.overflow))
    .toBe("")
})
