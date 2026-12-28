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
  await expect(
    page.getByRole("heading", { name: /software that simplify everyday work/ }),
  ).toBeVisible();
  await expect(
    page.getByText(/From managing market violations to organizing school enrollment/),
  ).toBeVisible();
  await expect(
    page
      .getByRole("region", { name: "About", exact: true })
      .getByRole("link", { name: /GitHub/i }),
  ).toHaveAttribute("href", "https://github.com/gvillaluz");
});

test("the centered introduction precedes the actions and featured projects", async ({
  page,
}) => {
  await page.goto("/");
  for (const width of [320, 390, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    await page.evaluate(() => document.fonts.ready);
    const action = await page
      .getByRole("region", { name: "About", exact: true })
      .getByRole("link", { name: /GitHub/i })
      .boundingBox();
    const intro = await page.getByText(/websites, mobile apps/i).boundingBox();
    expect(Math.abs(intro!.x + intro!.width / 2 - width / 2)).toBeLessThan(1);
    expect(action!.y).toBeGreaterThanOrEqual(intro!.y + intro!.height);
    const projects = page.getByRole("region", {
      name: "Projects",
      exact: true,
    });
    expect((await projects.boundingBox())!.y).toBeGreaterThan(action!.y);
    await page.getByRole("link", { name: /View Projects/ }).click();
    await expect(projects).toBeFocused();
    await expect
      .poll(async () => (await projects.boundingBox())!.y)
      .toBeLessThan(155);
    const nav = await page
      .getByRole("navigation", { name: "Primary" })
      .boundingBox();
    expect(nav!.y).toBe(0);
    expect((await projects.boundingBox())!.y).toBeGreaterThanOrEqual(
      nav!.height,
    );
    await page.goto("/");
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
  }
});

test("the desktop homepage and footer share a centered, capped width", async ({
  page,
}) => {
  await page.goto("/");
  for (const width of [320, 390, 1024, 1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    const expected = width < 640 ? width - 48 : Math.min(width * 0.92, 1320);
    if (process.env.TEST_CONTENT !== "partial") {
      const wave = await page.locator(".hero-wave").boundingBox();
      expect(wave!.x).toBeCloseTo(0, 1);
      expect(wave!.width).toBeCloseTo(width, 1);
    }
    const nav = page.getByRole("navigation", { name: "Primary" });
    const bar = await nav.boundingBox();
    expect(bar!.x).toBe(0);
    expect(bar!.width).toBe(width);
    const regions = [page.getByRole("main"), nav.locator(".homepage-content")];
    if (width >= 1024) regions.push(page.getByRole("contentinfo"));
    for (const region of regions) {
      const box = await region.boundingBox();
      expect(box!.width).toBeCloseTo(expected, 1);
      expect(box!.x).toBeCloseTo((width - expected) / 2, 1);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
  }
});

test.describe("mobile Services shortcut", () => {
  test.use({ hasTouch: true });

  test("opens Services below the sticky navigation on phones only", async ({
    page,
  }) => {
    // Deliver activity after the jump so the feed grows above the focused section.
    let releaseFeed: () => void;
    const pending = new Promise<void>((resolve) => { releaseFeed = resolve; });
    await page.route("https://api.github.com/users/*/events/public*", async (route) => {
      await pending;
      await route.fulfill({
        json: [1, 2, 3].map((id) => ({
          id: String(id),
          public: true,
          type: "PushEvent",
          created_at: "2026-04-03T12:00:00Z",
          repo: { name: "example/portfolio" },
        })),
      });
    });
    await page.goto("/");
    const shortcut = page.getByRole("link", { name: "Explore Services" });
    const services = page.getByRole("region", { name: "Services" });
    const nav = page.getByRole("navigation", { name: "Primary" });
    for (const width of [320, 390]) {
      await page.setViewportSize({ width, height: 800 });
      await expect(shortcut).toBeVisible();
      if (width === 320) await shortcut.press("Enter");
      else await shortcut.tap();
      await expect(page).toHaveURL(/#services$/);
      await expect(services).toBeFocused();
      if (width === 320) {
        releaseFeed!();
        await expect(page.getByRole("heading", { name: "Recent GitHub activity" })).toBeVisible();
      }
      await expect.poll(async () => (await services.boundingBox())!.y).toBeLessThan(155);
      expect((await services.boundingBox())!.y).toBeGreaterThanOrEqual(
        (await nav.boundingBox())!.height,
      );
      await page.goto("/");
    }
    await page.setViewportSize({ width: 1280, height: 800 });
    await expect(shortcut).toBeHidden();
  });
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
    if (width === 320) {
      const menu = nav.getByRole("button", { name: "Section menu" });
      await expect(menu).toBeFocused();
      await menu.press("Enter");
      await page.keyboard.press("Escape");
      await expect(menu).toHaveAttribute("aria-expanded", "false");
      await menu.press("Enter");
      await page.keyboard.press("Tab");
    }
    await expect(about).toBeFocused();
    await expect(about).toHaveCSS("outline-style", "solid");
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/\/#about$/);
    await expect(
      page.getByRole("region", { name: "About", exact: true }),
    ).toBeFocused();
    if (width === 320) await expect(about).toBeHidden();
    for (const link of await nav.getByRole("link").all()) {
      const href = await link.getAttribute("href");
      if (href?.startsWith("/#"))
        await expect(page.locator(href.slice(1))).toBeVisible();
    }
  });
}

test("the enrollment card distinguishes source code from the case study", async ({
  page,
}) => {
  await page.goto("/");
  const card = page.locator("#enrollment-system");
  const source = card.getByRole("link", { name: "Source for ACSHS Enrollment System" });
  const study = card.getByRole("link", { name: "Case study for ACSHS Enrollment System" });
  await expect(source).toHaveAttribute(
    "href",
    "https://github.com/gvillaluz/enrollment-system",
  );
  await expect(source).toHaveCSS("text-decoration-line", "underline");
  if (process.env.TEST_CONTENT === "partial") {
    await expect(study).toHaveCount(0);
  } else {
    await expect(study).toHaveAttribute("href", "/projects/enrollment-system");
  }
  await expect(
    page.getByText(/coming soon|placeholder|lorem ipsum/i),
  ).toHaveCount(0);
});
