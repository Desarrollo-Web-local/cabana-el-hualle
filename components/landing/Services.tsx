import {
  CookingPot,
  Flame,
  Laptop,
  PawPrint,
  SquareParking,
  Trees,
  Tv,
  Utensils,
  Waves,
  Wifi,
  type LucideIcon,
} from "lucide-react";
import { AMENITIES, AMENITY_GROUPS } from "@/lib/site";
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

/** Lo que encontrarás: lista limpia sin tarjetas, separada por líneas finas */
export default function Services() {
  return (
    <section id="servicios" aria-labelledby="servicios-titulo" className="bg-hueso py-20 md:py-28">
      <div className="wrap">
        <h2 id="servicios-titulo" className="text-42 md:text-52">
          Lo que encontrarás
        </h2>

        {/* 2 columnas; 4 en desktop ancho. La descripción va en 14 px para caber en una línea */}
        <ul className="mt-10 grid gap-x-8 sm:grid-cols-2 md:mt-12 xl:grid-cols-4">
          {AMENITIES.map((a) => {
            const Icon = ICONS[a.icon];
            return (
              <li key={a.name} className="flex gap-3.5 border-t border-piedra py-5">
                <Icon size={20} strokeWidth={1.75} aria-hidden className="mt-1 shrink-0 text-rio" />
                <div>
                  <p className="font-semibold leading-snug">{a.name}</p>
                  <p className="mt-0.5 text-14 text-coigue/75">{a.detail}</p>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="mt-6 border-t border-piedra pt-6">
          <Modal trigger="Ver todos los servicios" triggerClassName="link py-2 text-17" title="Todos los servicios">
            <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {AMENITY_GROUPS.map((g) => (
                <section key={g.title} aria-labelledby={`servicios-${g.title}`}>
                  <h3 id={`servicios-${g.title}`} className="text-21">
                    {g.title}
                  </h3>
                  <ul className="mt-3">
                    {g.items.map((item) => (
                      <li key={item} className="border-t border-piedra py-2.5">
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
