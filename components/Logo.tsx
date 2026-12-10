// Logo circular: círculo blanco, pincelada verde acuarela, cabaña lineal con cerros,
// "HUALLE" espaciado y "CABAÑA" debajo. Variante "white" para fondos oscuros.
import { useId } from "react";

export default function Logo({
  size = 64,
  variant = "color",
  className = "",
}: {
  size?: number;
  variant?: "color" | "white";
  className?: string;
}) {
  const id = useId().replace(/:/g, "");
  const white = variant === "white";
  const ink = white ? "#F5F5F3" : "#304A36";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      className={className}
      role="img"
      aria-label="Cabaña El Hualle"
    >
      <defs>
        <filter id={`wc-${id}`} x="-10%" y="-40%" width="120%" height="180%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035 0.22" numOctaves="3" seed="7" />
          <feDisplacementMap in="SourceGraphic" scale="9" />
          <feGaussianBlur stdDeviation="0.6" />
        </filter>
      </defs>

      {white ? (
        <circle cx="100" cy="100" r="97" fill="none" stroke={ink} strokeWidth="1.2" opacity=".85" />
      ) : (
        <circle cx="100" cy="100" r="98" fill="#FFFFFF" />
      )}

      {/* Pincelada acuarela */}
      <g filter={`url(#wc-${id})`} opacity={white ? 0.35 : 0.55}>
        <path d="M34 98 C 60 90, 120 88, 168 94 L 166 112 C 120 108, 70 110, 36 114 Z" fill="#70967B" />
        <path d="M44 104 C 80 98, 130 99, 160 102" stroke="#70967B" strokeWidth="5" fill="none" opacity=".5" />
      </g>

      {/* Cerros y cabaña lineal */}
      <g fill="none" stroke={ink} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M46 104 L72 70 L86 84 L104 58 L128 88 L140 78 L156 104" opacity=".6" />
        <path d="M82 108 V88 L100 72 L118 88 V108" />
        <path d="M77 92 L100 69 L123 92" />
        <path d="M96 108 V97 H104 V108" />
        <path d="M60 108 H140" />
      </g>

      <text
        x="100"
        y="134"
        textAnchor="middle"
        fill={ink}
        style={{ fontFamily: "var(--font-josefin), 'Josefin Sans', sans-serif", fontWeight: 300 }}
        fontSize="19"
        letterSpacing="7"
      >
        HUALLE
      </text>
      <text
        x="102"
        y="152"
        textAnchor="middle"
        fill={ink}
        opacity=".75"
        style={{ fontFamily: "var(--font-josefin), 'Josefin Sans', sans-serif", fontWeight: 300 }}
        fontSize="8.5"
        letterSpacing="5"
      >
        CABAÑA
      </text>
    </svg>
  );
}
