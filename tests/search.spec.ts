import { expect, test } from "@playwright/test";
import { tabTo } from "./keyboard";

test("keyboard search opens a project and restores focus on dismissal", async ({
  page,
}) => {
  await page.goto("/");
  const home = page.getByRole("link", { name: "Kian Salaysay Home", exact: true });
  const trigger = page.getByRole("button", { name: "Search portfolio" });
  await expect(trigger).toBeEnabled();
  await tabTo(home);
  await page.keyboard.press("Control+k");
  const search = page.getByRole("combobox", { name: "Search portfolio" });
  await expect(search).toBeFocused();
  await search.fill("Market");
  await search.press("Tab");
  await expect(page.getByRole("button", { name: "Close search" })).toBeFocused();
  await page.keyboard.press("Control+k");
  await expect(search).toBeFocused();
  await expect(search).toHaveValue("Market");
  await search.fill("");
  for (const colorScheme of ["light", "dark"] as const) {
    await page.emulateMedia({ colorScheme });
    const hint = await search.evaluate(
      (input) => getComputedStyle(input, "::placeholder").color,
    );
    expect(hint).toBe(
      colorScheme === "light" ? "rgb(96, 96, 96)" : "rgb(170, 170, 170)",
    );
  }
  await search.press("Escape");
  await expect(home).toBeFocused();

  await page.keyboard.press("Meta+k");
  await expect(search).toBeFocused();
  await search.fill("Flood Monitoring");
  await expect(page.getByRole("option", { selected: true })).toContainText(
    "LigtasCheckAI",
  );
  await search.fill("FastAPI");
  await search.press("ArrowDown");
  await expect(page.getByRole("option", { selected: true })).toContainText(
    "PoultryPilot",
  );
  await search.press("ArrowUp");
  await search.press("Enter");
  await expect(page).toHaveURL("/projects/flood-monitoring");
  if (process.env.TEST_CONTENT === "full") {
    await expect(trigger).toBeEnabled();
    await page.keyboard.press("Control+k");
    await search.fill("technical article");
    await search.press("Enter");
    await expect(page).toHaveURL("/writing/scroll-position");
  }
});

test.describe("phone search", () => {
  test.use({ hasTouch: true, viewport: { width: 320, height: 680 } });

  test("readers can move from a project through both writing types and back to a section", async ({
    page,
  }) => {
    await page.goto("/");
    const trigger = page.getByRole("button", { name: "Search portfolio" });
    const search = page.getByRole("combobox");
    await trigger.tap();
    await expect(search).toBeFocused();
    await page.getByRole("button", { name: "Close search" }).tap();
    await expect(trigger).toBeFocused();

    await trigger.tap();
    await search.fill("Poultry");
    await page.getByRole("option", { name: /PoultryPilot/ }).tap();
    await expect(page).toHaveURL("/projects/agri-agent");
    if (process.env.TEST_CONTENT !== "full") return;
    await trigger.tap();
    await expect(
      page.getByRole("option", { name: /Private draft/ }),
    ).toHaveCount(0);
    await search.fill("scroll");
    await page
      .getByRole("option", {
        name: /Testing scroll position.*Technical article/,
      })
      .tap();
    await expect(page).toHaveURL("/writing/scroll-position");
    await trigger.tap();
    await search.fill("learning note");
    await page.getByRole("option", { name: /A keyboard shortcut/ }).tap();
    await expect(page).toHaveURL("/writing/keyboard-shortcut");
    await trigger.tap();
    await search.fill("projects");
    await page.getByRole("option", { name: /Projects/ }).tap();
    await expect(page).toHaveURL("/#projects");
    await expect(
      page.getByRole("region", { name: "Projects" }),
    ).toBeInViewport();
  });
});

test("empty searches explain how to recover and only published destinations return", async ({
  page,
}) => {
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Search portfolio" });
  await trigger.click();
  const search = page.getByRole("combobox");
  await search.fill("Private draft");
  await expect(page.getByRole("option")).toHaveCount(0);
  await expect(page.getByRole("dialog").getByRole("status")).toContainText(
    "No results",
  );
  await page.getByRole("button", { name: "Clear search" }).click();
  await expect(search).toBeFocused();
  await expect(search).toHaveValue("");
  await expect(page.getByRole("option", { name: /About/ })).toBeVisible();
  if (process.env.TEST_CONTENT === "partial") {
    await expect(
      page.getByRole("option", {
        name: /Enrollment System|Writing|Learning note|Technical article/,
      }),
    ).toHaveCount(0);
  }
  await search.press("Escape");
  await expect(trigger).toBeFocused();
  await page.getByRole("link", { name: "About", exact: true }).click();
  await expect(page).toHaveURL("/#about");
});
