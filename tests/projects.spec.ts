import { expect, test } from "@playwright/test";
import { tabTo } from "./keyboard";

const titles = [
  "Marikina Market Ticketing",
  "LigtasCheckAI",
  "PoultryPilot",
  "Crimson",
  "ACSHS Enrollment System",
];

test("Projects navigation leads to all five featured projects and their sources", async ({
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
    "flood-monitoring-app",
    "agri_agent",
    "crimson",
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

test("project cards show ownership and leave status to the case study", async ({
  page,
}) => {
  for (const path of ["/#projects", "/projects"]) {
    await page.goto(path);
    const cards = page.locator("li.study");
    await expect(cards.getByText(/developer$/i)).toHaveText([
      "Sole full-stack developer",
      "Sole full-stack developer",
      "Sole full-stack developer",
      "Frontend developer",
      "Sole developer",
    ]);
    await expect(
      cards.getByText(/academic|handover|not deployed|capstone|personal · live/i),
    ).toHaveCount(0);
  }
});

test("Marikina leads a two-column grid that stacks on phones", async ({
  page,
}) => {
  await page.goto("/#projects");
  const section = page.getByRole("region", { name: "Projects" });
  for (const width of [1280, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    await page.evaluate(() => document.fonts.ready);
    const cards = await section
      .locator("ol > li.study")
      .evaluateAll((items) =>
        items.map((item) => item.getBoundingClientRect().toJSON()),
      );
    expect(cards).toHaveLength(5);
    expect(cards[0].bottom).toBeLessThan(cards[1].top);
    if (width >= 768) {
      expect(cards[0].width).toBeGreaterThanOrEqual(2 * cards[1].width);
      for (const i of [1, 3]) {
        expect(cards[i].top).toBe(cards[i + 1].top);
        expect(cards[i].right).toBeLessThan(cards[i + 1].left);
      }
    } else {
      for (let i = 1; i < cards.length; i++) {
        expect(cards[i].top).toBeGreaterThan(cards[i - 1].bottom);
        expect(cards[i].width).toBe(cards[0].width);
      }
    }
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
      if (touch) {
        await page.getByRole("button", { name: "Section menu" }).tap();
        await link.tap();
      } else {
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
        "PoultryPilot",
      ]);
      await activate("Python");
      await expect(headings).toHaveText(["PoultryPilot"]);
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
