// Datos del sitio en un solo lugar. Son los valores por defecto:
// el panel /admin puede sobrescribir los marcados como editables (ver lib/content.ts).
// Todo lo que aún no está verificado lleva "TODO: confirmar".

export const SITE = {
  name: "Cabaña El Hualle",
  locality: "Pichare, Pucón",
  city: "Pucón",
  region: "Araucanía",
  country: "CL",

  // TODO: confirmar. Dominio provisorio de Vercel (Open Graph y JSON-LD);
  // cambiar a https://cabanaelhualle.cl cuando el dominio esté conectado.
  url: "https://cabana-el-hualle-pucon.vercel.app",
  // TODO: confirmar. Dirección o referencia del camino (hoy solo localidad)
  streetAddress: "",
  // TODO: confirmar. Coordenadas reales de la cabaña (null = no se publican)
  geo: null as { lat: number; lng: number } | null,

  // ---------- Contacto (editable en /admin) ----------
  // TODO: confirmar. Número real de WhatsApp (solo dígitos, con código de país). PLACEHOLDER
  whatsapp: "56900000000",
  // TODO: confirmar. Usuario real de Instagram
  instagram: "cabana_huallepucon",
  // TODO: confirmar. Enlace exacto de Google Maps a la cabaña (hoy es una búsqueda genérica)
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Pichare%2C+Puc%C3%B3n%2C+Chile",
  // TODO: confirmar. Enlace del aviso en Airbnb (vacío = no se muestran los links a Airbnb)
  airbnbUrl: "",
  email: "",

  // ---------- Tarifa y capacidad (editable en /admin) ----------
  pricePerNight: 85000,
  priceNote: "Hasta 5 huéspedes. Consulta por estadías largas.",

  guests: 5,
  bedrooms: 3,
  beds: 4,
  baths: 1,
  // TODO: confirmar
  minNights: 2,

  checkin: "Check-in desde las 15:00",
  checkout: "Check-out hasta las 11:00",
  arrival: "Llegada autónoma con caja de llaves",

  // ---------- Anfitriones (editable en /admin) ----------
  host: {
    // TODO: confirmar
    name: "Camilo y Tamara",
    rating: "4.97",
    reviews: 31,
    response: "Responden en menos de 1 hora",
    quote:
      "Preparamos la casa con la leña lista y todo ordenado para que apenas llegues puedas bajar el ritmo y disfrutar del bosque.",
  },

  // ---------- Políticas ----------
  // TODO: confirmar
  cancellation: "Reembolso completo hasta 5 días antes del ingreso",
} as const;

/* =====================================================================
   Contenido fijo de la landing (no editable desde /admin)
   ===================================================================== */

/** Distancias desde la cabaña. TODO: confirmar todas */
export const DISTANCES = [
  { id: "pucon", place: "Pucón centro", time: "25 min en auto", short: "Pucón a 25 min" },
  { id: "liucura", place: "Río Liucura", time: "100 m a pie", short: "Río Liucura a 100 m" },
  { id: "huerquehue", place: "Parque Nacional Huerquehue", time: "35 min", short: "Huerquehue a 35 min" },
  { id: "termas", place: "Termas", time: "20 a 30 min", short: "Termas a 20 min" },
] as const;

// TODO: confirmar
export const ACCESS_NOTE = "Camino accesible todo el año";

/**
 * Insignias. Solo se muestran las que tienen `mostrar: true`.
 * La calificación se arma con host.rating y host.reviews (editables en /admin).
 */
export const BADGES = [
  // El texto sale de ratingLabel(): "4.97 de 5 en 31 reseñas"
  { id: "rating", label: "", mostrar: true },
  // TODO: confirmar antes de mostrar
  { id: "top10", label: "Top 10% de alojamientos", mostrar: false },
  // TODO: confirmar antes de mostrar
  { id: "favorito", label: "Favorito entre huéspedes", mostrar: false },
  // TODO: confirmar antes de mostrar
  { id: "checkin", label: "Check-in 5.0", mostrar: false },
] as const;

/** Barra de confianza bajo la portada. `icon` se resuelve en TrustBar.tsx */
export const TRUST_ITEMS = [
  { icon: "star", text: "" }, // vacío: se usa ratingLabel() (insignia "rating")
  { icon: "waves", text: DISTANCES[1].short },
  { icon: "car", text: DISTANCES[0].short },
  { icon: "flame", text: "Estufa a leña" },
  { icon: "key", text: "Llegada autónoma" },
] as const;

/** Dormitorios. TODO: confirmar el detalle de camas de cada uno */
export const ROOMS = [
  {
    id: "principal",
    name: "Dormitorio principal",
    photo: "dormitorio-principal",
    alt: "Dormitorio principal con cama matrimonial de madera y ventana al bosque",
    description: "Cama matrimonial de madera, luz cálida y vista directa al bosque.",
    features: [
      { icon: "bedDouble", label: "Cama matrimonial" },
      { icon: "lamp", label: "Luz de lectura" },
      { icon: "trees", label: "Vista al bosque" },
    ],
  },
  {
    id: "segundo",
    name: "Segundo dormitorio",
    photo: "dormitorio-2",
    alt: "Segundo dormitorio luminoso con cama y ventana a la vegetación nativa",
    description: "Un espacio tranquilo y luminoso rodeado de vegetación nativa.",
    features: [
      { icon: "bedDouble", label: "Cama de dos plazas" },
      { icon: "shirt", label: "Ropa de cama incluida" },
      { icon: "sun", label: "Ventana al jardín" },
    ],
  },
  {
    id: "camarote",
    name: "Dormitorio con camarote",
    photo: "dormitorio-camarote",
    alt: "Dormitorio con camarote de madera nativa",
    description: "Litera de madera nativa pensada para niños o amigos.",
    features: [
      { icon: "bunk", label: "Litera de madera nativa" },
      { icon: "baby", label: "Ideal para niños" },
      { icon: "archive", label: "Closet y guardado" },
    ],
  },
] as const;

/** Servicios destacados. `icon` se resuelve en Services.tsx */
export const AMENITIES = [
  { icon: "wifi", name: "Wifi", detail: "Conexión en toda la casa" },
  { icon: "laptop", name: "Zona de trabajo", detail: "Mesa amplia junto a la ventana" },
  { icon: "parking", name: "Estacionamiento en el predio", detail: "Gratis, dentro del terreno" },
  // TODO: confirmar
  { icon: "paw", name: "Mascotas bienvenidas", detail: "Avísanos al reservar" },
  { icon: "tv", name: "Smart TV", detail: "Para las tardes de lluvia" },
  { icon: "pot", name: "Cocina equipada", detail: "Todo para cocinar como en casa" },
  { icon: "flame", name: "Estufa a leña", detail: "Con leña lista al llegar" },
  { icon: "utensils", name: "Quincho", detail: "Parrilla techada entre los árboles" },
  { icon: "trees", name: "Patio y bosque", detail: "Pasto, juegos y árboles nativos" },
  { icon: "waves", name: "Playa de río a 100 m", detail: "Pozones del Liucura para bañarse" },
] as const;

/** Listado completo para el modal "Ver todos los servicios". "General" reúne lo que no cabe en los otros grupos. TODO: confirmar */
export const AMENITY_GROUPS = [
  {
    title: "General",
    // TODO: confirmar mascotas
    items: ["Wifi", "Smart TV", "Zona de trabajo", "Estufa a leña con leña incluida", "Mascotas bienvenidas"],
  },
  {
    title: "Cocina",
    items: ["Refrigerador", "Cocina a gas con horno", "Microondas", "Hervidor y cafetera", "Vajilla y utensilios", "Mesa de comedor"],
  },
  {
    title: "Dormitorios",
    items: ["Ropa de cama incluida", "Toallas", "Closet y guardado", "Cortinas opacas", "Frazadas extra"],
  },
  {
    title: "Exterior",
    items: ["Quincho con parrilla", "Terraza", "Juegos para niños", "Estacionamiento en el predio", "Acceso al río Liucura"],
  },
  {
    title: "Seguridad",
    items: ["Detector de humo", "Extintor", "Botiquín de primeros auxilios", "Caja de llaves para llegada autónoma"],
  },
] as const;

/** Notas por categoría (resumen de reseñas). TODO: confirmar con las notas reales de Airbnb */
export const REVIEW_CATEGORIES = [
  { label: "Limpieza", score: 5.0 },
  { label: "Comunicación", score: 5.0 },
  { label: "Ubicación", score: 4.9 },
  { label: "Calidad-precio", score: 4.9 },
] as const;

/** TODO: reemplazar por reseñas reales. Solo se usan si faltan reseñas aprobadas en Supabase */
export const PLACEHOLDER_REVIEWS = [
  {
    id: "ph-1",
    name: "Daniela",
    city: "Santiago",
    month: "febrero de 2026",
    text: "La casa es preciosa y muy cómoda. Bajábamos al río todas las tardes y en la noche prendíamos la estufa. Volveremos.",
  },
  {
    id: "ph-2",
    name: "Martín",
    city: "Concepción",
    month: "enero de 2026",
    text: "Todo impecable y tal como en las fotos. Camilo y Tamara respondieron rápido y nos recomendaron lugares para caminar.",
  },
  {
    id: "ph-3",
    name: "Francisca",
    city: "Temuco",
    month: "diciembre de 2025",
    text: "Silencio total, solo el río y los pájaros. Ideal para desconectarse con niños, el quincho fue lo mejor.",
  },
  {
    id: "ph-4",
    name: "Javier",
    city: "Valdivia",
    month: "noviembre de 2025",
    text: "Llegada muy fácil con la caja de llaves y la leña lista. La cocina tiene de todo y la cama es muy buena.",
  },
] as const;

/** Reglamento (modal "Ver reglamento completo"). TODO: confirmar */
export const HOUSE_RULES = [
  "Máximo 5 huéspedes, incluidos niños.",
  "No se permiten fiestas ni eventos.",
  "Horario de silencio desde las 23:00.",
  "No fumar dentro de la casa.",
  "La estufa se usa solo con la leña entregada y con la puerta cerrada.",
  "Dejar la basura en los contenedores indicados.",
] as const;

export const SAFETY_NOTE = {
  title: "Terrazas y desniveles sin barandas.",
  text: "Son parte natural del terreno alrededor de la casa. Si viajas con niños pequeños, mantenlos siempre supervisados, sobre todo cerca de las terrazas y del río.",
} as const;

/** Fotos de la franja de Instagram (locales) */
export const INSTAGRAM_PHOTOS = [
  { file: "cabana-noche", alt: "La cabaña iluminada de noche entre los árboles" },
  { file: "rio-liucura", alt: "Pozón del río Liucura con orilla de piedras" },
  { file: "estufa", alt: "Estufa a leña frente a un muro de piedra" },
  { file: "quincho", alt: "Quincho iluminado entre árboles al atardecer" },
] as const;

/* =====================================================================
   Tipo combinado (valores por defecto + lo editado en /admin)
   ===================================================================== */

export type Site = {
  whatsapp: string;
  instagram: string;
  mapsUrl: string;
  airbnbUrl: string;
  email: string;
  pricePerNight: number;
  priceNote: string;
  guests: number;
  bedrooms: number;
  beds: number;
  baths: number;
  minNights: number;
  checkin: string;
  checkout: string;
  arrival: string;
  host: { name: string; rating: string; reviews: number; response: string; quote: string };
};

export function formatCLP(value: number): string {
  if (!Number.isFinite(value) || value <= 0) return "";
  return new Intl.NumberFormat("es-CL", { style: "currency", currency: "CLP", maximumFractionDigits: 0 }).format(value);
}

export function whatsappUrl(number: string, message: string): string {
  return `https://wa.me/${number.replace(/[^\d]/g, "")}?text=${encodeURIComponent(message)}`;
}

export function instagramUrl(user: string): string {
  return `https://instagram.com/${user.replace(/^@/, "").trim()}`;
}

/** "4.97 de 5 en 31 reseñas" con los valores vigentes */
export function ratingLabel(site: Pick<Site, "host">): string {
  return `${site.host.rating} de 5 en ${site.host.reviews} reseñas`;
}

/** Saca la hora ("15:00") de un texto como "Check-in desde las 15:00" */
export function timeOf(text: string): string | undefined {
  return text.match(/\b(\d{1,2}:\d{2})\b/)?.[1];
}

export const nightsLabel = (n: number) => `${n} ${n === 1 ? "noche" : "noches"}`;

/** id del campo "Llegada" del buscador: el CTA final hace scroll a #reservar y lo enfoca */
export const BOOKING_ARRIVAL_ID = "reservar-llegada";
