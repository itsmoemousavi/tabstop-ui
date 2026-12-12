import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const cases = [
  { name: "Default", story: "default" },
  { name: "With Hint", story: "with-hint" },
  { name: "With Error", story: "with-error" },
  { name: "Disabled", story: "disabled", isDisabled: true },
];

for (const { name, story, isDisabled } of cases) {
  test(`${name} story has no axe violations`, async ({ page }) => {
    await page.goto(
      `/iframe.html?id=components-ttextfield--${story}&viewMode=story`,
    );
    const input = page.getByLabel("Email");
    await input.waitFor();

    if (isDisabled) await expect(input).toBeDisabled();

    const results = await new AxeBuilder({ page })
      .include("#storybook-root")
      .analyze();

    expect(results.violations).toEqual([]);
  });
}

test("Tab focuses the input and typing updates its value", async ({ page }) => {
  await page.goto(
    "/iframe.html?id=components-ttextfield--default&viewMode=story",
  );

  const input = page.getByLabel("Email");
  await input.waitFor();

  await page.keyboard.press("Tab");

  await expect(input).toBeFocused();

  await page.keyboard.type("Test");

  await expect(input).toHaveValue("Test");
});
