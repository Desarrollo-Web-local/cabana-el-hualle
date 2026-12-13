import {
  CookingPot,
  Flame,
  Laptop,
  PawPrint,
  SlidersHorizontal,
  SquareParking,
  Trees,
  Tv,
  Utensils,
  Waves,
  Wifi,
  type LucideIcon,
} from "lucide-react";
import { AMENITIES, AMENITY_GROUPS, COPY } from "@/lib/site";
import Modal from "./Modal";

const ICONS: Record<(typeof AMENITIES)[number]["icon"], LucideIcon> = {
  wifi: Wifi,
  laptop: Laptop,
  parking: SquareParking,
  paw: PawPrint,
  tv: Tv,
  pot: CookingPot,
  flame: Flame,
  utensils: Utensils,
  trees: Trees,
  waves: Waves,
};

const TOTAL = AMENITY_GROUPS.reduce((n, g) => n + g.items.length, 0);

/** Comodidades: grilla de tarjetas (1 / 2 / 5 columnas) y modal con el listado completo */
export default function Services() {
  const { services } = COPY;
  return (
    <section id="servicios" aria-labelledby="servicios-titulo" className="bg-ceniza py-20 md:py-28">
      <div className="wrap">
        <div className="max-w-2xl" data-reveal>
          <p className="eyebrow">{services.eyebrow}</p>
          <h2 id="servicios-titulo" className="title-section mt-2">
            {services.title}
          </h2>
          <p className="mt-3 text-texto">{services.lead}</p>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {AMENITIES.map((a) => {
            const Icon = ICONS[a.icon];
            return (
              <li key={a.name} className="card p-5 transition-colors duration-200 hover:border-roble/40 md:p-6">
                <Icon size={28} strokeWidth={1.5} aria-hidden className="text-roble" />
                <p className="mt-3 text-17 leading-snug font-semibold">{a.name}</p>
                <p className="mt-1 text-14 text-texto">{a.detail}</p>
              </li>
            );
          })}
        </ul>

        <div className="mt-12 text-center">
          <Modal
            trigger={
              <>
                <SlidersHorizontal size={18} aria-hidden className="text-roble" />
                Ver los {TOTAL} servicios disponibles
              </>
            }
            triggerClassName="btn-soft"
            title="Todos los servicios"
          >
            <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {AMENITY_GROUPS.map((g) => (
                <section key={g.title} aria-labelledby={`servicios-${g.title}`}>
                  <h3 id={`servicios-${g.title}`} className="text-21">
                    {g.title}
                  </h3>
                  <ul className="mt-3">
                    {g.items.map((item) => (
                      <li key={item} className="border-t border-piedra/60 py-2.5 text-texto">
                        {item}
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </Modal>
        </div>
      </div>
    </section>
  );
}
