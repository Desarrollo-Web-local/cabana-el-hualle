"use client";

import { useEffect, useState } from "react";
import { BadgeCheck, MessageCircle, ShieldCheck } from "lucide-react";
import { IconWhatsapp } from "@/components/Icons";
import { BOOKING_ARRIVAL_ID, COPY, nightsLabel, whatsappUrl } from "@/lib/site";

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
  price,
  airbnbUrl,
  cancellation,
}: {
  whatsapp: string;
  hostName: string;
  maxGuests: number;
  minNights: number;
  /** Tarifa ya formateada ("$85.000"); vacía = no se muestra */
  price: string;
  airbnbUrl: string;
  cancellation: string;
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

  const label = "block text-12 font-bold tracking-[0.08em] uppercase text-texto";
  // Borde gris verdoso: 3.4:1 sobre el fondo del campo (mínimo 3:1 para controles)
  const control =
    "mt-1.5 block w-full min-h-12 rounded-md border border-[#727973] bg-hueso px-3.5 py-2.5 text-15 text-coigue focus:border-coigue aria-[invalid=true]:border-copihue aria-[invalid=true]:border-2";
  const error = (k: Field) => (
    <p id={`${ID[k]}-error`} aria-live="polite" className={errors[k] ? "mt-1.5 text-14 font-medium text-copihue" : undefined}>
      {errors[k] ?? ""}
    </p>
  );
  const describedBy = (k: Field) => (errors[k] ? `${ID[k]}-error` : undefined);

  const minDeparture = arrival ? addDays(arrival, minNights) : today ? addDays(today, minNights) : undefined;
  const { booking } = COPY;

  return (
    <section id="reservar" aria-labelledby="reservar-titulo" className="relative z-10 bg-ceniza pb-4">
      <div className="wrap">
        <div className="card-raised relative -mt-8 p-5 sm:p-7 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-piedra/50 pb-6">
            <div>
              <p className="eyebrow">{booking.eyebrow}</p>
              <h2 id="reservar-titulo" className="mt-1 text-22 md:text-28">
                {booking.title}
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {price && (
                <p className="text-15 text-texto">
                  Desde <strong className="font-display text-21 font-semibold text-coigue">{price}</strong> / noche
                </p>
              )}
              <p className="inline-flex items-center gap-1.5 rounded-md bg-durazno/60 px-3 py-1.5 text-12 font-bold tracking-[0.04em] text-roble-oscuro">
                <BadgeCheck size={15} aria-hidden />
                Mínimo {nightsLabel(minNights)}
              </p>
            </div>
          </div>

          <form
            onSubmit={onSubmit}
            noValidate
            className="mt-6 grid gap-x-4 gap-y-5 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto]"
          >
            <div>
              <label htmlFor={ID.llegada} className={label}>
                Llegada (check-in)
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
                Salida (check-out)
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
                Huéspedes (máx. {maxGuests})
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
            <div className="sm:pt-[1.4rem]">
              <button type="submit" className="btn-cta mt-1.5 w-full min-h-12 lg:w-auto">
                <IconWhatsapp size={19} />
                Consultar por WhatsApp
                <span className="sr-only"> (se abre en una pestaña nueva)</span>
              </button>
            </div>
          </form>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-piedra/40 pt-4 text-14 text-texto">
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="inline-flex items-center gap-1.5 font-medium text-coigue">
                <MessageCircle size={16} aria-hidden className="text-roble" />
                {booking.contact}
              </span>
              {airbnbUrl && (
                <>
                  <span aria-hidden>·</span>
                  <a href={airbnbUrl} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
                    {booking.airbnb}
                    <span className="sr-only"> (se abre en una pestaña nueva)</span>
                  </a>
                </>
              )}
            </p>
            {cancellation && (
              <p className="inline-flex items-center gap-1.5 font-medium text-roble">
                <ShieldCheck size={16} aria-hidden />
                {cancellation}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
