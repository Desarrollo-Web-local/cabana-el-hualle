"use client";

import { useEffect } from "react";

/**
 * Aparición al hacer scroll: marca con data-visible cada [data-reveal] la primera vez que entra en pantalla
 * (una sola vez, no se repite al volver a subir). El CSS (globals.css) solo oculta los elementos cuando hay JS,
 * así que sin JS o si algo falla el contenido se ve igual.
 */
export default function Reveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-visible])");
    if (typeof IntersectionObserver === "undefined") {
      els.forEach((el) => el.setAttribute("data-visible", ""));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-visible", "");
          io.unobserve(entry.target);
        }
      },
      // Se dispara un poco antes de que el elemento asome por abajo
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
