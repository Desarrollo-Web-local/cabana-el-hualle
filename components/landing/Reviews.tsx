import type { Review } from "@/lib/content";
import { PLACEHOLDER_REVIEWS, REVIEW_CATEGORIES, type Site } from "@/lib/site";
import { Stars } from "@/components/Icons";
import ReviewModal from "./ReviewModal";

type Item = { id: string; text: string; name: string; detail: string };

const SHOWN = 4;

/** Reseñas aprobadas en Supabase primero; si faltan, se completan con las de ejemplo */
function buildItems(approved: Review[]): Item[] {
  const real: Item[] = approved.map((r) => ({
    id: r.id,
    text: r.comment,
    name: r.name,
    detail: r.stay_date ?? "",
  }));
  // TODO: reemplazar por reseñas reales (PLACEHOLDER_REVIEWS en lib/site.ts)
  const placeholders: Item[] = PLACEHOLDER_REVIEWS.map((r) => ({
    id: r.id,
    text: r.text,
    name: r.name,
    detail: `${r.city}, ${r.month}`,
  }));
  return [...real, ...placeholders].slice(0, SHOWN);
}

/** Lo que dicen quienes ya descansaron aquí: resumen centrado y 4 reseñas */
export default function Reviews({ site, reviews }: { site: Site; reviews: Review[] }) {
  const { rating, reviews: count } = site.host;
  const items = buildItems(reviews);

  return (
    <section id="resenas" aria-labelledby="resenas-titulo" className="bg-hueso py-20 md:py-28">
      <div className="wrap">
        <h2 id="resenas-titulo" className="mx-auto max-w-[20ch] text-center text-42 md:text-52">
          Lo que dicen quienes ya descansaron aquí
        </h2>

        {/* Resumen */}
        <div className="mx-auto mt-12 flex max-w-[640px] flex-col items-center md:mt-14">
          <p className="font-display text-66 leading-none md:text-84">{rating}</p>
          <div className="mt-4 flex items-center gap-3">
            <Stars value={Number(rating) || 5} size={18} />
            <span className="text-17">{count} reseñas</span>
          </div>

          <dl className="mt-10 grid w-full gap-x-10 gap-y-4 sm:grid-cols-2">
            {REVIEW_CATEGORIES.map((c) => (
              <div key={c.label} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1.5">
                <dt className="text-17">{c.label}</dt>
                <dd className="text-17 font-semibold tabular-nums">{c.score.toFixed(1)}</dd>
                <dd className="col-span-2 h-1 overflow-hidden rounded-full bg-piedra/40" aria-hidden>
                  <span className="block h-full rounded-full bg-roble" style={{ width: `${(c.score / 5) * 100}%` }} />
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Reseñas: 2×2 en desktop, carrusel con scroll-snap en móvil */}
        <ul
          aria-label="Reseñas de huéspedes"
          tabIndex={0}
          className="no-scrollbar -mx-[clamp(1.25rem,5vw,4rem)] mt-14 flex snap-x snap-mandatory scroll-px-[clamp(1.25rem,5vw,4rem)] gap-6 overflow-x-auto px-[clamp(1.25rem,5vw,4rem)] md:mx-0 md:mt-20 md:grid md:grid-cols-2 md:gap-x-12 md:gap-y-12 md:overflow-visible md:px-0"
        >
          {items.map((r) => (
            <li key={r.id} className="w-[85%] shrink-0 snap-start border-t border-piedra pt-6 md:w-auto">
              <figure>
                <blockquote>
                  <p className="text-17 leading-relaxed md:text-21 md:leading-snug">{r.text}</p>
                </blockquote>
                <figcaption className="mt-5 text-17">
                  <span className="font-semibold">{r.name}</span>
                  {r.detail && <span className="text-coigue/75">, {r.detail}</span>}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 md:mt-16">
          {site.airbnbUrl && (
            <a href={site.airbnbUrl} target="_blank" rel="noopener noreferrer" className="link py-2 text-17">
              Ver todas en Airbnb<span className="sr-only"> (se abre en una pestaña nueva)</span>
            </a>
          )}
          <ReviewModal />
        </div>
      </div>
    </section>
  );
}
