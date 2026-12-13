import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Las fotos locales (/public/fotos) se optimizan con srcset según `sizes`.
    // Las de Supabase se muestran con `unoptimized` (ya se comprimen en el navegador al subirlas).
    formats: ["image/avif", "image/webp"],
    qualities: [70, 75],
  },
};

export default nextConfig;
