"use client";

import { useEffect, useState } from "react";
import { BOOKING_ARRIVAL_ID, nightsLabel, whatsappUrl } from "@/lib/site";

type Field = "llegada" | "salida";
type Errors = Partial<Record<Field, string>>;

const ID = { llegada: BOOKING_ARRIVAL_ID, salida: "reservar-salida", huespedes: "reservar-huespedes" } as const;

/** Fecha local del navegador en formato YYYY-MM-DD */
function localISO(d = new Date()) {
  const copy = new Date(d);
  copy.setMinutes(copy.getMinutes() - copy.getTimezoneOffset());
  return copy.toISOString().slice(0, 10);
}

function addDays(iso: string, days: number) {
  const d = new Date(`${iso}T12:00:00`);
  d.setDate(d.getDate() + days);
  return localISO(d);
}

function nightsBetween(from: string, to: string) {
  const ms = Date.parse(`${to}T12:00:00Z`) - Date.parse(`${from}T12:00:00Z`);
  return Math.round(ms / 86_400_000);
}

function formatDate(iso: string) {
  const d = new Date(`${iso}T12:00:00`);
  const sameYear = d.getFullYear() === new Date().getFullYear();
  return d.toLocaleDateString("es-CL", { day: "numeric", month: "long", ...(sameYear ? {} : { year: "numeric" }) });
}

/**
 * Buscador de fechas: tarjeta blanca montada sobre la barra de confianza.
 * Valida en el navegador y abre WhatsApp con el mensaje listo para enviar.
 */
export default function DateSearch({
  whatsapp,
  hostName,
  maxGuests,
  minNights,
}: {
  whatsapp: string;
  hostName: string;
  maxGuests: number;
  minNights: number;
}) {
  const [errors, setErrors] = useState<Errors>({});
  const [today, setToday] = useState<string>();
  const [arrival, setArrival] = useState("");

  // "Hoy" se calcula en el navegador para evitar diferencias de zona horaria con el servidor
  useEffect(() => setToday(localISO()), []);

  function validate(llegada: string, salida: string): Errors {
    const next: Errors = {};
    const now = today ?? localISO();
    if (!llegada) next.llegada = "Elige la fecha de llegada.";
    else if (llegada < now) next.llegada = "La llegada no puede ser anterior a hoy.";

    if (!salida) next.salida = "Elige la fecha de salida.";
    else if (llegada && salida <= llegada) next.salida = "La salida debe ser después de la llegada.";
    else if (llegada && nightsBetween(llegada, salida) < minNights)
      next.salida = `La estadía mínima es de ${nightsLabel(minNights)}.`;
    return next;
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const llegada = String(form.get("llegada") ?? "");
    const salida = String(form.get("salida") ?? "");
    const huespedes = Number(form.get("huespedes") ?? 1);

    const next = validate(llegada, salida);
    setErrors(next);
    const firstInvalid = (["llegada", "salida"] as const).find((k) => next[k]);
    if (firstInvalid) {
      document.getElementById(ID[firstInvalid])?.focus();
      return;
    }

    const personas = `${huespedes} ${huespedes === 1 ? "persona" : "personas"}`;
    const message = `Hola ${hostName}, quiero consultar disponibilidad en Cabaña El Hualle del ${formatDate(llegada)} al ${formatDate(salida)} para ${personas}.`;
    window.open(whatsappUrl(whatsapp, message), "_blank", "noopener,noreferrer");
  }

  const clear = (k: Field) => errors[k] && setErrors((e) => ({ ...e, [k]: undefined }));

  const label = "block text-14 font-medium";
  // Borde coigue al 55%: 3.5:1 sobre blanco (mínimo 3:1 para controles)
  const control =
    "mt-1.5 block w-full min-h-12 rounded-[2px] border border-coigue/55 bg-white px-3.5 py-2.5 text-17 text-coigue aria-[invalid=true]:border-copihue aria-[invalid=true]:border-2";
  const error = (k: Field) => (
    <p id={`${ID[k]}-error`} aria-live="polite" className={errors[k] ? "mt-1.5 text-14 font-medium text-copihue" : undefined}>
      {errors[k] ?? ""}
    </p>
  );
  const describedBy = (k: Field) => (errors[k] ? `${ID[k]}-error` : undefined);

  const minDeparture = arrival ? addDays(arrival, minNights) : today ? addDays(today, minNights) : undefined;

  return (
    <section id="reservar" aria-labelledby="reservar-titulo" className="bg-hueso pt-6 pb-16 md:pt-0 md:pb-24">
      <div className="wrap">
        <div className="card relative p-5 sm:p-7 md:-mt-12 md:p-9">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h2 id="reservar-titulo" className="text-27 md:text-33">
              Consulta fechas y reserva directo
            </h2>
            <p className="text-17 text-coigue/75">Mínimo {nightsLabel(minNights)}</p>
          </div>

          <form
            onSubmit={onSubmit}
            noValidate
            className="mt-6 grid gap-x-5 gap-y-5 sm:grid-cols-2 md:mt-7 lg:grid-cols-[1fr_1fr_1fr_auto]"
          >
            <div>
              <label htmlFor={ID.llegada} className={label}>
                Llegada
              </label>
              <input
                id={ID.llegada}
                type="date"
                name="llegada"
                min={today}
                required
                className={control}
                aria-invalid={errors.llegada ? true : undefined}
                aria-describedby={describedBy("llegada")}
                onChange={(e) => {
                  setArrival(e.target.value);
                  clear("llegada");
                }}
              />
              {error("llegada")}
            </div>

            <div>
              <label htmlFor={ID.salida} className={label}>
                Salida
              </label>
              <input
                id={ID.salida}
                type="date"
                name="salida"
                min={minDeparture}
                required
                className={control}
                aria-invalid={errors.salida ? true : undefined}
                aria-describedby={describedBy("salida")}
                onChange={() => clear("salida")}
              />
              {error("salida")}
            </div>

            <div>
              <label htmlFor={ID.huespedes} className={label}>
                Huéspedes
              </label>
              <select id={ID.huespedes} name="huespedes" defaultValue={Math.min(2, maxGuests)} className={control}>
                {Array.from({ length: maxGuests }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? "persona" : "personas"}
                  </option>
                ))}
              </select>
            </div>

            {/* El espacio superior iguala la altura de las etiquetas para alinear el botón con los campos */}
            <div className="sm:pt-7 lg:pt-7">
              <button type="submit" className="btn-cta w-full min-h-12 lg:w-auto">
                Consultar fechas
              </button>
            </div>
          </form>

          <p className="mt-5 text-14 text-coigue/75">Reserva directa, sin comisiones de plataforma.</p>
        </div>
      </div>
    </section>
  );
}
