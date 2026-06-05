import { expect, test } from "@playwright/test"

test("visible tooltip does not block clicking its trigger action", async ({
  page,
}) => {
  await page.goto("/gallery/bugs/tooltip-pointer-events-block-click")

  const download = page.getByRole("button", { name: "Download report" })
  await expect(download).toBeVisible()
  await expect(page.getByTestId("blocking-tooltip")).toBeVisible()

  const box = await download.boundingBox()
  expect(box).not.toBeNull()

  const topmostLayer = await page.evaluate((point) => {
    const hit = document.elementFromPoint(point.x, point.y)

    return hit?.closest("[data-testid]")?.getAttribute("data-testid") ?? null
  }, {
    x: box!.x + box!.width / 2,
    y: box!.y + box!.height / 2,
  })

  expect(topmostLayer).toBe("download-action")

  await page.mouse.click(box!.x + box!.width / 2, box!.y + box!.height / 2)

  await expect(page.getByText("Report downloaded")).toBeVisible()
})
