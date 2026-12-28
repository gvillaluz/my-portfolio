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
    await expect(
      services.getByRole("heading", { name, exact: true }),
    ).toBeVisible();
  }
  await expect(services).not.toContainText(/[$₱]|per hour/i);
});

test("missing contact data hides the destination and its actions", async ({
  page,
}) => {
  test.skip(process.env.TEST_CONTENT !== "partial");
  await page.goto("/");
  await expect(page.getByRole("region", { name: "Contact" })).toHaveCount(0);
  await expect(
    page.getByRole("link", {
      name: /^(Contact|Get in Touch|Discuss a Project)$/,
    }),
  ).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Copy email" })).toHaveCount(0);
  await expect(page.getByText(address)).toHaveCount(0);
});

test("clients can reach the quotation email from both entry points", async ({
  page,
}) => {
  test.skip(process.env.TEST_CONTENT === "partial");
  await page.goto("/");
  const contact = page.getByRole("region", { name: "Contact" });
  if (!full && !(await contact.count())) {
    await expect(
      page.getByRole("link", {
        name: /^(Contact|Get in Touch|Discuss a Project)$/,
      }),
    ).toHaveCount(0);
    return;
  }
  const email = contact.getByRole("link", { name: /@/ });
  const inquiry = new URL(
    (await contact
      .getByRole("link", { name: "Start a project inquiry" })
      .getAttribute("href"))!,
  );
  expect(inquiry.searchParams.get("subject")).toBe("Project Inquiry");
  expect(inquiry.searchParams.get("body")).toContain(
    "Estimated budget (optional)",
  );
  const destination = full ? address : await email.innerText();
  expect(destination).toMatch(/^\S+@\S+\.\S+$/);
  for (const name of ["Get in Touch", "Discuss a Project"]) {
    await page.getByRole("link", { name, exact: true }).click();
    await expect(contact).toBeFocused();
    await expect(contact.getByText(/custom quote/i)).toBeVisible();
    await expect(
      contact.getByRole("link", { name: destination }),
    ).toHaveAttribute("href", "mailto:" + destination);
    await page.goto("/");
  }
});

test("copying the quotation email announces success", async ({
  page,
  context,
}) => {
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
  await expect(
    page.getByRole("region", { name: "Contact" }).getByRole("status"),
  ).toHaveText("Email copied.");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    address,
  );
});

test("denied clipboard access leaves the address selectable", async ({
  page,
  context,
}) => {
  test.skip(!full);
  await context.grantPermissions([]);
  await page.goto("/#contact");
  const contact = page.getByRole("region", { name: "Contact" });
  await contact.getByRole("button", { name: "Copy email" }).click();
  await expect(contact.getByRole("status")).toContainText("Select the address");
  await contact.getByRole("link", { name: address }).selectText();
  expect(await page.evaluate(() => window.getSelection()?.toString())).toBe(
    address,
  );
});

for (const touch of [false, true]) {
  test.describe(touch ? "phone service cards" : "desktop service cards", () => {
    test.use({
      hasTouch: touch,
      viewport: { width: touch ? 320 : 1280, height: 800 },
    });
    test("each service offers relevant work and a tailored inquiry", async ({
      page,
      request,
    }) => {
      await page.goto("/#services");
      const services = page.getByRole("region", { name: "Services" });
      await expect(services.getByRole("heading", { name: "How I work" })).toBeVisible();
      await expect(services.getByRole("heading", { level: 4 })).toHaveText([
        "Discussion",
        "Development",
        "Handover",
      ]);
      const cards = services.locator(":scope > ul > li");
      await expect(cards).toHaveCount(5);
      const visited = new Set<string>();
      for (const card of await cards.all()) {
        const service = await card.getByRole("heading").innerText();
        const button = card.locator("summary");
        const links = card.locator("details a");
        if (process.env.TEST_CONTENT !== "partial")
          await expect(
            card.getByRole("link", {
              name: "Inquire by email about " + service,
            }),
          ).toBeVisible();
        await expect(links.first()).toBeHidden();
        if (touch) await button.tap();
        else await button.press("Enter");
        await expect(links.first()).toBeVisible();
        for (const link of await links.all()) {
          const href = (await link.getAttribute("href"))!;
          if (href.startsWith("/projects/")) {
            if (!visited.has(href))
              expect((await request.get(href)).status()).toBe(200);
            visited.add(href);
          } else expect(href).toBe("https://github.com/gvillaluz/my-portfolio");
        }
        if (process.env.TEST_CONTENT === "partial") {
          await expect(card.locator('a[href^="mailto:"]')).toHaveCount(0);
        } else {
          const link = card.getByRole("link", {
            name: "Inquire by email about " + service,
          });
          const url = new URL((await link.getAttribute("href"))!);
          expect(url.protocol).toBe("mailto:");
          expect(url.pathname).toBe(
            full ? address : "kiangabrielsalaysay@gmail.com",
          );
          expect(url.searchParams.get("subject")).toBe(
            "Project Inquiry – " + service,
          );
          expect(url.searchParams.get("body")).toContain("Service: " + service);
        }
        expect(
          await page.evaluate(() => document.documentElement.scrollWidth),
        ).toBeLessThanOrEqual(page.viewportSize()!.width);
      }
      expect(visited.size).toBe(process.env.TEST_CONTENT === "partial" ? 4 : 5);
    });
  });
}

test("contact offers separate drafts for freelance, hiring and general messages", async ({
  page,
}) => {
  test.skip(process.env.TEST_CONTENT === "partial");
  await page.goto("/#contact");
  const contact = page.getByRole("region", { name: "Contact" });
  const about = page.getByRole("region", { name: "About", exact: true });
  await expect(
    contact.getByRole("heading", { name: "Let’s work together" }),
  ).toBeVisible();
  for (const name of ["LinkedIn", "GitHub"]) {
    const href = await about
      .getByRole("link", { name, exact: true })
      .getAttribute("href");
    await expect(
      contact.getByRole("link", { name, exact: true }),
    ).toHaveAttribute("href", href!);
  }
  for (const width of [320, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    for (const [name, subject, phrase] of [
      ["Start a project inquiry", "Project Inquiry", "Project overview"],
      ["Discuss a role", "Job Opportunity", "Job description or link"],
      ["Say hello", "Hello from your portfolio", "wanted to get in touch"],
    ]) {
      const link = contact.getByRole("link", { name, exact: true });
      await expect(link).toBeVisible();
      const draft = new URL((await link.getAttribute("href"))!);
      expect(draft.protocol).toBe("mailto:");
      expect(draft.pathname).toBe(
        full ? address : "kiangabrielsalaysay@gmail.com",
      );
      expect(draft.searchParams.get("subject")).toBe(subject);
      expect(draft.searchParams.get("body")).toContain(phrase);
    }
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
  }
});
