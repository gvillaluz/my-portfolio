import { expect, test } from "@playwright/test";

test("visitors can identify Kian and find his public work", async ({
  page,
}) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { level: 1, name: "Kian Salaysay" }),
  ).toBeVisible();
  await expect(
    page.getByText("Full-Stack Developer", { exact: true }),
  ).toBeVisible();
  await expect(page.getByText(/web and mobile applications/i)).toBeVisible();
  await expect(page.getByRole("link", { name: /GitHub/i })).toHaveAttribute(
    "href",
    "https://github.com/gvillaluz",
  );
});

test("the introduction stacks below the profile actions only on narrow screens", async ({
  page,
}) => {
  await page.goto("/");
  for (const width of [320, 390, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    await page.evaluate(() => document.fonts.ready);
    const action = await page
      .getByRole("link", { name: /GitHub/i })
      .boundingBox();
    const intro = await page
      .getByText(/web and mobile applications/i)
      .boundingBox();
    if (width < 768) {
      expect(intro!.y).toBeGreaterThanOrEqual(action!.y + action!.height);
    } else {
      expect(intro!.x).toBeGreaterThan(action!.x + action!.width);
    }
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
  }
});

for (const width of [320, 1280]) {
  test(`keyboard users can follow About at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Primary" });
    const about = nav.getByRole("link", { name: "About", exact: true });
    await page.keyboard.press("Tab");
    await expect(nav.getByRole("link", { name: "Home" })).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(about).toBeFocused();
    await expect(about).toHaveCSS("outline-style", "solid");
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/\/#about$/);
    await expect(
      page.getByRole("region", { name: "About", exact: true }),
    ).toBeFocused();
    for (const link of await nav.getByRole("link").all()) {
      const href = await link.getAttribute("href");
      if (href?.startsWith("/#"))
        await expect(page.locator(href.slice(1))).toBeVisible();
    }
  });
}

test("the introduction distinguishes source code from project write-ups", async ({ page }) => {
  await page.goto("/");
  const source = page.getByRole("link", {
    name: "Enrollment System source code",
    exact: true,
  });
  if (process.env.TEST_CONTENT === "partial") {
    await expect(source).toHaveCount(0);
    await expect(page.getByText(/you can explore/i)).toHaveCount(0);
  } else if (process.env.TEST_CONTENT === "full" || await source.count()) {
    await expect(source).toHaveAttribute(
      "href",
      "https://github.com/gvillaluz/enrollment-system",
    );
    await expect(source).toHaveCSS("text-decoration-line", "underline");
  }
  await expect(
    page.getByText(/coming soon|placeholder|lorem ipsum/i),
  ).toHaveCount(0);
});
