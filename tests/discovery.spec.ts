import { expect, test } from "@playwright/test";

const full = process.env.TEST_CONTENT === "full";
const partial = process.env.TEST_CONTENT === "partial";
const origin = new URL(process.env.SITE_URL ?? "http://localhost:3000").origin;

test("crawlers find exactly the published pages", async ({ request, page }) => {
  const robots = await request.get("/robots.txt");
  expect(robots.status()).toBe(200);
  expect(await robots.text()).toContain(`Sitemap: ${origin}/sitemap.xml`);
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  const urls = Array.from(
    (await sitemap.text()).matchAll(/<loc>(.*?)<\/loc>/g),
    (match) => match[1],
  );
  await page.goto("/");
  const destinations = await page
    .locator('a[href^="/projects/"], a[href^="/writing/"]')
    .evaluateAll((links) => links.map((link) => link.getAttribute("href")));
  const fixturePaths = [
    "/",
    "/projects",
    "/certifications",
    "/projects/crimson",
    "/projects/marikina-market-ticketing",
    "/projects/agri-agent",
    "/projects/flood-monitoring",
    ...(partial ? [] : ["/projects/enrollment-system"]),
    ...(full ? ["/writing/scroll-position", "/writing/keyboard-shortcut"] : []),
  ];
  const paths =
    full || partial
      ? fixturePaths
      : ["/", "/projects", "/certifications", ...new Set(destinations)];
  expect(urls.sort()).toEqual(paths.map((path) => origin + path).sort());
  for (const url of urls) {
    expect(
      (await request.get(new URL(url).pathname, { maxRedirects: 0 })).status(),
    ).toBe(200);
  }
});

test("shared pages identify their content and serve distinct preview images", async ({
  page,
  request,
}) => {
  const pages = [
    [
      "/",
      "Kian Salaysay — Full-Stack Developer",
      "I build websites, mobile apps, and software that simplify everyday work.",
      "ProfilePage",
    ],
    [
      "/projects/agri-agent",
      "PoultryPilot — Kian Salaysay",
      "An AI-powered mobile application that helps poultry farmers track flock growth, compare feed costs, and anticipate market changes with 14-day price forecasts and an AI assistant.",
      "Article",
    ],
    ...(full
      ? [
          [
            "/writing/scroll-position",
            "Testing scroll position",
            "How to measure a long page.",
            "TechArticle",
            "2026-01-12",
          ],
          [
            "/writing/keyboard-shortcut",
            "A keyboard shortcut",
            "Moving to the end of a page.",
            "BlogPosting",
            "2026-01-10",
          ],
        ]
      : []),
  ];
  const images = new Set<string>();
  for (const [path, title, description, type, date] of pages) {
    await page.goto(path);
    await expect(page).toHaveTitle(title);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      "content",
      description,
    );
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      origin + path,
    );
    const og = (field: string) => page.locator(`meta[property="og:${field}"]`);
    for (const [field, value] of Object.entries({
      title,
      description,
      url: origin + path,
    })) {
      await expect(og(field)).toHaveAttribute("content", value);
    }
    const data = JSON.parse(
      (await page
        .locator('script[type="application/ld+json"]')
        .textContent()) ?? "null",
    );
    expect(data).toMatchObject({
      "@type": type,
      url: origin + path,
      description,
    });
    expect((path === "/" ? data.mainEntity : data.author).name).toBe(
      "Kian Salaysay",
    );
    if (date) expect(data.datePublished).toBe(date);
    const image = new URL((await og("image").getAttribute("content"))!);
    expect(image.origin).toBe(origin);
    const response = await request.get(image.pathname + image.search);
    expect(response.headers()["content-type"]).toContain("image/png");
    const png = await response.body();
    expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([1200, 630]);
    images.add(png.toString("base64"));
  }
  expect(images.size).toBe(pages.length);
});

test("unpublished content has no share image", async ({ request }) => {
  expect((await request.get("/share/writing-unfinished.png")).status()).toBe(
    404,
  );
  if (partial) {
    expect(
      (await request.get("/share/projects-enrollment-system.png")).status(),
    ).toBe(404);
  }
});

test("public pages, metadata and search exclude controlled test materials", async ({
  page,
  request,
}) => {
  test.skip(!!process.env.TEST_CONTENT);
  const fixtures =
    /Private draft|Testing scroll position|A keyboard shortcut|profile-fixture|inquiries@example\.com|Example (Lab|Studio|Shop|Institute|College)|VS Code on Linux|lorem ipsum|coming soon/i;
  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const [, url] of sitemap.matchAll(/<loc>(.*?)<\/loc>/g)) {
    const path = new URL(url).pathname;
    const response = await page.goto(path);
    expect(await response!.text(), path).not.toMatch(fixtures);
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      url,
    );
    await page.getByRole("button", { name: "Search portfolio" }).click();
    await expect(page.getByRole("option").first()).toBeVisible();
    await expect(page.getByRole("dialog")).not.toContainText(fixtures);
  }
  for (const path of [
    "/writing/scroll-position",
    "/writing/keyboard-shortcut",
    "/share/writing-scroll-position.png",
    "/share/writing-keyboard-shortcut.png",
    "/_next/static/profile/resume.pdf",
    "/_next/static/profile/portrait.svg",
  ]) {
    expect((await request.get(path)).status(), path).toBe(404);
  }
});
