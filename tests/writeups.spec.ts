import { expect, test } from "@playwright/test";

const writeups = [
  ["Marikina Market Ticketing", "marikina-market-ticketing", "warning"],
  ["Agri Agent", "agri-agent", "weight"],
  ["Flood Monitoring", "flood-monitoring", "seven"],
  ["Enrollment System", "enrollment-system", "remainder"],
];

const partial = process.env.TEST_CONTENT === "partial";

test("unpublished write-ups have no public route or project link", async ({
  page,
  request,
}) => {
  expect((await request.get("/projects/unpublished")).status()).toBe(404);
  if (partial) {
    expect((await request.get("/projects/enrollment-system")).status()).toBe(
      404,
    );
    await page.goto("/#projects");
    const projects = page.getByRole("region", { name: "Projects" });
    await expect(
      projects.getByRole("heading", { name: "Enrollment System" }),
    ).toBeVisible();
    await expect(
      projects.getByRole("link", { name: "Enrollment System", exact: true }),
    ).toHaveCount(0);
  }
});

for (const width of [320, 1280]) {
  test(`open, reload and return from each project at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/#projects");
    const projects = page.getByRole("region", { name: "Projects" });
    for (const [title, id, detail] of writeups) {
      if (partial && id === "enrollment-system") continue;
      const source = await projects
        .getByRole("link", { name: `Source for ${title}` })
        .getAttribute("href");
      await projects.getByRole("link", { name: title, exact: true }).click();
      await expect(page).toHaveURL(`/projects/${id}`);
      expect((await page.reload())?.status()).toBe(200);
      const article = page.getByRole("article");
      await expect(article.getByRole("heading", { level: 1 })).toHaveText(
        title,
      );
      await expect(article).toContainText(new RegExp(detail, "i"));
      await expect(
        article.getByRole("link", { name: /source/i }),
      ).toHaveAttribute("href", source!);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(width);
      await page.getByRole("link", { name: "Back to projects" }).click();
      await expect(page).toHaveURL("/#projects");
      await expect(projects).toBeInViewport();
    }
  });
}
