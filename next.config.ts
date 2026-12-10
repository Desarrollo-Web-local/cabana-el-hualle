import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Las fotos ya se comprimen a WebP en el navegador antes de subirlas
    unoptimized: true,
  },
};

export default nextConfig;
