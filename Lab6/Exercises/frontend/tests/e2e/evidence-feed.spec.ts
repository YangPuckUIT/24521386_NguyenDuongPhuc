import { test, expect } from "@playwright/test";

const mockPost = {
  _id: "e2e-post-001",
  authorUid: "e2e-user",
  username: "E2E Test User",
  caption: "Evidence for automated testing.",
  mediaUrl: "",
  createdAt: "2026-12-14T10:00:00.000Z",
};

test.beforeEach(async ({ page }) => {
  await page.route("**/api/v2/posts", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      headers: {
        "Access-Control-Allow-Origin": "*",
      },
      body: JSON.stringify([mockPost]),
    });
  });

  await page.goto("/");
});

test("renders the evidence feed", async ({ page }) => {
  await expect(
    page.getByRole("heading", {
      name: "Evidence feed",
      exact: true,
    }),
  ).toBeVisible();

  await expect(page.getByRole("main")).toBeVisible();
});

test("renders evidence returned by the API", async ({ page }) => {
  await expect(page.getByText("Evidence for automated testing.")).toBeVisible();

  await expect(page.getByText("E2E Test User")).toBeVisible();
});

test("disables publishing for signed-out users", async ({ page }) => {
  await expect(
    page.getByRole("button", { name: "Sign in", exact: true }),
  ).toBeVisible();

  await expect(
    page.getByRole("button", { name: "Publish", exact: true }),
  ).toBeDisabled();
});

test("opens the accessible authentication dialog", async ({ page }) => {
  await page
    .getByRole("button", {
      name: "Sign in",
      exact: true,
    })
    .click();

  const dialog = page.getByRole("dialog");

  await expect(dialog).toBeVisible();

  await expect(dialog.getByLabel(/email/i)).toBeVisible();

  await expect(dialog.getByLabel(/password/i)).toBeVisible();
});

test("updates the like button accessible state", async ({ page }) => {
  const article = page.getByRole("article").filter({
    hasText: mockPost.caption,
  });

  const likeButton = article.getByRole("button", {
    name: /like/i,
  });

  await expect(likeButton).toHaveAttribute("aria-pressed", "false");

  await likeButton.click();

  await expect(likeButton).toHaveAttribute("aria-pressed", "true");
});

test("updates the verify button accessible state", async ({ page }) => {
  const article = page.getByRole("article").filter({
    hasText: mockPost.caption,
  });

  const verifyButton = article.getByRole("button", {
    name: /verify|verified/i,
  });

  await expect(verifyButton).toHaveAttribute("aria-pressed", "false");

  await verifyButton.click();

  await expect(verifyButton).toHaveAttribute("aria-pressed", "true");
});
