// Campos editables desde /admin. Los textos de la página viven en los componentes;
// aquí solo hay datos que cambian (contacto, precio, capacidad, horarios, anfitrión).
// Los valores por defecto salen de lib/site.ts.
import { SITE, type Site } from "@/lib/site";

export type FieldType = "text" | "textarea" | "number" | "url";

export type ContentField = {
  key: string;
  label: string;
  type: FieldType;
  default: string;
  help?: string;
};

export type ContentGroup = { id: string; title: string; fields: ContentField[] };

export const CONTENT_GROUPS: ContentGroup[] = [
  {
    id: "contacto",
    title: "Contacto",
    fields: [
      {
        key: "whatsapp",
        label: "WhatsApp",
        type: "text",
        default: SITE.whatsapp,
        help: "Solo números con código de país, sin + ni espacios. Ej: 56912345678",
      },
      { key: "instagram", label: "Usuario de Instagram", type: "text", default: SITE.instagram },
      { key: "maps_url", label: "Enlace de Google Maps", type: "url", default: SITE.mapsUrl },
      {
        key: "airbnb_url",
        label: "Enlace de Airbnb",
        type: "url",
        default: SITE.airbnbUrl,
        help: "Enlace al aviso. Si queda vacío, no se muestran los links a Airbnb.",
      },
      { key: "email", label: "Correo (opcional)", type: "text", default: SITE.email },
    ],
  },
  {
    id: "tarifas",
    title: "Tarifa",
    fields: [
      { key: "base_rate", label: "Precio por noche (CLP)", type: "number", default: String(SITE.pricePerNight) },
      { key: "rates_note", label: "Nota bajo el precio", type: "text", default: SITE.priceNote },
    ],
  },
  {
    id: "casa",
    title: "Capacidad y horarios",
    fields: [
      { key: "stat_guests", label: "Huéspedes", type: "number", default: String(SITE.guests) },
      { key: "stat_bedrooms", label: "Dormitorios", type: "number", default: String(SITE.bedrooms) },
      { key: "stat_beds", label: "Camas", type: "number", default: String(SITE.beds) },
      { key: "stat_baths", label: "Baños", type: "number", default: String(SITE.baths) },
      { key: "min_nights", label: "Estadía mínima (noches)", type: "number", default: String(SITE.minNights) },
      { key: "info_checkin", label: "Check-in", type: "text", default: SITE.checkin },
      { key: "info_checkout", label: "Check-out", type: "text", default: SITE.checkout },
      { key: "info_arrival", label: "Llegada", type: "text", default: SITE.arrival },
    ],
  },
  {
    id: "anfitrion",
    title: "Anfitriones",
    fields: [
      { key: "host_name", label: "Nombres", type: "text", default: SITE.host.name, help: "Ej: Camilo y Tamara" },
      { key: "host_rating", label: "Calificación", type: "text", default: SITE.host.rating },
      { key: "host_reviews", label: "Cantidad de reseñas", type: "number", default: String(SITE.host.reviews) },
      { key: "host_response", label: "Tiempo de respuesta", type: "text", default: SITE.host.response },
      { key: "host_quote", label: "Cita de bienvenida", type: "textarea", default: SITE.host.quote },
    ],
  },
];

export const CONTENT_DEFAULTS: Record<string, string> = Object.fromEntries(
  CONTENT_GROUPS.flatMap((g) => g.fields.map((f) => [f.key, f.default]))
);

export type Content = Record<string, string>;

/** Combina lo guardado en Supabase con los valores por defecto de lib/site.ts */
export function siteFromContent(c: Content): Site {
  const num = (v: string | undefined, fallback: number) => {
    const n = Number(String(v ?? "").replace(/[^\d.]/g, ""));
    return Number.isFinite(n) && n > 0 ? n : fallback;
  };
  const str = (v: string | undefined, fallback: string) => (v && v.trim() ? v.trim() : fallback);
  return {
    whatsapp: str(c.whatsapp, SITE.whatsapp),
    instagram: str(c.instagram, SITE.instagram).replace(/^@/, ""),
    mapsUrl: str(c.maps_url, SITE.mapsUrl),
    airbnbUrl: c.airbnb_url?.trim() ?? SITE.airbnbUrl,
    email: c.email?.trim() ?? SITE.email,
    pricePerNight: num(c.base_rate, SITE.pricePerNight),
    priceNote: str(c.rates_note, SITE.priceNote),
    guests: num(c.stat_guests, SITE.guests),
    bedrooms: num(c.stat_bedrooms, SITE.bedrooms),
    beds: num(c.stat_beds, SITE.beds),
    baths: num(c.stat_baths, SITE.baths),
    minNights: num(c.min_nights, SITE.minNights),
    checkin: str(c.info_checkin, SITE.checkin),
    checkout: str(c.info_checkout, SITE.checkout),
    arrival: str(c.info_arrival, SITE.arrival),
    host: {
      name: str(c.host_name, SITE.host.name),
      rating: str(c.host_rating, SITE.host.rating),
      reviews: num(c.host_reviews, SITE.host.reviews),
      response: str(c.host_response, SITE.host.response),
      quote: str(c.host_quote, SITE.host.quote),
    },
  };
}

export const MEDIA_SECTIONS = [
  { id: "hero", label: "Portada" },
  { id: "espacios", label: "Recorrido por la casa" },
  { id: "afuera", label: "Afuera" },
  { id: "coilaco", label: "Río Coilaco" },
  { id: "liucura", label: "Río Liucura" },
  { id: "entorno", label: "Entorno (cierre de Ubicación)" },
  { id: "anfitrion", label: "Anfitrión" },
] as const;

export type MediaSection = (typeof MEDIA_SECTIONS)[number]["id"];

export type Media = {
  id: string;
  section: MediaSection;
  path: string;
  url: string;
  caption: string;
  alt: string;
  sort_order: number;
  original_size: number | null;
  compressed_size: number | null;
  /** Dimensiones originales: la galería decide el encuadre según la orientación */
  width?: number | null;
  height?: number | null;
  /** object-position CSS para encuadrar (solo fotos locales) */
  position?: string;
  created_at: string;
};

export type Promo = {
  id: string;
  title: string;
  description: string;
  highlight: string;
  valid_until: string | null;
  active: boolean;
  sort_order: number;
  created_at: string;
};

export type Review = {
  id: string;
  name: string;
  rating: number;
  comment: string;
  stay_date: string | null;
  approved: boolean;
  created_at: string;
};
