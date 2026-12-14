import { AMENITIES, SITE, instagramUrl, timeOf, type Site } from "@/lib/site";

/**
 * Datos estructurados LodgingBusiness, armados con lib/site.ts y lo editado en /admin.
 * Sin aggregateRating a propósito: la calificación se muestra solo en la interfaz
 * (Google penaliza ratings auto-publicados por el propio negocio).
 */
export default function JsonLd({ site }: { site: Site }) {
  const ig = site.instagram.replace(/^@/, "").trim();
  const sameAs = [ig ? instagramUrl(ig) : "", site.airbnbUrl].filter(Boolean);

  const data = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    name: SITE.name,
    description:
      "Cabaña de madera entre bosque nativo en Pichares, Pucón, a 100 metros del río Liucura. Para 5 personas, con estufa a leña, quincho y llegada autónoma.",
    url: SITE.url,
    image: [`${SITE.url}/opengraph-image.jpg`, `${SITE.url}/fotos/portada-bosque.webp`],
    telephone: `+${site.whatsapp.replace(/\D/g, "")}`,
    priceRange: `Desde $${site.pricePerNight.toLocaleString("es-CL")} CLP por noche`,
    currenciesAccepted: "CLP",
    checkinTime: timeOf(site.checkin),
    checkoutTime: timeOf(site.checkout),
    numberOfRooms: site.bedrooms,
    address: {
      "@type": "PostalAddress",
      ...(SITE.streetAddress ? { streetAddress: SITE.streetAddress } : {}),
      addressLocality: SITE.city,
      addressRegion: SITE.region,
      addressCountry: SITE.country,
    },
    ...(SITE.geo ? { geo: { "@type": "GeoCoordinates", latitude: SITE.geo.lat, longitude: SITE.geo.lng } } : {}),
    hasMap: site.mapsUrl,
    amenityFeature: AMENITIES.map((a) => ({ "@type": "LocationFeatureSpecification", name: a.name, value: true })),
    ...(sameAs.length ? { sameAs } : {}),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
