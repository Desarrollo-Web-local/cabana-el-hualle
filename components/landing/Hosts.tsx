import { Clock, Star } from "lucide-react";
import type { Media } from "@/lib/content";
import { COPY, whatsappUrl, type Site } from "@/lib/site";
import { IconWhatsapp } from "@/components/Icons";
import Photo from "./Photo";

/** "Camilo y Tamara" -> ["Camilo", "Tamara"] */
const namesOf = (text: string) =>
  text
    .split(/\s*(?:,|\s+y\s+|\s+e\s+)\s*/i)
    .map((n) => n.trim())
    .filter(Boolean);

/** Anfitriones: tarjeta destacada con foto (o monograma), cita y contacto por WhatsApp */
export default function Hosts({ site, photo }: { site: Site; photo?: Media }) {
  const { host } = site;
  const names = namesOf(host.name);
  const plural = names.length > 1;
  // Iniciales para el monograma cuando no hay foto cargada en /admin
  const initials = names.length ? names.map((n) => n.charAt(0).toUpperCase()) : ["E", "H"];
  const message = `Hola ${host.name}, quiero hacer una consulta sobre Cabaña El Hualle.`;

  return (
    <section id="anfitriones" aria-labelledby="anfitriones-titulo" className="border-y border-piedra/40 bg-hueso py-20 md:py-24">
      <div className="wrap">
        <div className="card-raised mx-auto flex max-w-4xl flex-col items-center gap-8 p-7 md:flex-row md:p-12" data-reveal>
          {photo ? (
            <Photo
              media={photo}
              alt={plural ? `${host.name}, anfitriones de la cabaña` : `${host.name}, anfitrión de la cabaña`}
              className="size-28 shrink-0 rounded-full border-4 border-white shadow-md md:size-36"
              sizes="144px"
            />
          ) : (
            // Monograma: iniciales en Fraunces regular y un "&" cursivo más chico y liviano entre ellas,
            // apoyado en la misma línea base para que el conjunto quede equilibrado
            <span
              aria-hidden
              className="flex size-28 shrink-0 items-center justify-center rounded-full border-4 border-white bg-pino font-display text-ceniza shadow-md ring-1 ring-liquen/40 ring-inset md:size-36"
            >
              <span className="flex items-baseline gap-[0.12em] text-[2.5rem] leading-none font-normal md:text-[3.25rem]">
                {initials.map((c, i) => (
                  <span key={i} className="contents">
                    {i > 0 && <span className="text-[0.55em] font-light text-liquen italic">&amp;</span>}
                    <span>{c}</span>
                  </span>
                ))}
              </span>
            </span>
          )}

          <div className="flex-1 text-center md:text-left">
            <ul className="flex flex-wrap items-center justify-center gap-2 md:justify-start">
              <li className="inline-flex items-center gap-1.5 rounded-full border border-piedra/60 bg-lino px-3 py-1 text-12 font-semibold text-roble">
                <Star size={13} aria-hidden fill="currentColor" />
                {host.rating} de 5 en {host.reviews} reseñas
              </li>
              <li className="rounded-full bg-coigue/10 px-3 py-1 text-12 font-semibold text-coigue">
                {plural ? "Anfitriones" : "Anfitrión"} de la cabaña
              </li>
            </ul>

            <h2 id="anfitriones-titulo" className="mt-4 text-27 md:text-28">
              {COPY.hosts.title}: {host.name}
            </h2>

            <blockquote className="mt-4 text-texto">
              <p>“{host.quote}”</p>
            </blockquote>

            <div className="mt-6 flex flex-col items-center gap-4 sm:flex-row md:justify-start">
              <a href={whatsappUrl(site.whatsapp, message)} target="_blank" rel="noopener noreferrer" className="btn-forest">
                <IconWhatsapp size={18} />
                Contactar {plural ? "a los anfitriones" : "al anfitrión"}
                <span className="sr-only"> por WhatsApp (se abre en una pestaña nueva)</span>
              </a>
              <p className="flex items-center gap-1.5 text-14 text-texto">
                <Clock size={16} aria-hidden className="text-roble" />
                {host.response}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
