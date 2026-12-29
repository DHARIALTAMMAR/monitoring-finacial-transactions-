import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Documents can be 10 MB; the rest is room for the form around them.
  experimental: { serverActions: { bodySizeLimit: "11mb" } },
  turbopack: { root: __dirname },
  // The dev badge covers the phone menu. Errors still show.
  devIndicators: false,
};

export default nextConfig;
