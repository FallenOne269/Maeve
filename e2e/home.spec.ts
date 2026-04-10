import { test, expect } from "@playwright/test";

test.describe("Home Page", () => {
  test("should display the landing page", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByText("Maeve")).toBeVisible();
    await expect(page.getByText("Project management")).toBeVisible();
  });

  test("should navigate to sign in", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: "Sign In" }).click();
    await expect(page).toHaveURL("/auth/signin");
  });

  test("should navigate to dashboard", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: "Go to Dashboard" }).click();
    await expect(page).toHaveURL("/dashboard");
  });
});

test.describe("Dashboard", () => {
  test("should display dashboard stats", async ({ page }) => {
    await page.goto("/dashboard");
    await expect(page.getByText("Dashboard")).toBeVisible();
    await expect(page.getByText("Total Projects")).toBeVisible();
  });
});
