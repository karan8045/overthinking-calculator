import { test, expect } from "@playwright/test";
test.beforeEach(async ({ page }) => {
  await page.goto("./");
  await page.waitForFunction(() => localStorage.getItem("overthinking-v1"));
});
test("keypad, drama, export, history and preferences", async ({ page }) => {
  const button = (name: string) =>
    page.getByRole("button", { name, exact: true });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: "test-results/desktop.png" });
  await button("Poke calculator eyes").click();
  await expect(page.getByText(/seeing pixels/)).toBeVisible();
  await button("Enable sound").click();
  for (const k of ["2", "+", "2", "="]) await button(k).click();
  await button("Just Give Me the Answer").click();
  await expect(page.locator("output")).toHaveText("4");
  await expect(page.getByText(/47 imaginary/)).toBeVisible();
  await button("Share result").click();
  const download = page.waitForEvent("download");
  await page.getByText("Download PNG").click();
  expect((await download).suggestedFilename()).toBe("overthinking.png");
  await button("Close").click();
  await button("Dark theme").click();
  await page.reload();
  await expect(button("Light theme")).toBeVisible();
  await button("History").click();
  await page.getByText(/Overthinker ·/).click();
  await expect(page.locator("output")).toHaveText("2+2");
  await button("Achievements").click();
  await expect(page.getByText("First thought")).toBeVisible();
});
test("small screen, personalities, errors and secrets", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.screenshot({ path: "test-results/mobile.png" });
  await page.locator("#level").focus();
  await page.keyboard.press("Home");
  for (const m of [
    "Philosopher",
    "Indian Parent",
    "Depressed Calculator",
    "Brainrot",
    "Angry Calculator",
    "Conspiracy Theorist",
    "Flirty Calculator",
    "Corporate Calculator",
    "Normal Calculator",
    "Overthinker",
  ]) {
    await page.locator(".mode").click();
    await page.getByRole("button", { name: m, exact: true }).click();
    await page.keyboard.type("6*7=");
    await expect(page.locator("output")).toHaveText("42");
  }
  for (const [input, value] of [
    ["0/0", "Undefined"],
    ["r-1", "i"],
    ["42", "42"],
    ["1+1", "2"],
  ]) {
    await page.keyboard.press("Escape");
    await page.keyboard.type(input + "=");
    await expect(page.locator("output")).toHaveText(value);
  }
  await expect(page.locator("main")).toHaveClass(/space/);
  await expect(page.getByText(/Burnout warning/)).toBeVisible();
  await expect(page.getByText(/seriously opened/)).toBeVisible();
  expect(
    await page
      .locator(".device")
      .evaluate((el) => el.getBoundingClientRect().right),
  ).toBeLessThanOrEqual(375);
});
test("404 recovery, repeated equals, automatic completion and offline reload", async ({
  page,
  context,
}) => {
  await page.keyboard.type("404=");
  await expect(page.getByText(/Answer Not Found/)).toBeVisible();
  await page.keyboard.type("===");
  await expect(page.locator("output")).toHaveText("404");
  await page.keyboard.type("69=");
  await expect(page.locator("output")).toHaveText("69");
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
  });
  await context.setOffline(true);
  await page.reload();
  await expect(page.locator(".mode")).toBeVisible();
  await page.keyboard.type("1+1====");
  await expect(page.locator("output")).toHaveText("2");
});
test("full motion, cancellation, stress, special results and keyboard", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.keyboard.type("999999*999999=");
  await expect(page.locator(".hot")).toBeVisible();
  await page.keyboard.press("Escape");
  await page.keyboard.type("0/0=");
  await page.locator(".skip").focus();
  await page.keyboard.press("Space");
  await expect(page.locator(".shake")).toBeVisible();
  await expect(page.getByText(/Reality.exe/)).toBeVisible();
  await page.locator("#level").focus();
  await page.keyboard.press("Home");
  await page.keyboard.press("Escape");
  await page.keyboard.type("2+2");
  await page.keyboard.press("Enter");
  await expect(page.locator("output")).toHaveText("4");
  await page.keyboard.type("*3=");
  await expect(page.locator("output")).toHaveText("12");
  await page.keyboard.type("p=");
  await expect(page.locator("output")).toHaveText(/^3\.14159/);
  await page.keyboard.press("?");
  await expect(page.getByRole("dialog")).toBeVisible();
});
