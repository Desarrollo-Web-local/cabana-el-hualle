"use client";

import { useRef, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { IconClose, Star } from "@/components/Icons";

type Status = "idle" | "sending" | "sent" | "error";

export default function ReviewModal() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [rating, setRating] = useState(5);
  const [hover, setHover] = useState(0);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  function open() {
    setStatus("idle");
    setError("");
    dialogRef.current?.showModal();
  }
  function close() {
    dialogRef.current?.close();
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formEl = e.currentTarget;
    const form = new FormData(formEl);
    if (form.get("website")) return; // trampa para bots

    const name = String(form.get("name") ?? "").trim();
    const comment = String(form.get("comment") ?? "").trim();
    const stay = String(form.get("stay_date") ?? "").trim();

    if (name.length < 2) return setError("Cuéntanos tu nombre");
    if (comment.length < 10) return setError("Escribe al menos unas palabras sobre tu estadía");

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
      setError("No pudimos enviar tu reseña. Intenta nuevamente en unos minutos.");
      return;
    }
    setStatus("sent");
    formEl.reset();
    setRating(5);
  }

  const field =
    "w-full rounded-[4px] border border-bosque/20 bg-niebla px-4 py-3 text-[16px] text-bosque placeholder:text-bosque/40 transition-colors duration-300 focus:border-salvia focus:outline-none";

  return (
    <>
      <button type="button" onClick={open} className="btn btn-ghost text-bosque">
        Dejar una reseña
      </button>

      <dialog
        ref={dialogRef}
        className="m-auto w-[min(92vw,520px)] rounded-[4px] bg-niebla p-0 text-bosque backdrop:backdrop-blur-[2px]"
        onClick={(e) => {
          if (e.target === dialogRef.current) close();
        }}
      >
        <div className="relative p-8 md:p-10">
          <button type="button" onClick={close} className="absolute right-5 top-5 opacity-60 hover:opacity-100" aria-label="Cerrar">
            <IconClose size={22} />
          </button>

          {status === "sent" ? (
            <div className="py-10 text-center">
              <p className="label text-salvia">Gracias</p>
              <h3 className="display mt-4 text-4xl">Tu reseña llegó bien</h3>
              <p className="mt-4 text-bosque/75">La publicaremos una vez revisada.</p>
              <button type="button" onClick={close} className="btn btn-primary mt-8">
                Cerrar
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-5" noValidate>
              <div>
                <p className="label text-salvia">Reseñas</p>
                <h3 className="display mt-3 text-4xl">Cuéntanos tu estadía</h3>
              </div>

              <div>
                <span className="label mb-2 block text-bosque/70">Calificación</span>
                <div className="flex gap-1.5" onMouseLeave={() => setHover(0)} role="radiogroup" aria-label="Calificación">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      role="radio"
                      aria-checked={rating === n}
                      aria-label={`${n} estrellas`}
                      onClick={() => setRating(n)}
                      onMouseEnter={() => setHover(n)}
                      className="p-0.5 transition-transform duration-300 hover:scale-110"
                    >
                      <Star filled={n <= (hover || rating)} size={24} />
                    </button>
                  ))}
                </div>
              </div>

              <label className="block">
                <span className="label mb-2 block text-bosque/70">Nombre</span>
                <input name="name" maxLength={60} className={field} autoComplete="given-name" required />
              </label>

              <label className="block">
                <span className="label mb-2 block text-bosque/70">Fecha de estadía (opcional)</span>
                <input name="stay_date" maxLength={40} placeholder="Ej: enero 2026" className={field} />
              </label>

              <label className="block">
                <span className="label mb-2 block text-bosque/70">Comentario</span>
                <textarea name="comment" rows={4} maxLength={1200} className={field} required />
              </label>

              <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

              {error && <p className="text-sm text-[#9a4b3c]">{error}</p>}

              <button type="submit" disabled={status === "sending"} className="btn btn-primary w-full disabled:opacity-60">
                {status === "sending" ? "Enviando…" : "Enviar reseña"}
              </button>
            </form>
          )}
        </div>
      </dialog>
    </>
  );
}
