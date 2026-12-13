import { Clock } from "lucide-react";
import type { Media } from "@/lib/content";
import { whatsappUrl, type Site } from "@/lib/site";
import { IconWhatsapp } from "@/components/Icons";
import Photo from "./Photo";

/** "Camilo y Tamara" -> ["Camilo", "Tamara"] */
const namesOf = (text: string) =>
  text
    .split(/\s*(?:,|\s+y\s+|\s+e\s+)\s*/i)
    .map((n) => n.trim())
    .filter(Boolean);

/** Anfitriones: bloque centrado (máx. 900 px) sobre ceniza tintada con piedra */
export default function Hosts({ site, photo }: { site: Site; photo?: Media }) {
  const { host } = site;
  const names = namesOf(host.name);
  const plural = names.length > 1;
  // Monograma "C y T" cuando no hay foto cargada en /admin
  const monogram = names.map((n) => n.charAt(0).toUpperCase()).join(" y ") || "EH";
  const message = `Hola ${host.name}, quiero hacer una consulta sobre Cabaña El Hualle.`;

  return (
    <section
      id="anfitriones"
      aria-labelledby="anfitriones-titulo"
      className="bg-[color-mix(in_srgb,var(--color-piedra)_15%,var(--color-ceniza))] py-20 md:py-28"
    >
      <div className="wrap">
        <div className="mx-auto flex max-w-[900px] flex-col items-center text-center">
          {photo ? (
            <Photo
              media={photo}
              alt={plural ? `${host.name}, anfitriones de la cabaña` : `${host.name}, anfitrión de la cabaña`}
              className="size-28 rounded-full md:size-32"
              sizes="128px"
            />
          ) : (
            <span
              aria-hidden
              className="grid size-28 place-items-center rounded-full bg-coigue font-display text-27 text-ceniza md:size-32 md:text-33"
            >
              {monogram}
            </span>
          )}

          <h2 id="anfitriones-titulo" className="mt-8 text-33 md:text-42">
            {host.name}, {plural ? "tus anfitriones" : "tu anfitrión"}
          </h2>

          <blockquote className="mt-8 max-w-[42ch] font-display text-21 leading-snug tracking-[-0.01em] md:text-27">
            <p>{host.quote}</p>
          </blockquote>

          <div className="mt-10 flex flex-col items-center gap-5 sm:flex-row sm:gap-8">
            <p className="flex items-center gap-2 text-17">
              <Clock size={18} strokeWidth={1.75} aria-hidden className="text-roble" />
              {host.response}
            </p>
            <a
              href={whatsappUrl(site.whatsapp, message)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              <IconWhatsapp size={20} />
              Escribir por WhatsApp<span className="sr-only"> (se abre en una pestaña nueva)</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
