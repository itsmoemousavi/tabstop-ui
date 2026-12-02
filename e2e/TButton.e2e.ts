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
