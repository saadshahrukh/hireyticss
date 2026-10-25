import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/login",
        destination: "https://app.hireytics.com/auth",
        permanent: true,
      },
      {
        source: "/signup",
        destination: "https://app.hireytics.com/auth",
        permanent: true,
      },
      {
        source: "/sign-in",
        destination: "https://app.hireytics.com/auth",
        permanent: true,
      },
      {
        source: "/sign-up",
        destination: "https://app.hireytics.com/auth",
        permanent: true,
      },
      {
        source: "/auth",
        destination: "https://app.hireytics.com/auth",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
