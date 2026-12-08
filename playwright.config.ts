import { defineConfig } from "@playwright/test";

const baseURL = process.env.TOBA_TEST_URL || "http://127.0.0.1:3100";

export default defineConfig({
  testDir: "./tests",
  timeout: 90_000,
  workers: 2,
  use: {
    baseURL,
    channel: process.env.PLAYWRIGHT_CHANNEL,
    reducedMotion: "reduce",
    locale: "id-ID",
  },
  projects: [
    { name: "desktop", use: { viewport: { width: 1440, height: 900 } } },
    { name: "ponsel", use: { viewport: { width: 375, height: 812 }, hasTouch: true, isMobile: true } },
  ],
  webServer: process.env.TOBA_TEST_URL
    ? undefined
    : {
        command: "npm run dev -- --hostname 127.0.0.1 --port 3100",
        url: baseURL,
        reuseExistingServer: !process.env.CI,
      },
});
