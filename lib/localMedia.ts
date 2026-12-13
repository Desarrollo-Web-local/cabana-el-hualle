// Fotos incluidas en el sitio (public/fotos, generadas con `npm run fotos`).
// Se usan en cada sección mientras no haya fotos propias subidas desde /admin.
import type { Media, MediaSection } from "@/lib/content";

type LocalPhoto = {
  file: string;
  width: number;
  height: number;
  caption?: string;
  alt: string;
  position?: string;
};

const LOCAL: Record<MediaSection, LocalPhoto[]> = {
  hero: [
    // Encuadre hacia la derecha: en pantallas angostas la cabaña queda a la vista y el texto sobre el bosque
    { file: "portada-bosque", width: 1672, height: 941, caption: "La cabaña entre los árboles", alt: "Cabaña de madera negra con ventanas de marco claro entre troncos altos de bosque nativo, en un día de sol", position: "68% 50%" },
  ],
  // Orden del recorrido: entrar al living, cocina, estufa, dormitorios, baño, terraza
  espacios: [
    { file: "living", width: 1200, height: 560, caption: "Living con techo de madera", alt: "Living con sofá, estufa a leña y ventanal hacia el bosque, bajo un techo de madera" },
    { file: "cocina", width: 1200, height: 1600, caption: "Cocina verde salvia", alt: "Cocina equipada con muebles verde salvia bajo un techo de madera" },
    { file: "estufa", width: 1200, height: 1600, caption: "Estufa a leña", alt: "Estufa a leña negra frente a un muro de piedra" },
    { file: "cocina-living", width: 1200, height: 560, caption: "Cocina abierta al living", alt: "Isla de cocina abierta hacia el living con luz natural" },
    { file: "dormitorio-principal", width: 1200, height: 560, caption: "Dormitorio principal", alt: "Dormitorio principal con cama doble y ventana al bosque", position: "50% 50%" },
    { file: "dormitorio-2", width: 1200, height: 2570, caption: "Segundo dormitorio", alt: "Dormitorio con cama de plaza y media y ventana al bosque", position: "50% 72%" },
    { file: "dormitorio-camarote", width: 1200, height: 2570, caption: "Dormitorio con camarote", alt: "Dormitorio con camarote de madera", position: "50% 62%" },
    { file: "bano", width: 1200, height: 2570, caption: "Baño", alt: "Baño con vanitorio de madera y ducha", position: "50% 55%" },
    { file: "vista-bosque", width: 1200, height: 1600, caption: "Vista al bosque desde la terraza", alt: "Bosque nativo con neblina visto desde la terraza" },
  ],
  afuera: [
    { file: "quincho", width: 1200, height: 900, caption: "Quincho entre los árboles", alt: "Quincho iluminado entre árboles al atardecer" },
    { file: "juegos", width: 1200, height: 675, caption: "Juegos para niños", alt: "Balancín, columpio y resbalín sobre el pasto" },
    { file: "cabana-noche", width: 1200, height: 900, caption: "Iluminación cálida entre hualles y coigües", alt: "La cabaña con las ventanas iluminadas de noche entre los árboles", position: "50% 45%" },
  ],
  coilaco: [{ file: "rio-coilaco", width: 1144, height: 1539, caption: "Río Coilaco", alt: "Río Coilaco de aguas claras corriendo entre piedras y helechos" }],
  liucura: [{ file: "rio-liucura", width: 1144, height: 831, caption: "Aguas cristalinas a 100 metros", alt: "Río Liucura con un pozón tranquilo y orilla de piedras", position: "38% 50%" }],
  entorno: [{ file: "entorno-quebrada", width: 1000, height: 1333, caption: "Acceso al río", alt: "Quebrada cubierta de bosque nativo con neblina", position: "50% 40%" }],
  anfitrion: [],
};

export function localMedia(section: MediaSection): Media[] {
  return LOCAL[section].map((p, i) => ({
    id: `local-${section}-${i}`,
    section,
    path: `/fotos/${p.file}.webp`,
    url: `/fotos/${p.file}.webp`,
    caption: p.caption ?? "",
    alt: p.alt,
    sort_order: i,
    original_size: null,
    compressed_size: null,
    width: p.width,
    height: p.height,
    position: p.position,
    created_at: "",
  }));
}
