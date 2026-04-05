import { test, expect } from "@playwright/test";

test.describe("Hoard Goblin", () => {
  test("app loads and renders root element", async ({ page }) => {
    await page.goto("/");
    const root = page.locator("#root");
    await expect(root).toBeVisible();
  });

  test("page has correct title", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle("Hoard Goblin");
  });
});
