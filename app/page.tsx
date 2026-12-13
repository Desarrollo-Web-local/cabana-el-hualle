import Nav from "@/components/landing/Nav";
import Hero from "@/components/landing/Hero";
import TrustBar from "@/components/landing/TrustBar";
import DateSearch from "@/components/landing/DateSearch";
import House from "@/components/landing/House";
import Mosaic from "@/components/landing/Mosaic";
import Location from "@/components/landing/Location";
import Rooms from "@/components/landing/Rooms";
import Services from "@/components/landing/Services";
import Hosts from "@/components/landing/Hosts";
import Reviews from "@/components/landing/Reviews";
import Practical from "@/components/landing/Practical";
import Instagram from "@/components/landing/Instagram";
import FinalCta from "@/components/landing/FinalCta";
import Footer from "@/components/landing/Footer";
import MobileBar from "@/components/landing/MobileBar";
import JsonLd from "@/components/landing/JsonLd";
import { LightboxProvider } from "@/components/landing/Lightbox";
import { getSiteData } from "@/lib/data";
import { siteFromContent } from "@/lib/content";
import { allPhotos, pickByFiles } from "@/lib/media";
import { formatCLP } from "@/lib/site";

// Regenera cada 5 minutos; el panel /admin además fuerza la actualización al guardar
export const revalidate = 300;

export default async function Home() {
  const { content, media, promos, reviews } = await getSiteData();
  const site = siteFromContent(content);
  // Todas las fotos del sitio, en el orden del lightbox
  const photos = allPhotos(media);
  // Foto vertical del interior para "La casa" (la cocina, o la que se suba en /admin)
  const [housePhoto] = pickByFiles(media.espacios, ["cocina"]);

  return (
    <>
      <JsonLd site={site} />
      <Nav />
      <main>
        <Hero media={media.hero[0]} />
        <TrustBar site={site} />
        <DateSearch
          whatsapp={site.whatsapp}
          hostName={site.host.name}
          maxGuests={site.guests}
          minNights={site.minNights}
        />
        <LightboxProvider items={photos}>
          <House site={site} photo={housePhoto} photoIndex={housePhoto ? photos.indexOf(housePhoto) : undefined} />
          <Mosaic photos={photos} />
          <Rooms />
          <Services />
          <Location
            mapsUrl={site.mapsUrl}
            closing={media.entorno[0]}
            closingIndex={media.entorno[0] ? photos.indexOf(media.entorno[0]) : undefined}
          />
          <Hosts site={site} photo={media.anfitrion[0]} />
          <Reviews site={site} reviews={reviews} />
          <Practical site={site} />
          <Instagram user={site.instagram} />
        </LightboxProvider>
        <FinalCta site={site} promos={promos} />
      </main>
      <Footer site={site} />
      <MobileBar price={formatCLP(site.pricePerNight)} />
    </>
  );
}
