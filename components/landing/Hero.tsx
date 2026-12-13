import { ArrowDown, CalendarDays, ChevronDown, MapPin } from "lucide-react";
import type { Media } from "@/lib/content";
import { COPY } from "@/lib/site";
import Photo from "./Photo";
import ScrollToBooking from "./ScrollToBooking";

const step = (i: number) => ({ "--i": i }) as React.CSSProperties;

/**
 * Portada: foto a pantalla completa (100svh) con degradado verde bosque, etiqueta de ubicación,
 * título, dos acciones y una señal de scroll. La barra superior queda transparente encima.
 */
export default function Hero({ media }: { media?: Media }) {
  const { hero } = COPY;
  return (
    <section
      id="inicio"
      className="on-dark relative isolate flex h-svh min-h-[34rem] items-center overflow-hidden bg-pino pt-20 pb-24 text-ceniza"
    >
      {/* Capa externa: parallax ligado al scroll. Capa interna: zoom de entrada */}
      <div className="hero-parallax absolute inset-0 -z-10">
        <div className="hero-photo h-full w-full">
          <Photo media={media} alt="Cabaña de madera entre robles" className="h-full w-full" sizes="100vw" hero />
        </div>
      </div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-coigue via-coigue/55 to-coigue/45" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgb(8_34_23/0.55))]" />

      <div className="wrap">
        <div className="max-w-3xl">
          <p
            className="hero-text inline-flex items-center gap-2 rounded-full border border-ceniza/25 bg-ceniza/15 px-3.5 py-1.5 text-12 font-bold tracking-[0.12em] uppercase backdrop-blur-md"
            style={step(0)}
          >
            <MapPin size={15} aria-hidden className="text-durazno" />
            <span>
              {hero.badge.slice(0, -1).join(" · ")}
              <span className="hidden sm:inline"> · {hero.badge[hero.badge.length - 1]}</span>
            </span>
          </p>
          <h1
            className="hero-text mt-6 text-[clamp(2.75rem,1.6rem+4.4vw,5rem)] leading-[1.02] tracking-[-0.02em]"
            style={step(1)}
          >
            {hero.title}
          </h1>
          <p
            className="hero-text mt-5 max-w-xl font-display text-21 leading-snug font-light text-ceniza/90 italic md:text-27"
            style={step(2)}
          >
            {hero.lead}
          </p>
          <div className="hero-text mt-9 flex flex-col gap-4 sm:flex-row sm:items-center" style={step(3)}>
            <ScrollToBooking className="btn-cta px-8 py-4">
              {hero.primary}
              <CalendarDays size={18} aria-hidden />
            </ScrollToBooking>
            <a href="#la-casa" className="btn-glass px-8 py-4">
              {hero.secondary}
              <ArrowDown size={18} aria-hidden />
            </a>
          </div>
        </div>
      </div>

      {/* Señal de scroll: invita a bajar. Solo en pantallas con altura suficiente */}
      <a
        href="#la-casa"
        className="hero-text absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-12 font-semibold tracking-[0.16em] text-ceniza/80 uppercase transition-colors hover:text-ceniza [@media(min-height:640px)]:flex"
        style={step(5)}
      >
        Descubre
        <ChevronDown size={22} aria-hidden className="scroll-cue" />
      </a>
    </section>
  );
}
