import { ExternalLink, MapPin, Waves } from "lucide-react";
import type { Media } from "@/lib/content";
import { ACCESS_NOTE, COPY, DISTANCES, SITE, mapEmbedUrl } from "@/lib/site";
import Photo from "./Photo";
import { LightboxTrigger } from "./Lightbox";

/**
 * Ubicación y entorno: texto y distancias (izquierda) junto a un mapa de Google integrado
 * con el sector Pichare (o el punto exacto cuando se completen SITE.geo) y la foto del acceso al río.
 */
export default function Location({
  mapsUrl,
  closing,
  closingIndex,
}: {
  mapsUrl: string;
  /** Foto del acceso al río (sección "entorno" en /admin) */
  closing?: Media;
  closingIndex?: number;
}) {
  const { location } = COPY;
  const caption = closing?.caption || "Acceso al río";

  return (
    <section id="ubicacion" aria-labelledby="ubicacion-titulo" className="bg-ceniza pb-20 md:pb-28">
      <div className="wrap">
        <div className="grid grid-cols-1 items-start gap-12 border-t border-piedra/50 pt-16 md:pt-20 lg:grid-cols-12">
          <div className="lg:col-span-5" data-reveal>
            <p className="eyebrow">{location.eyebrow}</p>
            <h2 id="ubicacion-titulo" className="title-section mt-2">
              {location.title}
            </h2>
            <span aria-hidden className="rule mt-6" />
            <p className="mt-6 text-18 leading-relaxed font-light text-texto">{location.paragraphs[0]}</p>
            <p className="mt-4 text-texto">{location.paragraphs[1]}</p>

            <dl className="mt-8 grid grid-cols-2 gap-3 md:gap-4">
              {DISTANCES.map((d) => (
                <div key={d.id} className="flex flex-col rounded-md border border-piedra/50 bg-lino p-3 md:p-4">
                  <dt className="text-12 leading-snug font-bold tracking-[0.08em] text-roble uppercase">{d.place}</dt>
                  <dd className="mt-1 text-17 leading-tight font-semibold">{d.time}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="space-y-4 lg:col-span-7" data-reveal style={{ "--i": 1 } as React.CSSProperties}>
            <div className="card-border overflow-hidden rounded-photo bg-lino-oscuro">
              {/* Mapa real: usa SITE.geo (lib/site.ts) cuando tenga las coordenadas exactas */}
              <iframe
                src={mapEmbedUrl()}
                title={`Mapa de Google con la ubicación de ${SITE.name} en el sector Pichare, Pucón`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block aspect-[4/3] w-full border-0 md:aspect-[16/10]"
              />
              <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-piedra/50 bg-lino px-4 py-3 text-14 md:px-5">
                <p className="flex items-center gap-1.5 font-semibold text-coigue">
                  <MapPin size={16} aria-hidden className="text-roble" />
                  {location.mapTitle}
                  <span className="font-normal text-texto">· {ACCESS_NOTE}</span>
                </p>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 py-1 font-semibold text-roble underline-offset-4 hover:underline"
                >
                  Cómo llegar
                  <ExternalLink size={14} aria-hidden />
                  <span className="sr-only"> en Google Maps (se abre en una pestaña nueva)</span>
                </a>
              </div>
            </div>

            {closing && (
              <LightboxTrigger
                index={closingIndex ?? 0}
                label={caption}
                className="group card-border relative overflow-hidden rounded-photo"
              >
                <Photo
                  media={closing}
                  alt={closing.alt || caption}
                  className="h-48 w-full md:h-56"
                  sizes="(min-width:1280px) 720px, (min-width:1024px) 56vw, 100vw"
                  imgClassName="photo-zoom"
                />
                <span className="pointer-events-none absolute inset-0 flex items-end bg-gradient-to-t from-coigue/75 via-transparent to-transparent p-4">
                  <span className="flex items-center gap-2 text-15 font-semibold text-ceniza">
                    <Waves size={18} aria-hidden className="text-durazno" />
                    {caption}
                  </span>
                </span>
              </LightboxTrigger>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
