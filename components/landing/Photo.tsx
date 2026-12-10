import Image from "next/image";
import type { Media } from "@/lib/content";
import { CabinHills } from "@/components/Icons";

/** Foto desde Supabase o un marcador sereno mientras no haya imagen cargada */
export default function Photo({
  media,
  alt,
  className = "",
  priority = false,
  sizes = "100vw",
  dark = false,
  bare = false,
}: {
  media?: Media;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
  dark?: boolean;
  bare?: boolean;
}) {
  if (!media) {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden ${
          dark ? "bg-[#3a5640] text-niebla/40" : "bg-salvia-claro text-bosque/35"
        } ${className}`}
        role="img"
        aria-label={alt}
      >
        {!bare && <CabinHills size={84} />}
      </div>
    );
  }
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        src={media.url}
        alt={media.alt || media.caption || alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
      />
    </div>
  );
}
