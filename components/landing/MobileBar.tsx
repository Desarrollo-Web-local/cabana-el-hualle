"use client";

import { useEffect, useState } from "react";
import ScrollToBooking from "./ScrollToBooking";

/** Secciones que ocultan la barra cuando están en pantalla: portada, buscador y CTA final */
const HIDE_ON = ["inicio", "reservar", "tarifa"];

/**
 * Barra fija inferior en móvil (<768 px): precio y "Consultar fechas".
 * Se oculta con IntersectionObserver mientras la portada, el buscador o el CTA final están visibles.
 */
export default function MobileBar({ price }: { price: string }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const targets = HIDE_ON.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    if (typeof IntersectionObserver === "undefined" || targets.length === 0) return;
    const visible = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      setShow(visible.size === 0);
    });
    targets.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div
      inert={!show}
      aria-hidden={!show}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-piedra/60 bg-ceniza/95 text-coigue shadow-[0_-4px_16px_rgb(8_34_23/0.08)] backdrop-blur-md transition-transform duration-200 ease-out motion-reduce:transition-none md:hidden ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="wrap flex items-center justify-between gap-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        {price && (
          <p className="leading-tight whitespace-nowrap">
            <span className="block text-14 text-texto">Desde</span>
            <span className="font-semibold">{price}</span> / noche
          </p>
        )}
        <ScrollToBooking className="btn-cta shrink-0 !px-5" />
      </div>
    </div>
  );
}
