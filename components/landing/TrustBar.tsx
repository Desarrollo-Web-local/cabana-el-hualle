import { Car, Flame, KeyRound, Star, Waves, type LucideIcon } from "lucide-react";
import { BADGES, TRUST_ITEMS, ratingLabel, type Site } from "@/lib/site";

const ICONS: Record<(typeof TRUST_ITEMS)[number]["icon"], LucideIcon> = {
  star: Star,
  waves: Waves,
  car: Car,
  flame: Flame,
  key: KeyRound,
};

const showRating = BADGES.find((b) => b.id === "rating")?.mostrar ?? false;

/**
 * Franja delgada bajo la portada. Una línea en desktop; en móvil se desliza en horizontal.
 * El margen inferior extra en desktop es donde se monta la tarjeta del buscador (#reservar).
 */
export default function TrustBar({ site }: { site: Site }) {
  type Item = { icon: keyof typeof ICONS; text: string };
  const items = TRUST_ITEMS.flatMap((item): Item[] => {
    if (item.icon === "star") return showRating ? [{ icon: item.icon, text: ratingLabel(site) }] : [];
    return [{ icon: item.icon, text: item.text }];
  });

  return (
    <div className="bg-ceniza md:pb-12">
      <div className="wrap">
        <ul
          aria-label="Lo esencial de la cabaña"
          // En móvil la fila se desliza: el foco permite recorrerla con el teclado
          tabIndex={0}
          className="no-scrollbar -mx-[clamp(1.25rem,5vw,4rem)] flex snap-x gap-x-8 overflow-x-auto scroll-px-[clamp(1.25rem,5vw,4rem)] px-[clamp(1.25rem,5vw,4rem)] py-4 md:mx-0 md:justify-between md:gap-x-6 md:overflow-visible md:px-0 md:py-5"
        >
          {items.map(({ icon, text }) => {
            const Icon = ICONS[icon];
            return (
              <li key={icon} className="flex shrink-0 snap-start items-center gap-2.5 text-17 whitespace-nowrap">
                <Icon
                  size={19}
                  strokeWidth={1.75}
                  aria-hidden
                  className="text-roble"
                  {...(icon === "star" ? { fill: "currentColor" } : {})}
                />
                {text}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
