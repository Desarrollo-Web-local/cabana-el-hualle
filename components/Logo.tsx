// Logo original de Cabaña El Hualle (public/logo.png, generado con `npm run fotos`).
// Es un círculo claro: funciona sobre la portada, sobre coigue y sobre ceniza.
import Image from "next/image";

export default function Logo({
  size = 48,
  className = "",
  priority = false,
  alt = "Cabaña El Hualle",
}: {
  size?: number;
  className?: string;
  /** Sobre la portada: sin carga diferida (no compite con la foto por la precarga) */
  priority?: boolean;
  alt?: string;
}) {
  return (
    <Image
      src="/logo.png"
      alt={alt}
      width={size}
      height={size}
      loading={priority ? "eager" : "lazy"}
      className={`rounded-full ${className}`}
      style={{ width: size, height: size }}
    />
  );
}
