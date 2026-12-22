import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-XSS-Protection", value: "1; mode=block" },
];

const nextConfig: NextConfig = {
  // Turbopack configuration
  turbopack: {
    root: __dirname,
  },
  // Temporary, so taking the Hive down leaves no redirect in a browser. Keep the
  // address equal to HIVE_URL in src/lib/hive.ts: this file cannot import it.
  async redirects() {
    return [{ source: "/hive", destination: "https://hive.honeydrunkstudios.com/hive", permanent: false }];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;

// Exposes Cloudflare bindings to `next dev`; a no-op in production builds.
initOpenNextCloudflareForDev();
