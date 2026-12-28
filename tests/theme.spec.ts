import { expect, test } from "@playwright/test";

test("keyboard users can override the device theme and return to System", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  const appearance = page.getByRole("group", { name: "Appearance" });
  const github = page
    .getByRole("region", { name: "About", exact: true })
    .getByRole("link", { name: "GitHub", exact: true });
  const resume = page.getByRole("link", { name: "View Résumé" });
  const hasResume = await resume.isVisible();
  const primary = page.getByRole("link", { name: /View Projects/ });
  const light = ["rgb(250, 250, 250)", "rgb(24, 24, 24)"] as const;
  const dark = ["rgb(18, 18, 18)", "rgb(245, 245, 245)"] as const;

  async function checkTheme(
    name: string,
    [background, foreground]: readonly [string, string],
  ) {
    const choice = appearance.getByRole("radio", { name });
    await expect(choice).toBeChecked();
    await expect(choice).toBeFocused();
    await expect(choice).toHaveCSS("background-color", foreground);
    await expect(choice).toHaveCSS("outline-style", "solid");
    await expect(choice).toHaveCSS("outline-color", foreground);
    await expect(page.locator("body")).toHaveCSS(
      "background-color",
      background,
    );
    await expect(page.getByRole("heading", { level: 1 })).toHaveCSS(
      "color",
      foreground,
    );
    await expect(primary).toHaveCSS("background-color", foreground);
    await expect(primary).toHaveCSS("color", background);
    if (hasResume) {
      await expect(github).toHaveCSS("color", foreground);
      await expect(github).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
    }
  }

  await expect(appearance).toBeVisible();
  for (let i = 0; i < 20; i++) {
    await page.keyboard.press("Tab");
    if (await appearance.locator(":focus").count()) break;
  }
  await checkTheme("System", dark);
  await page.keyboard.press("ArrowRight");
  await checkTheme("Light", light);
  await page.emulateMedia({ colorScheme: "light" });
  await page.emulateMedia({ colorScheme: "dark" });
  await checkTheme("Light", light);
  await page.keyboard.press("ArrowRight");
  await page.emulateMedia({ colorScheme: "light" });
  await checkTheme("Dark", dark);
  await page.keyboard.press("ArrowRight");
  await checkTheme("System", light);
  await page.emulateMedia({ colorScheme: "dark" });
  await checkTheme("System", dark);
});

test("reduced motion keeps profile and filter interactions immediate", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const github = page
    .getByRole("region", { name: "About", exact: true })
    .getByRole("link", { name: "GitHub", exact: true });
  const filters = page.getByRole("button", { name: "Filter by technology" });
  for (const control of [github, filters]) {
    await control.hover();
    await expect(control).toHaveCSS("transition-duration", "0s");
    await expect(control).toHaveCSS("animation-name", "none");
    await expect(control).toHaveCSS("transform", "none");
  }
  await page.getByRole("button", { name: "Search portfolio" }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toHaveCSS("opacity", "1");
  expect(
    await dialog.evaluate((element) => element.getAnimations().length),
  ).toBe(0);
  await page.keyboard.press("Escape");
  await filters.click();
  await expect(
    page
      .getByRole("region", { name: "Projects" })
      .getByRole("button", { name: "Flutter", exact: true }),
  ).toBeVisible();
});

test("appearance follows the reader through a project and reload", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  const dark = page.getByRole("radio", { name: "Dark" });
  await dark.check();
  await page.getByRole("link", { name: "PoultryPilot", exact: true }).click();
  await expect(page).toHaveURL("/projects/agri-agent");
  await expect(dark).toBeChecked();
  await page.reload();
  await expect(dark).toBeChecked();
  await expect(page.locator("body")).toHaveCSS(
    "background-color",
    "rgb(18, 18, 18)",
  );
  await page.getByRole("radio", { name: "System" }).check();
  await page.getByRole("link", { name: "Back to projects" }).click();
  await expect(page).toHaveURL("/#projects");
  await expect(page.getByRole("radio", { name: "System" })).toBeChecked();
  await expect(page.locator("body")).toHaveCSS(
    "background-color",
    "rgb(250, 250, 250)",
  );
});

test("appearance remains usable when storage is blocked", async ({ page }) => {
  const errors: Error[] = [];
  page.on("pageerror", (error) => errors.push(error));
  await page.addInitScript(() => {
    Object.defineProperty(window, "localStorage", {
      get() {
        throw new DOMException("Storage disabled", "SecurityError");
      },
    });
  });
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  await expect(page.getByRole("radio", { name: "System" })).toBeChecked();
  await page.getByRole("radio", { name: "Light" }).check();
  await expect(page.locator("body")).toHaveCSS(
    "background-color",
    "rgb(250, 250, 250)",
  );
  await page.getByRole("radio", { name: "System" }).check();
  await expect(page.locator("body")).toHaveCSS(
    "background-color",
    "rgb(18, 18, 18)",
  );
  expect(errors).toEqual([]);
});
