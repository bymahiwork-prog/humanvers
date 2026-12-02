import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: "/aboutus", destination: "/about", permanent: true }];
  },
};

export default nextConfig;
