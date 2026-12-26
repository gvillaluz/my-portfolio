import { tabTo } from "./keyboard";
import { expect, test } from "@playwright/test";

const full = process.env.TEST_CONTENT === "full";
const address = "inquiries@example.com";

test("clients can compare freelance services", async ({ page }) => {
  await page.goto("/");
  const services = page.getByRole("region", { name: "Services" });
  for (const name of [
    "Websites",
    "Web applications",
    "Mobile applications",
    "API development and integration",
    "Custom business software",
  ]) {
    await expect(services.getByRole("heading", { name, exact: true })).toBeVisible();
  }
  await expect(services).not.toContainText(/[$₱]|per hour/i);
});

test("missing contact data hides the destination and its actions", async ({ page }) => {
  test.skip(process.env.TEST_CONTENT !== "partial");
  await page.goto("/");
  await expect(page.getByRole("region", { name: "Contact" })).toHaveCount(0);
  await expect(
    page.getByRole("link", { name: /^(Contact|Let’s Talk|Discuss a Project)$/ }),
  ).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Copy email" })).toHaveCount(0);
  await expect(page.getByText(address)).toHaveCount(0);
});

test("clients can reach the quotation email from both entry points", async ({ page }) => {
  test.skip(process.env.TEST_CONTENT === "partial");
  await page.goto("/");
  const contact = page.getByRole("region", { name: "Contact" });
  if (!full && !(await contact.count())) {
    await expect(page.getByRole("link", { name: /^(Contact|Let’s Talk|Discuss a Project)$/ })).toHaveCount(0);
    return;
  }
  const email = contact.getByRole("link");
  const destination = full ? address : await email.innerText();
  expect(destination).toMatch(/^\S+@\S+\.\S+$/);
  for (const name of ["Let’s Talk", "Discuss a Project"]) {
    await page.getByRole("link", { name, exact: true }).click();
    await expect(contact).toBeFocused();
    await expect(contact.getByText(/custom quote/i)).toBeVisible();
    await expect(contact.getByRole("link", { name: destination })).toHaveAttribute(
      "href",
      "mailto:" + destination,
    );
    await page.goto("/");
  }
});

test("copying the quotation email announces success", async ({ page, context }) => {
  test.skip(!full);
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  await tabTo(page.getByRole("link", { name: "Services", exact: true }));
  await page.keyboard.press("Enter");
  await tabTo(page.getByRole("link", { name: "Discuss a Project" }));
  await page.keyboard.press("Enter");
  await expect(page.getByRole("region", { name: "Contact" })).toBeFocused();
  await tabTo(page.getByRole("button", { name: "Copy email" }));
  await page.keyboard.press("Space");
  await expect(page.getByRole("region", { name: "Contact" }).getByRole("status"))
    .toHaveText("Email copied.");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(address);
});

test("denied clipboard access leaves the address selectable", async ({ page, context }) => {
  test.skip(!full);
  await context.grantPermissions([]);
  await page.goto("/#contact");
  const contact = page.getByRole("region", { name: "Contact" });
  await contact.getByRole("button", { name: "Copy email" }).click();
  await expect(contact.getByRole("status")).toContainText("Select the address");
  await contact.getByRole("link", { name: address }).selectText();
  expect(await page.evaluate(() => window.getSelection()?.toString())).toBe(address);
});
