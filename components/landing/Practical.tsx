import { SAFETY_NOTE, nightsLabel, timeOf, type Site } from "@/lib/site";
import RulesModal from "./RulesModal";

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

/** Antes de llegar: grilla 2×2 sin tarjetas, nota de seguridad y reglamento */
export default function Practical({ site }: { site: Site }) {
  const checkin = timeOf(site.checkin);
  const checkout = timeOf(site.checkout);

  const items = [
    { label: "Check-in", value: checkin ? `Desde las ${checkin}` : site.checkin, detail: site.arrival },
    { label: "Check-out", value: checkout ? `Hasta las ${checkout}` : site.checkout, detail: "" },
    {
      label: "Capacidad",
      value: `Hasta ${plural(site.guests, "huésped", "huéspedes")}`,
      detail: `${plural(site.bedrooms, "dormitorio", "dormitorios")}, ${plural(site.beds, "cama", "camas")}, ${plural(site.baths, "baño", "baños")}`,
    },
    { label: "Estadía mínima", value: nightsLabel(site.minNights), detail: "" },
  ];

  return (
    <section id="antes-de-llegar" aria-labelledby="antes-titulo" className="bg-ceniza py-20 md:py-28">
      <div className="wrap grid-12 gap-y-12">
        <div className="col-span-12 lg:col-span-4">
          <h2 id="antes-titulo" className="text-42 md:text-52">
            Antes de llegar
          </h2>
        </div>

        <div className="col-span-12 lg:col-span-8">
          <dl className="grid gap-x-10 sm:grid-cols-2">
            {items.map((item) => (
              <div key={item.label} className="border-t border-piedra py-6">
                <dt className="text-17 font-semibold">{item.label}</dt>
                <dd className="mt-1 font-display text-27 leading-tight text-roble md:text-33">{item.value}</dd>
                {item.detail && <dd className="mt-2 text-17 text-coigue/80">{item.detail}</dd>}
              </div>
            ))}
          </dl>

          <p className="mt-8 border-l-[3px] border-copihue pl-5">
            <strong className="font-semibold">{SAFETY_NOTE.title}</strong>{" "}
            <span className="text-coigue/85">{SAFETY_NOTE.text}</span>
          </p>

          <div className="mt-8">
            <RulesModal site={site} />
          </div>
        </div>
      </div>
    </section>
  );
}
