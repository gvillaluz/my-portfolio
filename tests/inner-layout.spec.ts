import { expect, test } from "@playwright/test";

test("inner pages share the homepage navigation and gutters", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const routes = ["/projects", "/projects/marikina-market-ticketing", "/certifications"];
  if (process.env.TEST_CONTENT === "full") routes.push("/writing/scroll-position");

  for (const route of routes) {
    await page.goto(route);
    const nav = page.getByRole("navigation", { name: "Primary" });
    await expect(nav).toHaveCSS("position", "sticky");
    await expect(nav.locator("[aria-current]")).toHaveAttribute("href", "/#" + route.split("/")[1]);
    for (const width of [320, 768, 1024, 1440, 1920]) {
      await page.setViewportSize({ width, height: 900 });
      const content = width < 640 ? width - 48 : width < 1024 ? width - 80 : Math.min(width * 0.92, 1320);
      expect((await nav.boundingBox())!.width).toBe(width);
      for (const region of [nav.locator(".site-content"), page.getByRole("main"), page.getByRole("contentinfo")]) {
        const box = await region.boundingBox();
        expect(box!.width).toBeCloseTo(content, 1);
        expect(box!.x).toBeCloseTo((width - content) / 2, 1);
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    }
  }
});
