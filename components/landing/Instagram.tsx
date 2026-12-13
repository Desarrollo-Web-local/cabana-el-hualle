import Image from "next/image";
import { INSTAGRAM_PHOTOS, instagramUrl } from "@/lib/site";
import { IconInstagram } from "@/components/Icons";

/** Síguenos en Instagram: 4 fotos cuadradas que llevan al perfil (fila en desktop, 2×2 en móvil) */
export default function Instagram({ user }: { user: string }) {
  const handle = user.replace(/^@/, "").trim();
  if (!handle) return null;
  const url = instagramUrl(handle);

  return (
    <section id="instagram" aria-labelledby="instagram-titulo" className="bg-hueso py-20 md:py-28">
      <div className="wrap">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 id="instagram-titulo" className="text-42 md:text-52">
            Síguenos en Instagram
          </h2>
          <a href={url} target="_blank" rel="noopener noreferrer" className="btn-outline self-start md:self-auto">
            <IconInstagram size={20} />
            Seguir a @{handle}
            <span className="sr-only"> (se abre en una pestaña nueva)</span>
          </a>
        </div>

        {/* Un solo enlace para las 4 fotos: el lector de pantalla no repite el mismo destino 4 veces */}
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Ver más fotos en Instagram, @${handle} (se abre en una pestaña nueva)`}
          className="group mt-10 grid grid-cols-2 gap-2 md:mt-12 md:grid-cols-4 md:gap-3"
        >
          {INSTAGRAM_PHOTOS.map((p) => (
            <span key={p.file} className="relative block aspect-square overflow-hidden rounded-photo bg-piedra/30">
              <Image
                src={`/fotos/${p.file}.webp`}
                alt={p.alt}
                fill
                sizes="(min-width:1360px) 310px, (min-width:768px) 24vw, 50vw"
                className="object-cover transition-opacity duration-300 group-hover:opacity-90"
              />
            </span>
          ))}
        </a>
      </div>
    </section>
  );
}
