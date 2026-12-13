import { Archive, Baby, Bed, BedDouble, LampDesk, Shirt, Sun, Trees, type LucideIcon } from "lucide-react";
import { COPY, ROOMS, type Site } from "@/lib/site";
import { localMedia } from "@/lib/localMedia";
import { fileOf } from "@/lib/media";
import Photo from "./Photo";

type FeatureIcon = (typeof ROOMS)[number]["features"][number]["icon"];

const ICONS: Record<FeatureIcon, LucideIcon> = {
  bedDouble: BedDouble,
  bunk: Bed,
  lamp: LampDesk,
  trees: Trees,
  shirt: Shirt,
  sun: Sun,
  baby: Baby,
  archive: Archive,
};

// Las tarjetas describen dormitorios concretos: usan siempre sus fotos locales (con su encuadre)
const LOCAL = localMedia("espacios");

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

/** Dormitorios y distribución: tarjetas en grilla (desktop) o carrusel con scroll-snap (móvil y tablet) */
export default function Rooms({ site }: { site: Site }) {
  const { rooms } = COPY;
  const summary = [
    plural(site.guests, "huésped", "huéspedes"),
    plural(site.bedrooms, "dormitorio", "dormitorios"),
    plural(site.beds, "cama", "camas"),
    plural(site.baths, "baño", "baños"),
  ].join(" · ");

  return (
    <section id="habitaciones" aria-labelledby="habitaciones-titulo" className="border-y border-piedra/40 bg-hueso py-20 md:py-24">
      <div className="wrap">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">{rooms.eyebrow}</p>
          <h2 id="habitaciones-titulo" className="title-section mt-2">
            {rooms.title}
          </h2>
          <p className="chip mt-4 rounded-full px-4 py-1.5 text-14 font-medium">
            <BedDouble size={16} aria-hidden className="text-roble" />
            Capacidad total: {summary}
          </p>
        </div>

        <ul
          aria-label="Dormitorios"
          tabIndex={0}
          className="no-scrollbar -mx-[clamp(1.25rem,5vw,2.5rem)] mt-12 flex snap-x snap-mandatory scroll-px-[clamp(1.25rem,5vw,2.5rem)] gap-4 overflow-x-auto px-[clamp(1.25rem,5vw,2.5rem)] py-2 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:px-0"
        >
          {ROOMS.map((room, i) => {
            const media = LOCAL.find((m) => fileOf(m) === room.photo);
            const Main = ICONS[room.features[0].icon];
            return (
              <li
                key={room.id}
                className="group card flex w-[84%] shrink-0 snap-start flex-col overflow-hidden shadow-sm sm:w-[46%] lg:w-auto"
              >
                <div className="relative">
                  <Photo
                    media={media ? { ...media, alt: room.alt } : undefined}
                    alt={room.alt}
                    className="h-60 w-full md:h-72"
                    sizes="(min-width:1280px) 400px, (min-width:1024px) 30vw, (min-width:640px) 46vw, 84vw"
                    imgClassName="transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                  <span
                    className={`absolute top-4 left-4 rounded px-3 py-1 text-12 font-bold tracking-[0.06em] text-white ${
                      i % 2 === 0 ? "bg-coigue" : "bg-roble"
                    }`}
                  >
                    Dormitorio {i + 1}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6 md:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-22">{room.name}</h3>
                    <Main size={22} strokeWidth={1.5} aria-hidden className="mt-1 shrink-0 text-roble" />
                  </div>
                  <p className="mt-3 text-texto">{room.description}</p>
                  <ul className="mt-auto flex flex-wrap gap-x-4 gap-y-2 pt-5 text-12 font-semibold tracking-[0.06em] text-coigue/80 uppercase">
                    {room.features.map((f) => {
                      const Icon = ICONS[f.icon];
                      return (
                        <li key={f.label} className="flex items-center gap-1.5">
                          <Icon size={15} strokeWidth={1.75} aria-hidden className="shrink-0" />
                          {f.label}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
