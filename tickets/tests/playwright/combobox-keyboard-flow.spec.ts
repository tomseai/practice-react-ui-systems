import { expect, test } from "@playwright/test"

test("combobox supports ArrowDown and Enter selection from the keyboard", async ({
  page,
}) => {
  await page.goto("/gallery/bugs/combobox-keyboard-flow")

  const assignee = page.getByRole("combobox", { name: "Assignee" })
  await assignee.focus()
  await expect(page.getByRole("listbox")).toBeVisible()

  await page.keyboard.press("ArrowDown")

  await expect(assignee).toHaveAttribute(
    "aria-activedescendant",
    "assignee-option-0"
  )
  await expect(page.getByRole("option", { name: "Ada Lovelace" })).toHaveAttribute(
    "aria-selected",
    "true"
  )

  await page.keyboard.press("Enter")

  await expect(page.getByRole("listbox")).toBeHidden()
  await expect(page.getByText("Ada Lovelace selected")).toBeVisible()
})
