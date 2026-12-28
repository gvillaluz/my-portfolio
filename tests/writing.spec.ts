import { tabTo } from "./keyboard";
import { expect, test } from "@playwright/test";

const full = process.env.TEST_CONTENT === "full";

test("readers can browse and reload published writing", async ({ page }) => {
  test.skip(!full);
  await page.goto("/");
  await tabTo(page.getByRole("link", { name: "Writing", exact: true }));
  await page.keyboard.press("Enter");
  const writing = page.getByRole("region", { name: "Writing" });
  for (const piece of [
    {
      title: "Testing scroll position",
      type: "Technical article",
      date: "2026-01-12",
      summary: "How to measure a long page.",
      slug: "scroll-position",
      body: "Measure the viewport",
    },
    {
      title: "A keyboard shortcut",
      type: "Learning note",
      date: "2026-01-10",
      summary: "Moving to the end of a page.",
      slug: "keyboard-shortcut",
      body: "Press End to reach the bottom.",
    },
  ]) {
    const item = writing.getByRole("listitem").filter({ hasText: piece.title });
    await expect(item).toContainText(piece.type);
    await expect(item).toContainText(piece.summary);
    await expect(item).toContainText(piece.date);
    await tabTo(item.getByRole("link", { name: piece.title }));
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL("/writing/" + piece.slug);
    await expect(page.getByRole("article")).toContainText(piece.body);
    await page.reload();
    const article = page.getByRole("article");
    await expect(article.getByRole("heading", { level: 1 })).toHaveText(piece.title);
    for (const value of [piece.type, piece.summary, piece.date, piece.body]) {
      await expect(article).toContainText(value);
    }
    await tabTo(page.getByRole("link", { name: "Writing", exact: true }));
    await page.keyboard.press("Enter");
  }
});

test("drafts stay private even at their direct URLs", async ({ page, request }) => {
  const response = await request.get("/writing/unfinished");
  expect(response.status()).toBe(404);
  expect(await response.text()).not.toContain("Private draft");
  await page.goto("/");
  await expect(page.getByText("Private draft")).toHaveCount(0);
  if (process.env.TEST_CONTENT === "partial") {
    await expect(page.getByRole("link", { name: "Writing" })).toHaveCount(0);
    await expect(page.getByRole("region", { name: "Writing" })).toHaveCount(0);
  }
});

test("reading progress tracks a long article and hides for a short note", async ({ page }) => {
  test.skip(!full);
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/writing/scroll-position");
  const progress = page
    .getByRole("main")
    .getByRole("progressbar", { name: "Reading progress" });
  await expect(progress).toBeVisible();
  await expect(progress).toHaveJSProperty("value", 0);
  await page.keyboard.press("PageDown");
  await expect.poll(() => progress.evaluate((bar: HTMLProgressElement) => bar.position))
    .toBeGreaterThan(0);
  await page.keyboard.press("End");
  await expect(progress).toHaveJSProperty("position", 1);
  await page.goto("/writing/keyboard-shortcut");
  await expect(page.getByRole("article")).toBeVisible();
  await expect(progress).toHaveCount(0);
});
