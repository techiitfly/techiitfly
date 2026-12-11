import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pages are still prerendered as static HTML. The static-export mode was
  // removed so that one small server route (app/api/website-check) can run.
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
