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
  // TODO: confirmar. Coordenadas exactas de la cabaña. Pega aquí los valores de Google Maps
  // (clic derecho sobre el punto > copiar coordenadas), por ejemplo: { lat: -39.2401, lng: -71.8123 }.
  // Mientras sea null, el mapa de "Ubicación y entorno" muestra el sector Pichare y no se publican en JSON-LD.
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

/**
 * Barra de confianza bajo la portada (5 ítems con título y detalle). `icon` se resuelve en TrustBar.tsx.
 * El ítem "star" arma su texto con host.rating y host.reviews (editables en /admin).
 */
export const TRUST_ITEMS = [
  { icon: "star", title: "", detail: "" },
  // TODO: confirmar distancia
  { icon: "waves", title: "Río Liucura", detail: "A 100 m a pie" },
  // TODO: confirmar tiempo
  { icon: "car", title: "Pucón centro", detail: "A 25 min en auto" },
  { icon: "flame", title: "Estufa a leña", detail: "Leña lista al llegar" },
  { icon: "key", title: "Llegada autónoma", detail: "Con caja de llaves" },
] as const;

/* =====================================================================
   Textos de cada sección (estructura del diseño de referencia)
   ===================================================================== */
export const COPY = {
  hero: {
    // El último tramo se oculta en pantallas angostas
    badge: ["Pichare", "Pucón", "Araucanía"],
    // Título en dos líneas: la segunda va en cursiva
    title: ["Tu refugio", "entre los árboles."],
    tagline: "Desconecta del ruido. Reconecta con la naturaleza.",
    lead: "Descubre Cabaña El Hualle, un espacio para disfrutar la tranquilidad y la belleza del entorno natural de Pucón.",
    primary: "Consultar disponibilidad",
    secondary: "Explorar cabaña",
    features: [
      { icon: "tree", title: "Naturaleza", detail: "Entorno único" },
      { icon: "pin", title: "Pichare", detail: "Ubicación privilegiada" },
      { icon: "home", title: "El Hualle", detail: "Tu refugio" },
    ],
  },
  booking: {
    eyebrow: "Reserva directa",
    title: "Consulta fechas y asegura tu estadía",
    contact: "Atención directa de los anfitriones por WhatsApp",
    airbnb: "También puedes reservar por Airbnb",
  },
  house: {
    eyebrow: "La esencia del refugio",
    title: "Donde el bosque nativo y el descanso se encuentran",
    paragraphs: [
      "Un refugio privado para desconectarse de la rutina, rodeado de bosque nativo y montaña. Estás a pasos de dos ríos, el Coilaco y el Liucura, para bañarte en verano, pescar o simplemente descansar en la orilla.",
      "Por dentro, maderas nobles, calefacción a leña y todo lo necesario para una estadía cómoda. Pensada para parejas, familias o grupos pequeños que quieren bajar el ritmo.",
    ],
    extraTags: ["Estufa a leña", "Ríos Coilaco y Liucura"],
  },
  gallery: {
    eyebrow: "Registro fotográfico",
    title: "Cada rincón pensado para la pausa",
    lead: "Maderas nobles, fuego de leña y el bosque nativo entrando por cada ventana.",
  },
  services: {
    eyebrow: "Confort en medio del bosque",
    title: "Comodidades para una estadía tranquila",
    lead: "Todo lo necesario para sentirse en casa en medio del bosque de la Araucanía.",
  },
  rooms: {
    eyebrow: "Espacios de descanso",
    title: "Dormitorios y distribución",
  },
  location: {
    eyebrow: "Destino y naturaleza",
    title: "Ubicación y entorno",
    // TODO: confirmar distancias
    paragraphs: [
      "La cabaña está en el sector Pichare, a las afueras de Pucón, por un camino rural tranquilo rodeado de bosque nativo.",
      "Un entorno para pescar con mosca, caminar bajo robles, coigües y canelos, y volver en la tarde a encender la estufa.",
    ],
    mapTitle: "Sector Pichare, Pucón",
  },
  rivers: {
    eyebrow: "Dos ríos a pasos",
    title: "Entre el Coilaco y el Liucura",
    // TODO: confirmar descripción del acceso a cada río
    paragraphs: [
      "La casa está a orillas del río Coilaco, muy cerca de donde se junta con el Liucura. Basta bajar unos metros para escuchar el agua entre las piedras.",
      "A unos 100 metros hay un pozón del Liucura con orilla de piedras, ideal para bañarse en verano o leer a la sombra.",
    ],
    mapTitle: "Mapa esquemático",
    mapTag: "No está a escala",
  },
  hosts: {
    title: "Conoce a tus anfitriones",
  },
  reviews: {
    eyebrow: "Experiencias reales",
    title: "Lo que dicen quienes ya descansaron aquí",
  },
  practical: {
    eyebrow: "Claridad y convivencia",
    title: "Información práctica",
    lead: "Lo esencial para organizar tu llegada y cuidar la tranquilidad del lugar.",
  },
  instagram: {
    eyebrow: "Comunidad",
    title: "Síguenos en Instagram",
    lead: "Neblina en la mañana, fuego en la estufa, caminatas al río y cada estación en la Araucanía.",
  },
  finalCta: {
    badge: "Desconexión y descanso",
    title: "¿Listo para desconectarte del ruido y reconectar con la naturaleza?",
    lead: "Reserva tus fechas en Cabaña El Hualle: una casa de madera entre ríos y bosque nativo te espera.",
  },
  footer: {
    about: "Casa de madera entre bosque nativo en Pichare, donde se juntan los ríos Coilaco y Liucura. Calidez de leña y descanso a orillas del río.",
    address: "Pichare, Pucón, Región de la Araucanía, Chile",
  },
} as const;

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

/** Fotos del collage de "La casa" (de la sección "espacios"; si en /admin hay fotos propias, ocupan estos lugares) */
export const HOUSE_PHOTOS = ["living", "estufa", "cocina", "cocina-living"] as const;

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

/**
 * Mapa integrado de Google (sin clave de API). Con `SITE.geo` muestra un pin en el punto exacto;
 * sin coordenadas, centra el sector Pichare con un zoom más abierto.
 */
export function mapEmbedUrl(geo: { lat: number; lng: number } | null = SITE.geo): string {
  const q = geo ? `${geo.lat},${geo.lng}` : "Pichare, Pucón, Araucanía, Chile";
  return `https://maps.google.com/maps?q=${encodeURIComponent(q)}&z=${geo ? 15 : 13}&hl=es&output=embed`;
}
