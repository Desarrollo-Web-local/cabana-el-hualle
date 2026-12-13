import type { Media } from "@/lib/content";
import { pickByFiles } from "@/lib/media";
import Photo from "./Photo";
import { LightboxOpenButton, LightboxTrigger } from "./Lightbox";

/*
  Mosaico asimétrico. Con 4 columnas el auto-placement arma:
    noche noche  dorm.  río
    noche noche  quin.  río
    living living baño  dorm.2
  Con 2 columnas (tablet y móvil) las mismas piezas se reacomodan solas.
  Si en /admin se suben fotos propias, ocupan las posiciones en orden.
*/
const SLOTS = [
  { file: "cabana-noche", cls: "col-span-2 row-span-2", sizes: "(min-width:1360px) 620px, (min-width:1024px) 48vw, 100vw" },
  { file: "dormitorio-principal", cls: "", sizes: "(min-width:1360px) 310px, (min-width:1024px) 24vw, 50vw" },
  { file: "rio-liucura", cls: "row-span-2", sizes: "(min-width:1360px) 310px, (min-width:1024px) 24vw, 50vw" },
  { file: "quincho", cls: "", sizes: "(min-width:1360px) 310px, (min-width:1024px) 24vw, 50vw" },
  { file: "living", cls: "col-span-2", sizes: "(min-width:1360px) 620px, (min-width:1024px) 48vw, 100vw" },
  { file: "bano", cls: "", sizes: "(min-width:1360px) 310px, (min-width:1024px) 24vw, 50vw" },
  { file: "dormitorio-2", cls: "", sizes: "(min-width:1360px) 310px, (min-width:1024px) 24vw, 50vw" },
] as const;

/** Galería en mosaico. `photos` es la lista completa del lightbox (todas las fotos del sitio) */
export default function Mosaic({ photos }: { photos: Media[] }) {
  if (photos.length === 0) return null;
  const tiles = pickByFiles(photos, SLOTS.map((s) => s.file));

  return (
    <section id="galeria" aria-labelledby="galeria-titulo" className="bg-hueso py-20 md:py-28">
      <div className="wrap">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[36rem]">
            <h2 id="galeria-titulo" className="text-42 md:text-52">
              Cada rincón pensado para la pausa
            </h2>
            <p className="mt-4 text-coigue/85">
              Maderas nobles de hualle y coigüe, fuego de leña y bosque en cada ventana.
            </p>
          </div>
          <LightboxOpenButton className="link shrink-0 self-start py-2 text-17 md:self-auto">
            Ver las {photos.length} fotos
          </LightboxOpenButton>
        </div>

        <ul className="mt-10 grid grid-cols-2 auto-rows-[clamp(140px,42vw,220px)] gap-2 md:mt-14 md:auto-rows-[clamp(180px,19vw,280px)] md:gap-3 lg:grid-cols-4">
          {tiles.map((m, i) => {
            const slot = SLOTS[i];
            const label = m.caption || m.alt;
            return (
              <li key={m.id} className={slot.cls}>
                <LightboxTrigger index={photos.indexOf(m)} label={label} className="group relative h-full overflow-hidden rounded-photo">
                  <Photo
                    media={m}
                    alt={label}
                    className="h-full w-full"
                    sizes={slot.sizes}
                    imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                  {m.caption && (
                    <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-coigue/75 via-coigue/30 to-transparent px-3 pt-10 pb-2.5 text-14 leading-snug font-medium text-ceniza md:px-4 md:pb-3.5">
                      {m.caption}
                    </span>
                  )}
                </LightboxTrigger>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
