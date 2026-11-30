import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Shares the order-form rules with the previews (TypeScript source).
  transpilePackages: ["@spletne/next-steps"],
  // The admin is internal; never let it be indexed or framed.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "no-referrer" },
          { key: "X-Content-Type-Options", value: "nosniff" },
        ],
      },
    ];
  },
};

export default nextConfig;
