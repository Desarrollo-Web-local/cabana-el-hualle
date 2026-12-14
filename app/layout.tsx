import type { Metadata, Viewport } from "next";
import { Fraunces, Hanken_Grotesk } from "next/font/google";
import { SITE } from "@/lib/site";
import "./globals.css";

// Tipografías: Fraunces (serif de trazo suave, con eje "SOFT" que redondea las terminaciones) en títulos
// y Hanken Grotesk, sans humanista y sobria, en el texto
const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["SOFT", "opsz"],
  variable: "--font-fraunces",
  display: "swap",
});

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
  display: "swap",
});

const title = "Cabaña El Hualle, Pichares, Pucón";
const description =
  "Casa de madera entre robles en Pichares, Pucón, donde se encuentran los ríos Coilaco y Liucura. Para 5 personas, con quincho, acceso al río y llegada autónoma.";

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
  themeColor: "#082217",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-CL" className={`${fraunces.variable} ${hanken.variable}`} suppressHydrationWarning>
      <head>
        {/* Marca que hay JS antes de pintar: sin JS los ríos se ven completos, sin animación */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
