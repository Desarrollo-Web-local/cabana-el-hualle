import { Archive, Baby, Bed, BedDouble, LampDesk, Shirt, Sun, Trees, type LucideIcon } from "lucide-react";
import { ROOMS } from "@/lib/site";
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

/** Dónde vas a dormir: 3 tarjetas en grilla (desktop) o carrusel con scroll-snap (móvil y tablet) */
export default function Rooms() {
  return (
    <section id="habitaciones" aria-labelledby="habitaciones-titulo" className="bg-ceniza py-20 md:py-28">
      <div className="wrap">
        <h2 id="habitaciones-titulo" className="text-42 md:text-52">
          Dónde vas a dormir
        </h2>

        <ul
          aria-label="Dormitorios"
          tabIndex={0}
          className="no-scrollbar -mx-[clamp(1.25rem,5vw,4rem)] mt-10 flex snap-x snap-mandatory scroll-px-[clamp(1.25rem,5vw,4rem)] gap-4 overflow-x-auto px-[clamp(1.25rem,5vw,4rem)] py-4 md:mt-12 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:px-0"
        >
          {ROOMS.map((room) => {
            const media = LOCAL.find((m) => fileOf(m) === room.photo);
            return (
              <li key={room.id} className="card flex w-[82%] shrink-0 snap-start flex-col overflow-hidden sm:w-[46%] lg:w-auto">
                <Photo
                  media={media ? { ...media, alt: room.alt } : undefined}
                  alt={room.alt}
                  className="aspect-[4/3] w-full"
                  sizes="(min-width:1360px) 400px, (min-width:1024px) 30vw, (min-width:640px) 46vw, 82vw"
                />
                <div className="flex flex-1 flex-col p-5 md:p-6">
                  <h3 className="text-21 md:text-27">{room.name}</h3>
                  <p className="mt-2 text-coigue/85">{room.description}</p>
                  <ul className="mt-5 space-y-2 border-t border-piedra pt-4">
                    {room.features.map((f) => {
                      const Icon = ICONS[f.icon];
                      return (
                        <li key={f.label} className="flex items-center gap-2.5 text-17">
                          <Icon size={18} strokeWidth={1.75} aria-hidden className="shrink-0 text-rio" />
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
