import { expect, test } from "@playwright/test"

test("modal dialog stays above an existing background tooltip", async ({
  page,
}) => {
  await page.goto("/gallery/bugs/overlay-z-index-order")

  await expect(page.getByTestId("background-tooltip")).toBeVisible()

  await page.getByRole("button", { name: "Open review dialog" }).click()
  await expect(page.getByRole("dialog", { name: "Review ticket" })).toBeVisible()

  const topmostLayer = await page.evaluate(() => {
    const hit = document.elementFromPoint(
      window.innerWidth / 2,
      window.innerHeight / 2
    )

    return hit?.closest("[data-testid]")?.getAttribute("data-testid") ?? null
  })

  expect(topmostLayer).toBe("dialog-panel")
})
