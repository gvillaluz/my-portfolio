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
  const groups = {
    Languages: ["TypeScript", "JavaScript", "Python", "C#", "Dart", "Java"],
    Frontend: ["React", "Next.js", "Tailwind CSS"],
    Mobile: ["Flutter", "React Native", "Expo"],
    Backend: ["ASP.NET Core", "FastAPI", "SQLAlchemy"],
    Databases: ["PostgreSQL", "MySQL"],
    "AI & Machine Learning": ["TensorFlow", "Prophet", "Gemini API"],
    "Desktop & Libraries": ["JavaFX", "Maven", "Dio", "flutter_bloc"],
    "Development Tools": [
      "Git", "GitHub", "VS Code", "Visual Studio", "Claude Code", "Codex", "GitHub Copilot",
    ],
  };
  await expect(stack.locator("h3:has(+ ul[aria-labelledby])")).toHaveText(
    Object.keys(groups),
  );
  for (const [category, tools] of Object.entries(groups)) {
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

    await page
      .getByRole("navigation", { name: "Primary" })
      .getByRole("link", { name: "Projects", exact: true })
      .click();
    await expect(page).toHaveURL(/#projects$/);
    await expect(page.getByRole("region", { name: "Projects" })).toBeFocused();
    await page
      .getByRole("region", { name: "About", exact: true })
      .getByRole("link", { name: "GitHub", exact: true })
      .click();
    await expect(page).toHaveURL("https://github.com/gvillaluz");
  });
}

test("stack badges reveal related work and restore keyboard focus", async ({
  page,
}) => {
  await page.goto("/#stack");
  const stack = page.getByRole("region", { name: "Stack" });
  const flutter = stack.getByRole("button", { name: "Flutter", exact: true });
  const dialog = page.getByRole("dialog");
  await stack.locator("img").evaluateAll((images: HTMLImageElement[]) =>
    Promise.all(
      images.map((image) => {
        image.loading = "eager";
        return image.decode();
      }),
    ),
  );
  await flutter.hover();
  await expect(flutter.locator("[aria-hidden]").first()).toHaveCSS(
    "filter",
    "grayscale(0)",
  );
  await flutter.press("Enter");
  await expect(dialog.getByRole("link")).toHaveCount(2);
  await expect(
    dialog.getByRole("link", { name: /PoultryPilot/ }),
  ).toHaveAttribute("href", "/projects/agri-agent");
  await page.keyboard.press("Escape");
  await expect(flutter).toBeFocused();
  await stack.getByRole("button", { name: "C#", exact: true }).click();
  await expect(dialog.getByRole("link")).toHaveAttribute(
    "href",
    "/projects/marikina-market-ticketing",
  );
  await page.keyboard.press("Escape");
  await stack.getByRole("button", { name: "Next.js" }).click();
  await expect(dialog.getByRole("link")).toHaveAttribute(
    "href",
    "https://github.com/gvillaluz/my-portfolio",
  );
  await dialog.getByRole("button", { name: "Close projects" }).click();
  await expect(dialog).toBeHidden();
});

test.describe("touch stack", () => {
  test.use({
    hasTouch: true,
    viewport: { width: 320, height: 670 },
    colorScheme: "dark",
  });
  test("a mobile visitor can open a case study from a tool", async ({
    page,
  }) => {
    await page.goto("/#stack");
    await page
      .getByRole("region", { name: "Stack" })
      .getByRole("button", { name: "TensorFlow" })
      .tap();
    await expect(page.getByRole("dialog")).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(320);
    await page
      .getByRole("dialog")
      .getByRole("link", { name: /LigtasCheckAI/ })
      .tap();
    await expect(page).toHaveURL(/projects\/flood-monitoring$/);
  });
});
