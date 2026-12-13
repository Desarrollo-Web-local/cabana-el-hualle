import { MapPin } from "lucide-react";
import type { Media } from "@/lib/content";
import { ACCESS_NOTE, DISTANCES } from "@/lib/site";
import Photo from "./Photo";
import { LightboxTrigger } from "./Lightbox";
import { RiverMap } from "./RiversMap";

/**
 * Ubicación y entorno: texto y distancias (5 col.) junto al mapa de los ríos (7 col.).
 * Cierra con la foto de la quebrada a ancho completo.
 */
export default function Location({
  mapsUrl,
  closing,
  closingIndex,
}: {
  mapsUrl: string;
  /** Foto de cierre (sección "entorno" en /admin) */
  closing?: Media;
  closingIndex?: number;
}) {
  const caption = closing?.caption || "Acceso al río";

  return (
    <section id="ubicacion" aria-labelledby="ubicacion-titulo" className="bg-ceniza pt-20 md:pt-28">
      <div className="wrap grid-12 items-center gap-y-14">
        <div className="col-span-12 md:col-span-5">
          <h2 id="ubicacion-titulo" className="text-42 md:text-52">
            Ubicación y entorno
          </h2>
          <p className="measure mt-6 text-coigue/85">
            A 100 metros está el río Liucura, con una pequeña playa entre senderos. Aquí se pesca con mosca, se baña en
            verano y se camina bajo coihues, hualles y canelos.
          </p>

          <dl className="mt-10 grid grid-cols-2 gap-x-6">
            {DISTANCES.map((d) => (
              <div key={d.id} className="flex flex-col border-t border-piedra py-4">
                <dt className="text-14 leading-snug text-coigue/70 md:text-17">{d.place}</dt>
                <dd className="mt-1 font-display text-21 leading-tight md:text-27">{d.time}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="col-span-12 md:col-span-7 md:pl-[6%]">
          <RiverMap className="mx-auto max-w-[680px]" />
          <div className="mx-auto mt-6 flex max-w-[680px] flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-piedra pt-4">
            <p className="flex items-center gap-2 text-17">
              <MapPin size={18} strokeWidth={1.75} aria-hidden className="text-roble" />
              {ACCESS_NOTE}
            </p>
            <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="link py-2 text-17 text-rio">
              Abrir en Google Maps<span className="sr-only"> (se abre en una pestaña nueva)</span>
            </a>
          </div>
        </div>
      </div>

      {closing && (
        <div className="mt-20 md:mt-28">
          <LightboxTrigger index={closingIndex ?? 0} label={caption} className="relative">
            <Photo
              media={closing}
              alt={closing.alt || caption}
              className="h-[clamp(320px,48vw,640px)] w-full"
              sizes="100vw"
            />
            <span className="pointer-events-none block absolute inset-x-0 bottom-0 bg-gradient-to-t from-coigue/75 via-coigue/30 to-transparent pt-16 pb-5 text-ceniza md:pb-7">
              <span className="wrap block text-17 font-medium">{caption}</span>
            </span>
          </LightboxTrigger>
        </div>
      )}
    </section>
  );
}
