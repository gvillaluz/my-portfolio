import { tabTo } from "./keyboard";
import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";

const full = process.env.TEST_CONTENT === "full";

test("visitors can follow supplied professional profiles", async ({ page }) => {
  await page.goto("/");
  const linkedIn = page
    .getByRole("region", { name: "About", exact: true })
    .getByRole("link", { name: "LinkedIn" });
  if (process.env.TEST_CONTENT === "partial")
    await expect(linkedIn).toHaveCount(0);
  if (!process.env.TEST_CONTENT && (await linkedIn.count())) {
    await expect(linkedIn).toHaveAttribute(
      "href",
      /^https:\/\/www\.linkedin\.com\/in\/[^/]+/,
    );
  }

  for (const [name, url] of [
    ["GitHub", "https://github.com/gvillaluz"],
    ...(full
      ? [["LinkedIn", "https://www.linkedin.com/in/profile-fixture/"]]
      : []),
  ]) {
    await page.route(url, (route) => route.fulfill({ body: name }));
    await page
      .getByRole("region", { name: "About", exact: true })
      .getByRole("link", { name, exact: true })
      .click();
    await expect(page).toHaveURL(url);
    await page.goBack();
  }
});

test("recruiters see only supplied portrait, availability and local time", async ({
  page,
}) => {
  test.skip(!process.env.TEST_CONTENT);
  await page.clock.install({ time: new Date("2026-01-01T00:12:00Z") });
  await page.goto("/");
  const portrait = page.getByRole("img", { name: "Kian Salaysay" });
  const location = page
    .getByRole("region", { name: "About", exact: true })
    .getByText("Manila, Philippines");
  const availability = page
    .getByRole("region", { name: "About", exact: true })
    .getByText("Open to work & freelance opportunities");
  const time = page.getByLabel("Local time");
  if (!full) {
    for (const detail of [portrait, location, availability, time]) {
      await expect(detail).toHaveCount(0);
    }
    return;
  }
  await expect(portrait).toBeVisible();
  await expect(portrait).toHaveJSProperty("complete", true);
  expect(
    await portrait.evaluate((image: HTMLImageElement) => image.naturalWidth),
  ).toBeGreaterThan(0);
  await expect(location).toBeVisible();
  await expect(availability).toBeVisible();
  await expect(time).toHaveText("8:12 AM");
  await page.clock.fastForward(60_000);
  await expect(time).toHaveText("8:13 AM");
});

test("recruiters can preview and download the same supplied résumé", async ({
  page,
}) => {
  await page.goto("/");
  const view = page.getByRole("link", { name: "View Résumé" });
  const download = page.getByRole("link", { name: "Download Résumé" });
  if (
    !full &&
    (process.env.TEST_CONTENT === "partial" || !(await view.count()))
  ) {
    await expect(view).toHaveCount(0);
    await expect(download).toHaveCount(0);
    return;
  }

  await expect(view).toBeVisible();
  await tabTo(download);
  const pending = page.waitForEvent("download");
  await page.keyboard.press("Enter");
  const file = await pending;
  expect(file.suggestedFilename()).toBe("Kian Gabriel V. Salaysay.pdf");
  const bytes = await readFile(await file.path());
  expect(bytes.toString("ascii")).toMatch(/^%PDF-[\s\S]+%%EOF/);
  if (full)
    expect(bytes.toString("ascii")).toContain("Kian Gabriel V. Salaysay");

  await page.goto("/");
  await tabTo(view);
  const preview = page.waitForResponse(file.url());
  await page.keyboard.press("Enter");
  const response = await preview;
  expect(response.ok()).toBe(true);
  expect(response.headers()["content-type"]).toContain("application/pdf");
  expect(response.headers()["content-disposition"] ?? "").not.toMatch(
    /^attachment/,
  );
  expect(await (await page.request.get(response.url())).body()).toEqual(bytes);
});
