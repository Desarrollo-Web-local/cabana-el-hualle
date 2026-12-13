import Image from "next/image";
import type { Media } from "@/lib/content";

/**
 * Foto (Supabase o local) que llena su contenedor.
 * Las locales pasan por el optimizador de Next (srcset según `sizes`);
 * las de Supabase ya llegan comprimidas a WebP desde el panel.
 */
export default function Photo({
  media,
  alt,
  className = "",
  sizes = "100vw",
  hero = false,
  imgClassName = "",
  style,
}: {
  media?: Media;
  alt: string;
  className?: string;
  sizes?: string;
  /** Solo la portada: precarga con prioridad alta */
  hero?: boolean;
  imgClassName?: string;
  /** Estilos del contenedor (por ejemplo aspectRatio) */
  style?: React.CSSProperties;
}) {
  if (!media) {
    return <div className={`relative overflow-hidden bg-lino ${className}`} style={style} role="img" aria-label={alt} />;
  }
  const remote = /^https?:\/\//.test(media.url);
  return (
    <div className={`relative overflow-hidden bg-lino ${className}`} style={style}>
      <Image
        src={media.url}
        alt={media.alt || media.caption || alt}
        fill
        sizes={sizes}
        unoptimized={remote}
        {...(hero ? { preload: true, loading: "eager" as const, fetchPriority: "high" as const } : {})}
        className={`object-cover ${imgClassName}`}
        style={media.position ? { objectPosition: media.position } : undefined}
      />
    </div>
  );
}
