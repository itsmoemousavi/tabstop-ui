import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  testMatch: "*.e2e.ts",
  forbidOnly: !!process.env.CI,
  use: {
    baseURL: "http://localhost:6006",
  },
  webServer: {
    command: "pnpm storybook --ci",
    url: "http://localhost:6006",
    reuseExistingServer: !process.env.CI,
  },
});
