import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The shared packages ship TypeScript source.
  transpilePackages: ["@spletne/guard", "@spletne/content"],
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
};

export default nextConfig;
