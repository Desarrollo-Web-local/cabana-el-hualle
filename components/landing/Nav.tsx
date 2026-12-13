"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import Logo from "@/components/Logo";

const LINKS = [
  { href: "#la-casa", label: "La casa" },
  { href: "#galeria", label: "Galería" },
  { href: "#ubicacion", label: "Ubicación" },
];

/** Nav transparente sobre la portada; sólida en coigue al hacer scroll */
export default function Nav() {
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

  return (
    <header
      className={`on-dark fixed inset-x-0 top-0 z-50 text-ceniza transition-colors duration-300 ${
        solid ? "bg-coigue" : "bg-transparent"
      }`}
    >
      <div className="wrap flex h-16 items-center justify-between md:h-20">
        <a href="#inicio" className="-m-1 flex items-center gap-3 p-1" aria-label="Cabaña El Hualle, ir al inicio">
          <Logo size={48} priority />
        </a>

        <nav aria-label="Principal" className="hidden md:block">
          <ul className="flex items-center gap-8 text-17 font-medium">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="py-2 underline-offset-[0.35em] hover:underline">
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#reservar" className="btn-line hover:bg-ceniza hover:text-coigue">
                Reservar
              </a>
            </li>
          </ul>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          className="-mr-2 grid size-11 place-items-center md:hidden"
          aria-expanded={open}
          aria-controls="menu-movil"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={26} aria-hidden /> : <Menu size={26} aria-hidden />}
        </button>
      </div>

      <div
        id="menu-movil"
        ref={panelRef}
        hidden={!open}
        className="fixed inset-x-0 top-16 bottom-0 bg-coigue md:hidden"
      >
        <nav aria-label="Menú" className="wrap flex h-full flex-col justify-between pt-10 pb-[max(2rem,env(safe-area-inset-bottom))]">
          <ul className="space-y-2">
            {[...LINKS, { href: "#anfitriones", label: "Anfitriones" }, { href: "#resenas", label: "Reseñas" }].map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="block py-2 font-display text-42 leading-tight">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#reservar" onClick={() => setOpen(false)} className="btn-cta w-full">
            Consultar fechas
          </a>
        </nav>
      </div>
    </header>
  );
}
