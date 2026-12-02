import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("Primary story has no axe violations", async ({ page }) => {
  await page.goto("/iframe.html?id=components-tbutton--primary&viewMode=story");
  await page.getByRole("button").waitFor();

  const results = await new AxeBuilder({ page })
    .include("#storybook-root")
    .analyze();

  expect(results.violations).toEqual([]);
});

test("Tab focuses the button, Enter and Space activate the button", async ({
  page,
}) => {
  await page.goto(
    "/iframe.html?id=components-tbutton--click-counter&viewMode=story",
  );
  const locator = page.getByRole("button");
  const counter = page.getByTestId("clicks");

  await locator.waitFor();

  await page.keyboard.press("Tab");

  await expect(locator).toBeFocused();

  await page.keyboard.press("Enter");

  await expect(counter).toHaveText("Clicks: 1");

  await page.keyboard.press("Space");

  await expect(counter).toHaveText("Clicks: 2");
});

test("Mouse click activates the button", async ({ page }) => {
  await page.goto(
    "/iframe.html?id=components-tbutton--click-counter&viewMode=story",
  );

  const counter = page.getByTestId("clicks");

  await page.getByRole("button").click();

  await expect(counter).toHaveText("Clicks: 1");
});

test("Disabled button is not focused with Tab", async ({ page }) => {
  await page.goto(
    "/iframe.html?id=components-tbutton--primary&args=disabled:!true&viewMode=story",
  );

  const locator = page.getByRole("button");

  await locator.waitFor();

  await expect(locator).toBeDisabled();

  await page.keyboard.press("Tab");

  await expect(locator).not.toBeFocused();
});
