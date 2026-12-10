import { Brush, Parallax, Reveal } from "@/components/Motion";
import Logo from "@/components/Logo";
import Photo from "./Photo";
import ReviewModal from "./ReviewModal";
import {
  CabinHills,
  IconArrow,
  IconBath,
  IconBed,
  IconClock,
  IconDoor,
  IconDryer,
  IconFridge,
  IconGuests,
  IconInstagram,
  IconKey,
  IconKitchen,
  IconMoon,
  IconParking,
  IconRiver,
  IconTv,
  IconWhatsapp,
  IconWifi,
  RiversMerge,
  Stars,
} from "@/components/Icons";
import { formatCLP, whatsappLink, type Content, type Media, type Promo, type Review } from "@/lib/content";
import type { SiteData } from "@/lib/data";

/** Quita un punto final accidental: ningún título lleva punto */
const t = (s: string) => s.trim().replace(/\.+$/, "");

/** Convierte *palabra* en una pincelada verde */
function WithBrush({ text, large = false }: { text: string; large?: boolean }) {
  const parts = text.split(/(\*[^*]+\*)/g);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith("*") && part.endsWith("*") ? (
          <Brush key={i} large={large}>
            {part.slice(1, -1)}
          </Brush>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </>
  );
}

function SectionLabel({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <p className={`label text-salvia ${className}`}>{children}</p>;
}

/* ------------------------------------------------------------------ */
/* 2. Hero                                                              */
/* ------------------------------------------------------------------ */
export function Hero({ c, media }: { c: Content; media?: Media }) {
  return (
    <section id="inicio" className="relative h-[100svh] min-h-[560px] overflow-hidden bg-bosque text-niebla">
      <Parallax speed={0.25} className="absolute inset-[-12%_0]">
        <Photo media={media} alt="Cabaña negra entre los robles" priority className="h-full w-full" dark bare />
      </Parallax>
      <div className="absolute inset-0 bg-carbon/35" aria-hidden />

      <div className="relative z-10 mx-auto flex h-full max-w-5xl flex-col items-center justify-center px-6 text-center">
        <Reveal>
          <p className="label text-niebla/85">{c.hero_label}</p>
        </Reveal>
        <Reveal delay={150}>
          <h1 className="display mt-6 text-[2.75rem] leading-[1.04] sm:text-6xl md:text-7xl lg:text-[5.5rem]">
            {t(c.hero_title)}
          </h1>
        </Reveal>
        <Reveal delay={300}>
          <p className="mx-auto mt-6 max-w-md text-[17px] font-light text-niebla/85 md:text-lg">{c.hero_subtitle}</p>
        </Reveal>
        <Reveal delay={450}>
          <a href="#reservar" className="btn btn-primary mt-10">
            {c.hero_cta}
          </a>
        </Reveal>
      </div>

      <a
        href="#la-cabana"
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3 text-niebla/70"
        aria-label="Bajar"
      >
        <span className="label !text-[0.6rem]">Descubrir</span>
        <span className="relative block h-14 w-px overflow-hidden bg-niebla/20">
          <span className="scroll-line absolute inset-0 bg-niebla" />
        </span>
      </a>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Bienvenida + 4. Cifras                                            */
/* ------------------------------------------------------------------ */
export function Welcome({ c }: { c: Content }) {
  const stats = [
    { n: c.stat_guests, one: "huésped", many: "huéspedes", Icon: IconGuests },
    { n: c.stat_bedrooms, one: "habitación", many: "habitaciones", Icon: IconDoor },
    { n: c.stat_beds, one: "cama", many: "camas", Icon: IconBed },
    { n: c.stat_baths, one: "baño", many: "baños", Icon: IconBath },
  ];
  return (
    <section id="la-cabana" className="scroll-mt-20 px-6 pt-28 pb-24 md:pt-40 md:pb-32">
      <div className="mx-auto max-w-3xl text-center">
        <Reveal>
          <CabinHills className="mx-auto text-salvia" size={72} />
        </Reveal>
        <Reveal delay={120}>
          <SectionLabel className="mt-8">Bienvenida</SectionLabel>
        </Reveal>
        <Reveal delay={220}>
          <h2 className="display mt-6 text-[2rem] leading-[1.25] sm:text-4xl md:text-[2.9rem]">
            <WithBrush text={t(c.welcome_text)} />
          </h2>
        </Reveal>
        <Reveal delay={320}>
          <p className="mx-auto mt-8 max-w-xl text-bosque/75">{c.welcome_note}</p>
        </Reveal>
      </div>

      <Reveal className="mx-auto mt-24 max-w-5xl md:mt-32">
        <ul className="grid grid-cols-2 gap-y-12 border-y border-bosque/10 py-12 md:grid-cols-4 md:divide-x md:divide-bosque/10">
          {stats.map(({ n, one, many, Icon }) => (
            <li key={many} className="flex flex-col items-center gap-4 text-center">
              <Icon size={34} className="text-bosque" />
              <span className="flex items-baseline gap-2">
                <span className="display text-4xl">{n}</span>
                <span className="label text-bosque/70">{Number(n) === 1 ? one : many}</span>
              </span>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 5. Espacios                                                          */
/* ------------------------------------------------------------------ */
const PLACEHOLDER_SPACES = ["Living · techo de madera", "Cocina verde salvia", "Dormitorios", "Zona exterior entre árboles"];

export function Spaces({ c, media }: { c: Content; media: Media[] }) {
  type Item = { media?: Media; caption: string };
  const items: Item[] = media.length
    ? media.map((m) => ({ media: m, caption: m.caption }))
    : PLACEHOLDER_SPACES.map((caption) => ({ caption }));

  const groups: Item[][] = [];
  for (let i = 0; i < items.length; i += 3) groups.push(items.slice(i, i + 3));

  return (
    <section id="espacios" className="scroll-mt-20 px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <SectionLabel>{c.spaces_label}</SectionLabel>
          </Reveal>
          <Reveal delay={120}>
            <h2 className="display mt-5 text-4xl md:text-6xl">{t(c.spaces_title)}</h2>
          </Reveal>
          <Reveal delay={220}>
            <p className="mt-6 text-bosque/75">{c.spaces_text}</p>
          </Reveal>
        </div>

        <div className="mt-16 space-y-10 md:mt-24 md:space-y-16">
          {groups.map((group, gi) => {
            const [big, ...small] = group;
            const flip = gi % 2 === 1;
            return (
              <div key={gi} className="grid gap-10 md:grid-cols-12 md:gap-8">
                <Reveal className={small.length ? `md:col-span-7 ${flip ? "md:order-2" : ""}` : "md:col-span-12"}>
                  <Figure
                    item={big}
                    className={small.length ? "aspect-[4/5] md:aspect-[5/6]" : "aspect-[4/3] md:aspect-[21/9]"}
                    sizes={small.length ? "(min-width:768px) 58vw, 100vw" : "100vw"}
                  />
                </Reveal>
                {small.length > 0 && (
                  <div className={`flex flex-col gap-10 md:col-span-5 md:gap-8 ${flip ? "md:order-1" : "md:pt-24"}`}>
                    {small.map((item, i) => (
                      <Reveal key={i} delay={150 * (i + 1)}>
                        <Figure item={item} className="aspect-[4/3]" sizes="(min-width:768px) 40vw, 100vw" />
                      </Reveal>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Figure({
  item,
  className,
  sizes,
}: {
  item: { media?: Media; caption: string };
  className: string;
  sizes: string;
}) {
  return (
    <figure>
      <Photo media={item.media} alt={item.caption || "Espacio de la cabaña"} className={className} sizes={sizes} />
      {item.caption && <figcaption className="label mt-4 text-bosque/70">{item.caption}</figcaption>}
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* 6. Dos ríos                                                          */
/* ------------------------------------------------------------------ */
export function Rivers({ c, coilaco, liucura }: { c: Content; coilaco?: Media; liucura?: Media }) {
  const River = ({ name, text, media, delay }: { name: string; text: string; media?: Media; delay: number }) => (
    <Reveal delay={delay} className="text-center">
      <div className="aspect-[3/4] overflow-hidden">
        <Parallax speed={0.06}>
          <Photo media={media} alt={name} className="aspect-[3/4] w-full scale-[1.14]" dark sizes="(min-width:768px) 38vw, 100vw" />
        </Parallax>
      </div>
      <h3 className="label mt-8 !text-[0.8rem] text-niebla">{t(name)}</h3>
      <p className="display mx-auto mt-4 max-w-xs text-2xl text-niebla/80 italic">{text}</p>
    </Reveal>
  );

  return (
    <section className="relative overflow-hidden bg-bosque px-6 py-24 text-niebla md:py-36">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <p className="label text-salvia-claro/80">{c.rivers_label}</p>
          </Reveal>
          <Reveal delay={120}>
            <h2 className="display mt-5 text-4xl md:text-6xl">{t(c.rivers_title)}</h2>
          </Reveal>
        </div>

        <div className="mt-16 grid items-center gap-16 md:mt-24 md:grid-cols-[1fr_auto_1fr] md:gap-10">
          <River name={c.coilaco_name} text={c.coilaco_text} media={coilaco} delay={0} />
          <Reveal delay={250} className="hidden md:block">
            <RiversMerge className="h-72 w-36 text-salvia-claro/50" />
          </Reveal>
          <River name={c.liucura_name} text={c.liucura_text} media={liucura} delay={150} />
        </div>

        <Reveal className="mt-20 text-center md:mt-28">
          <IconRiver size={30} className="mx-auto text-salvia-claro/60" />
          <p className="display mx-auto mt-6 max-w-2xl text-3xl md:text-[2.6rem]">{t(c.rivers_closing)}</p>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 7. Entorno                                                           */
/* ------------------------------------------------------------------ */
export function Surroundings({ c, media }: { c: Content; media?: Media }) {
  return (
    <section id="entorno" className="scroll-mt-20 py-24 md:py-32">
      <Reveal className="px-0 md:px-6">
        <Photo
          media={media}
          alt="Bosque nativo y volcán nevado"
          className="mx-auto aspect-[4/3] w-full max-w-7xl md:aspect-[21/9]"
          sizes="100vw"
        />
      </Reveal>
      <div className="mx-auto mt-14 grid max-w-5xl gap-8 px-6 md:mt-20 md:grid-cols-[1fr_1.4fr] md:gap-16">
        <Reveal>
          <SectionLabel>{c.area_label}</SectionLabel>
          <h2 className="display mt-5 text-4xl md:text-5xl">{t(c.area_title)}</h2>
        </Reveal>
        <Reveal delay={150}>
          <p className="text-bosque/80 md:pt-10 md:text-lg">{c.area_text}</p>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 8. Comodidades                                                       */
/* ------------------------------------------------------------------ */
const AMENITIES = [
  { label: "Wifi", Icon: IconWifi },
  { label: "Cocina equipada", Icon: IconKitchen },
  { label: "Refrigerador", Icon: IconFridge },
  { label: "Estacionamiento gratis", Icon: IconParking },
  { label: "TV", Icon: IconTv },
  { label: "Secador de pelo", Icon: IconDryer },
  { label: "Acceso al río", Icon: IconRiver },
  { label: "Llegada autónoma", Icon: IconKey },
];

export function Amenities() {
  return (
    <section className="bg-salvia-claro/50 px-6 py-24 md:py-32">
      <div className="mx-auto max-w-4xl">
        <Reveal className="text-center">
          <SectionLabel>Comodidades</SectionLabel>
          <h2 className="display mt-5 text-4xl md:text-5xl">Lo necesario, nada más</h2>
        </Reveal>
        <Reveal delay={150}>
          <ul className="mt-14 grid gap-x-16 sm:grid-cols-2 md:mt-20">
            {AMENITIES.map(({ label, Icon }) => (
              <li key={label} className="flex items-center gap-5 border-b border-bosque/10 py-5">
                <Icon size={26} className="shrink-0 text-bosque" />
                <span>{label}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 9. Tarifas y promociones                                             */
/* ------------------------------------------------------------------ */
export function Rates({ c, promos }: { c: Content; promos: Promo[] }) {
  const price = formatCLP(c.base_rate);
  const fmtDate = (d: string) =>
    new Date(`${d}T12:00:00`).toLocaleDateString("es-CL", { day: "numeric", month: "long" });

  return (
    <section className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-5xl">
        <Reveal className="text-center">
          <SectionLabel>{t(c.rates_title)}</SectionLabel>
          {price && (
            <p className="mt-8">
              <span className="label mr-3 text-bosque/60">Desde</span>
              <span className="display text-6xl md:text-7xl">{price}</span>
              <span className="label ml-3 text-bosque/60">por noche</span>
            </p>
          )}
          <span className="mx-auto mt-8 block h-px w-16 bg-miel/70" aria-hidden />
          <p className="mx-auto mt-8 max-w-md text-bosque/70">{c.rates_note}</p>
        </Reveal>

        {promos.length > 0 && (
          <ul className="mt-16 grid gap-6 md:mt-20 md:grid-cols-2 lg:grid-cols-3">
            {promos.map((p, i) => (
              <Reveal as="li" key={p.id} delay={i * 120} className="flex flex-col rounded-[4px] border border-miel/30 bg-salvia-claro p-8">
                {p.highlight && <span className="label text-miel">{p.highlight}</span>}
                <h3 className="display mt-3 text-3xl">{t(p.title)}</h3>
                {p.description && <p className="mt-4 text-[16px] text-bosque/75">{p.description}</p>}
                {p.valid_until && (
                  <p className="mt-auto pt-6">
                    <span className="block h-px w-10 bg-miel/60" />
                    <span className="label mt-4 block !text-[0.62rem] text-bosque/60">Hasta el {fmtDate(p.valid_until)}</span>
                  </p>
                )}
              </Reveal>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 10. Anfitrión y reseñas                                              */
/* ------------------------------------------------------------------ */
export function HostAndReviews({ c, hostPhoto, reviews }: { c: Content; hostPhoto?: Media; reviews: Review[] }) {
  const rating = Number(String(c.host_rating).replace(",", ".")) || 5;
  return (
    <section className="px-6 pb-24 md:pb-32">
      <div className="mx-auto max-w-5xl">
        <Reveal className="rounded-[4px] bg-salvia-claro px-8 py-12 md:px-16 md:py-16">
          <div className="flex flex-col items-center gap-10 text-center md:flex-row md:items-start md:text-left">
            <Photo
              media={hostPhoto}
              alt={`${c.host_name}, anfitrión`}
              className={`h-32 w-32 shrink-0 rounded-full md:h-40 md:w-40 ${hostPhoto ? "" : "!bg-niebla"}`}
              sizes="160px"
            />
            <div className="flex-1">
              <p className="label text-salvia">Anfitrión</p>
              <h2 className="display mt-3 text-4xl md:text-5xl">{t(`${c.host_name}, tu anfitrión`)}</h2>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 md:justify-start">
                <Stars value={rating} />
                <span className="text-[15px] text-bosque/75">
                  {c.host_rating} · {c.host_reviews} reseñas
                </span>
                <span className="hidden h-3 w-px bg-miel/50 sm:block" aria-hidden />
                <span className="text-[15px] text-bosque/75">{c.host_response}</span>
              </div>
              <blockquote className="display mt-8 text-2xl leading-snug italic md:text-[1.75rem]">
                “{c.host_quote}”
              </blockquote>
            </div>
          </div>
        </Reveal>

        {reviews.length > 0 && (
          <ul className="mt-16 grid gap-x-12 gap-y-14 md:mt-20 md:grid-cols-2">
            {reviews.slice(0, 6).map((r, i) => (
              <Reveal as="li" key={r.id} delay={(i % 2) * 140} className="border-t border-miel/30 pt-8">
                <Stars value={r.rating} size={13} />
                <p className="mt-5 text-bosque/85">{r.comment}</p>
                <p className="label mt-5 text-bosque/60">
                  {r.name}
                  {r.stay_date ? ` · ${r.stay_date}` : ""}
                </p>
              </Reveal>
            ))}
          </ul>
        )}

        <Reveal className="mt-14 text-center">
          <ReviewModal />
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 11. Info útil y reserva                                              */
/* ------------------------------------------------------------------ */
export function Booking({ c }: { c: Content }) {
  const info = [
    { text: c.info_checkin, Icon: IconClock },
    { text: c.info_checkout, Icon: IconMoon },
    { text: c.info_arrival, Icon: IconKey },
  ].filter((i) => i.text);

  const secondary = [
    c.airbnb_url && { href: c.airbnb_url, label: "Airbnb" },
    c.booking_url && { href: c.booking_url, label: "Booking" },
    c.email && { href: `mailto:${c.email}`, label: "Correo" },
  ].filter(Boolean) as { href: string; label: string }[];

  return (
    <section id="reservar" className="scroll-mt-20 px-6 pb-28 md:pb-40">
      <Reveal className="mx-auto max-w-5xl">
        <ul className="flex flex-col items-center justify-center gap-6 border-y border-bosque/10 py-8 md:flex-row md:gap-12">
          {info.map(({ text, Icon }) => (
            <li key={text} className="flex items-center gap-3 text-[16px] text-bosque/85">
              <Icon size={22} className="text-salvia" />
              {text}
            </li>
          ))}
        </ul>
      </Reveal>

      <div className="mx-auto mt-28 max-w-3xl text-center md:mt-40">
        <Reveal>
          <SectionLabel>Reservar</SectionLabel>
        </Reveal>
        <Reveal delay={150}>
          <h2 className="display mt-8 text-[2.6rem] leading-[1.15] sm:text-6xl md:text-7xl">
            <WithBrush text={`*${t(c.closing_title).replace(/\*/g, "")}*`} large />
          </h2>
        </Reveal>
        <Reveal delay={300}>
          <a
            href={whatsappLink(c.whatsapp, c.whatsapp_message)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary mt-14 !px-9 !py-5"
          >
            <IconWhatsapp size={20} />
            {c.closing_cta}
          </a>
        </Reveal>
        {secondary.length > 0 && (
          <Reveal delay={420}>
            <p className="mt-8 flex flex-wrap items-center justify-center gap-6">
              <span className="label text-bosque/50">También en</span>
              {secondary.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="label inline-flex items-center gap-2 border-b border-bosque/20 pb-1 text-bosque transition-colors duration-[350ms] hover:border-miel hover:text-miel"
                >
                  {s.label}
                  <IconArrow size={14} />
                </a>
              ))}
            </p>
          </Reveal>
        )}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 12. Footer                                                           */
/* ------------------------------------------------------------------ */
export function Footer({ c }: { c: Content }) {
  const ig = c.instagram.replace(/^@/, "").trim();
  return (
    <footer className="bg-carbon px-6 pt-20 pb-28 text-niebla/80 md:pb-16">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[auto_1fr_1.2fr] md:items-center md:gap-16">
        <Logo variant="white" size={96} />
        <div className="space-y-5">
          <p className="label text-niebla/80">{c.location_text}</p>
          {ig && (
            <a
              href={`https://instagram.com/${ig}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 text-[15px] transition-colors duration-[350ms] hover:text-miel"
            >
              <IconInstagram size={22} />@{ig}
            </a>
          )}
        </div>
        <div className="overflow-hidden rounded-[4px] border border-niebla/10">
          <iframe
            title="Mapa de ubicación"
            src={`https://www.google.com/maps?q=${encodeURIComponent(c.map_query)}&z=12&output=embed`}
            className="map-gray block h-48 w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
      <p className="mx-auto mt-16 max-w-6xl border-t border-niebla/10 pt-8 text-[13px] text-niebla/40">
        © {new Date().getFullYear()} Cabaña El Hualle
      </p>
    </footer>
  );
}

export type { SiteData };
