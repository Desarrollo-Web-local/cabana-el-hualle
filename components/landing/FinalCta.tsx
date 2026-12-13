import Image from "next/image";
import type { Promo } from "@/lib/content";
import { formatCLP, whatsappUrl, type Site } from "@/lib/site";
import { IconWhatsapp } from "@/components/Icons";
import ScrollToBooking from "./ScrollToBooking";

const fmtDate = (d: string) => new Date(`${d}T12:00:00`).toLocaleDateString("es-CL", { day: "numeric", month: "long" });

/** Tarifa y CTA final: coigue con el bosque al 15% y tejuelas al 5%. Muestra las promociones activas de /admin */
export default function FinalCta({ site, promos }: { site: Site; promos: Promo[] }) {
  const price = formatCLP(site.pricePerNight);
  const message = `Hola ${site.host.name}, quiero consultar disponibilidad en Cabaña El Hualle.`;

  return (
    <section
      id="tarifa"
      aria-labelledby="tarifa-titulo"
      className="on-dark tejuelas relative overflow-hidden bg-coigue py-24 text-ceniza md:py-36"
    >
      <Image
        src="/fotos/vista-bosque.webp"
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover opacity-15"
      />

      <div className="wrap flex flex-col items-center text-center">
        <h2 id="tarifa-titulo" className="max-w-[18ch] text-42 md:text-66">
          ¿Listo para desconectarte en la naturaleza?
        </h2>

        {price && (
          <p className="mt-8 flex flex-wrap items-baseline justify-center gap-x-3 text-21">
            <span>Desde</span>
            <span className="font-display text-52 leading-none md:text-66">{price}</span>
            <span>por noche</span>
          </p>
        )}
        {site.priceNote && <p className="mt-4 text-17 text-piedra">{site.priceNote}</p>}

        {promos.length > 0 && (
          <ul className="mt-10 w-full max-w-[560px] border-t border-ceniza/20 text-left">
            {promos.map((p) => (
              <li key={p.id} className="border-b border-ceniza/20 py-4">
                <p className="font-semibold">
                  {p.title}
                  {p.highlight && <span className="font-normal text-piedra">, {p.highlight}</span>}
                </p>
                {p.description && <p className="mt-1 text-piedra">{p.description}</p>}
                {p.valid_until && <p className="mt-1 text-14 text-piedra">Hasta el {fmtDate(p.valid_until)}</p>}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-10 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row">
          <ScrollToBooking className="btn-cta w-full sm:w-auto" />
          <a
            href={whatsappUrl(site.whatsapp, message)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline w-full sm:w-auto"
          >
            <IconWhatsapp size={20} />
            Escribir por WhatsApp<span className="sr-only"> (se abre en una pestaña nueva)</span>
          </a>
        </div>

        <p className="mt-8 text-14 text-piedra">
          Reserva directa, cancelación flexible y atención de {site.host.name}.
        </p>
      </div>
    </section>
  );
}
