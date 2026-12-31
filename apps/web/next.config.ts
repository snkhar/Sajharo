import type { NextConfig } from "next";
import path from "node:path";
import { fileURLToPath } from "node:url";

const appDir = path.dirname(fileURLToPath(import.meta.url));
const workspaceRoot = path.join(appDir, "../..");

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  outputFileTracingRoot: workspaceRoot,
  transpilePackages: [
    "@kaamsathi/api",
    "@kaamsathi/shared",
    "@kaamsathi/types",
    "@kaamsathi/validation",
  ],
  // Pages from the earlier site, before workers and customers dealt with each other directly.
  async redirects() {
    return [
      { source: "/home-services", destination: "/workers", permanent: true },
      { source: "/daily-wage-labour", destination: "/post-a-job", permanent: true },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
