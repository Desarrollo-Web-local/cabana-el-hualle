import { CalendarRange, Info, LogIn, LogOut, Users, type LucideIcon } from "lucide-react";
import { COPY, SAFETY_NOTE, nightsLabel, timeOf, type Site } from "@/lib/site";
import RulesModal from "./RulesModal";

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

/** Información práctica: 4 tarjetas (horarios, capacidad, estadía mínima), aviso de seguridad y reglamento */
export default function Practical({ site }: { site: Site }) {
  const checkin = timeOf(site.checkin);
  const checkout = timeOf(site.checkout);
  const { practical } = COPY;

  const items: { icon: LucideIcon; label: string; value: string; detail: string }[] = [
    { icon: LogIn, label: "Check-in", value: checkin ? `Desde las ${checkin}` : site.checkin, detail: site.arrival },
    {
      icon: LogOut,
      label: "Check-out",
      value: checkout ? `Hasta las ${checkout}` : site.checkout,
      detail: "Así podemos dejar la casa lista para quienes llegan.",
    },
    {
      icon: Users,
      label: "Capacidad",
      value: `Hasta ${plural(site.guests, "huésped", "huéspedes")}`,
      detail: `${plural(site.bedrooms, "dormitorio", "dormitorios")}, ${plural(site.beds, "cama", "camas")}, ${plural(site.baths, "baño", "baños")}.`,
    },
    {
      icon: CalendarRange,
      label: "Estadía mínima",
      value: nightsLabel(site.minNights),
      detail: "El tiempo justo para desconectarse de verdad.",
    },
  ];

  return (
    <section id="antes-de-llegar" aria-labelledby="antes-titulo" className="border-y border-piedra/40 bg-hueso py-20 md:py-24">
      <div className="wrap">
        <div className="max-w-3xl" data-reveal>
          <p className="eyebrow">{practical.eyebrow}</p>
          <h2 id="antes-titulo" className="title-section mt-2">
            {practical.title}
          </h2>
          <p className="mt-3 text-texto">{practical.lead}</p>
        </div>

        <dl className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {items.map(({ icon: Icon, label, value, detail }) => (
            <div key={label} className="card flex flex-col p-6">
              <span aria-hidden className="grid size-12 place-items-center rounded-md bg-lino text-roble">
                <Icon size={22} strokeWidth={1.75} />
              </span>
              <dt className="mt-4 text-17 font-semibold">{label}</dt>
              <dd className="mt-1 font-display text-22 font-bold text-roble">{value}</dd>
              {detail && <dd className="mt-2 text-14 text-texto">{detail}</dd>}
            </div>
          ))}
        </dl>

        <div className="mt-6 flex items-start gap-3 rounded-photo border border-durazno bg-durazno/40 p-5 text-roble-oscuro">
          <Info size={22} aria-hidden className="mt-0.5 shrink-0 text-roble" />
          <p>
            <strong className="font-semibold">{SAFETY_NOTE.title}</strong> {SAFETY_NOTE.text}
          </p>
        </div>

        <div className="mt-8">
          <RulesModal site={site} triggerClassName="btn-soft" />
        </div>
      </div>
    </section>
  );
}
