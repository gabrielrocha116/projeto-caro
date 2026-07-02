import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  compress: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  experimental: {
    optimizePackageImports: [
      "@react-three/drei",
      "@react-three/postprocessing",
      "react-icons",
      "framer-motion",
    ],
  },
};

export default nextConfig;
