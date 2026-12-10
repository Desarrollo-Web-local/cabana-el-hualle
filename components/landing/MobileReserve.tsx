"use client";

import { useEffect, useState } from "react";

/** Botón fijo inferior en mobile; aparece tras el hero y se oculta en la sección de reserva */
export default function MobileReserve() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    let atReserve = false;
    const target = document.getElementById("reservar");
    const io =
      target && typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(([e]) => {
            atReserve = e.isIntersecting;
            update();
          })
        : null;
    if (target && io) io.observe(target);

    function update() {
      setShow(window.scrollY > window.innerHeight * 0.8 && !atReserve);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      io?.disconnect();
    };
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 p-4 pb-[max(1rem,env(safe-area-inset-bottom))] md:hidden transition-[opacity,transform] duration-[400ms] ease-[var(--ease-calma)] ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      <a href="#reservar" className="btn btn-primary w-full">
        Reservar
      </a>
    </div>
  );
}
