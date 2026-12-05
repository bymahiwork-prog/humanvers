import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Website screenshots from WordPress mShots are fetched by our own image
  // optimizer, so visitors' browsers never connect to a third party.
  images: {
    remotePatterns: [{ protocol: "https", hostname: "s.wordpress.com", pathname: "/mshots/v1/**" }],
  },
  async redirects() {
    return [{ source: "/aboutus", destination: "/about", permanent: true }];
  },
};

export default nextConfig;
