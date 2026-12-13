import { Quote } from "lucide-react";
import type { Review } from "@/lib/content";
import { COPY, PLACEHOLDER_REVIEWS, REVIEW_CATEGORIES, type Site } from "@/lib/site";
import { Stars } from "@/components/Icons";
import ReviewModal from "./ReviewModal";

type Item = { id: string; text: string; name: string; detail: string; rating: number };

const SHOWN = 4;

/** Reseñas aprobadas en Supabase primero; si faltan, se completan con las de ejemplo */
function buildItems(approved: Review[]): Item[] {
  const real: Item[] = approved.map((r) => ({
    id: r.id,
    text: r.comment,
    name: r.name,
    detail: r.stay_date ?? "",
    rating: r.rating,
  }));
  // TODO: reemplazar por reseñas reales (PLACEHOLDER_REVIEWS en lib/site.ts)
  const placeholders: Item[] = PLACEHOLDER_REVIEWS.map((r) => ({
    id: r.id,
    text: r.text,
    name: r.name,
    detail: `${r.city}, ${r.month}`,
    rating: 5,
  }));
  return [...real, ...placeholders].slice(0, SHOWN);
}

/** Reseñas: nota general, barras por categoría y 4 opiniones en tarjetas */
export default function Reviews({ site, reviews }: { site: Site; reviews: Review[] }) {
  const { rating, reviews: count } = site.host;
  const items = buildItems(reviews);
  const { reviews: copy } = COPY;

  return (
    <section id="resenas" aria-labelledby="resenas-titulo" className="bg-ceniza py-20 md:py-28">
      <div className="wrap">
        <div className="mx-auto max-w-3xl text-center" data-reveal>
          <p className="eyebrow">{copy.eyebrow}</p>
          <h2 id="resenas-titulo" className="title-section mt-2">
            {copy.title}
          </h2>
          <div className="mt-6 flex items-center justify-center gap-4">
            <p className="font-display text-52 leading-none font-bold">{rating}</p>
            <div className="text-left">
              <Stars value={Number(rating) || 5} size={20} />
              <p className="mt-1 text-14 text-texto">{count} reseñas de huéspedes</p>
            </div>
          </div>
        </div>

        {/* Notas por categoría */}
        <div className="card mx-auto mt-12 max-w-5xl p-6 md:p-8">
          <dl className="grid grid-cols-1 gap-x-10 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
            {REVIEW_CATEGORIES.map((c) => (
              <div key={c.label} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1.5">
                <dt className="text-14 font-medium">{c.label}</dt>
                <dd className="text-14 font-semibold tabular-nums">{c.score.toFixed(1)} ★</dd>
                <dd className="col-span-2 h-2 overflow-hidden rounded-full bg-lino" aria-hidden>
                  <span className="block h-full rounded-full bg-roble" style={{ width: `${(c.score / 5) * 100}%` }} />
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Opiniones: 2×2 en desktop, una columna en móvil */}
        <ul aria-label="Reseñas de huéspedes" className="mt-10 grid grid-cols-1 gap-5 md:mt-14 md:grid-cols-2 md:gap-6">
          {items.map((r) => (
            <li key={r.id} className="card flex flex-col justify-between p-6 md:p-8">
              <figure className="flex h-full flex-col">
                <Stars value={r.rating} size={16} />
                <blockquote className="mt-4 flex-1">
                  <p className="leading-relaxed text-texto italic">“{r.text}”</p>
                </blockquote>
                <figcaption className="mt-6 flex items-center justify-between gap-4 border-t border-piedra/50 pt-5">
                  <span>
                    <span className="block text-17 font-semibold">{r.name}</span>
                    {r.detail && <span className="block text-14 text-texto">{r.detail}</span>}
                  </span>
                  <Quote size={24} aria-hidden className="shrink-0 text-piedra" />
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 md:mt-12">
          {site.airbnbUrl && (
            <a href={site.airbnbUrl} target="_blank" rel="noopener noreferrer" className="link py-2 text-15">
              Ver todas en Airbnb<span className="sr-only"> (se abre en una pestaña nueva)</span>
            </a>
          )}
          <ReviewModal />
        </div>
      </div>
    </section>
  );
}
