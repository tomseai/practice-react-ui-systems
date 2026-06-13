import { expect, test } from "@playwright/test"

test("gallery shell links to the first primitive story", async ({ page }) => {
  await page.goto("/gallery")

  await expect(
    page.getByRole("heading", { name: "React UI Bug Gym" })
  ).toBeVisible()
  await expect(page.getByRole("status")).toContainText("MSW ready")

  await page.getByRole("link", { name: /Open buttons/ }).click()

  await expect(page).toHaveURL(/\/gallery\/buttons$/)
  await expect(page.getByRole("heading", { name: "Buttons" })).toBeVisible()
  await expect(
    page.getByRole("button", { name: "Save", exact: true })
  ).toBeVisible()
})

test("forms gallery exposes interactive choice primitives", async ({ page }) => {
  await page.goto("/gallery/forms")

  await expect(page.getByRole("heading", { name: "Forms" })).toBeVisible()

  const emailReply = page.getByRole("checkbox", {
    name: "Email me on reply",
  })
  await expect(emailReply).toBeChecked()
  await emailReply.click()
  await expect(emailReply).not.toBeChecked()

  const chat = page.getByRole("radio", { name: "Chat" })
  await chat.click()
  await expect(chat).toBeChecked()

  const notifications = page.getByRole("switch", { name: "Notifications" })
  await expect(notifications).toBeChecked()
  await notifications.click()
  await expect(notifications).not.toBeChecked()

  const internalNote = page.getByRole("button", { name: "Internal note" })
  await expect(internalNote).toHaveAttribute("aria-pressed", "true")
  await internalNote.click()
  await expect(internalNote).toHaveAttribute("aria-pressed", "false")

  const italic = page.getByRole("button", { name: "Italic" })
  await italic.click()
  await expect(italic).toHaveAttribute("aria-pressed", "true")
})

test("composite fields gallery starts the Phase D surface", async ({ page }) => {
  await page.goto("/gallery/composites")

  await expect(
    page.getByRole("heading", { name: "Composite fields" })
  ).toBeVisible()
  await expect(page.getByText("Phase D starts")).toBeVisible()
})

test("dialog gallery supports keyboard open close and focus return", async ({
  page,
}) => {
  await page.goto("/gallery/dialogs")
  await expect(page.getByRole("heading", { name: "Dialogs" })).toBeVisible()

  const trigger = page.getByRole("button", { name: "Edit ticket" })
  await trigger.focus()
  await expect(trigger).toBeFocused()
  await page.keyboard.press("Enter")

  const dialog = page.getByRole("dialog", { name: "Edit ticket" })
  await expect(dialog).toBeVisible()
  await expect(page.getByLabel("Subject")).toBeFocused()

  await page.keyboard.press("Escape")
  await expect(dialog).toBeHidden()
  await expect(trigger).toBeFocused()
})

test("popover gallery supports keyboard open close and focus return", async ({
  page,
}) => {
  await page.goto("/gallery/popovers")
  await expect(page.getByRole("heading", { name: "Popovers" })).toBeVisible()

  const trigger = page.getByRole("button", { name: "Filters" })
  await trigger.focus()
  await expect(trigger).toBeFocused()
  await page.keyboard.press("Enter")

  const apply = page.getByRole("button", { name: "Apply filters" })
  await expect(apply).toBeVisible()
  await expect(page.getByRole("radio", { name: "All priorities" })).toBeChecked()

  await page.keyboard.press("Escape")

  await expect(apply).toBeHidden()
  await expect(trigger).toBeFocused()
})

test("dropdown menu gallery supports keyboard roving focus and selection", async ({
  page,
}) => {
  await page.goto("/gallery/dropdown-menus")
  await expect(
    page.getByRole("heading", { name: "Dropdown menus" })
  ).toBeVisible()

  const trigger = page.getByRole("button", { name: "Actions" })
  await trigger.focus()
  await page.keyboard.press("Enter")

  const assign = page.getByRole("menuitem", { name: "Assign to me" })
  await expect(assign).toBeVisible()
  await expect(assign).toBeFocused()

  await page.keyboard.press("ArrowDown")
  await expect(
    page.getByRole("menuitem", { name: "Snooze until tomorrow" })
  ).toBeFocused()

  await page.keyboard.press("Escape")
  await expect(trigger).toBeFocused()
})

test("alert dialog gallery focuses the least destructive action and returns focus", async ({
  page,
}) => {
  await page.goto("/gallery/alert-dialogs")
  await expect(
    page.getByRole("heading", { name: "Alert dialogs" })
  ).toBeVisible()

  const trigger = page.getByRole("button", { name: "Close ticket" })
  await trigger.focus()
  await page.keyboard.press("Enter")

  const alert = page.getByRole("alertdialog", { name: "Close this ticket?" })
  await expect(alert).toBeVisible()
  await expect(page.getByRole("button", { name: "Cancel" })).toBeFocused()

  await page.keyboard.press("Escape")
  await expect(alert).toBeHidden()
  await expect(trigger).toBeFocused()
})

test("tooltip gallery opens descriptions on keyboard focus and hover", async ({
  page,
}) => {
  await page.goto("/gallery/tooltips")
  await expect(page.getByRole("heading", { name: "Tooltips" })).toBeVisible()

  const copy = page.getByRole("button", { name: "Copy ticket id" })
  await copy.focus()
  await expect(
    page.getByRole("tooltip", { name: "Copy ticket id" })
  ).toBeVisible()

  await page.getByRole("button", { name: "Priority information" }).hover()
  await expect(
    page.getByRole("tooltip", {
      name: "Priority is recalculated after each reply",
    })
  ).toBeVisible()
})

test("sheet gallery supports keyboard open close and focus return", async ({
  page,
}) => {
  await page.goto("/gallery/sheets")
  await expect(page.getByRole("heading", { name: "Sheets" })).toBeVisible()

  const trigger = page.getByRole("button", { name: "Open panel" })
  await trigger.focus()
  await page.keyboard.press("Enter")

  const sheet = page.getByRole("dialog", { name: "Edit triage" })
  await expect(sheet).toBeVisible()
  await expect(page.getByRole("textbox", { name: "Owner" })).toBeFocused()

  await page.keyboard.press("Escape")
  await expect(sheet).toBeHidden()
  await expect(trigger).toBeFocused()
})

test("hover card gallery opens rich preview on keyboard focus", async ({
  page,
}) => {
  await page.goto("/gallery/hover-cards")
  await expect(page.getByRole("heading", { name: "Hover cards" })).toBeVisible()

  const trigger = page.getByRole("button", { name: "Ada Lovelace" })
  await trigger.focus()

  await expect(trigger).toBeFocused()
  await expect(page.getByText("VIP customer")).toBeVisible()
})
