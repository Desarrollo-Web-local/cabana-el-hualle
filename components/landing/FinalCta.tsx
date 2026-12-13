import Image from "next/image";
import { CalendarDays, Sparkles } from "lucide-react";
import type { Promo } from "@/lib/content";
import { COPY, SITE, formatCLP, whatsappUrl, type Site } from "@/lib/site";
import { IconWhatsapp } from "@/components/Icons";
import ScrollToBooking from "./ScrollToBooking";

const fmtDate = (d: string) => new Date(`${d}T12:00:00`).toLocaleDateString("es-CL", { day: "numeric", month: "long" });

/** Tarifa y llamado final sobre la foto nocturna de la cabaña. Muestra las promociones activas de /admin */
export default function FinalCta({ site, promos }: { site: Site; promos: Promo[] }) {
  const price = formatCLP(site.pricePerNight);
  const message = `Hola ${site.host.name}, quiero consultar disponibilidad en Cabaña El Hualle.`;
  const { finalCta } = COPY;

  return (
    <section
      id="tarifa"
      aria-labelledby="tarifa-titulo"
      className="on-dark relative isolate overflow-hidden bg-pino py-24 text-ceniza md:py-28"
    >
      <Image
        src="/fotos/cabana-noche.webp"
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover opacity-35 brightness-75"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-coigue via-coigue/85 to-coigue/95" />

      <div className="wrap flex flex-col items-center text-center">
        <p className="inline-flex items-center gap-2 rounded-full border border-ceniza/20 bg-ceniza/10 px-3 py-1 text-12 font-bold tracking-[0.12em] text-durazno uppercase">
          <Sparkles size={14} aria-hidden />
          {finalCta.badge}
        </p>
        <h2 id="tarifa-titulo" className="mt-6 max-w-3xl text-[clamp(1.75rem,1.1rem+2.6vw,3.5rem)] leading-tight">
          {finalCta.title}
        </h2>
        <p className="mt-5 max-w-2xl text-18 leading-relaxed font-light text-ceniza/85">{finalCta.lead}</p>

        {price && (
          <p className="mt-8 flex flex-wrap items-baseline justify-center gap-x-3 text-18">
            <span>Desde</span>
            <span className="font-display text-40 leading-none font-semibold md:text-52">{price}</span>
            <span>por noche</span>
          </p>
        )}
        {site.priceNote && <p className="mt-3 text-15 text-liquen">{site.priceNote}</p>}

        {promos.length > 0 && (
          <ul className="mt-10 w-full max-w-[560px] space-y-3 text-left">
            {promos.map((p) => (
              <li key={p.id} className="rounded-photo border border-ceniza/15 bg-ceniza/5 px-5 py-4 backdrop-blur-sm">
                <p className="font-semibold">
                  {p.title}
                  {p.highlight && <span className="font-normal text-durazno">, {p.highlight}</span>}
                </p>
                {p.description && <p className="mt-1 text-15 text-liquen">{p.description}</p>}
                {p.valid_until && <p className="mt-1 text-14 text-liquen">Hasta el {fmtDate(p.valid_until)}</p>}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-10 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row">
          <ScrollToBooking className="btn-cta w-full px-9 py-4 sm:w-auto">
            Reservar ahora
            <CalendarDays size={18} aria-hidden />
          </ScrollToBooking>
          <a
            href={whatsappUrl(site.whatsapp, message)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-glass w-full px-9 py-4 sm:w-auto"
          >
            Escríbenos por WhatsApp
            <IconWhatsapp size={18} />
            <span className="sr-only"> (se abre en una pestaña nueva)</span>
          </a>
        </div>

        <p className="mt-6 text-14 text-liquen">
          Reserva directa · {SITE.cancellation} · Atención de {site.host.name}
        </p>
      </div>
    </section>
  );
}
