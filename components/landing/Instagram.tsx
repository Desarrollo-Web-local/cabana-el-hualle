import Image from "next/image";
import { Heart } from "lucide-react";
import { COPY, INSTAGRAM_PHOTOS, instagramUrl } from "@/lib/site";
import { IconInstagram } from "@/components/Icons";

/** Síguenos en Instagram: encabezado centrado, 4 fotos cuadradas que llevan al perfil y botón */
export default function Instagram({ user }: { user: string }) {
  const handle = user.replace(/^@/, "").trim();
  if (!handle) return null;
  const url = instagramUrl(handle);
  const { instagram } = COPY;

  return (
    <section id="instagram" aria-labelledby="instagram-titulo" className="bg-ceniza py-20 md:py-28">
      <div className="wrap">
        <div className="mx-auto max-w-2xl text-center" data-reveal>
          <p className="eyebrow">{instagram.eyebrow}</p>
          <h2 id="instagram-titulo" className="title-section mt-2">
            {instagram.title}
          </h2>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-block text-18 font-bold text-roble underline-offset-4 hover:underline"
          >
            @{handle}
            <span className="sr-only"> (se abre en una pestaña nueva)</span>
          </a>
          <p className="mt-3 text-texto">{instagram.lead}</p>
        </div>

        {/* Un solo enlace para las 4 fotos: el lector de pantalla no repite el mismo destino 4 veces */}
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Ver más fotos en Instagram, @${handle} (se abre en una pestaña nueva)`}
          className="mt-10 grid grid-cols-2 gap-3 md:mt-12 md:grid-cols-4 md:gap-4"
        >
          {INSTAGRAM_PHOTOS.map((p) => (
            <span key={p.file} className="group card-border relative block aspect-square overflow-hidden rounded-photo bg-lino">
              <Image
                src={`/fotos/${p.file}.webp`}
                alt={p.alt}
                fill
                sizes="(min-width:1280px) 300px, (min-width:768px) 24vw, 50vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
              <span
                aria-hidden
                className="absolute inset-0 grid place-items-center bg-coigue/40 text-ceniza opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              >
                <Heart size={26} />
              </span>
            </span>
          ))}
        </a>

        <div className="mt-8 text-center">
          <a href={url} target="_blank" rel="noopener noreferrer" className="btn-soft">
            <IconInstagram size={18} className="text-roble" />
            Seguir a @{handle}
            <span className="sr-only"> (se abre en una pestaña nueva)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
