import { getImageProps } from "next/image";
import { ArrowDown, ArrowUpRight, ChevronDown, House, MapPin, TreePine } from "lucide-react";
import type { Media } from "@/lib/content";
import { COPY } from "@/lib/site";
import ScrollToBooking from "./ScrollToBooking";

const step = (i: number) => ({ "--i": i }) as React.CSSProperties;

const FEATURE_ICONS = { tree: TreePine, pin: MapPin, home: House } as const;

/** Foto vertical propia de la portada móvil (< 768 px). La de escritorio sigue viniendo del panel /admin */
const MOBILE_PHOTO = "/fotos/portada-movil.webp";
const PHOTO_ALT = "Cabaña de madera entre los árboles";

/**
 * Foto de portada con dirección de arte: <picture> descarga solo la foto que corresponde a la pantalla.
 * Por eso no usa `preload` (precargaría las dos): va con loading="eager" y fetchPriority="high".
 */
function HeroPhoto({ media }: { media?: Media }) {
  const alt = media?.alt || media?.caption || PHOTO_ALT;
  const common = { alt, fill: true, loading: "eager", fetchPriority: "high" } as const;
  const { props: mobile } = getImageProps({
    ...common,
    src: MOBILE_PHOTO,
    quality: 90,
    // La foto (941×1672) cubre el alto: en pantallas altas se dibuja más ancha que el viewport (0,563 × alto)
    sizes: "max(100vw, 57vh)",
  });
  const { props: desktop } = getImageProps({
    ...common,
    src: media?.url ?? MOBILE_PHOTO,
    sizes: "100vw",
    unoptimized: /^https?:\/\//.test(media?.url ?? ""),
  });
  return (
    <picture>
      <source media="(max-width: 767.98px)" srcSet={mobile.srcSet} sizes={mobile.sizes} />
      <img
        {...desktop}
        alt={alt}
        className={`object-cover object-(--hero-position) max-md:object-[70%_50%] ${media ? "" : "md:hidden"}`}
        style={{ ...desktop.style, "--hero-position": media?.position ?? "50% 50%" } as React.CSSProperties}
      />
    </picture>
  );
}

/**
 * Portada a pantalla completa: foto del bosque con degradados oscuros (izquierda y abajo) para la legibilidad,
 * contenido alineado abajo a la izquierda (etiqueta, título en dos líneas, bajada, párrafo, acciones y
 * tres destacados) y, desde md, una señal de scroll. La barra superior queda transparente encima.
 */
export default function Hero({ media }: { media?: Media }) {
  const { hero } = COPY;
  return (
    <section
      id="inicio"
      className="on-dark relative isolate flex min-h-svh items-end overflow-hidden bg-coigue pt-28 pb-16 text-ceniza max-md:items-start max-md:pt-[max(6rem,30svh)] max-md:pb-16 md:pb-24"
    >
      {/* Capa externa: parallax ligado al scroll. Capa interna: zoom de entrada */}
      <div className="hero-parallax absolute inset-0 -z-10">
        <div className="hero-photo h-full w-full">
          <div className="relative h-full w-full overflow-hidden bg-lino max-md:bg-coigue">
            <HeroPhoto media={media} />
          </div>
        </div>
      </div>
      {/* Degradados: oscuro a la izquierda (detrás del texto), abajo y arriba (barra). La derecha queda luminosa */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-coigue/85 via-coigue/45 to-coigue/0 max-md:from-coigue/55 max-md:via-coigue/15 md:via-coigue/35 md:via-45%" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 hidden bg-gradient-to-t from-coigue/70 via-coigue/10 to-coigue/0 md:block"
      />
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-coigue/60 to-coigue/0" />
      {/* Solo móvil: sombra suave detrás del bloque de texto (media altura, a la izquierda), sin tapar la cabaña,
          y degradado inferior para la legibilidad de los botones */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(130%_46%_at_0%_48%,rgb(8_34_23/0.62)_0%,rgb(8_34_23/0.3)_55%,rgb(8_34_23/0)_100%)] md:hidden"
      />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-coigue/50 to-coigue/0 md:hidden" />

      <div className="wrap w-full">
        {/* En móvil, sombra de texto tenue: refuerza el contraste donde el degradado se aclara */}
        <div className="max-w-2xl max-md:[text-shadow:0_1px_14px_rgb(8_34_23/0.45)]">
          <p
            className="hero-text inline-flex items-center gap-2 rounded-full border border-ceniza/45 bg-coigue/25 px-4 py-2 text-12 font-bold tracking-[0.14em] uppercase backdrop-blur-sm max-md:rounded-xl max-md:border-ceniza/45 max-md:bg-coigue/55 max-md:px-3 max-md:text-[11px] max-md:font-medium max-md:tracking-[0.1em]"
            style={step(0)}
          >
            <MapPin size={16} aria-hidden className="shrink-0 text-cobre" />
            <span>{hero.badge.join(" · ")}</span>
          </p>

          <h1
            className="hero-text mt-6 text-[clamp(3rem,1.6rem+5.2vw,6rem)] leading-[0.98] max-md:text-[clamp(2.125rem,11.2vw,3.25rem)] font-normal tracking-[-0.005em]"
            style={step(1)}
          >
            <span className="block max-md:font-medium">{hero.title[0]}</span>
            <span className="block font-light italic max-md:font-normal">{hero.title[1]}</span>
          </h1>

          <p className="hero-text mt-5 font-display text-21 leading-snug font-light italic max-md:text-18 max-md:leading-[1.3] max-md:font-normal md:text-27" style={step(2)}>
            {/* En móvil, una frase por línea */}
            {hero.tagline.split(/(?<=\.)\s+/).map((sentence) => (
              <span key={sentence} className="max-md:block">
                {sentence}{" "}
              </span>
            ))}
          </p>
          <span aria-hidden className="hero-text mt-6 block h-px w-16 bg-ceniza/60 max-md:mt-7 max-md:w-14 max-md:bg-ceniza/85" style={step(2)} />
          <p className="hero-text mt-6 hidden max-w-lg text-17 leading-relaxed text-ceniza/90 md:block md:text-18" style={step(3)}>
            {hero.lead}
          </p>

          {/* Móvil: botones apilados con un ancho común (no a todo el ancho), alineados a la izquierda */}
          <div className="hero-text mt-8 flex flex-col gap-3 max-md:gap-2.5 max-md:items-start md:flex-row md:items-center md:gap-4" style={step(4)}>
            <ScrollToBooking className="btn-cta px-8 py-4 max-md:w-[min(100%,15.5rem)] max-md:rounded-lg max-md:px-4 max-md:py-3">
              {hero.primary}
              <ArrowUpRight size={18} aria-hidden />
            </ScrollToBooking>
            <a
              href="#la-casa"
              className="btn-glass !bg-transparent px-8 py-4 !border-ceniza/70 hover:!bg-ceniza/10 max-md:w-[min(100%,15.5rem)] max-md:rounded-lg max-md:!border-ceniza/85 max-md:!bg-coigue/45 max-md:px-4 max-md:py-3"
            >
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

      {/* Señal de scroll: mouse con rueda + flecha. Solo desde md y con altura suficiente; en móvil no va */}
      <a
        href="#la-casa"
        aria-label="Bajar a La casa"
        className="hero-text absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-ceniza/80 transition-colors hover:text-ceniza md:[@media(min-height:720px)]:flex"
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
