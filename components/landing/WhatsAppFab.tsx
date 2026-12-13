"use client";

import { useEffect, useState } from "react";
import { IconWhatsapp } from "@/components/Icons";
import { whatsappUrl } from "@/lib/site";

/**
 * Botón flotante de WhatsApp, discreto (verde bosque, no el verde de la marca).
 * Aparece al dejar atrás la portada; en móvil se ubica sobre la barra inferior de reserva.
 */
export default function WhatsAppFab({ whatsapp, hostName }: { whatsapp: string; hostName: string }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("inicio");
    if (!hero || typeof IntersectionObserver === "undefined") return setShow(true);
    const io = new IntersectionObserver(([entry]) => setShow(!entry.isIntersecting), { threshold: 0.35 });
    io.observe(hero);
    return () => io.disconnect();
  }, []);

  const href = whatsappUrl(whatsapp, `Hola ${hostName}, quiero consultar por una estadía en Cabaña El Hualle.`);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp (se abre en una pestaña nueva)"
      inert={!show}
      data-show={show || undefined}
      className="fab group fixed right-4 bottom-[calc(5.5rem+env(safe-area-inset-bottom))] z-40 flex items-center gap-2 rounded-full border border-ceniza/15 bg-pino p-3.5 text-ceniza shadow-bosque md:right-6 md:bottom-6 md:px-5"
    >
      <IconWhatsapp size={24} />
      {/* En desktop lleva rótulo; en móvil queda solo el ícono */}
      <span className="hidden pr-1 text-14 font-semibold whitespace-nowrap md:inline">Escríbenos</span>
    </a>
  );
}
