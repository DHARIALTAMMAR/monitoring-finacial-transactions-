import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: { root: __dirname },
  // The dev badge covers the phone menu. Errors still show.
  devIndicators: false,
};

export default nextConfig;
