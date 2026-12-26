import { expect, test } from "@playwright/test";

test("developers can browse tools by category from primary navigation", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .getByRole("navigation", { name: "Primary" })
    .getByRole("link", { name: "Stack" })
    .click({ timeout: 5000 });
  const stack = page.getByRole("region", { name: "Stack" });
  await expect(stack).toBeFocused();
  for (const [category, tools] of Object.entries({
    Languages: ["TypeScript", "Dart", "Python", "Java"],
    Interfaces: ["React", "React Native", "Expo", "Flutter", "JavaFX"],
    Backend: ["ASP.NET Core", "FastAPI", "SQLAlchemy"],
    Databases: ["PostgreSQL", "MySQL"],
    "Tools and libraries": ["Maven", "Dio", "flutter_bloc"],
  })) {
    await expect(
      stack.getByRole("list", { name: category }).getByRole("listitem"),
    ).toHaveText(tools);
  }
});

const events = "https://api.github.com/users/gvillaluz/events/public*";

test("developers can follow recent public contributions to their repositories", async ({
  page,
}) => {
  await page.route(events, (route) =>
    route.fulfill({
      json: [
        {
          id: "123",
          public: true,
          type: "PullRequestEvent",
          payload: { action: "opened" },
          repo: { name: "example/web" },
          created_at: "2026-04-03T00:00:00Z",
        },
      ],
    }),
  );
  await page.goto("/");
  const stack = page.getByRole("region", { name: "Stack" });
  await expect(stack.getByText("Opened a pull request")).toBeVisible();
  await expect(stack.getByText("Apr 3, 2026")).toBeVisible();
  await expect(
    stack.getByRole("link", { name: "example/web" }),
  ).toHaveAttribute("href", "https://github.com/example/web");
});

for (const state of ["empty", "failed"]) {
  test(`project and profile links work when activity is ${state}`, async ({
    page,
  }) => {
    await page.route(events, (route) =>
      route.fulfill(
        state === "empty"
          ? { json: [] }
          : { status: 503, json: { message: "Service unavailable" } },
      ),
    );
    await page.route("https://github.com/**", (route) =>
      route.fulfill({ body: "GitHub" }),
    );
    const response = page.waitForResponse(events);
    await page.goto("/");
    await response;
    await expect(
      page.getByRole("heading", { name: "Recent GitHub activity" }),
    ).toHaveCount(0);
    await expect(
      page.getByRole("heading", { name: "Technology stack" }),
    ).toBeVisible();

    const projects = page
      .getByRole("navigation", { name: "Primary" })
      .getByRole("link", { name: "Projects", exact: true });
    if (await projects.count()) {
      await projects.click();
      await expect(
        page.getByRole("region", { name: "Projects" }),
      ).toBeVisible();
    } else if (process.env.TEST_CONTENT !== "partial") {
      await page
        .getByRole("region", { name: "About" })
        .getByRole("link", { name: "Enrollment System" })
        .click();
      await expect(page).toHaveURL(
        "https://github.com/gvillaluz/enrollment-system",
      );
      await page.goBack();
    }
    await page.getByRole("link", { name: "GitHub", exact: true }).click();
    await expect(page).toHaveURL("https://github.com/gvillaluz");
  });
}
