import Logo from "@/components/Logo";
import { IconInstagram, IconWhatsapp } from "@/components/Icons";
import { SITE, instagramUrl, type Site } from "@/lib/site";
import RulesModal from "./RulesModal";

/** Muestra +56 9 1234 5678 a partir de 56912345678 */
function formatPhone(digits: string) {
  const d = digits.replace(/\D/g, "");
  const m = d.match(/^56(9)(\d{4})(\d{4})$/);
  return m ? `+56 ${m[1]} ${m[2]} ${m[3]}` : `+${d}`;
}

const external = { target: "_blank", rel: "noopener noreferrer" } as const;
const newTab = <span className="sr-only"> (se abre en una pestaña nueva)</span>;

/** Footer en tres columnas: marca, enlaces directos y políticas. El margen inferior extra deja ver todo bajo la barra móvil */
export default function Footer({ site }: { site: Site }) {
  const ig = site.instagram.replace(/^@/, "").trim();
  const heading = "font-sans text-17 font-semibold tracking-normal text-ceniza";
  const item = "inline-flex items-center gap-2.5 py-1.5 text-piedra underline-offset-4 hover:text-ceniza hover:underline";

  return (
    <footer className="on-dark bg-coigue pt-16 pb-28 text-ceniza md:pt-20 md:pb-12">
      <div className="wrap grid gap-12 md:grid-cols-3 md:gap-10">
        <div>
          <div className="flex items-center gap-4">
            <Logo size={56} alt="" />
            <p className="font-display text-27 leading-tight">{SITE.name}</p>
          </div>
          <p className="mt-5 max-w-[32ch] text-piedra">
            Casa de madera entre bosque nativo, donde se juntan los ríos Coilaco y Liucura.
          </p>
          <p className="mt-3 text-piedra">{SITE.locality}</p>
        </div>

        <nav aria-labelledby="footer-contacto">
          <h2 id="footer-contacto" className={heading}>
            Contacto
          </h2>
          <ul className="mt-4 space-y-1">
            <li>
              <a href={`https://wa.me/${site.whatsapp.replace(/\D/g, "")}`} {...external} className={item}>
                <IconWhatsapp size={20} />
                <span className="sr-only">WhatsApp </span>
                {formatPhone(site.whatsapp)}
                {newTab}
              </a>
            </li>
            {ig && (
              <li>
                <a href={instagramUrl(ig)} {...external} className={item}>
                  <IconInstagram size={20} />
                  <span className="sr-only">Instagram </span>@{ig}
                  {newTab}
                </a>
              </li>
            )}
            {site.airbnbUrl && (
              <li>
                <a href={site.airbnbUrl} {...external} className={item}>
                  Ver en Airbnb{newTab}
                </a>
              </li>
            )}
          </ul>
        </nav>

        <div>
          <h2 className={heading}>Políticas y ayuda</h2>
          <ul className="mt-4 space-y-1">
            <li className="py-1.5 text-piedra">{SITE.cancellation}.</li>
            <li>
              <RulesModal site={site} triggerClassName={`${item} cursor-pointer`} />
            </li>
            <li>
              <a href={site.mapsUrl} {...external} className={item}>
                Cómo llegar{newTab}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="wrap mt-14">
        <p className="border-t border-ceniza/15 pt-6 text-14 text-piedra">
          © {new Date().getFullYear()} {SITE.name}
        </p>
      </div>
    </footer>
  );
}
