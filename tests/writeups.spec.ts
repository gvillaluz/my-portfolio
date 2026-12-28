import { expect, test } from "@playwright/test";

const writeups = [
  [
    "Marikina Market Ticketing",
    "marikina-market-ticketing",
    "warning",
    "Violation Tracking & Penalty Management",
  ],
  ["Crimson", "crimson", "95%", "Movie & TV Streaming"],
  [
    "PoultryPilot",
    "agri-agent",
    "weight",
    "Flock Management & Price Forecasting",
  ],
  [
    "LigtasCheckAI",
    "flood-monitoring",
    "seven",
    "Flood Monitoring & Prediction",
  ],
  [
    "ACSHS Enrollment System",
    "enrollment-system",
    "remainder",
    "Student Registration & Class Assignment",
  ],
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
      projects.getByRole("heading", { name: "ACSHS Enrollment System" }),
    ).toBeVisible();
    await expect(
      projects.getByRole("link", {
        name: "ACSHS Enrollment System",
        exact: true,
      }),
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
    for (const [title, id, detail, subtitle] of writeups) {
      if (partial && id === "enrollment-system") continue;
      await expect(
        projects.locator("#" + id).getByText(subtitle, { exact: true }),
      ).toBeVisible();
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
      await expect(article.getByText(subtitle, { exact: true })).toBeVisible();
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

for (const width of [320, 1280]) {
  test(`Marikina workflow and engineering details at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/projects/marikina-market-ticketing");
    const article = page.getByRole("article");
    await expect(article).toContainText(
      "Handover to the Marikina City Public Market Office is pending",
    );
    await expect(article.getByRole("img")).toHaveCount(3);
    await article.locator("img").evaluateAll((images: HTMLImageElement[]) =>
      Promise.all(
        images.map((img) => {
          img.loading = "eager";
          return img.decode();
        }),
      ),
    );
    for (const label of [
      "System architecture",
      "How I trained the classifier",
      "How the system ranks market sections",
    ]) {
      const toggle = article.getByText(label, { exact: true });
      await toggle.press("Enter");
      await expect(toggle.locator("..")).toHaveJSProperty("open", true);
    }
    await expect(
      article.getByText("View training code", { exact: false }),
    ).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
  });
}

for (const width of [320, 1280]) {
  test(`LigtasCheckAI explains forecast limits at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/projects/flood-monitoring");
    const article = page.getByRole("article");
    await expect(
      article.getByText(/^Calibrating(…|\.\.\.)$/, { exact: true }),
    ).toBeVisible();
    await expect(article).toContainText("academic prototype");
    const panels = article.locator("details");
    await expect(panels).toHaveCount(3);
    for (const panel of await panels.all()) {
      await panel.locator("summary").press("Enter");
      await expect(panel).toHaveJSProperty("open", true);
    }
    await expect(article.getByText(/two LSTM layers/)).toBeVisible();
    await expect(article.getByText(/at least 54 records/)).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
  });
}

for (const width of [320, 1280]) {
  test(`PoultryPilot explains farm records and estimates at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/projects/agri-agent");
    const article = page.getByRole("article");
    await expect(article).toContainText("uses sample prices");
    await expect(article).toContainText("₱200 less for the week");
    const images = article.locator("img");
    await expect(images).toHaveCount(2);
    for (const image of await images.all()) {
      await image.scrollIntoViewIfNeeded();
      await image.evaluate((img: HTMLImageElement) => img.decode());
    }
    const panels = article.locator("details");
    await expect(panels).toHaveCount(3);
    for (const panel of await panels.all()) {
      await panel.locator("summary").press("Enter");
      await expect(panel).toHaveJSProperty("open", true);
    }
    await expect(article.getByText(/linear programming/)).toBeVisible();
    await expect(article.getByText(/lower and upper bounds/)).toBeVisible();
    await expect(article.getByText(/leaves out Prophet/)).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
  });
}

for (const width of [320, 1280]) {
  test(`Crimson explains playback and local history at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/projects/crimson");
    const article = page.getByRole("article");
    await expect(article).toContainText("React with AI assistance");
    await expect(article).toContainText("Since you watched");
    await expect(article.locator('a[href="https://movie-streamer-six.vercel.app/"]')).toBeVisible();
    await expect(article.getByRole("img")).toHaveCount(2);
    const panels = article.locator("details");
    await expect(panels).toHaveCount(3);
    for (const panel of await panels.all()) {
      await panel.locator("summary").press("Enter");
      await expect(panel).toHaveJSProperty("open", true);
    }
    await expect(article.getByText(/fewer than four/)).toBeVisible();
    await expect(article.getByText(/intentional rewind/)).toBeVisible();
    await expect(article.getByText(/20 unfinished titles/)).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
  });
}

for (const width of [320, 1280]) {
  test(`ACSHS explains class sizes and reassignment at ${width}px`, async ({
    page,
  }) => {
    test.skip(partial, "Enrollment is unpublished in the partial fixture");
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/projects/enrollment-system");
    const article = page.getByRole("article");
    await expect(article).toContainText("35 and 34");
    await expect(article).toContainText("24, 23 and 23");
    await expect(article).toContainText("all sections for the active school year");
    await expect(article).toContainText("High School is pending");
    const overview = article.getByRole("img", { name: /Enrollment overview/ });
    await overview.scrollIntoViewIfNeeded();
    await overview.evaluate((img: HTMLImageElement) => img.decode());
    const panels = article.locator("details");
    await expect(panels).toHaveCount(3);
    for (const panel of await panels.all()) {
      await panel.locator("summary").press("Enter");
      await expect(panel).toHaveJSProperty("open", true);
    }
    await expect(article.getByText(/SF9 report card/)).toBeVisible();
    await expect(article.getByText(/round-robin order/)).toBeVisible();
    await expect(article.getByText(/rolls back the changes/)).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
  });
}
