import { expect, test } from "@playwright/test"

test("long sheet content can scroll on a mobile viewport", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 520 })
  await page.goto("/gallery/bugs/sheet-mobile-scroll")

  await page.getByRole("button", { name: "Open triage drawer" }).click()

  const sheet = page.getByRole("dialog", { name: "Triage ticket" })
  await expect(sheet).toBeVisible()
  await expect(page.getByRole("textbox", { name: "Owner" })).toBeFocused()

  const sheetBox = await sheet.boundingBox()
  expect(sheetBox, "Sheet should be laid out in the mobile viewport").not.toBeNull()

  await page.mouse.move(sheetBox!.x + 12, sheetBox!.y + sheetBox!.height / 2)
  await page.mouse.wheel(0, 900)
  await expect.poll(async () => {
    return sheet.evaluate((element) => element.scrollTop)
  }).toBeGreaterThan(0)

  const saveButton = page.getByRole("button", { name: "Save triage" })
  const saveBox = await saveButton.boundingBox()

  expect(saveBox, "Save action should be reachable inside the mobile sheet").not.toBeNull()
  expect(saveBox!.y + saveBox!.height).toBeLessThanOrEqual(520)
})
