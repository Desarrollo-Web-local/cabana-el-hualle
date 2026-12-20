"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Logo from "@/components/Logo";
import { IconWhatsapp } from "@/components/Icons";
import { SITE, whatsappUrl } from "@/lib/site";

const LINKS = [
  { href: "#la-casa", label: "La casa" },
  { href: "#galeria", label: "Galería" },
  { href: "#servicios", label: "Comodidades" },
  { href: "#ubicacion", label: "Ubicación" },
  { href: "#resenas", label: "Reseñas" },
  { href: "#anfitriones", label: "Contacto" },
];

/**
 * Encabezado fijo: transparente sobre la portada (texto claro) y sólido en cuanto se hace scroll.
 * Logo, enlaces (desktop) y "Reservar por WhatsApp".
 */
export default function Nav({ whatsapp, hostName }: { whatsapp: string; hostName: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Panel móvil: bloquea el scroll, Esc cierra y el foco queda atrapado dentro
  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    document.body.style.overflow = "hidden";
    panel?.querySelector<HTMLElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (e.key !== "Tab" || !panel) return;
      const items = [toggleRef.current, ...panel.querySelectorAll<HTMLElement>("a")].filter(Boolean) as HTMLElement[];
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const solid = scrolled || open;
  const reserveUrl = whatsappUrl(whatsapp, `Hola ${hostName}, quiero reservar una estadía en Cabaña El Hualle.`);

  return (
    <header
      data-solid={solid || undefined}
      className={`group/nav fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,box-shadow,color] duration-300 ease-out motion-reduce:transition-none ${
        solid
          ? "border-piedra/40 bg-ceniza/95 text-coigue shadow-sm backdrop-blur-md"
          : "on-dark border-ceniza/20 bg-transparent text-ceniza max-md:border-transparent"
      }`}
    >
      <div className="wrap flex h-16 items-center justify-between gap-6 md:h-20">
        <a href="#inicio" className="group -m-1 flex items-center gap-3 p-1" aria-label={`${SITE.name}, ir al inicio`}>
          <Logo size={44} priority alt="" className="transition-transform duration-300 group-hover:rotate-6" />
          {/* Móvil: marca en dos líneas. Desde md: el nombre completo de siempre */}
          <span className="leading-none md:hidden">
            <span className="block font-display text-22 font-normal tracking-[0.05em] uppercase">El Hualle</span>
            <span className="mt-1.5 block text-[10px] font-medium tracking-[0.28em] uppercase opacity-85">Cabaña · Pucón</span>
          </span>
          <span className="hidden font-display text-22 leading-none font-semibold tracking-tight md:inline">{SITE.name}</span>
        </a>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-7 text-14 font-semibold tracking-[0.02em]">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className={`border-b-2 border-transparent py-2 transition-colors duration-200 ${
                    solid ? "text-texto hover:border-roble hover:text-roble" : "text-ceniza/90 hover:border-durazno hover:text-white"
                  }`}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={reserveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden md:inline-flex ${
              solid
                ? "btn-forest"
                : "min-h-11 items-center gap-2 rounded-lg bg-ceniza px-5 py-2.5 text-15 font-semibold text-coigue shadow-[0_6px_20px_-8px_rgb(8_34_23/0.5)] transition-[background-color,transform] duration-200 ease-out hover:bg-white active:scale-[0.97]"
            }`}
          >
            <IconWhatsapp size={18} />
            Reservar
            <span className="sr-only"> por WhatsApp (se abre en una pestaña nueva)</span>
            <ArrowUpRight size={17} aria-hidden />
          </a>
          <button
            ref={toggleRef}
            type="button"
            className={`-mr-2 grid size-11 place-items-center lg:hidden max-md:mr-0 max-md:w-12 max-md:rounded-xl max-md:border max-md:transition-[background-color,border-color] max-md:duration-300 max-md:motion-reduce:transition-none ${
              solid
                ? "max-md:border-piedra/70 max-md:bg-white"
                : "max-md:border-ceniza/35 max-md:bg-coigue/35 max-md:shadow-[inset_0_1px_0_rgb(252_249_243/0.12)] max-md:backdrop-blur-md"
            }`}
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={26} aria-hidden /> : <Menu size={26} aria-hidden />}
          </button>
        </div>
      </div>

      <div
        id="menu-movil"
        ref={panelRef}
        hidden={!open}
        className="fixed inset-x-0 top-16 bottom-0 bg-ceniza text-coigue md:top-20 lg:hidden"
      >
        <nav
          aria-label="Menú"
          className="wrap flex h-full flex-col justify-between overflow-y-auto pt-8 pb-[max(2rem,env(safe-area-inset-bottom))]"
        >
          <ul className="divide-y divide-piedra/50 border-y border-piedra/50">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="block py-4 font-display text-28 font-semibold">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-8 grid gap-3">
            <a href={reserveUrl} target="_blank" rel="noopener noreferrer" className="btn-forest w-full">
              <IconWhatsapp size={18} />
              Reservar por WhatsApp
              <span className="sr-only"> (se abre en una pestaña nueva)</span>
            </a>
            <a href="#reservar" onClick={() => setOpen(false)} className="btn-soft w-full">
              Consultar fechas
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
