import Logo from "@/components/Logo";
import { IconInstagram, IconWhatsapp } from "@/components/Icons";
import { ExternalLink } from "lucide-react";
import { COPY, SITE, instagramUrl, type Site } from "@/lib/site";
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
  const item = "inline-flex items-center gap-2 py-1.5 text-14 text-liquen underline-offset-4 hover:text-ceniza hover:underline";

  return (
    <footer className="on-dark border-t border-ceniza/10 bg-pino pt-16 pb-28 text-liquen md:pb-12">
      <div className="wrap grid grid-cols-1 gap-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="flex items-center gap-3">
            <Logo size={52} alt="" />
            <p className="font-display text-27 leading-tight font-semibold text-ceniza">{SITE.name}</p>
          </div>
          <p className="mt-5 max-w-md text-14 leading-relaxed">{COPY.footer.about}</p>
          <p className="mt-3 text-12 text-ceniza/75">{COPY.footer.address}</p>
        </div>

        <nav aria-labelledby="footer-contacto" className="md:col-span-3">
          <h2 id="footer-contacto" className={heading}>
            Enlaces directos
          </h2>
          <ul className="mt-3 space-y-1">
            <li>
              <a href={`https://wa.me/${site.whatsapp.replace(/\D/g, "")}`} {...external} className={item}>
                <IconWhatsapp size={18} />
                <span className="sr-only">WhatsApp </span>
                {formatPhone(site.whatsapp)}
                {newTab}
              </a>
            </li>
            {ig && (
              <li>
                <a href={instagramUrl(ig)} {...external} className={item}>
                  <IconInstagram size={18} />
                  <span className="sr-only">Instagram </span>@{ig}
                  {newTab}
                </a>
              </li>
            )}
            {site.airbnbUrl && (
              <li>
                <a href={site.airbnbUrl} {...external} className={item}>
                  <ExternalLink size={18} aria-hidden />
                  Perfil en Airbnb{newTab}
                </a>
              </li>
            )}
          </ul>
        </nav>

        <div className="md:col-span-4">
          <h2 className={heading}>Políticas y estadía</h2>
          <ul className="mt-3 space-y-1">
            <li>
              <RulesModal site={site} triggerClassName={`${item} cursor-pointer`} />
            </li>
            <li>
              <a href={site.mapsUrl} {...external} className={item}>
                Cómo llegar{newTab}
              </a>
            </li>
            <li>
              <a href="#anfitriones" className={item}>
                Contacto directo
              </a>
            </li>
          </ul>
          <p className="mt-3 text-14 text-liquen/90">Cancelación: {SITE.cancellation.charAt(0).toLowerCase() + SITE.cancellation.slice(1)}.</p>
        </div>
      </div>

      <div className="wrap mt-12">
        <div className="flex flex-col items-center justify-between gap-3 border-t border-ceniza/10 pt-6 text-12 text-liquen/80 md:flex-row">
          <p>
            © {new Date().getFullYear()} {SITE.name}. {COPY.footer.address}.
          </p>
          <p>Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
