import { expect, test } from "@playwright/test";

for (const width of [320, 1280]) {
  test(`Beyond Coding navigation matches published details at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/");
    const name = "Beyond Coding";
    const link = page
      .getByRole("navigation", { name: "Primary" })
      .getByRole("link", { name });
    const section = page.getByRole("region", { name });

    if (width === 320)
      await page.getByRole("button", { name: "Section menu" }).click();
    await expect(link).toBeVisible();
    await link.click();
    await expect(page).toHaveURL(/\/#beyond-coding$/);
    await expect(section).toBeFocused();
    await expect(
      section.getByRole("heading", { name, level: 2 }),
    ).toBeInViewport();
    const headings = section.getByRole("heading", { level: 3 });
    if (!process.env.TEST_CONTENT) {
      await expect(headings).toHaveText([
        "Gaming",
        "Basketball",
        "Exploring Technology",
      ]);
      const cards = section.locator("details");
      const positions = await cards.evaluateAll((nodes) =>
        nodes.map((node) => node.getBoundingClientRect().top),
      );
      expect(new Set(positions).size).toBe(width === 320 ? 3 : 1);
      for (const [i, phrase] of [
        "RPG",
        "basketball club",
        "cybersecurity",
      ].entries()) {
        const summary = cards.nth(i).locator("summary");
        const extra = cards.nth(i).getByText(phrase);
        await expect(extra).toBeHidden();
        await summary.press("Enter");
        await expect(extra).toBeVisible();
        await summary.press("Space");
        await expect(extra).toBeHidden();
      }
      expect(
        await section.evaluate((node) => node.scrollWidth),
      ).toBeLessThanOrEqual(width);
      return;
    }
    if (process.env.TEST_CONTENT === "partial") {
      await expect(headings).toHaveText(["Development setup"]);
      await expect(section.getByText("VS Code on Linux")).toBeVisible();
      await expect(section).not.toContainText(/Photography|Learn SQL/);
      return;
    }
    await expect(headings).toHaveText([
      "Interests",
      "Development setup",
      "Current learning goals",
    ]);
    await expect(section.getByText("Photography")).toBeVisible();
    await expect(section.getByText("VS Code on Linux")).toBeVisible();
    await expect(section.getByText("Learn SQL")).toBeVisible();
  });
}

test("touch opens a card with reduced motion", async ({ browser }) => {
  test.skip(!!process.env.TEST_CONTENT);
  const page = await browser.newPage({
    hasTouch: true,
    viewport: { width: 390, height: 844 },
    reducedMotion: "reduce",
  });
  await page.goto("/#beyond-coding");
  const card = page.locator("#beyond-coding details").nth(1);
  await card.locator("summary").tap();
  await expect(card.getByText("basketball club")).toBeVisible();
  await expect(card.locator("svg").first()).toHaveCSS(
    "transition-duration",
    "0s",
  );
  await page.close();
});
