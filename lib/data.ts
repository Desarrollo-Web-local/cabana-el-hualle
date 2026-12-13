import { createPublicClient } from "@/lib/supabase/server";
import { localMedia } from "@/lib/localMedia";
import { CONTENT_DEFAULTS, type Content, type Media, type MediaSection, type Promo, type Review } from "@/lib/content";

export type SiteData = {
  content: Content;
  media: Record<MediaSection, Media[]>;
  promos: Promo[];
  reviews: Review[];
};

const emptyMedia = (): Record<MediaSection, Media[]> => ({
  hero: [],
  espacios: [],
  afuera: [],
  coilaco: [],
  liucura: [],
  entorno: [],
  anfitrion: [],
});

export async function getSiteData(): Promise<SiteData> {
  const supabase = createPublicClient();
  const content: Content = { ...CONTENT_DEFAULTS };
  const media = emptyMedia();
  const withLocalFallback = () => {
    for (const section of Object.keys(media) as MediaSection[]) {
      if (media[section].length === 0) media[section] = localMedia(section);
    }
    return media;
  };
  if (!supabase) return { content, media: withLocalFallback(), promos: [], reviews: [] };

  const [contentRes, mediaRes, promosRes, reviewsRes] = await Promise.all([
    supabase.from("site_content").select("key, value"),
    supabase.from("media").select("*").order("sort_order").order("created_at"),
    supabase.from("pricing_promos").select("*").eq("active", true).order("sort_order").order("created_at"),
    supabase
      .from("reviews")
      .select("id, name, rating, comment, stay_date, approved, created_at")
      .eq("approved", true)
      .order("created_at", { ascending: false })
      .limit(12),
  ]);

  for (const row of contentRes.data ?? []) {
    // Un campo vacío en la BD conserva el vacío solo si no es obligatorio en la landing
    if (typeof row.value === "string") content[row.key] = row.value;
  }
  for (const m of (mediaRes.data ?? []) as Media[]) {
    if (media[m.section]) media[m.section].push(m);
  }

  const today = new Date().toISOString().slice(0, 10);
  const promos = ((promosRes.data ?? []) as Promo[]).filter((p) => !p.valid_until || p.valid_until >= today);

  for (const res of [contentRes, mediaRes, promosRes, reviewsRes]) {
    if (res.error) console.warn("[supabase]", res.error.message);
  }

  return { content, media: withLocalFallback(), promos, reviews: (reviewsRes.data ?? []) as Review[] };
}
