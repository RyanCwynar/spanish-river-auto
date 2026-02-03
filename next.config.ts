import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/spanish-river-auto",
  assetPrefix: "/spanish-river-auto/",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
