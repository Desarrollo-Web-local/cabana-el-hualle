"use client";

import { useEffect, useState } from "react";
import Logo from "@/components/Logo";

const NAV = [
  { href: "#la-cabana", label: "La cabaña" },
  { href: "#espacios", label: "Espacios" },
  { href: "#entorno", label: "Entorno" },
  { href: "#reservar", label: "Reservar" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,color,padding,border-color] duration-[400ms] ease-[var(--ease-calma)] ${
        solid
          ? "bg-niebla/95 text-bosque border-b border-bosque/10 py-3 backdrop-blur-sm"
          : "bg-transparent text-niebla border-b border-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 md:px-10">
        <a href="#inicio" aria-label="Cabaña El Hualle, inicio" className="shrink-0">
          <Logo size={solid ? 52 : 64} className="transition-[width,height] duration-[400ms]" />
        </a>

        <nav className="hidden md:block" aria-label="Principal">
          <ul className="flex items-center gap-10">
            {NAV.map((item, i) => (
              <li key={item.href} className="flex items-center gap-10">
                {i > 0 && <span aria-hidden className="h-1 w-1 rounded-full bg-current opacity-40" />}
                <a
                  href={item.href}
                  className="label !text-[0.7rem] opacity-90 transition-[color,opacity] duration-[350ms] hover:text-miel hover:opacity-100"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="label md:hidden"
          aria-expanded={open}
          aria-controls="menu-movil"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Cerrar" : "Menú"}
        </button>
      </div>

      <nav
        id="menu-movil"
        aria-label="Menú móvil"
        className={`md:hidden fixed inset-x-0 top-[76px] bottom-0 bg-niebla transition-opacity duration-[400ms] ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <ul className="flex h-full flex-col items-center justify-center gap-10 pb-24">
          {NAV.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={() => setOpen(false)} className="display text-4xl text-bosque">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
