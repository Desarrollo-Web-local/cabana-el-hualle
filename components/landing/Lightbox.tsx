"use client";

import Image from "next/image";
import { createContext, useCallback, useContext, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Media } from "@/lib/content";

type Ctx = { open: (index: number) => void };
const LightboxContext = createContext<Ctx | null>(null);

/** Desplazamiento horizontal mínimo (px) para que un deslizamiento cambie de foto */
const SWIPE_MIN = 50;

/**
 * Lightbox accesible para todas las fotos del sitio.
 * <dialog> con showModal: el resto de la página queda inerte (foco atrapado) y Esc cierra.
 * Las flechas del teclado y el deslizamiento táctil navegan. Al cerrar, el foco vuelve a quien lo abrió.
 */
export function LightboxProvider({ items, children }: { items: Media[]; children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const touchRef = useRef<{ x: number; y: number } | null>(null);
  const [index, setIndex] = useState<number | null>(null);
  const titleId = useId();

  const open = useCallback((i: number) => {
    triggerRef.current = document.activeElement as HTMLElement | null;
    setIndex(i);
    document.documentElement.style.overflow = "hidden";
    dialogRef.current?.showModal();
  }, []);

  const close = () => dialogRef.current?.close();
  const go = useCallback(
    (delta: number) => setIndex((i) => (i === null ? i : (i + delta + items.length) % items.length)),
    [items.length]
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    const onClose = () => {
      setIndex(null);
      document.documentElement.style.overflow = "";
      triggerRef.current?.focus();
    };
    dialog.addEventListener("keydown", onKey);
    dialog.addEventListener("close", onClose);
    return () => {
      dialog.removeEventListener("keydown", onKey);
      dialog.removeEventListener("close", onClose);
    };
  }, [go]);

  const item = index === null ? null : items[index];
  const control =
    "grid size-12 place-items-center rounded-full text-ceniza transition-colors hover:bg-ceniza/10";

  return (
    <LightboxContext.Provider value={{ open }}>
      {children}
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        className="lightbox on-dark m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 text-ceniza"
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        {item && (
          <div
            className="flex h-full flex-col"
            onTouchStart={(e) => {
              const t = e.touches[0];
              touchRef.current = { x: t.clientX, y: t.clientY };
            }}
            onTouchEnd={(e) => {
              const start = touchRef.current;
              touchRef.current = null;
              if (!start || items.length < 2) return;
              const t = e.changedTouches[0];
              const dx = t.clientX - start.x;
              const dy = t.clientY - start.y;
              // Solo gestos claramente horizontales
              if (Math.abs(dx) >= SWIPE_MIN && Math.abs(dx) > Math.abs(dy) * 1.5) go(dx < 0 ? 1 : -1);
            }}
          >
            <div className="flex items-center justify-between px-4 pt-3 md:px-8 md:pt-5">
              <p className="text-14 font-medium tabular-nums" aria-live="polite">
                {index! + 1} de {items.length}
              </p>
              <button type="button" onClick={close} className={control} aria-label="Cerrar">
                <X size={24} aria-hidden />
              </button>
            </div>

            <figure className="relative flex min-h-0 flex-1 flex-col px-4 pb-4 md:px-24 md:pb-8">
              <div className="relative min-h-0 flex-1" onClick={(e) => e.target === e.currentTarget && close()}>
                <Image
                  key={item.id}
                  src={item.url}
                  alt={item.alt || item.caption}
                  fill
                  sizes="(min-width:768px) calc(100vw - 12rem), calc(100vw - 2rem)"
                  loading="eager"
                  unoptimized={/^https?:\/\//.test(item.url)}
                  className="object-contain"
                />
              </div>
              <figcaption id={titleId} className="mt-3 text-17">
                {item.caption || item.alt}
              </figcaption>
            </figure>

            {items.length > 1 && (
              <div className="flex justify-center gap-4 pb-[max(1rem,env(safe-area-inset-bottom))] md:pointer-events-none md:absolute md:inset-x-6 md:top-1/2 md:-translate-y-1/2 md:justify-between md:pb-0">
                <button type="button" onClick={() => go(-1)} className={`${control} md:pointer-events-auto`} aria-label="Foto anterior">
                  <ChevronLeft size={28} aria-hidden />
                </button>
                <button type="button" onClick={() => go(1)} className={`${control} md:pointer-events-auto`} aria-label="Foto siguiente">
                  <ChevronRight size={28} aria-hidden />
                </button>
              </div>
            )}
          </div>
        )}
      </dialog>
    </LightboxContext.Provider>
  );
}

/** Botón de texto que abre el lightbox (por defecto en la primera foto) */
export function LightboxOpenButton({ index = 0, className = "", children }: {
  index?: number;
  className?: string;
  children: ReactNode;
}) {
  const ctx = useContext(LightboxContext);
  return (
    <button type="button" onClick={() => ctx?.open(index)} className={className}>
      {children}
    </button>
  );
}

/** Envuelve una foto en un botón que abre el lightbox en esa posición */
export function LightboxTrigger({ index, label, className = "", children }: {
  index: number;
  label: string;
  className?: string;
  children: ReactNode;
}) {
  const ctx = useContext(LightboxContext);
  return (
    <button
      type="button"
      onClick={() => ctx?.open(index)}
      className={`block w-full cursor-zoom-in text-left ${className}`}
      aria-label={`Ampliar foto: ${label}`}
    >
      {children}
    </button>
  );
}
