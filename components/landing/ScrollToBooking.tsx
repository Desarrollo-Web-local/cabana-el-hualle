"use client";

import type { ReactNode } from "react";
import { BOOKING_ARRIVAL_ID } from "@/lib/site";

/**
 * "Consultar fechas": baja al buscador (#reservar) y enfoca el campo Llegada.
 * Sin JS funciona como un ancla normal. Respeta prefers-reduced-motion.
 */
export default function ScrollToBooking({
  className = "btn-cta",
  children = "Consultar fechas",
}: {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <a
      href="#reservar"
      className={className}
      onClick={(e) => {
        const section = document.getElementById("reservar");
        const input = document.getElementById(BOOKING_ARRIVAL_ID);
        if (!section || !input) return;
        e.preventDefault();
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        history.replaceState(null, "", "#reservar");
        const focus = () => input.focus({ preventScroll: true });
        if (reduce) {
          section.scrollIntoView({ block: "start" });
          focus();
          return;
        }
        // Enfocar durante el desplazamiento suave lo corta en Chrome: se enfoca al terminar
        let done = false;
        const finish = () => {
          if (done) return;
          done = true;
          window.removeEventListener("scrollend", finish);
          focus();
        };
        window.addEventListener("scrollend", finish, { once: true });
        window.setTimeout(finish, 1200); // navegadores sin scrollend
        section.scrollIntoView({ behavior: "smooth", block: "start" });
      }}
    >
      {children}
    </a>
  );
}
