"use client";

import { useEffect, useId, useRef, useState } from "react";

/*
  Mapa esquemático dibujado a mano: el Liucura baja por la izquierda, el Coilaco por la derecha
  y se juntan abajo al centro. La cabaña está en la orilla del Coilaco, un poco antes de la junta.
  El volcán y Pucón quedan fuera del espacio entre los dos ríos.
  TODO: confirmar con Camilo. Posiciones aproximadas; no es un mapa a escala.
  Los tramos son curvas C explícitas para poder invertir el Coilaco (su rótulo se lee de izquierda a derecha).
*/

const LIUCURA = "M40 70 C 90 110, 70 180, 140 215 C 210 250, 232 262, 252 300 C 266 326, 282 348, 300 362";
const COILACO = "M566 60 C 516 108, 540 168, 470 208 C 420 236, 396 258, 376 296 C 356 334, 326 352, 300 362";
// El mismo Coilaco en sentido inverso: solo para el rótulo
const COILACO_TEXTO = "M300 362 C 326 352, 356 334, 376 296 C 396 258, 420 236, 470 208 C 540 168, 516 108, 566 60";
const JUNTOS = "M300 362 C 312 400, 350 420, 372 456 S 396 500, 410 524";

/** Punto de la cabaña: en la orilla derecha del Coilaco */
const CABIN = { x: 387, y: 299 };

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

/** Mapa esquemático de los ríos. Se dibuja una sola vez al entrar en pantalla */
export function RiverMap({ className = "" }: { className?: string }) {
  const uid = useId().replace(/:/g, "");
  const { ref, drawn } = useDrawOnView<SVGSVGElement>();
  const ids = { c: `coilaco-${uid}`, ct: `coilaco-texto-${uid}`, l: `liucura-${uid}`, t: `t-${uid}`, d: `d-${uid}` };

  return (
    <svg
      ref={ref}
      viewBox="0 0 600 520"
      role="img"
      aria-labelledby={`${ids.t} ${ids.d}`}
      className={`${drawn ? "is-drawn" : ""} h-auto w-full overflow-visible ${className}`}
    >
      <title id={ids.t}>Mapa esquemático de los ríos junto a El Hualle</title>
      <desc id={ids.d}>
        El río Liucura baja por la izquierda y el río Coilaco por la derecha; se juntan más abajo. La cabaña El Hualle
        está en la orilla del Coilaco, poco antes de la junta. Hacia el oeste queda Pucón y, al sur, el volcán Villarrica.
      </desc>

      {/* Curvas de nivel, muy tenues */}
      <g fill="none" stroke="var(--color-texto)" strokeOpacity="0.18" strokeWidth="1" vectorEffect="non-scaling-stroke">
        <path d="M232 128 C 260 80, 360 76, 386 124 S 350 182, 306 178 S 212 166, 232 128 Z" />
        <path d="M198 132 C 230 44, 398 38, 430 120 S 376 222, 306 216 S 166 206, 198 132 Z" />
        <path d="M452 430 C 486 396, 560 404, 566 446 S 512 500, 476 486 S 428 452, 452 430 Z" />
      </g>

      {/* Ríos */}
      <g fill="none" stroke="var(--color-rio)" strokeLinecap="round">
        <path id={ids.l} d={LIUCURA} pathLength={1} strokeWidth="2.25" className="river-path" />
        <path
          id={ids.c}
          d={COILACO}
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
        <path id={ids.ct} d={COILACO_TEXTO} />
      </defs>

      {/* Rótulos siguiendo el trazo */}
      <g className="map-label river-fade" fill="var(--color-rio)" fontStyle="italic" fontWeight="500">
        <text dy="-12">
          <textPath href={`#${ids.l}`} startOffset="24%">
            Río Liucura
          </textPath>
        </text>
        <text dy="-12">
          <textPath href={`#${ids.ct}`} startOffset="54%">
            Río Coilaco
          </textPath>
        </text>
      </g>

      {/* Hacia Pucón (oeste), fuera del espacio entre los ríos */}
      <g className="river-fade" style={{ "--delay": "2000ms" } as React.CSSProperties} fill="var(--color-coigue)">
        <path d="M24 336 l 14 -7 v 14 Z" />
        <text x="46" y="342" className="map-label" fontStyle="italic" fontWeight="500">
          Pucón
        </text>
      </g>

      {/* Volcán Villarrica (sur), abajo a la izquierda */}
      <g className="river-fade" style={{ "--delay": "2200ms" } as React.CSSProperties}>
        <path
          d="M72 474 L 114 410 L 124 410 L 166 474"
          fill="none"
          stroke="var(--color-coigue)"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path d="M108 398 q 6 -8 12 -2 q 6 -8 12 0" fill="none" stroke="var(--color-piedra)" strokeWidth="1.2" />
        <text x="40" y="508" className="map-label" fill="var(--color-coigue)" fontStyle="italic">
          Volcán Villarrica
        </text>
      </g>

      {/* La cabaña: punto cobre en la orilla del Coilaco */}
      <g className="river-fade" style={{ "--delay": "1500ms" } as React.CSSProperties}>
        <circle cx={CABIN.x} cy={CABIN.y} r="14" fill="var(--color-roble)" fillOpacity="0.15" />
        <circle cx={CABIN.x} cy={CABIN.y} r="7" fill="var(--color-roble)" />
        <text x={CABIN.x + 20} y={CABIN.y + 6} className="map-label" fill="var(--color-coigue)" fontStyle="italic" fontWeight="600">
          El Hualle
        </text>
      </g>
    </svg>
  );
}
