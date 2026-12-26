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

    if (!process.env.TEST_CONTENT) {
      await expect(link).toHaveCount(0);
      await expect(section).toHaveCount(0);
      await expect(page.getByRole("heading", { name })).toHaveCount(0);
      await expect(page.locator("body")).not.toContainText(
        /Photography|VS Code on Linux|Learn SQL/,
      );
      return;
    }

    await expect(link).toBeVisible();
    await link.click();
    await expect(page).toHaveURL(/\/#beyond-coding$/);
    await expect(section).toBeFocused();
    await expect(
      section.getByRole("heading", { name, level: 2 }),
    ).toBeInViewport();
    const headings = section.getByRole("heading", { level: 3 });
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
