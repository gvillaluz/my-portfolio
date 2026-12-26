import { expect, type Locator } from "@playwright/test";

export async function tabTo(target: Locator, key: "Tab" | "Shift+Tab" = "Tab") {
  const page = target.page();
  await expect(target).toBeVisible();
  for (let i = 0; i < 30; i++) {
    await page.keyboard.press(key);
    if (await target.evaluate((el) => el === document.activeElement)) break;
  }
  await expect(target).toBeFocused();
  await expect(target).toBeInViewport();
  await expect(target).toHaveCSS("outline-style", "solid");
}
