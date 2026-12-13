import { defineConfig, devices } from "@playwright/test";

/**
 * Smoke tests against the production build (`next build` must run first).
 * They never place an order: checkout is exercised up to the server's price
 * check, which rejects before anything is written to Supabase or Stripe.
 */
const PORT = 3100;

/**
 * While the coming soon gate is on, every page is rewritten to /coming-soon.
 * CI sets PREVIEW_ACCESS_KEY (a throwaway value, only for the test server) so
 * the tests can carry the bypass cookie and reach the real store pages.
 */
const previewKey = process.env.PREVIEW_ACCESS_KEY?.trim();

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["github"], ["list"]] : "list",
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: "retain-on-failure",
    ...(previewKey && {
      storageState: {
        cookies: [
          {
            name: "tt_preview_ok",
            value: previewKey,
            domain: "localhost",
            path: "/",
            expires: -1,
            httpOnly: true,
            secure: false,
            sameSite: "Lax" as const,
          },
        ],
        origins: [],
      },
    }),
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
  webServer: {
    command: `npm run start -- --port ${PORT}`,
    url: `http://localhost:${PORT}/api/products`,
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
});
