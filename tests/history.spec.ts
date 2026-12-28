import { expect, test } from "@playwright/test";

const content = process.env.TEST_CONTENT;

test("education shows the degree, expected graduation and focus areas", async ({
  page,
}) => {
  test.skip(!!content);
  await page.goto("/#education");
  const education = page.getByRole("region", { name: "Education" });
  for (const width of [1280, 320]) {
    await page.setViewportSize({ width, height: 800 });
    for (const text of [
      "Bachelor of Science in Information Technology",
      "EARIST · Manila, Philippines",
      "2023–2027 (Expected)",
      "Focus areas include full-stack development, mobile applications, and applied AI.",
    ]) {
      await expect(education.getByText(text, { exact: true })).toBeVisible();
    }
    expect(
      await education.evaluate((el) => el.scrollWidth),
    ).toBeLessThanOrEqual(width);
  }
});

test("recruiters can scan work from newest to oldest", async ({ page }) => {
  test.skip(content !== "full");
  await page.goto("/");
  await page
    .getByRole("navigation", { name: "Primary" })
    .getByRole("link", { name: "Experience" })
    .click({ timeout: 5000 });
  const work = page.getByRole("region", { name: "Experience" });
  await expect(work).toBeFocused();
  await expect(work.getByRole("heading", { level: 2 })).toHaveText(
    "Experience",
  );
  await expect(work.getByRole("heading", { level: 3 })).toHaveText([
    "Web developer",
    "Mobile developer",
    "Engineering intern",
  ]);
  await expect(work.getByRole("listitem")).toHaveText([
    /Employment.*Example Studio.*Jan 2025.*Present.*Built a booking form/,
    /Freelance.*Example Shop.*Mar 2024.*Nov 2024.*Added order tracking/,
    /Internship.*Example Lab.*Jun 2023.*Aug 2023.*Tested the reporting API/,
  ]);
});

test("visitors can scan education and reach a credential by keyboard", async ({
  page,
}) => {
  test.skip(content !== "full");
  await page.goto("/");
  const education = page.getByRole("region", { name: "Education" });
  await expect(education.getByRole("heading", { level: 2 })).toHaveText(
    "Education",
  );
  await expect(education.getByRole("heading", { level: 3 })).toHaveText(
    "BS Computing",
  );
  await expect(education).toContainText("Example College");
  await expect(education).toContainText("2023");
  const nav = page.getByRole("navigation", { name: "Primary" });
  await expect(nav.getByRole("link", { name: "Education" })).toHaveAttribute(
    "href",
    "/#education",
  );
  await nav.getByRole("link", { name: "Certifications" }).press("Enter");
  const certificates = page.getByRole("region", { name: "Certifications" });
  await expect(certificates).toBeFocused();
  await expect(certificates.getByRole("heading", { level: 2 })).toHaveText(
    "Certifications",
  );
  await expect(certificates.getByRole("heading", { level: 3 })).toHaveText(
    "Web accessibility",
  );
  await expect(certificates).toContainText("Example Institute");
  await page.keyboard.press("Tab");
  const credential = certificates.getByRole("link", {
    name: "Web accessibility",
  });
  await expect(credential).toBeFocused();
  await expect(credential).toHaveAttribute(
    "href",
    "https://example.org/credentials/123",
  );
});

test("incomplete histories omit empty destinations and unusable links", async ({
  page,
}) => {
  test.skip(content !== "partial");
  await page.goto("/");
  for (const name of ["Experience", "Education"]) {
    await expect(page.getByRole("region", { name })).toHaveCount(0);
    await expect(page.getByRole("link", { name, exact: true })).toHaveCount(0);
  }
  await page
    .getByRole("link", { name: "Certifications" })
    .click({ timeout: 5000 });
  const certificates = page.getByRole("region", { name: "Certifications" });
  await expect(certificates.getByRole("heading", { level: 3 })).toHaveText([
    "Web accessibility",
    "Mobile testing",
  ]);
  await expect(certificates.getByRole("link")).toHaveCount(0);
});

test("published pages exclude sample history", async ({ page }) => {
  test.skip(!!content);
  await page.goto("/");
  await expect(page.locator("body")).not.toContainText(
    /Example (Studio|Lab|Shop|College|Institute)/,
  );
});
