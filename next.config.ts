import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep the old francine.design (Framer) addresses working.
  async redirects() {
    return [
      { source: "/casestudy-1", destination: "/works/sheridan-chatbot", permanent: true },
      { source: "/casestudy-2", destination: "/works/safeguard", permanent: true },
    ];
  },
};

export default nextConfig;
