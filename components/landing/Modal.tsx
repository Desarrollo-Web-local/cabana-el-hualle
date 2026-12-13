"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { X } from "lucide-react";

/**
 * Botón y diálogo accesible (servicios, reglamento).
 * <dialog> con showModal: el resto de la página queda inerte, el foco queda atrapado
 * y Esc cierra. Al cerrar, el foco vuelve al botón que lo abrió (lo hace el navegador).
 * Un clic en el fondo oscuro también cierra.
 */
export default function Modal({
  trigger,
  triggerClassName = "link",
  title,
  children,
}: {
  trigger: ReactNode;
  triggerClassName?: string;
  title: string;
  children: ReactNode;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => {
      document.documentElement.style.overflow = "";
    };
    dialog.addEventListener("close", onClose);
    return () => dialog.removeEventListener("close", onClose);
  }, []);

  function open() {
    document.documentElement.style.overflow = "hidden";
    dialogRef.current?.showModal();
  }
  const close = () => dialogRef.current?.close();

  return (
    <>
      <button type="button" onClick={open} className={triggerClassName} aria-haspopup="dialog">
        {trigger}
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        className="sheet m-auto max-h-[min(88dvh,760px)] overflow-y-auto overscroll-contain w-[min(92vw,680px)] rounded-[10px] bg-ceniza p-0 text-coigue"
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-6 border-b border-piedra/60 bg-ceniza px-6 pt-6 pb-4 md:px-9 md:pt-8">
          <h2 id={titleId} className="text-27 md:text-33">
            {title}
          </h2>
          <button
            type="button"
            onClick={close}
            className="-mt-1 -mr-2 grid size-11 shrink-0 place-items-center rounded-[2px] text-coigue/75 hover:text-coigue"
            aria-label="Cerrar"
          >
            <X size={22} aria-hidden />
          </button>
        </div>
        <div className="px-6 pt-6 pb-8 md:px-9 md:pb-10">{children}</div>
      </dialog>
    </>
  );
}
