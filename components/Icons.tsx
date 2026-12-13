// Íconos de marca que lucide ya no incluye, y las estrellas del panel.
// El resto de los íconos de la landing viene de lucide-react.
import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function Base({ size = 20, children, ...props }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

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

export function Star({ filled = true, size = 14 }: { filled?: boolean; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="text-roble">
      <path
        d="M12 3.2l2.6 5.6 6.1.7-4.5 4.2 1.2 6.1L12 16.8l-5.4 3 1.2-6.1L3.3 9.5l6.1-.7Z"
        fill={filled ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth={1.2}
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Stars({ value, size }: { value: number; size?: number }) {
  return (
    <span className="inline-flex gap-1" role="img" aria-label={`${value} de 5 estrellas`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} filled={i <= Math.round(value)} size={size} />
      ))}
    </span>
  );
}
