// Convierte las fotos de /fotos-origen (no versionada) a WebP livianos en /public/fotos,
// genera el logo y los íconos del sitio (favicon, icon, apple-icon).
// Uso: npm run fotos
import sharp from "sharp";
import { mkdir, writeFile, access } from "node:fs/promises";
import path from "node:path";

const SRC = "fotos-origen";
const OUT = "public/fotos";
const MAX_W = 1600;
const TARGET_KB = 300;

// nombre final ← archivo de origen (+ ajustes puntuales)
const PHOTOS = [
  ["portada-cabana", "b670a1d4-101e-45b3-ab02-6a3d5206f902.avif"],
  ["living", "a064f9c0-ccbd-49b7-afe8-4316b98a8539.avif"],
  ["cocina", "66567641-db76-43e6-a131-3be765e16a96.avif"],
  ["estufa", "142fe938-fe86-4ca8-b89d-2c1e3951101d.avif"],
  ["cocina-living", "67530792-95c7-4b9f-a21d-cc8febd2403e.jpeg"],
  ["dormitorio-2", "habitacion2.avif"],
  ["dormitorio-camarote", "habitacion3.avif"],
  ["dormitorio-principal", "Habitacion1.avif"],
  ["bano", "4e9540f9-d495-4cb4-8416-2b919f3efa5d.avif"],
  ["vista-bosque", "f9101e28-0517-474d-b05c-56bf58fccbd9.avif"],
  ["quincho", "f5df3a2a-bbfd-40fa-a53a-3ff307284f27.avif"],
  // Saturación levemente contenida para que el plástico de colores no rompa la paleta
  ["juegos", "527227b9-2788-4bad-9723-e62b9f995e6d.avif", { saturation: 0.82 }],
  ["cabana-noche", "7133c688-d914-424b-90ba-fafcb55b1ff2.webp"],
  // Las fotos de los ríos traen esquinas redondeadas blancas: se recortan 28 px por lado
  ["rio-coilaco", "244f1622-0043-4d46-9edd-40cbeab1896f.avif", { trim: 28 }],
  ["rio-liucura", "5ee050b7-3a3e-425c-abdf-4eeeb57cb83f.avif", { trim: 28 }],
  // Follaje con neblina: se muestra en media columna, 1000 px bastan
  ["entorno-quebrada", "80d23979-abc6-47d6-a28f-e0d50eacf578.avif", { maxWidth: 1000 }],
];

const exists = (p) => access(p).then(() => true, () => false);

async function photos() {
  await mkdir(OUT, { recursive: true });
  for (const [name, file, opts = {}] of PHOTOS) {
    const src = path.join(SRC, file);
    if (!(await exists(src))) {
      console.warn(`  · falta ${src}, se omite`);
      continue;
    }
    // Baja la calidad de a poco hasta quedar bajo el objetivo (mismo criterio que el panel)
    let quality = 80;
    let buf;
    for (;;) {
      let img = sharp(src).rotate();
      if (opts.trim) {
        const m = await sharp(src).rotate().metadata();
        img = sharp(await img.extract({ left: opts.trim, top: opts.trim, width: m.width - opts.trim * 2, height: m.height - opts.trim * 2 }).toBuffer());
      }
      img = img.resize({ width: opts.maxWidth ?? MAX_W, withoutEnlargement: true });
      if (opts.saturation) img = img.modulate({ saturation: opts.saturation });
      buf = await img.webp({ quality, effort: 6, smartSubsample: true }).toBuffer({ resolveWithObject: true });
      if (buf.info.size <= TARGET_KB * 1024 || quality <= 52) break;
      quality -= 4;
    }
    await writeFile(path.join(OUT, `${name}.webp`), buf.data);
    console.log(`  ${name}.webp  ${buf.info.width}×${buf.info.height}  ${(buf.info.size / 1024).toFixed(0)} KB  q${quality}`);
  }
}

// ---------- Logo e íconos ----------
const LOGO = path.join(SRC, "Logo.jpg");
const LOGO_BG = { r: 241, g: 240, b: 246 }; // fondo original del logo

function circleMask(size) {
  return Buffer.from(
    `<svg width="${size}" height="${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${size / 2}" fill="#fff"/></svg>`
  );
}

// ICO con imágenes PNG embebidas (soportado por todos los navegadores modernos)
function toIco(pngs) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(pngs.length, 4);
  const entries = [];
  let offset = 6 + 16 * pngs.length;
  for (const { size, buf } of pngs) {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0);
    e.writeUInt8(size >= 256 ? 0 : size, 1);
    e.writeUInt8(0, 2);
    e.writeUInt8(0, 3);
    e.writeUInt16LE(1, 4);
    e.writeUInt16LE(32, 6);
    e.writeUInt32LE(buf.length, 8);
    e.writeUInt32LE(offset, 12);
    offset += buf.length;
    entries.push(e);
  }
  return Buffer.concat([header, ...entries, ...pngs.map((p) => p.buf)]);
}

async function logo() {
  if (!(await exists(LOGO))) return console.warn("  · falta Logo.jpg");

  // Logo completo, recortado en círculo con fondo transparente (header, footer, panel)
  const full = await sharp(LOGO).resize(300, 300, { kernel: "lanczos3" }).toBuffer();
  await sharp(full)
    .composite([{ input: circleMask(300), blend: "dest-in" }])
    .png({ compressionLevel: 9 })
    .toFile("public/logo.png");
  console.log("  logo.png 300×300 (circular)");

  // Marca sola (pincelada + cerros), sin texto: legible a 16–32 px
  const meta = await sharp(LOGO).metadata();
  const s = meta.width / 150;
  const mark = await sharp(LOGO)
    .extract({ left: Math.round(14 * s), top: Math.round(44 * s), width: Math.round(122 * s), height: Math.round(42 * s) })
    .toBuffer();

  async function markIcon(size) {
    const inner = Math.round(size * 0.84);
    const m = await sharp(mark).resize({ width: inner, kernel: "lanczos3" }).toBuffer();
    const mh = (await sharp(m).metadata()).height;
    return sharp({ create: { width: size, height: size, channels: 4, background: { ...LOGO_BG, alpha: 1 } } })
      .composite([
        { input: m, left: Math.round((size - inner) / 2), top: Math.round((size - mh) / 2) },
        { input: circleMask(size), blend: "dest-in" },
      ])
      .png({ compressionLevel: 9 })
      .toBuffer();
  }

  await writeFile("app/icon.png", await markIcon(192));
  const ico = await Promise.all([16, 32, 48].map(async (size) => ({ size, buf: await markIcon(size) })));
  await writeFile("app/favicon.ico", toIco(ico));
  // iOS recorta sus propios bordes: fondo sólido, logo completo
  await sharp(LOGO).resize(180, 180, { kernel: "lanczos3" }).flatten({ background: LOGO_BG }).png().toFile("app/apple-icon.png");
  console.log("  app/favicon.ico (16/32/48) · app/icon.png 192 · app/apple-icon.png 180");
}

// Imagen para compartir (Open Graph): JPG 1200×630 a partir de la portada
async function ogImage() {
  const src = path.join(OUT, "portada-cabana.webp");
  if (!(await exists(src))) return;
  await sharp(src).resize(1200, 630, { fit: "cover" }).jpeg({ quality: 82, mozjpeg: true }).toFile("app/opengraph-image.jpg");
  console.log("  app/opengraph-image.jpg 1200×630");
}

console.log("Fotos →", OUT);
await photos();
await ogImage();
console.log("Logo e íconos");
await logo();
