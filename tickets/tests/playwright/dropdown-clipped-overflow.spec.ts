import { expect, test } from "@playwright/test"

test("dropdown menu items are not clipped by an overflow hidden parent", async ({
  page,
}) => {
  await page.goto("/gallery/bugs/dropdown-clipped-overflow")

  await page.getByRole("button", { name: "Actions" }).click()
  await expect(
    page.getByRole("menu", { name: "Ticket actions" })
  ).toBeVisible()

  const closeTicket = page.getByRole("menuitem", { name: "Close ticket" })
  const closeBox = await closeTicket.boundingBox()

  expect(closeBox, "Close ticket menu item should be laid out").not.toBeNull()

  const hitMenuItem = await page.evaluate(
    ({ x, y }) => {
      const hit = document.elementFromPoint(x, y)

      return hit?.closest('[role="menuitem"]')?.textContent?.trim() ?? null
    },
    {
      x: closeBox!.x + closeBox!.width / 2,
      y: closeBox!.y + closeBox!.height / 2,
    }
  )

  expect(hitMenuItem).toBe("Close ticket")
})
