// Modelo de contenido editable desde /admin.
// Cada campo tiene un valor por defecto: la landing funciona aunque Supabase esté vacío.

export type FieldType = "text" | "textarea" | "number" | "url";

export type ContentField = {
  key: string;
  label: string;
  type: FieldType;
  default: string;
  help?: string;
};

export type ContentGroup = {
  id: string;
  title: string;
  fields: ContentField[];
};

export const CONTENT_GROUPS: ContentGroup[] = [
  {
    id: "hero",
    title: "Portada",
    fields: [
      { key: "hero_label", label: "Etiqueta", type: "text", default: "Pichare · Pucón" },
      { key: "hero_title", label: "Título", type: "text", default: "Donde se encuentran el Coilaco y el Liucura" },
      { key: "hero_subtitle", label: "Subtítulo", type: "text", default: "Ven a desconectarte para conectarte con lo importante." },
      { key: "hero_cta", label: "Texto del botón", type: "text", default: "Ver disponibilidad" },
    ],
  },
  {
    id: "bienvenida",
    title: "Bienvenida",
    fields: [
      {
        key: "welcome_text",
        label: "Texto principal",
        type: "textarea",
        default:
          "Un refugio cálido y privado entre robles, pensado para el *descanso* de familias, parejas o amigos que buscan bajar el ritmo",
        help: "Encierra una palabra entre *asteriscos* para pintarle la pincelada verde detrás.",
      },
      {
        key: "welcome_note",
        label: "Nota",
        type: "textarea",
        default: "Hualle significa roble joven en mapudungun. Así es esta casa: nueva, firme y rodeada de bosque.",
      },
    ],
  },
  {
    id: "cifras",
    title: "La cabaña en cifras",
    fields: [
      { key: "stat_guests", label: "Huéspedes", type: "number", default: "5" },
      { key: "stat_bedrooms", label: "Habitaciones", type: "number", default: "3" },
      { key: "stat_beds", label: "Camas", type: "number", default: "4" },
      { key: "stat_baths", label: "Baños", type: "number", default: "1" },
    ],
  },
  {
    id: "espacios",
    title: "Espacios",
    fields: [
      { key: "spaces_label", label: "Etiqueta", type: "text", default: "Espacios" },
      { key: "spaces_title", label: "Título", type: "text", default: "Madera, luz y bosque" },
      {
        key: "spaces_text",
        label: "Texto",
        type: "textarea",
        default: "Un living de techo alto en madera, una cocina verde salvia y dormitorios tranquilos que miran a los árboles.",
      },
    ],
  },
  {
    id: "rios",
    title: "Dos ríos",
    fields: [
      { key: "rivers_label", label: "Etiqueta", type: "text", default: "Dos ríos" },
      { key: "rivers_title", label: "Título", type: "text", default: "Un rincón donde el agua se encuentra" },
      { key: "coilaco_name", label: "Nombre río 1", type: "text", default: "Río Coilaco" },
      { key: "coilaco_text", label: "Frase río 1", type: "textarea", default: "Aguas claras que bajan entre piedras y helechos" },
      { key: "liucura_name", label: "Nombre río 2", type: "text", default: "Río Liucura" },
      { key: "liucura_text", label: "Frase río 2", type: "textarea", default: "Pozones tranquilos para refrescarse en verano" },
      { key: "rivers_closing", label: "Cierre", type: "text", default: "Despierta con el canto de las aves y el sonido del río" },
    ],
  },
  {
    id: "entorno",
    title: "Entorno",
    fields: [
      { key: "area_label", label: "Etiqueta", type: "text", default: "Entorno" },
      { key: "area_title", label: "Título", type: "text", default: "Bosque nativo y volcanes" },
      {
        key: "area_text",
        label: "Texto",
        type: "textarea",
        default:
          "Rodeada de bosque nativo y con vista a volcanes nevados, en un territorio de profundo patrimonio mapuche. A minutos de Pucón, sus termas, lagos y actividades al aire libre.",
      },
    ],
  },
  {
    id: "tarifas",
    title: "Tarifas",
    fields: [
      { key: "rates_title", label: "Título", type: "text", default: "Tarifas" },
      { key: "base_rate", label: "Tarifa base por noche (CLP)", type: "number", default: "85000" },
      { key: "rates_note", label: "Nota", type: "text", default: "Valor por noche para hasta 5 huéspedes. Consulta por estadías largas." },
    ],
  },
  {
    id: "anfitrion",
    title: "Anfitrión",
    fields: [
      { key: "host_name", label: "Nombre", type: "text", default: "Camilo" },
      { key: "host_rating", label: "Calificación", type: "text", default: "4.97" },
      { key: "host_reviews", label: "Cantidad de reseñas", type: "number", default: "31" },
      { key: "host_response", label: "Tiempo de respuesta", type: "text", default: "Responde en pocas horas" },
      {
        key: "host_quote",
        label: "Cita de bienvenida",
        type: "textarea",
        default: "Construimos esta casa para compartir el bosque. Te esperamos con todo listo para que solo te preocupes de descansar.",
      },
    ],
  },
  {
    id: "info",
    title: "Info útil y cierre",
    fields: [
      { key: "info_checkin", label: "Check-in", type: "text", default: "Check-in desde las 15:00" },
      { key: "info_checkout", label: "Check-out", type: "text", default: "Check-out hasta las 11:00" },
      { key: "info_arrival", label: "Llegada", type: "text", default: "Llegada autónoma con caja de llaves" },
      {
        key: "closing_title",
        label: "Título de cierre",
        type: "text",
        default: "Tu pausa en el bosque te espera",
      },
      { key: "closing_cta", label: "Texto botón WhatsApp", type: "text", default: "Reservar por WhatsApp" },
    ],
  },
  {
    id: "contacto",
    title: "Contacto",
    fields: [
      {
        key: "whatsapp",
        label: "WhatsApp",
        type: "text",
        default: "56900000000",
        help: "Solo números con código de país, sin + ni espacios. Ej: 56912345678",
      },
      {
        key: "whatsapp_message",
        label: "Mensaje prellenado",
        type: "textarea",
        default: "Hola Camilo, me gustaría consultar disponibilidad en Cabaña El Hualle para las fechas: ",
      },
      { key: "instagram", label: "Usuario de Instagram", type: "text", default: "cabana_huallepucon" },
      { key: "email", label: "Correo (opcional)", type: "text", default: "" },
      { key: "airbnb_url", label: "Enlace Airbnb (opcional)", type: "url", default: "" },
      { key: "booking_url", label: "Enlace Booking (opcional)", type: "url", default: "" },
      { key: "location_text", label: "Ubicación", type: "text", default: "Pichare, Pucón · Araucanía, Chile" },
      { key: "map_query", label: "Búsqueda para el mapa", type: "text", default: "Pichare, Pucón, Chile" },
    ],
  },
];

export const CONTENT_DEFAULTS: Record<string, string> = Object.fromEntries(
  CONTENT_GROUPS.flatMap((g) => g.fields.map((f) => [f.key, f.default]))
);

export type Content = Record<string, string>;

export const MEDIA_SECTIONS = [
  { id: "hero", label: "Portada" },
  { id: "espacios", label: "Espacios" },
  { id: "coilaco", label: "Río Coilaco" },
  { id: "liucura", label: "Río Liucura" },
  { id: "entorno", label: "Entorno" },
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

export function formatCLP(value: string | number): string {
  const n = typeof value === "number" ? value : Number(String(value).replace(/[^\d]/g, ""));
  if (!Number.isFinite(n) || n <= 0) return "";
  return new Intl.NumberFormat("es-CL", { style: "currency", currency: "CLP", maximumFractionDigits: 0 }).format(n);
}

export function whatsappLink(number: string, message: string): string {
  const clean = number.replace(/[^\d]/g, "");
  return `https://wa.me/${clean}?text=${encodeURIComponent(message)}`;
}
