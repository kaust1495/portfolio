import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pages of the old site. Not permanent, because browsers never forget a permanent one and these addresses may come back.
  redirects: () => [
    { source: "/work/:slug*", destination: "/short", permanent: false },
    { source: "/about", destination: "/short", permanent: false },
    { source: "/lab", destination: "/", permanent: false },
    { source: "/playground", destination: "/", permanent: false },
  ],
};

export default nextConfig;
