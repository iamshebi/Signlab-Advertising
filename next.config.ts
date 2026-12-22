import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    return [{ source: "/ras-al-khaimah", destination: "/areas/ras-al-khaimah", permanent: true }];
  },
};

export default nextConfig;
