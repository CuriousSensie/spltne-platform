import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The shared packages ship TypeScript source.
  transpilePackages: ["@spletne/guard", "@spletne/next-steps"],
  devIndicators: false,
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  experimental: {
    // The next-steps order form sends up to 4 MB of attachments (packages/next-steps/src/files.ts) plus its fields.
    serverActions: { bodySizeLimit: "4.5mb" },
  },
};

export default nextConfig;
