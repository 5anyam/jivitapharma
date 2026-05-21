import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'cms.jivitapharma.co.in' },
      { protocol: 'https', hostname: '*.jivitapharma.co.in' },
    ],
  },
};

export default nextConfig;
