import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Young_Serif } from "next/font/google";
import { SITE } from "@/lib/site";
import "./globals.css";

const youngSerif = Young_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-young-serif",
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-instrument-sans",
  display: "swap",
});

const title = "Cabaña El Hualle, Pichare, Pucón";
const description =
  "Casa de madera entre robles en Pichare, Pucón, donde se encuentran los ríos Coilaco y Liucura. Para 5 personas, con quincho, acceso al río y llegada autónoma.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title,
  description,
  alternates: { canonical: "/" },
  // La imagen sale de app/opengraph-image.jpg (portada recortada a 1200×630)
  openGraph: {
    title,
    description: "Donde se encuentran el Coilaco y el Liucura. Una casa de madera entre robles para bajar el ritmo.",
    url: "/",
    siteName: "Cabaña El Hualle",
    locale: "es_CL",
    type: "website",
  },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: "#1E2B25",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-CL" className={`${youngSerif.variable} ${instrumentSans.variable}`} suppressHydrationWarning>
      <head>
        {/* Marca que hay JS antes de pintar: sin JS los ríos se ven completos, sin animación */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
