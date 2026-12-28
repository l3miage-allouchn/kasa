import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Seules les photos du projet Kasa sont autorisées, pas tout le site d'Amazon.
    remotePatterns: [
      new URL(
        "https://s3-eu-west-1.amazonaws.com/course.oc-static.com/projects/front-end-kasa-project/**",
      ),
    ],
  },
};

export default nextConfig;
