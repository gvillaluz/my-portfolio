import { expect, test } from "@playwright/test";
import { tabTo } from "./keyboard";

const titles = [
  "Marikina Market Ticketing",
  "Agri Agent",
  "Flood Monitoring",
  "Enrollment System",
];

test("Projects navigation leads to the four featured projects and their sources", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .getByRole("navigation", { name: "Primary" })
    .getByRole("link", { name: "Projects" })
    .click();
  await expect(page).toHaveURL(/#projects$/);
  const projects = page.getByRole("region", { name: "Projects" });
  await expect(projects.getByRole("heading", { level: 3 })).toHaveText(titles);
  const repositories = [
    "marikina-market-ticketing",
    "agri_agent",
    "flood-monitoring-app",
    "enrollment-system",
  ];
  for (const [index, title] of titles.entries()) {
    await expect(
      projects.getByRole("link", { name: `Source for ${title}` }),
    ).toHaveAttribute(
      "href",
      `https://github.com/gvillaluz/${repositories[index]}`,
    );
  }
});

for (const touch of [false, true]) {
  test.describe(touch ? "touch" : "keyboard", () => {
    test.use({
      hasTouch: touch,
      viewport: { width: touch ? 320 : 1280, height: 800 },
    });

    test("combine technologies and clear empty results without reloading", async ({
      page,
    }) => {
      await page.goto("/");
      const link = page.getByRole("link", { name: "Projects", exact: true });
      if (touch) await link.tap();
      else {
        await tabTo(link);
        await page.keyboard.press("Enter");
      }
      const projects = page.getByRole("region", { name: "Projects" });
      await expect(projects).toBeFocused();
      const headings = projects.getByRole("heading", { level: 3 });
      const activate = async (name: string, key?: "Tab" | "Shift+Tab") => {
        const button = projects.getByRole("button", { name, exact: true });
        if (touch) await button.tap();
        else {
          await tabTo(button, key);
          await page.keyboard.press("Enter");
        }
      };
      const loaded = await page.evaluate(() => performance.timeOrigin);
      await activate("Filter by technology");
      await activate("Flutter");
      await expect(headings).toHaveText([
        "Marikina Market Ticketing",
        "Agri Agent",
      ]);
      await activate("Python");
      await expect(headings).toHaveText(["Agri Agent"]);
      await activate("Java", "Shift+Tab");
      await expect(headings).toHaveCount(0);
      await expect(projects.getByRole("status")).toContainText(
        "No projects match",
      );
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(page.viewportSize()!.width);
      await activate("Clear filters");
      await expect(
        projects.getByRole("button", { name: "Filter by technology" }),
      ).toBeFocused();
      await expect(headings).toHaveText(titles);
      expect(await page.evaluate(() => performance.timeOrigin)).toBe(loaded);
    });
  });
}
