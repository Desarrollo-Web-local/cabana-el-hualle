import Header from "@/components/landing/Header";
import MobileReserve from "@/components/landing/MobileReserve";
import {
  Amenities,
  Booking,
  Footer,
  Hero,
  HostAndReviews,
  Rates,
  Rivers,
  Spaces,
  Surroundings,
  Welcome,
} from "@/components/landing/Sections";
import { getSiteData } from "@/lib/data";

// Regenera cada 5 minutos; el panel /admin además fuerza la actualización al guardar
export const revalidate = 300;

export default async function Home() {
  const { content: c, media, promos, reviews } = await getSiteData();

  return (
    <>
      <Header />
      <main>
        <Hero c={c} media={media.hero[0]} />
        <Welcome c={c} />
        <Spaces c={c} media={media.espacios} />
        <Rivers c={c} coilaco={media.coilaco[0]} liucura={media.liucura[0]} />
        <Surroundings c={c} media={media.entorno[0]} />
        <Amenities />
        <Rates c={c} promos={promos} />
        <HostAndReviews c={c} hostPhoto={media.anfitrion[0]} reviews={reviews} />
        <Booking c={c} />
      </main>
      <Footer c={c} />
      <MobileReserve />
    </>
  );
}
