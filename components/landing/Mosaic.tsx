import { Images } from "lucide-react";
import type { Media } from "@/lib/content";
import { COPY } from "@/lib/site";
import { fileOf, pickByFiles } from "@/lib/media";
import Photo from "./Photo";
import { LightboxOpenButton, LightboxTrigger } from "./Lightbox";

/*
  Galería: 1 foto principal grande y 4 más chicas al lado (todas horizontales, celdas 4:3).
    desktop (4 col.)            móvil (2 col.)
    grande grande  a  b         grande grande
    grande grande  c  d+        a      b
                                c      d+
  La última ("d+") lleva encima "Ver más" y abre el lightbox con todas las fotos.
  `sizes` compensa el recorte: una foto 2:1 dentro de una celda 4:3 necesita más píxeles de ancho
  que la celda, si no Next entrega una versión chica y se ve borrosa.
  Si en /admin se suben fotos propias, ocupan las posiciones en orden.
*/
const SLOTS = [
  { file: "cabana-noche", tag: "Exterior de noche", sizes: "(min-width:1280px) 640px, (min-width:768px) 50vw, 100vw" },
  { file: "dormitorio-principal", sizes: "(min-width:1280px) 480px, (min-width:768px) 38vw, 80vw" },
  { file: "rio-liucura", sizes: "(min-width:1280px) 340px, (min-width:768px) 27vw, 55vw" },
  { file: "quincho", sizes: "(min-width:1280px) 320px, (min-width:768px) 25vw, 50vw" },
  { file: "juegos", sizes: "(min-width:1280px) 400px, (min-width:768px) 32vw, 65vw" },
] as const;

const zoom = "photo-zoom";

/** Galería. `photos` es la lista completa del lightbox (todas las fotos del sitio) */
export default function Mosaic({ photos }: { photos: Media[] }) {
  if (photos.length === 0) return null;
  const tiles = pickByFiles(photos, SLOTS.map((s) => s.file));
  const { gallery } = COPY;
  const [main, ...rest] = tiles;
  const last = rest.length - 1;

  return (
    <section id="galeria" aria-labelledby="galeria-titulo" className="border-y border-piedra/40 bg-hueso py-20 md:py-24">
      <div className="wrap">
        <div className="max-w-xl" data-reveal>
          <p className="eyebrow">{gallery.eyebrow}</p>
          <h2 id="galeria-titulo" className="title-section mt-2">
            {gallery.title}
          </h2>
          <p className="mt-3 text-texto">{gallery.lead}</p>
        </div>

        <ul className="mt-10 grid grid-cols-2 gap-3 md:mt-12 md:grid-cols-4 md:grid-rows-2 md:gap-4">
          {main && (
            <li className="col-span-2 md:row-span-2" data-reveal>
              <LightboxTrigger
                index={photos.indexOf(main)}
                label={main.caption || main.alt}
                className="group card-border relative aspect-[4/3] overflow-hidden rounded-photo shadow-sm md:aspect-auto md:h-full"
              >
                <Photo media={main} alt={main.caption || main.alt} className="h-full w-full" sizes={SLOTS[0].sizes} imgClassName={zoom} />
                <span aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-coigue/75 via-coigue/5 to-transparent" />
                <span className="pointer-events-none absolute inset-x-0 bottom-0 p-4 text-ceniza md:p-6">
                  {fileOf(main) === SLOTS[0].file && (
                    <span className="inline-block rounded bg-roble px-2.5 py-1 text-12 font-bold tracking-[0.1em] text-white uppercase">
                      {SLOTS[0].tag}
                    </span>
                  )}
                  {main.caption && <span className="mt-2 block font-display text-21 leading-snug md:text-27">{main.caption}</span>}
                </span>
              </LightboxTrigger>
            </li>
          )}

          {rest.map((m, i) => {
            const label = m.caption || m.alt;
            const sizes = SLOTS[i + 1]?.sizes ?? SLOTS[3].sizes;
            const more = i === last;
            const cls = "group card-border relative block aspect-[4/3] w-full overflow-hidden rounded-photo shadow-sm";
            return (
              <li key={m.id} data-reveal style={{ "--i": i + 1 } as React.CSSProperties}>
                {more ? (
                  // Última celda: abre el lightbox desde esta foto y avisa cuántas hay en total
                  <LightboxOpenButton index={photos.indexOf(m)} className={`${cls} cursor-pointer`}>
                    <Photo media={m} alt="" className="h-full w-full" sizes={sizes} imgClassName={zoom} />
                    <span className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 bg-coigue/60 text-ceniza transition-colors duration-200 group-hover:bg-coigue/70">
                      <Images size={24} aria-hidden />
                      <span className="text-15 font-semibold">Ver más</span>
                      <span className="text-12 tracking-[0.08em] text-ceniza/85 uppercase">{photos.length} fotos</span>
                    </span>
                  </LightboxOpenButton>
                ) : (
                  <LightboxTrigger index={photos.indexOf(m)} label={label} className={cls}>
                    <Photo media={m} alt={label} className="h-full w-full" sizes={sizes} imgClassName={zoom} />
                    {m.caption && (
                      <>
                        <span aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-coigue/70 via-transparent to-transparent" />
                        <span className="pointer-events-none absolute inset-x-0 bottom-0 p-3 text-14 leading-snug font-semibold text-ceniza md:p-4">
                          {m.caption}
                        </span>
                      </>
                    )}
                  </LightboxTrigger>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
