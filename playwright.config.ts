import { defineConfig } from "@playwright/test";

const port = Number(process.env.TEST_PORT ?? 3100);
const baseURL = `http://127.0.0.1:${port}`;

if (!["full", "partial", undefined].includes(process.env.TEST_CONTENT)) {
  throw new Error("TEST_CONTENT must be full, partial or unset");
}

export default defineConfig({
  testDir: "./tests",
  use: { baseURL },
  webServer: {
    env: { PORTFOLIO_TEST_BUILD: "1" },
    command: `npm run build && npm run start -- --hostname 127.0.0.1 --port ${port}`,
    url: baseURL,
    timeout: 180_000,
  },
});
