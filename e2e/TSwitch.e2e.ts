import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const cases = [
  { name: "Default", story: "default" },
  { name: "Checked", story: "checked" },
  { name: "Disabled", story: "disabled", isDisabled: true },
  { name: "CheckedDisabled", story: "checked-disabled", isDisabled: true },
];

for (const { name, story, isDisabled } of cases) {
  test(`${name} story has no axe violations`, async ({ page }) => {
    await page.goto(
      `/iframe.html?id=components-tswitch--${story}&viewMode=story`,
    );
    const input = page.getByRole("switch", { name: "Email notifications" });
    await input.waitFor({ state: "attached" });

    if (isDisabled) await expect(input).toBeDisabled();

    const results = await new AxeBuilder({ page })
      .include("#storybook-root")
      .analyze();

    expect(results.violations).toEqual([]);
  });
}

test("Tab focuses the input and space checks it", async ({ page }) => {
  await page.goto("/iframe.html?id=components-tswitch--default&viewMode=story");

  const input = page.getByRole("switch", { name: "Email notifications" });
  await input.waitFor({ state: "attached" });

  await page.keyboard.press("Tab");
  await expect(input).toBeFocused();
  await page.keyboard.press("Space");
  await expect(input).toBeChecked();
  await page.keyboard.press("Space");
  await expect(input).not.toBeChecked();
});

test("clicking the track checks it", async ({ page }) => {
  await page.goto("/iframe.html?id=components-tswitch--default&viewMode=story");

  const input = page.getByRole("switch", { name: "Email notifications" });
  await input.waitFor({ state: "attached" });

  await page.locator(".track").click();
  await expect(input).toBeChecked();
});
