import { expect, test } from "@playwright/test";

test("keyboard users can override the device theme and return to System", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  const appearance = page.getByRole("group", { name: "Appearance" });
  const github = page.getByRole("link", { name: /GitHub/i });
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
    await expect(github).toHaveCSS("background-color", foreground);
    await expect(github).toHaveCSS("color", background);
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
