import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  experimental: {
    optimizePackageImports: ["@phosphor-icons/react"],
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
