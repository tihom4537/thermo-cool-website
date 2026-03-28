import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  // Required for Docker standalone output
  output: "standalone",

  // Fixes Turbopack "multiple lockfiles" warning —
  // tells it this project's root is the website folder, not Downloads/
  experimental: {
    turbo: {
      root: path.resolve(__dirname),
    },
  },

  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
