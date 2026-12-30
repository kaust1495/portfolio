import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pages of the old site. Not permanent, because browsers never forget a permanent one and these addresses may come back.
  redirects: () => [
    { source: "/work/:slug*", destination: "/projects", permanent: false },
    { source: "/about", destination: "/short", permanent: false },
    { source: "/lab", destination: "/projects", permanent: false },
    { source: "/playground", destination: "/games", permanent: false },
  ],
};

export default nextConfig;
