import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      // Photos uploaded from the ARK CATERERS app
      { protocol: "https", hostname: "firebasestorage.googleapis.com", pathname: "/v0/b/ark-caterers.firebasestorage.app/o/**" },
    ],
  },
};

export default nextConfig;
