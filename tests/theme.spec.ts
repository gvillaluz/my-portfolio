import { expect, test } from "@playwright/test";

test("keyboard users can override the device theme and return to System", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  const appearance = page.getByRole("group", { name: "Appearance" });
  const github = page.getByRole("link", { name: "GitHub", exact: true });
  const full = process.env.TEST_CONTENT === "full";
  const primary = full ? page.getByRole("link", { name: "View Résumé" }) : github;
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
    await expect(page.locator("body")).toHaveCSS("background-color", background);
    await expect(page.getByRole("heading", { level: 1 })).toHaveCSS(
      "color",
      foreground,
    );
    await expect(primary).toHaveCSS("background-color", foreground);
    await expect(primary).toHaveCSS("color", background);
    if (full) {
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
  const github = page.getByRole("link", { name: "GitHub", exact: true });
  const filters = page.getByRole("button", { name: "Filter by technology" });
  for (const control of [github, filters]) {
    await control.hover();
    await expect(control).toHaveCSS("transition-duration", "0s");
    await expect(control).toHaveCSS("animation-name", "none");
    await expect(control).toHaveCSS("transform", "none");
  }
  await filters.click();
  await expect(
    page.getByRole("button", { name: "Flutter", exact: true }),
  ).toBeVisible();
});
