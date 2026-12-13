// Ayudas para ubicar fotos dentro de lo que llega de getSiteData()
// (fotos locales de public/fotos o fotos subidas desde /admin).
import type { Media, MediaSection } from "@/lib/content";

/** Nombre del archivo sin extensión: "/fotos/living.webp" -> "living" */
export function fileOf(m: Media): string {
  return (m.url.split("?")[0].split("/").pop() ?? "").replace(/\.\w+$/, "");
}

/** Todas las fotos del sitio en el orden del lightbox: portada, casa, afuera, ríos y entorno */
const LIGHTBOX_ORDER: MediaSection[] = ["hero", "espacios", "afuera", "coilaco", "liucura", "entorno"];

export function allPhotos(media: Record<MediaSection, Media[]>): Media[] {
  return LIGHTBOX_ORDER.flatMap((s) => media[s]);
}

/**
 * Elige una foto por nombre de archivo para cada posición.
 * Las posiciones sin coincidencia (fotos propias subidas en /admin) se llenan
 * con las fotos que aún no se usaron, en el orden del pool.
 */
export function pickByFiles(pool: Media[], files: readonly string[]): Media[] {
  const used = new Set<string>();
  const picked: (Media | undefined)[] = files.map((file) => {
    const m = pool.find((p) => fileOf(p) === file && !used.has(p.id));
    if (m) used.add(m.id);
    return m;
  });
  const rest = pool.filter((p) => !used.has(p.id));
  return picked.map((m) => m ?? rest.shift()).filter((m): m is Media => !!m);
}
