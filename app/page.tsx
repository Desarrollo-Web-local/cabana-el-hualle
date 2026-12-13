import Nav from "@/components/landing/Nav";
import Hero from "@/components/landing/Hero";
import TrustBar from "@/components/landing/TrustBar";
import DateSearch from "@/components/landing/DateSearch";
import House from "@/components/landing/House";
import Mosaic from "@/components/landing/Mosaic";
import Location from "@/components/landing/Location";
import Rivers from "@/components/landing/Rivers";
import WhatsAppFab from "@/components/landing/WhatsAppFab";
import Reveal from "@/components/landing/Reveal";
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
import type { Media } from "@/lib/content";
import { getSiteData } from "@/lib/data";
import { siteFromContent } from "@/lib/content";
import { allPhotos, pickByFiles } from "@/lib/media";
import { HOUSE_PHOTOS, SITE, formatCLP } from "@/lib/site";

// Regenera cada 5 minutos; el panel /admin además fuerza la actualización al guardar
export const revalidate = 300;

export default async function Home() {
  const { content, media, promos, reviews } = await getSiteData();
  const site = siteFromContent(content);
  // Todas las fotos del sitio, en el orden del lightbox
  const photos = allPhotos(media);
  const indexOf = (m: Media) => photos.indexOf(m);
  // Collage de "La casa": living, estufa, cocina y cocina-living (o las que se suban en /admin)
  const housePhotos = pickByFiles(media.espacios, HOUSE_PHOTOS);
  const price = formatCLP(site.pricePerNight);

  return (
    <>
      <JsonLd site={site} />
      <Nav whatsapp={site.whatsapp} hostName={site.host.name} />
      <main>
        <Hero media={media.hero[0]} />
        <TrustBar site={site} />
        <DateSearch
          whatsapp={site.whatsapp}
          hostName={site.host.name}
          maxGuests={site.guests}
          minNights={site.minNights}
          price={price}
          airbnbUrl={site.airbnbUrl}
          cancellation={SITE.cancellation}
        />
        <LightboxProvider items={photos}>
          <House site={site} photos={housePhotos} indexOf={indexOf} />
          <Mosaic photos={photos} />
          <Services />
          <Rooms site={site} />
          <Rivers />
          <Location
            mapsUrl={site.mapsUrl}
            closing={media.entorno[0]}
            closingIndex={media.entorno[0] ? indexOf(media.entorno[0]) : undefined}
          />
          <Hosts site={site} photo={media.anfitrion[0]} />
          <Reviews site={site} reviews={reviews} />
          <Practical site={site} />
          <Instagram user={site.instagram} />
        </LightboxProvider>
        <FinalCta site={site} promos={promos} />
      </main>
      <Footer site={site} />
      <MobileBar price={price} />
      <WhatsAppFab whatsapp={site.whatsapp} hostName={site.host.name} />
      <Reveal />
    </>
  );
}
