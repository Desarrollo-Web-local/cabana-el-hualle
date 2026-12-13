import { Compass, Waves } from "lucide-react";
import { COPY } from "@/lib/site";
import { RiverMap } from "./RiversMap";

/** Los dos ríos: texto (izquierda) y el mapa esquemático dibujado a mano (derecha) */
export default function Rivers() {
  const { rivers } = COPY;
  return (
    <section id="rios" aria-labelledby="rios-titulo" className="bg-ceniza pt-20 pb-16 md:pt-28 md:pb-20">
      <div className="wrap grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5" data-reveal>
          <p className="eyebrow">{rivers.eyebrow}</p>
          <h2 id="rios-titulo" className="title-section mt-2">
            {rivers.title}
          </h2>
          <span aria-hidden className="rule mt-6" />
          <p className="mt-6 text-18 leading-relaxed font-light text-texto">{rivers.paragraphs[0]}</p>
          <p className="mt-4 text-texto">{rivers.paragraphs[1]}</p>
          <ul aria-label="Ríos" className="mt-8 flex flex-wrap gap-2">
            {["Río Liucura", "Río Coilaco"].map((r) => (
              <li key={r} className="chip inline-flex items-center gap-1.5">
                <Waves size={15} aria-hidden className="text-rio" />
                {r}
              </li>
            ))}
          </ul>
        </div>

        <div className="card-border rounded-photo bg-lino-oscuro p-5 md:p-6 lg:col-span-7" data-reveal style={{ "--i": 1 } as React.CSSProperties}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="flex items-center gap-2 text-15 font-semibold">
              <Compass size={20} aria-hidden className="text-roble" />
              {rivers.mapTitle}
            </p>
            <span className="rounded bg-white px-2.5 py-1 text-12 font-medium text-texto">{rivers.mapTag}</span>
          </div>
          <div className="mt-4 rounded-md border border-piedra/60 bg-ceniza p-3 md:p-6">
            <RiverMap className="mx-auto max-w-[520px]" />
          </div>
        </div>
      </div>
    </section>
  );
}
