// Only Playwright sets PORTFOLIO_TEST_BUILD for its local build and server.
export const testContent =
  process.env.PORTFOLIO_TEST_BUILD === "1" && !process.env.VERCEL
    ? process.env.TEST_CONTENT
    : undefined;
