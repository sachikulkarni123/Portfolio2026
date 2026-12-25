import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    // The repo retains Cloudflare worker helpers for the original Sites runtime;
    // Vercel only needs the Next.js app bundle.
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
