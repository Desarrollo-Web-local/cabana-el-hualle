import type { Media } from "@/lib/content";
import Photo from "./Photo";

const step = (i: number) => ({ "--i": i }) as React.CSSProperties;

/** Portada a pantalla completa. Texto abajo a la izquierda sobre un degradado de coigue */
export default function Hero({ media }: { media?: Media }) {
  return (
    <section id="inicio" className="on-dark relative isolate flex min-h-svh flex-col overflow-hidden bg-coigue text-ceniza">
      <div className="hero-photo absolute inset-0 -z-10">
        <Photo media={media} alt="Cabaña de madera entre robles" className="h-full w-full" sizes="100vw" hero />
      </div>
      {/* Degradado desde abajo para el texto; uno muy leve arriba para el nav */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(30_43_37/0.92)_0%,rgb(30_43_37/0.6)_30%,rgb(30_43_37/0)_70%),linear-gradient(to_bottom,rgb(30_43_37/0.6)_0%,rgb(30_43_37/0)_22%)]"
      />

      <div className="wrap mt-auto pt-32 pb-14 md:pb-20">
        <p className="hero-text text-17 font-medium" style={step(0)}>
          Pichare, Pucón
        </p>
        <h1
          className="hero-text mt-3 max-w-[15ch] text-[clamp(2.625rem,1.4rem+4.6vw,5.25rem)] leading-[1.04]"
          style={step(1)}
        >
          Donde se encuentran el Coilaco y el Liucura
        </h1>
        <p className="hero-text mt-5 max-w-[34ch] text-21 leading-snug text-ceniza/90" style={step(2)}>
          Una casa de madera entre robles para bajar el ritmo.
        </p>
        <div className="hero-text mt-8 flex flex-wrap items-center gap-x-7 gap-y-4" style={step(3)}>
          <a href="#reservar" className="btn-cta">
            Consultar fechas
          </a>
          <a href="#la-casa" className="link py-2 text-17">
            Ver la casa
          </a>
        </div>
      </div>
    </section>
  );
}
