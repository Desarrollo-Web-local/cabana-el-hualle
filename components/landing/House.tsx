import { Leaf } from "lucide-react";
import type { Media } from "@/lib/content";
import { COPY, type Site } from "@/lib/site";
import Photo from "./Photo";
import { LightboxTrigger } from "./Lightbox";

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

/** Proporción ancho/alto de la foto (4:3 si no se conoce) */
const ratioOf = (m: Media) => (m.width && m.height ? m.width / m.height : 4 / 3);

type Tile = { m: Media; wide: boolean };

/**
 * Arma el collage respetando la orientación de cada foto:
 * las horizontales van a todo el ancho con su proporción natural y las verticales en pareja (4:5).
 * Una vertical sin pareja ocupa el ancho completo en 16:10.
 */
function layout(photos: Media[]): Tile[] {
  const tiles: Tile[] = [];
  for (let i = 0; i < photos.length; i++) {
    const m = photos[i];
    const portrait = ratioOf(m) < 1.2;
    const nextPortrait = photos[i + 1] && ratioOf(photos[i + 1]) < 1.2;
    if (!portrait) tiles.push({ m, wide: true });
    else if (nextPortrait) {
      tiles.push({ m, wide: false }, { m: photos[i + 1], wide: false });
      i++;
    } else tiles.push({ m, wide: true });
  }
  return tiles;
}

/**
 * La esencia del refugio: texto y etiquetas de capacidad (5 col.) junto a un collage de 4 fotos (7 col.).
 * `photos` llegan en el orden del collage; `indexOf` da su posición en el lightbox.
 */
export default function House({
  site,
  photos,
  indexOf,
}: {
  site: Site;
  photos: Media[];
  indexOf: (m: Media) => number;
}) {
  const { house } = COPY;
  const tags = [
    plural(site.guests, "huésped", "huéspedes"),
    plural(site.bedrooms, "dormitorio", "dormitorios"),
    plural(site.beds, "cama", "camas"),
    plural(site.baths, "baño completo", "baños"),
  ];

  const tile = ({ m, wide }: Tile, i: number) => {
    const label = m.caption || m.alt;
    // Horizontales con su proporción real (acotada para que una panorámica no quede como una franja)
    const ratio = wide ? (ratioOf(m) < 1.2 ? 16 / 10 : Math.min(Math.max(ratioOf(m), 1.5), 2.2)) : 4 / 5;
    return (
      <li key={m.id} className={wide ? "col-span-2" : ""} data-reveal style={{ "--i": i } as React.CSSProperties}>
        <LightboxTrigger index={indexOf(m)} label={label} className="group card-border block overflow-hidden rounded-photo">
          <Photo
            media={m}
            alt={label}
            className="w-full"
            style={{ aspectRatio: ratio }}
            sizes={wide ? "(min-width:1280px) 700px, (min-width:1024px) 56vw, 100vw" : "(min-width:1280px) 350px, (min-width:1024px) 28vw, 50vw"}
            imgClassName="photo-zoom"
          />
        </LightboxTrigger>
      </li>
    );
  };

  return (
    <section id="la-casa" aria-labelledby="la-casa-titulo" className="bg-ceniza py-20 md:py-28">
      <div className="wrap grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
        <div className="lg:sticky lg:top-28 lg:col-span-5" data-reveal>
          <p className="inline-flex items-center gap-2 rounded-full bg-coigue/5 px-3 py-1 text-12 font-bold tracking-[0.12em] text-coigue uppercase">
            <Leaf size={14} aria-hidden />
            {house.eyebrow}
          </p>
          <h2 id="la-casa-titulo" className="title-section mt-5">
            {house.title}
          </h2>
          <span aria-hidden className="rule mt-6" />
          <div className="mt-6 space-y-4 text-18 leading-relaxed font-light text-texto">
            {house.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <ul aria-label="Capacidad y destacados" className="mt-8 flex flex-wrap gap-2">
            {tags.map((t) => (
              <li key={t} className="chip">
                {t}
              </li>
            ))}
            {house.extraTags.map((t) => (
              <li key={t} className="chip text-roble">
                {t}
              </li>
            ))}
          </ul>
        </div>

        {photos.length > 0 && (
          <ul aria-label="Fotos de la casa" className="grid grid-cols-2 gap-3 md:gap-4 lg:col-span-7">
            {layout(photos).map(tile)}
          </ul>
        )}
      </div>
    </section>
  );
}
