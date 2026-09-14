import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  /* config options here */

  // output: 'export',
  // typescript: {
  //   ignoreBuildErrors: true,
  //   tsconfigPath: 'tsconfig.json',
  // },

  // reactStrictMode: true,

  // 修正自動偵測家目錄的 lockfile 問題
  outputFileTracingRoot: path.join(__dirname),

  experimental: {
    agentFeedback: true,

    // Generated upgrade instructions in AGENTS.md
    // agentUpgrade: false
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },

  // Generated AGENTS.md for AI agents
  // agentRules: false,
};

export default nextConfig;
