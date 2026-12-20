import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Las fotos locales (/public/fotos) se optimizan con srcset según `sizes`.
    // Las de Supabase se muestran con `unoptimized` (ya se comprimen en el navegador al subirlas).
    formats: ["image/avif", "image/webp"],
    // 90: solo la portada móvil, que se amplía en pantallas de alta densidad
    qualities: [70, 75, 90],
  },
};

export default nextConfig;
