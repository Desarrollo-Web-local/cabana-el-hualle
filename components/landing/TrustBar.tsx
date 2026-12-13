import { Car, Flame, KeyRound, Star, Waves, type LucideIcon } from "lucide-react";
import { BADGES, TRUST_ITEMS, type Site } from "@/lib/site";

const ICONS: Record<(typeof TRUST_ITEMS)[number]["icon"], LucideIcon> = {
  star: Star,
  waves: Waves,
  car: Car,
  flame: Flame,
  key: KeyRound,
};

const showRating = BADGES.find((b) => b.id === "rating")?.mostrar ?? false;

/**
 * Barra de confianza bajo la portada: 5 ítems con ícono, título y detalle.
 * El relleno inferior extra es donde se monta la tarjeta del buscador (#reservar).
 */
export default function TrustBar({ site }: { site: Site }) {
  type Item = { icon: keyof typeof ICONS; title: string; detail: string };
  const items = TRUST_ITEMS.flatMap((item): Item[] => {
    if (item.icon === "star")
      return showRating
        ? [{ icon: item.icon, title: `${site.host.rating} de 5`, detail: `${site.host.reviews} reseñas de huéspedes` }]
        : [];
    return [{ ...item }];
  });

  return (
    <div className="border-b border-piedra/40 bg-hueso pt-6 pb-14 md:pb-16">
      <div className="wrap">
        <ul
          aria-label="Lo esencial de la cabaña"
          className="grid grid-cols-2 gap-x-4 gap-y-5 text-center md:grid-cols-5 md:gap-0 md:divide-x md:divide-piedra/50"
        >
          {items.map(({ icon, title, detail }, i) => {
            const Icon = ICONS[icon];
            const lastOdd = i === items.length - 1 && items.length % 2 === 1;
            return (
              <li key={icon} className={`flex flex-col items-center px-2 ${lastOdd ? "col-span-2 md:col-span-1" : ""}`}>
                <Icon
                  size={22}
                  strokeWidth={1.75}
                  aria-hidden
                  className="text-roble"
                  {...(icon === "star" ? { fill: "currentColor" } : {})}
                />
                <span className="mt-1.5 text-15 leading-snug font-semibold">{title}</span>
                <span className="text-14 leading-snug text-texto">{detail}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
