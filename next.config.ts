import createMDX from "@next/mdx";
import type { NextConfig } from "next";

const config: NextConfig = {
  distDir: process.env.PORTFOLIO_TEST_BUILD === "1" ? ".next-test" : ".next",
};

export default createMDX()(config);
