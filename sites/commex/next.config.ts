import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The shared packages ship TypeScript source.
  transpilePackages: ["@spletne/guard", "@spletne/content", "@spletne/next-steps"],
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  images: {
    // Photos are rendered at quality 80 (see Plate / HeroPlate).
    qualities: [75, 80],
  },
  experimental: {
    // The next-steps order form sends up to 4 MB of attachments (packages/next-steps/src/files.ts) plus its fields.
    serverActions: { bodySizeLimit: "4.5mb" },
  },
};

export default nextConfig;
