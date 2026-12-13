import type { Media } from "@/lib/content";
import type { Site } from "@/lib/site";
import Photo from "./Photo";
import { LightboxTrigger } from "./Lightbox";

const plural = (n: number, one: string, many: string) => (n === 1 ? one : many);

/** La casa: texto a la izquierda (7 col.) y una foto vertical del interior a la derecha (5 col.) */
export default function House({ site, photo, photoIndex }: { site: Site; photo?: Media; photoIndex?: number }) {
  const n = (value: number) => <strong className="font-semibold text-roble">{value}</strong>;
  const label = photo?.caption || photo?.alt || "Interior de la cabaña";
  const image = (
    <Photo
      media={photo}
      alt={label}
      className="aspect-[4/5] w-full rounded-photo"
      sizes="(min-width:1360px) 520px, (min-width:768px) 40vw, 100vw"
    />
  );

  return (
    <section id="la-casa" aria-labelledby="la-casa-titulo" className="bg-ceniza py-20 md:py-28">
      <div className="wrap grid-12 items-center gap-y-12">
        <div className="col-span-12 md:col-span-7 md:pr-[8%]">
          <h2 id="la-casa-titulo" className="max-w-[18ch] text-42 md:text-52">
            Donde el bosque nativo y el descanso se encuentran
          </h2>
          <div className="measure mt-8 space-y-4 text-coigue/85">
            <p>
              Un refugio privado para desconectarse, rodeado de bosque nativo y montaña. Estás a pasos de dos ríos,
              para bañarte en verano o pescar, y al volver te espera la calefacción a leña.
            </p>
            <p>Pensada para parejas, familias o grupos pequeños que quieren bajar el ritmo.</p>
          </div>
          <p className="mt-8 border-t border-piedra pt-6 text-21 leading-snug">
            Hasta {n(site.guests)} {plural(site.guests, "persona", "personas")}, {n(site.bedrooms)}{" "}
            {plural(site.bedrooms, "dormitorio", "dormitorios")}, {n(site.beds)} {plural(site.beds, "cama", "camas")},{" "}
            {n(site.baths)} {plural(site.baths, "baño", "baños")}.
          </p>
        </div>

        <div className="col-span-12 md:col-span-5">
          {photo && photoIndex !== undefined ? (
            <LightboxTrigger index={photoIndex} label={label}>
              {image}
            </LightboxTrigger>
          ) : (
            image
          )}
        </div>
      </div>
    </section>
  );
}
