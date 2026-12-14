"use client";

import { useEffect, useId, useRef, useState } from "react";

/*
  Esquema de los ríos junto a El Hualle (no está a escala):
  - El Coilaco baja sinuoso por el centro, de arriba hacia abajo.
  - El Liucura entra por la izquierda en curva suave y se junta con el tramo inferior del Coilaco.
  - La cabaña está en la orilla del Coilaco, a media altura de su curso (no en la junta).
  - Arriba a la derecha el volcán Villarrica; abajo a la derecha, la salida hacia Pucón.
  TODO: confirmar con Camilo. Posiciones aproximadas.
  Los tramos son curvas Bézier con continuidad suave (S) para que el trazo se vea orgánico.
*/

/** Coilaco hasta la junta (412) */
const COILACO = "M296 18 C 260 70, 330 110, 300 165 S 262 255, 300 305 S 340 370, 312 410";
/** Liucura: de la izquierda hasta la junta, entrando en el sentido del agua */
const LIUCURA = "M14 112 C 70 118, 98 168, 140 196 S 198 230, 214 282 S 258 382, 312 410";
/** Ambos ríos juntos, aguas abajo */
const JUNTOS = "M312 410 C 284 450, 290 470, 306 512";

/** Punto de la cabaña: orilla derecha del Coilaco, a media altura (sobre la curva en t = 0,5 del 2.º tramo) */
const CABIN = { x: 291, y: 237 };
/** Rojo copihue, solo para la cabaña */
const COPIHUE = "#A3233A";

/** Dispara el dibujo una sola vez cuando el esquema entra en pantalla */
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

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as React.CSSProperties;

/** Esquema de los ríos. Se dibuja una sola vez al entrar en pantalla (sin animación con movimiento reducido) */
export function RiverMap({ className = "" }: { className?: string }) {
  const uid = useId().replace(/:/g, "");
  const { ref, drawn } = useDrawOnView<SVGSVGElement>();
  const ids = { l: `liucura-${uid}`, t: `t-${uid}`, d: `d-${uid}` };

  return (
    <svg
      ref={ref}
      viewBox="0 0 600 530"
      role="img"
      aria-labelledby={`${ids.t} ${ids.d}`}
      className={`${drawn ? "is-drawn" : ""} h-auto w-full overflow-visible ${className}`}
    >
      <title id={ids.t}>Esquema de los ríos junto a la cabaña El Hualle</title>
      <desc id={ids.d}>
        El río Coilaco baja por el centro y el río Liucura llega desde la izquierda hasta juntarse con el tramo inferior
        del Coilaco. La cabaña El Hualle está en la orilla del Coilaco, a media altura de su curso. Arriba a la derecha
        está el volcán Villarrica y, abajo a la derecha, el camino hacia Pucón.
      </desc>

      {/* Curvas de nivel, muy tenues */}
      <g fill="none" stroke="var(--color-texto)" strokeOpacity="0.14" strokeWidth="1">
        <path d="M40 330 C 70 300, 120 330, 118 372 S 60 430, 30 404" />
        <path d="M24 300 C 76 262, 150 312, 146 378 S 70 462, 16 430" />
      </g>

      {/* Ríos: un halo suave debajo y el trazo fino encima, para que se lean como agua */}
      <g fill="none" stroke="var(--color-rio)" strokeLinecap="round" strokeLinejoin="round">
        <g strokeOpacity="0.13" className="river-fade" style={delay(900)}>
          <path d={COILACO} strokeWidth="10" />
          <path d={LIUCURA} strokeWidth="10" />
          <path d={JUNTOS} strokeWidth="14" />
        </g>
        <path d={COILACO} pathLength={1} strokeWidth="2.5" className="river-path" />
        <path id={ids.l} d={LIUCURA} pathLength={1} strokeWidth="2.5" className="river-path" style={delay(250)} />
        <path d={JUNTOS} pathLength={1} strokeWidth="3.5" className="river-path" style={delay(1500)} />
      </g>

      {/* Rótulos de los ríos */}
      <g className="map-label river-fade" fill="var(--color-rio)" fontStyle="italic" fontWeight="500" style={delay(1200)}>
        <text x="322" y="78">
          Río Coilaco
        </text>
        <text dy="-14">
          <textPath href={`#${ids.l}`} startOffset="6%">
            Río Liucura
          </textPath>
        </text>
      </g>

      {/* Volcán Villarrica, arriba a la derecha: cono, cráter, línea de nieve y fumarola */}
      <g className="river-fade" style={delay(1700)} fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M456 124 C 482 110, 500 80, 511 62 L 529 62 C 540 80, 558 110, 584 124"
          stroke="var(--color-coigue)"
          strokeWidth="1.6"
        />
        <path
          d="M497 84 C 503 89, 507 82, 512 88 S 520 82, 526 89 S 535 83, 543 84"
          stroke="var(--color-coigue)"
          strokeOpacity="0.55"
          strokeWidth="1.2"
        />
        <path d="M520 56 c -5 -6, 4 -10, 0 -16 c -3 -5, 3 -9, 1 -13" stroke="var(--color-piedra)" strokeWidth="1.3" />
        <text x="588" y="152" textAnchor="end" className="map-label" fill="var(--color-coigue)" fontStyle="italic" stroke="none">
          Volcán Villarrica
        </text>
      </g>

      {/* Hacia Pucón, abajo a la derecha */}
      <g className="river-fade" style={delay(1900)} fill="none" stroke="var(--color-coigue)" strokeLinecap="round" strokeLinejoin="round">
        <path d="M424 482 H 578" strokeWidth="1.4" />
        <path d="M568 474 L 578 482 L 568 490" strokeWidth="1.4" />
        <text x="578" y="466" textAnchor="end" className="map-label" fill="var(--color-coigue)" fontStyle="italic" fontWeight="500" stroke="none">
          Pucón
        </text>
      </g>

      {/* La cabaña: punto copihue pegado a la orilla del Coilaco, con guía al rótulo */}
      <g className="river-fade" style={delay(1400)}>
        <circle cx={CABIN.x} cy={CABIN.y} r="14" fill={COPIHUE} fillOpacity="0.14" />
        <circle cx={CABIN.x} cy={CABIN.y} r="6.5" fill={COPIHUE} stroke="var(--color-ceniza)" strokeWidth="2" />
        <path
          d={`M${CABIN.x + 16} ${CABIN.y} H ${CABIN.x + 58}`}
          stroke={COPIHUE}
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <text x={CABIN.x + 68} y={CABIN.y} dy="-1.5em" className="map-label-sm" fill={COPIHUE} fontWeight="700" letterSpacing="0.14em">
          CABAÑA
        </text>
        <text x={CABIN.x + 68} y={CABIN.y} dy="0.36em" className="map-label" fill="var(--color-coigue)" fontStyle="italic" fontWeight="600">
          El Hualle
        </text>
      </g>
    </svg>
  );
}
