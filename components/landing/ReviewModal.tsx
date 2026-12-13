"use client";

import { useId, useRef, useState } from "react";
import { X } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Star } from "@/components/Icons";

type Status = "idle" | "sending" | "sent" | "error";

/** "Dejar una reseña": abre un diálogo y guarda la reseña en Supabase (pendiente de aprobación) */
export default function ReviewModal() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [rating, setRating] = useState(5);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  function open() {
    setStatus("idle");
    setError("");
    dialogRef.current?.showModal();
  }
  const close = () => dialogRef.current?.close();

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formEl = e.currentTarget;
    const form = new FormData(formEl);
    if (form.get("website")) return; // trampa para bots

    const name = String(form.get("name") ?? "").trim();
    const comment = String(form.get("comment") ?? "").trim();
    const stay = String(form.get("stay_date") ?? "").trim();

    if (name.length < 2) return setError("Escribe tu nombre.");
    if (comment.length < 10) return setError("Escribe al menos unas palabras sobre tu estadía.");

    setStatus("sending");
    setError("");
    const supabase = createClient();
    const { error: dbError } = await supabase.from("reviews").insert({
      name: name.slice(0, 60),
      comment: comment.slice(0, 1200),
      stay_date: stay ? stay.slice(0, 40) : null,
      rating,
      approved: false,
    });
    if (dbError) {
      setStatus("error");
      setError("No pudimos enviar tu reseña. Intenta de nuevo en unos minutos.");
      return;
    }
    setStatus("sent");
    formEl.reset();
    setRating(5);
  }

  const field =
    "mt-1.5 w-full rounded-[2px] border border-piedra bg-white px-3.5 py-2.5 text-17 text-coigue focus:border-rio focus:outline-2 focus:outline-rio";

  return (
    <>
      <button type="button" onClick={open} className="link text-rio">
        Dejar una reseña
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        className="sheet m-auto w-[min(92vw,520px)] rounded-[2px] bg-ceniza p-0 text-coigue"
        onClick={(e) => {
          if (e.target === dialogRef.current) close();
        }}
      >
        <div className="relative p-6 md:p-9">
          <button
            type="button"
            onClick={close}
            className="absolute top-3 right-3 grid size-11 place-items-center rounded-[2px] text-coigue/70 hover:text-coigue"
            aria-label="Cerrar"
          >
            <X size={22} aria-hidden />
          </button>

          {status === "sent" ? (
            <div className="py-8">
              <h2 id={titleId} className="text-33">Gracias, tu reseña llegó bien</h2>
              <p className="mt-3 text-coigue/80">La publicaremos después de revisarla.</p>
              <button type="button" onClick={close} className="btn-cta mt-8">
                Cerrar
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-5" noValidate>
              <h2 id={titleId} className="pr-10 text-33">
                Cuéntanos tu estadía
              </h2>

              <fieldset>
                <legend className="text-14 font-medium">Calificación</legend>
                <div className="mt-1.5 flex gap-1" role="radiogroup" aria-label="Calificación">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      role="radio"
                      aria-checked={rating === n}
                      aria-label={`${n} de 5`}
                      onClick={() => setRating(n)}
                      className="grid size-11 place-items-center"
                    >
                      <Star filled={n <= rating} size={24} />
                    </button>
                  ))}
                </div>
              </fieldset>

              <label className="block">
                <span className="text-14 font-medium">Nombre</span>
                <input name="name" maxLength={60} className={field} autoComplete="given-name" required />
              </label>

              <label className="block">
                <span className="text-14 font-medium">Fecha de estadía (opcional)</span>
                <input name="stay_date" maxLength={40} placeholder="Por ejemplo, enero de 2026" className={field} />
              </label>

              <label className="block">
                <span className="text-14 font-medium">Comentario</span>
                <textarea name="comment" rows={4} maxLength={1200} className={field} required />
              </label>

              <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

              {error && (
                <p role="alert" className="text-14 font-medium text-copihue">
                  {error}
                </p>
              )}

              <button type="submit" disabled={status === "sending"} className="btn-cta w-full disabled:opacity-60">
                {status === "sending" ? "Enviando…" : "Enviar reseña"}
              </button>
            </form>
          )}
        </div>
      </dialog>
    </>
  );
}
