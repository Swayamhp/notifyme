import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    domains: ["www.google.com"],
    remotePatterns: [
      {
        protocol: 'https',
        // hostname: 'img.logo.dev',
        hostname: 'media.licdn.com',
      },
    ],
  },

};

export default nextConfig;
