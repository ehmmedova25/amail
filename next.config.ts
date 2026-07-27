import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // TODO: replace with the real API/CDN hostname(s) once the backend
    // domain is known, instead of allowing any https host.
    remotePatterns: [{ protocol: "https", hostname: "**" }],
  },
};

export default nextConfig;
