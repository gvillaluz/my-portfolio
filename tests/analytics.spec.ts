import { expect, test, type Request } from "@playwright/test";

const origin = new URL(process.env.SITE_URL ?? "http://localhost:3000");

test("pageviews report only canonical public content without contact data", async ({
  page,
  context,
  baseURL,
}) => {
  await context.addCookies([
    { name: "visitor", value: "private", url: baseURL! },
  ]);
  const events: Request[] = [];
  await page.route("**/api/event**", (route) => {
    events.push(route.request());
    return route.fulfill({ status: 202, json: {} });
  });
  await page.goto("/?email=inquiries@example.com#contact", {
    referer: "https://example.org/private",
  });
  await expect.poll(() => events.length).toBe(1);
  if (process.env.TEST_CONTENT === "full") {
    await page.getByRole("button", { name: "Copy email" }).click();
  }
  await page.getByRole("link", { name: "PoultryPilot", exact: true }).click();
  await expect.poll(() => events.length).toBe(3);
  expect(events[1].postDataJSON()).toEqual({
    name: "Project click",
    domain: origin.hostname,
    url: origin.origin + "/",
  });
  for (const [index, path] of ["/", "/projects/agri-agent"].entries()) {
    const event = events[index * 2];
    expect(event.url()).toBe(baseURL + "/api/event");
    expect(event.method()).toBe("POST");
    expect(event.postDataJSON()).toEqual({
      name: "pageview",
      domain: origin.hostname,
      url: origin.origin + path,
    });
    expect(await event.headerValue("referer")).toBeNull();
    expect(await event.headerValue("cookie")).toBeNull();
  }
});

test("blocked analytics leaves project navigation usable without page errors", async ({
  page,
}) => {
  const errors: Error[] = [];
  page.on("pageerror", (error) => errors.push(error));
  await page.route("**/api/event", (route) => route.abort("blockedbyclient"));
  const blocked = page.waitForEvent("requestfailed", {
    predicate: (request) => request.url().endsWith("/api/event"),
  });
  await page.goto("/");
  await blocked;
  await page.getByRole("link", { name: "PoultryPilot", exact: true }).click();
  await expect(page.getByRole("article")).toBeVisible();
  await page.getByRole("link", { name: "Back to projects" }).click();
  await expect(page.getByRole("region", { name: "Projects" })).toBeInViewport();
  expect(errors).toEqual([]);
});
