/// <reference types="vitest/config" />
import { resolve } from "node:path";
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [vue()],
  build: {
    lib: {
      entry: resolve(import.meta.dirname, "src/index.ts"),
      formats: ["es"],
      fileName: "tabstop-ui",
    },
    rolldownOptions: {
      external: ["vue"],
    },
  },
  test: {
    environment: "jsdom",
  },
});
