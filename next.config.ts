import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: '5.imimg.com' },
      { protocol: 'https', hostname: 'measuringtape.in' },
    ],
  },
};

export default nextConfig;
