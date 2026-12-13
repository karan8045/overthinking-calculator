import { defineConfig } from "@playwright/test";
export default defineConfig({
  testMatch: "**/*.spec.ts",
  use: {
    baseURL: process.env.TEST_URL || "http://localhost:3193/",
    channel: process.env.BROWSER_CHANNEL || "chrome",
    reducedMotion: "reduce",
  },
  webServer: process.env.TEST_URL
    ? undefined
    : {
        command: "npm run preview -- -l 3193",
        url: "http://localhost:3193",
        reuseExistingServer: true,
      },
});
