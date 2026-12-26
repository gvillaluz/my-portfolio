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
    env: { PORTFOLIO_TEST_BUILD: "1", PLAUSIBLE_ENDPOINT: "/api/event" },
    command: [
      "npm run build",
      process.env.TEST_CONTENT === "full" &&
        `node -e "require('node:fs').cpSync('tests/fixtures/profile', '.next-test/static/profile', {recursive:true})"`,
      `npm run start -- --hostname 127.0.0.1 --port ${port}`,
    ].filter(Boolean).join(" && "),
    url: baseURL,
    timeout: 180_000,
  },
});
