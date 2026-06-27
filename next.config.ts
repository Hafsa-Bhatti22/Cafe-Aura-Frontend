import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Root Level Option: Unsplash image security ruleset
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
