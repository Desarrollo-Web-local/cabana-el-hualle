// Íconos de línea fina, sin relleno. Heredan el color con currentColor.
import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function Base({ size = 28, children, ...props }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.1}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

export const IconGuests = (p: IconProps) => (
  <Base {...p}>
    <circle cx="12" cy="11" r="4" />
    <path d="M4.5 26c.6-4.6 3.6-7.5 7.5-7.5s6.9 2.9 7.5 7.5" />
    <circle cx="22.5" cy="12.5" r="3" />
    <path d="M20.5 19.2c.6-.2 1.3-.3 2-.3 3 0 5.2 2.3 5.6 6" />
  </Base>
);

export const IconDoor = (p: IconProps) => (
  <Base {...p}>
    <path d="M8 27V5.5h16V27" />
    <path d="M5 27h22" />
    <circle cx="20" cy="16.5" r=".6" />
  </Base>
);

export const IconBed = (p: IconProps) => (
  <Base {...p}>
    <path d="M4 25V8" />
    <path d="M4 21h24v4" />
    <path d="M4 16h21a3 3 0 0 1 3 3v2" />
    <rect x="7" y="12" width="7" height="4" rx="1.5" />
  </Base>
);

export const IconBath = (p: IconProps) => (
  <Base {...p}>
    <path d="M4 16h24" />
    <path d="M6 16v3a6 6 0 0 0 6 6h8a6 6 0 0 0 6-6v-3" />
    <path d="M9 25l-1.5 2.5M23 25l1.5 2.5" />
    <path d="M8 16V7.5A2.5 2.5 0 0 1 12.8 6.5" />
    <path d="M11.5 8.5l2.5-2" />
  </Base>
);

export const IconWifi = (p: IconProps) => (
  <Base {...p}>
    <path d="M4 12.5a17 17 0 0 1 24 0" />
    <path d="M8 16.8a11.3 11.3 0 0 1 16 0" />
    <path d="M12 21a5.6 5.6 0 0 1 8 0" />
    <circle cx="16" cy="24.6" r=".7" />
  </Base>
);

export const IconKitchen = (p: IconProps) => (
  <Base {...p}>
    <path d="M9 4v8a3 3 0 0 0 3 3v13" />
    <path d="M12 4v7M15 4v8a3 3 0 0 1-3 3" />
    <path d="M22 28V4c-2.8 1.7-4 5-4 9 0 2 1 3 2 3h2" />
  </Base>
);

export const IconFridge = (p: IconProps) => (
  <Base {...p}>
    <rect x="8" y="3.5" width="16" height="25" rx="2" />
    <path d="M8 13h16" />
    <path d="M11.5 7.5v2.5M11.5 16.5v4" />
  </Base>
);

export const IconParking = (p: IconProps) => (
  <Base {...p}>
    <rect x="5" y="5" width="22" height="22" rx="3" />
    <path d="M13 22V10h4.5a3.5 3.5 0 0 1 0 7H13" />
  </Base>
);

export const IconTv = (p: IconProps) => (
  <Base {...p}>
    <rect x="4" y="7" width="24" height="15" rx="1.5" />
    <path d="M11 27h10M16 22v5" />
  </Base>
);

export const IconDryer = (p: IconProps) => (
  <Base {...p}>
    <path d="M6 12a6 6 0 0 1 6-6h9v12h-9a6 6 0 0 1-6-6Z" />
    <circle cx="12" cy="12" r="2" />
    <path d="M16 18l-1.5 9h3.5l1-9" />
    <path d="M24 9.5h3M24 12h4M24 14.5h3" />
  </Base>
);

export const IconRiver = (p: IconProps) => (
  <Base {...p}>
    <path d="M3 11c3 0 3-2 6.5-2S13 11 16 11s3-2 6.5-2S26 11 29 11" />
    <path d="M3 17c3 0 3-2 6.5-2S13 17 16 17s3-2 6.5-2S26 17 29 17" />
    <path d="M3 23c3 0 3-2 6.5-2S13 23 16 23s3-2 6.5-2S26 23 29 23" />
  </Base>
);

export const IconKey = (p: IconProps) => (
  <Base {...p}>
    <circle cx="10.5" cy="16" r="5" />
    <path d="M15.5 16H28M24 16v4M27 16v3" />
  </Base>
);

export const IconClock = (p: IconProps) => (
  <Base {...p}>
    <circle cx="16" cy="16" r="11.5" />
    <path d="M16 9v7l4.5 3" />
  </Base>
);

export const IconMoon = (p: IconProps) => (
  <Base {...p}>
    <path d="M22.5 20.5A10 10 0 0 1 11.5 6a10 10 0 1 0 14.5 11.2 10 10 0 0 1-3.5 3.3Z" />
  </Base>
);

export const IconInstagram = (p: IconProps) => (
  <Base {...p}>
    <rect x="5" y="5" width="22" height="22" rx="6" />
    <circle cx="16" cy="16" r="5" />
    <circle cx="22.5" cy="9.5" r=".6" />
  </Base>
);

export const IconWhatsapp = (p: IconProps) => (
  <Base {...p}>
    <path d="M5 27l1.7-5.2A11.5 11.5 0 1 1 10.4 25.6Z" />
    <path d="M12 11.5c0 4.6 3.9 8.5 8.5 8.5l1.5-2.2-2.8-1.4-1.3 1.2a7 7 0 0 1-3.6-3.6l1.2-1.3-1.4-2.8Z" />
  </Base>
);

export const IconArrow = (p: IconProps) => (
  <Base {...p}>
    <path d="M6 16h20M20 10l6 6-6 6" />
  </Base>
);

export const IconClose = (p: IconProps) => (
  <Base {...p}>
    <path d="M8 8l16 16M24 8L8 24" />
  </Base>
);

/** Estrella fina; `filled` la rellena en madera miel */
export function Star({ filled = true, size = 14 }: { filled?: boolean; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="text-miel">
      <path
        d="M12 3.2l2.6 5.6 6.1.7-4.5 4.2 1.2 6.1L12 16.8l-5.4 3 1.2-6.1L3.3 9.5l6.1-.7Z"
        fill={filled ? "currentColor" : "none"}
        fillOpacity={filled ? 0.85 : 0}
        stroke="currentColor"
        strokeWidth={1}
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Stars({ value, size }: { value: number; size?: number }) {
  return (
    <span className="inline-flex gap-1" aria-label={`${value} de 5 estrellas`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} filled={i <= Math.round(value)} size={size} />
      ))}
    </span>
  );
}

/** Pequeño ícono lineal de cabaña con cerros detrás */
export function CabinHills({ className = "", size = 64 }: { className?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size * 0.6}
      viewBox="0 0 100 60"
      fill="none"
      stroke="currentColor"
      strokeWidth={1}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M2 50 L22 24 L34 36 L52 12 L72 38 L82 28 L98 50" opacity=".55" />
      <path d="M34 54 V36 L50 22 L66 36 V54" />
      <path d="M30 39 L50 20 L70 39" />
      <path d="M46 54 V44 H54 V54" />
      <path d="M2 54 H98" />
    </svg>
  );
}

/** Ilustración lineal de dos ríos que se unen */
export function RiversMerge({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 240"
      fill="none"
      stroke="currentColor"
      strokeWidth={1}
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M14 4 C 18 40, 40 60, 46 96 S 56 140, 58 160" />
      <path d="M24 4 C 28 38, 48 58, 54 94 S 62 136, 62 160" opacity=".6" />
      <path d="M106 4 C 102 40, 80 60, 74 96 S 64 140, 62 160" />
      <path d="M96 4 C 92 38, 72 58, 66 94 S 58 136, 58 160" opacity=".6" />
      <path d="M58 160 C 56 186, 60 210, 52 236" />
      <path d="M62 160 C 64 188, 70 212, 66 236" />
      <path d="M60 172 C 59 194, 62 214, 59 234" opacity=".45" />
    </svg>
  );
}
