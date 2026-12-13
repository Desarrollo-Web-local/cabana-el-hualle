"use client";

import { useEffect, useId, useRef, useState } from "react";

/*
  Mapa esquemático dibujado a mano: dos ríos que se juntan en la cabaña.
  TODO: confirmar con Camilo. Las posiciones del volcán, de Pucón y el trazado
  de los ríos son aproximadas; no es un mapa a escala.
*/

const COILACO = "M24 168 C 84 150, 110 214, 168 220 S 246 246, 268 286 S 306 324, 330 336";
const LIUCURA = "M584 96 C 546 128, 566 182, 506 206 S 430 226, 418 270 S 362 320, 330 336";
// El mismo Liucura en sentido inverso: solo para que su rótulo se lea de izquierda a derecha
const LIUCURA_TEXTO = "M330 336 C 362 320, 406 314, 418 270 C 430 226, 446 230, 506 206 C 566 182, 546 128, 584 96";
const JUNTOS = "M330 336 C 322 382, 266 396, 232 432 S 150 478, 48 486";

/** Dispara el dibujo una sola vez cuando el mapa entra en pantalla */
function useDrawOnView<T extends Element>() {
  const ref = useRef<T | null>(null);
  const [drawn, setDrawn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") return setDrawn(true);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDrawn(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, drawn };
}

/** Mapa esquemático de "Ubicación y entorno". Se dibuja una sola vez al entrar en pantalla */
export function RiverMap({ className = "" }: { className?: string }) {
  const uid = useId().replace(/:/g, "");
  const { ref, drawn } = useDrawOnView<SVGSVGElement>();
  const ids = { c: `coilaco-${uid}`, l: `liucura-${uid}`, lt: `liucura-texto-${uid}`, t: `t-${uid}`, d: `d-${uid}` };

  return (
    <svg
      ref={ref}
      viewBox="0 0 600 520"
      role="img"
      aria-labelledby={`${ids.t} ${ids.d}`}
      className={`${drawn ? "is-drawn" : ""} h-auto w-full overflow-visible ${className}`}
    >
      <title id={ids.t}>Mapa esquemático de El Hualle</title>
      <desc id={ids.d}>
        Los ríos Coilaco y Liucura bajan y se juntan en un punto donde está la cabaña El Hualle. Arriba, el volcán
        Villarrica; hacia el borde, el camino a Pucón.
      </desc>

      {/* Curvas de nivel, muy tenues */}
      <g fill="none" stroke="var(--color-piedra)" strokeOpacity="0.3" strokeWidth="1" vectorEffect="non-scaling-stroke">
        <g transform="translate(0 -30)">
          <path d="M188 118 C 220 60, 380 54, 414 112 S 360 176, 300 170 S 166 162, 188 118 Z" />
          <path d="M148 128 C 182 30, 412 22, 458 110 S 392 214, 300 208 S 120 200, 148 128 Z" />
        </g>
        <path d="M430 420 C 470 380, 560 392, 566 440 S 500 500, 458 482 S 404 446, 430 420 Z" />
        <path d="M402 424 C 446 350, 590 362, 594 444 S 506 530, 446 508 S 370 470, 402 424 Z" />
        <path d="M34 300 C 60 262, 130 270, 136 312 S 92 370, 58 354 S 16 326, 34 300 Z" />
      </g>

      {/* Volcán Villarrica */}
      <g className="river-fade" style={{ "--delay": "0ms" } as React.CSSProperties}>
        <path
          d="M252 112 L 296 44 L 304 44 L 348 112"
          fill="none"
          stroke="var(--color-coigue)"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path d="M290 30 q 6 -8 12 -2 q 6 -8 12 0" fill="none" stroke="var(--color-piedra)" strokeWidth="1.2" />
        <text x="360" y="88" className="map-label" fill="var(--color-coigue)" fontStyle="italic">
          Volcán Villarrica
        </text>
      </g>

      {/* Ríos */}
      <g fill="none" stroke="var(--color-rio)" strokeLinecap="round">
        <path id={ids.c} d={COILACO} pathLength={1} strokeWidth="2.25" className="river-path" />
        <path
          id={ids.l}
          d={LIUCURA}
          pathLength={1}
          strokeWidth="2.25"
          className="river-path"
          style={{ "--delay": "150ms" } as React.CSSProperties}
        />
        <path
          d={JUNTOS}
          pathLength={1}
          strokeWidth="3.5"
          className="river-path"
          style={{ "--delay": "1300ms" } as React.CSSProperties}
        />
      </g>

      <defs>
        <path id={ids.lt} d={LIUCURA_TEXTO} />
      </defs>

      {/* Rótulos siguiendo el trazo */}
      <g className="map-label river-fade" fill="var(--color-rio)" fontStyle="italic" fontWeight="500">
        <text dy="-10">
          <textPath href={`#${ids.c}`} startOffset="6%">
            Río Coilaco
          </textPath>
        </text>
        <text dy="-10">
          <textPath href={`#${ids.lt}`} startOffset="40%">
            Río Liucura
          </textPath>
        </text>
      </g>

      {/* Hacia Pucón */}
      <g className="river-fade" style={{ "--delay": "2400ms" } as React.CSSProperties} fill="var(--color-coigue)">
        <path d="M44 486 l 14 -7 v 14 Z" />
        <text x="44" y="456" className="map-label" fontStyle="italic" fontWeight="500">
          Pucón
        </text>
      </g>

      {/* La cabaña: el único punto copihue */}
      <g className="river-fade" style={{ "--delay": "1500ms" } as React.CSSProperties}>
        <circle cx="330" cy="336" r="14" fill="var(--color-copihue)" fillOpacity="0.15" />
        <circle cx="330" cy="336" r="7" fill="var(--color-copihue)" />
        <text x="350" y="364" className="map-label" fill="var(--color-coigue)" fontStyle="italic" fontWeight="600">
          El Hualle
        </text>
      </g>
    </svg>
  );
}
