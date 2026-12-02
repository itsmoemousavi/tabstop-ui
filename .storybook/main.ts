import { defineMain } from '@storybook/vue3-vite/node';

export default defineMain({
  "stories": [
    "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"
  ],
  "addons": ["@storybook/addon-a11y"],
  "framework": "@storybook/vue3-vite"
});