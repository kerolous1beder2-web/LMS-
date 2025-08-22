import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  eslint: {
    // ⚠️ This allows production builds to complete even if there are ESLint errors
    ignoreDuringBuilds: true,
  },

    typescript: {
    // ⚠️ Danger zone: disables type checking during build
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
