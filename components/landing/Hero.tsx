import { ArrowDown, ArrowUpRight, ChevronDown, House, MapPin, TreePine } from "lucide-react";
import type { Media } from "@/lib/content";
import { COPY } from "@/lib/site";
import Photo from "./Photo";
import ScrollToBooking from "./ScrollToBooking";

const step = (i: number) => ({ "--i": i }) as React.CSSProperties;

const FEATURE_ICONS = { tree: TreePine, pin: MapPin, home: House } as const;

/**
 * Portada a pantalla completa: foto del bosque con degradados oscuros (izquierda y abajo) para la legibilidad,
 * contenido alineado abajo a la izquierda (etiqueta, título en dos líneas, bajada, párrafo, acciones y
 * tres destacados) y una señal de scroll. La barra superior queda transparente encima.
 */
export default function Hero({ media }: { media?: Media }) {
  const { hero } = COPY;
  return (
    <section
      id="inicio"
      className="on-dark relative isolate flex min-h-svh items-end overflow-hidden bg-coigue pt-28 pb-16 text-ceniza max-md:pb-28 md:pb-24"
    >
      {/* Capa externa: parallax ligado al scroll. Capa interna: zoom de entrada */}
      <div className="hero-parallax absolute inset-0 -z-10">
        <div className="hero-photo h-full w-full">
          <Photo media={media} alt="Cabaña de madera entre los árboles" className="h-full w-full" sizes="100vw" hero />
        </div>
      </div>
      {/* Degradados: oscuro a la izquierda (detrás del texto), abajo y arriba (barra). La derecha queda luminosa.
          En móvil el texto ocupa todo el ancho, así que el velo inferior es más alto y denso */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-coigue/85 via-coigue/45 to-coigue/0 md:via-coigue/35 md:via-45%" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-coigue/90 via-coigue/45 to-coigue/10 md:from-coigue/70 md:via-coigue/10 md:to-coigue/0" />
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-coigue/60 to-coigue/0" />
      {/* Solo móvil: velo inferior profundo y escalonado bajo el título, los botones y la señal de scroll */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 -z-10 h-[78%] bg-[linear-gradient(to_top,rgb(8_34_23/0.96)_0%,rgb(8_34_23/0.82)_28%,rgb(8_34_23/0.45)_60%,rgb(8_34_23/0)_100%)] md:hidden"
      />

      <div className="wrap w-full">
        <div className="max-w-2xl">
          <p
            className="hero-text inline-flex items-center gap-2 rounded-full border border-ceniza/45 bg-coigue/25 px-4 py-2 text-12 font-bold tracking-[0.14em] uppercase backdrop-blur-sm max-md:gap-1.5 max-md:px-3.5 max-md:text-[11px] max-md:tracking-[0.12em]"
            style={step(0)}
          >
            <MapPin size={16} aria-hidden className="shrink-0 text-cobre" />
            <span>{hero.badge.join(" · ")}</span>
          </p>

          <h1
            className="hero-text mt-6 text-[clamp(3rem,1.6rem+5.2vw,6rem)] leading-[0.98] font-normal tracking-[-0.005em]"
            style={step(1)}
          >
            <span className="block">{hero.title[0]}</span>
            <span className="block font-light italic">{hero.title[1]}</span>
          </h1>

          <p className="hero-text mt-5 font-display text-21 leading-snug font-light italic md:text-27" style={step(2)}>
            {hero.tagline}
          </p>
          <span aria-hidden className="hero-text mt-6 block h-px w-16 bg-ceniza/60" style={step(2)} />
          <p className="hero-text mt-6 hidden max-w-lg text-17 leading-relaxed text-ceniza/90 md:block md:text-18" style={step(3)}>
            {hero.lead}
          </p>

          <div className="hero-text mt-8 flex flex-col gap-3 md:flex-row md:items-center md:gap-4" style={step(4)}>
            <ScrollToBooking className="btn-cta px-8 py-4">
              {hero.primary}
              <ArrowUpRight size={18} aria-hidden />
            </ScrollToBooking>
            <a href="#la-casa" className="btn-glass !bg-transparent px-8 py-4 !border-ceniza/70 hover:!bg-ceniza/10">
              {hero.secondary}
              <ArrowDown size={18} aria-hidden />
            </a>
          </div>

          {/* Tres destacados con íconos cobre y divisores */}
          <ul
            aria-label="Destacados"
            className="hero-text mt-10 hidden items-center divide-x divide-ceniza/35 md:flex"
            style={step(5)}
          >
            {hero.features.map((f) => {
              const Icon = FEATURE_ICONS[f.icon];
              return (
                <li key={f.title} className="flex items-center gap-3 px-6 first:pl-0 last:pr-0">
                  <Icon size={28} aria-hidden strokeWidth={1.6} className="shrink-0 text-cobre" />
                  <span className="leading-tight">
                    <span className="block text-15 font-semibold">{f.title}</span>
                    <span className="block text-14 text-ceniza/80">{f.detail}</span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Señal de scroll: mouse con rueda + flecha. En móvil siempre (salvo pantallas muy bajas); desde md, con altura suficiente */}
      <a
        href="#la-casa"
        aria-label="Bajar a La casa"
        className="hero-text absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-ceniza/80 transition-colors hover:text-ceniza max-md:flex max-md:[@media(max-height:560px)]:hidden md:[@media(min-height:720px)]:flex"
        style={step(6)}
      >
        <span aria-hidden className="flex h-10 w-6 justify-center rounded-full border-2 border-current pt-2">
          <span className="scroll-wheel block h-2 w-0.5 rounded-full bg-current" />
        </span>
        <ChevronDown size={18} aria-hidden className="scroll-cue" />
      </a>
    </section>
  );
}
