import { expect, test } from "@playwright/test";

test("issuer marks respond to hover, keyboard focus and expanded details", async ({
  page,
}) => {
  test.skip(!!process.env.TEST_CONTENT);
  await page.goto("/#certifications");
  const featured = page.getByRole("region", { name: "Certifications" });
  await expect(featured.locator("summary img")).toHaveCount(5);
  const row = featured.locator("summary").first();
  const logo = row.locator("img");
  await page.mouse.move(0, 0);
  await expect(logo).toHaveCSS("filter", "grayscale(1)");
  await row.hover();
  await expect(logo).toHaveCSS("filter", "grayscale(0)");
  await page.mouse.move(0, 0);
  await row.focus();
  await expect(logo).toHaveCSS("filter", "grayscale(0)");
  await page.keyboard.press("Enter");
  await page.keyboard.press("Tab");
  await expect(logo).toHaveCSS("filter", "grayscale(0)");
  await expect(featured.getByText("Certification · 2026")).toBeVisible();
});

test.describe("touch credentials", () => {
  test.use({
    hasTouch: true,
    viewport: { width: 320, height: 780 },
    colorScheme: "dark",
    reducedMotion: "reduce",
  });
  test("every issuer loads and verification stays accessible", async ({
    page,
  }) => {
    test.skip(!!process.env.TEST_CONTENT);
    await page.goto("/certifications");
    const rows = page.locator("summary");
    await expect(rows).toHaveCount(19);
    const marks = rows.locator("img");
    await expect(marks).toHaveCount(19);
    await marks.evaluateAll((images: HTMLImageElement[]) =>
      Promise.all(
        images.map((image) => {
          image.loading = "eager";
          return image.decode();
        }),
      ),
    );
    const dict = rows.filter({ hasText: "DICT Region IV-A" });
    await dict.tap();
    await expect(dict.locator("img")).toHaveCSS("filter", "grayscale(0)");
    await expect(
      page.getByRole("link", { name: /Verify with issuer/ }),
    ).toHaveAttribute("href", "https://tinyurl.com/2chsbez7");
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(320);
  });
});
