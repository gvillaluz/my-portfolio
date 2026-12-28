import { test, expect } from "@playwright/test";
import { join } from "node:path";

test("portfolio review on phone and desktop", async ({ page }) => {
  test.skip(!!process.env.TEST_CONTENT);
  await page.route("https://api.github.com/**", (route) =>
    route.fulfill({ json: [] }),
  );
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const [width, theme, path, name] of [
    [1440, "light", "/", "Desktop"],
    [390, "light", "/", "Mobile"],
    [1440, "dark", "/", "Dark"],
    [1200, "light", "/projects/crimson", "Crimson"],
    [1200, "light", "/certifications", "Training"],
    [1200, "light", "/projects/marikina-market-ticketing", "Market"],
    [1200, "light", "/projects/flood-monitoring", "Flood"],
    [1200, "light", "/projects/agri-agent", "Poultry"],
    [1200, "light", "/projects/enrollment-system", "Enrollment"],
  ] as const) {
    await page.setViewportSize({ width, height: 960 });
    await page.emulateMedia({ colorScheme: theme });
    await page.goto(path);
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all(
        [...document.images].map((img) => {
          img.loading = "eager";
          return img.decode();
        }),
      );
    });
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
    if (path === "/" || path.startsWith("/projects/")) {
      const previews = page.locator("figure.mockup");
      await expect(previews).toHaveCount(path === "/" ? 5 : 1);
      for (const preview of await previews.all()) {
        const screens = preview.getByRole("img");
        await expect(screens.first()).toBeVisible();
        for (const screen of await screens.all()) {
          await expect(screen).toHaveAttribute("alt", /.+/);
          expect(
            await screen.evaluate((el: HTMLImageElement) => el.naturalWidth),
          ).toBeGreaterThan(0);
        }
      }
    }
    if (path === "/") {
      if (process.env.CAPTURE_PORTFOLIO && theme === "light") {
        for (const section of ["Stack", "Services"]) {
          await page.getByRole("region", { name: section, exact: true }).screenshot({
            style: 'nav[aria-label="Primary"] { visibility: hidden !important; }',
            path: join(process.env.CAPTURE_PORTFOLIO, `Kian-${section}-${name}.png`),
          });
        }
      }
      const portrait = page.getByRole("button", {
        name: "Show portrait in color",
      });
      await portrait.click();
      await expect(portrait).toHaveAttribute("aria-pressed", "true");
      await portrait.click();
      await page.mouse.move(0, 0);
      await page.evaluate(() => window.scrollTo(0, 0));
    }
    if (process.env.CAPTURE_PORTFOLIO)
      await page.screenshot({
        path: join(process.env.CAPTURE_PORTFOLIO, "Kian-" + name + ".png"),
        fullPage: true,
      });
  }
});
