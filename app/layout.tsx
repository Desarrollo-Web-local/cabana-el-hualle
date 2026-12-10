import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Josefin_Sans, Manrope } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const josefin = Josefin_Sans({
  subsets: ["latin"],
  weight: ["300", "400"],
  variable: "--font-josefin",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Cabaña El Hualle · Pichare, Pucón",
  description:
    "Cabaña entre robles en Pichare, Pucón, donde se encuentran los ríos Coilaco y Liucura. Ven a desconectarte para conectarte con lo importante.",
  openGraph: {
    title: "Cabaña El Hualle · Pichare, Pucón",
    description: "Donde se encuentran el Coilaco y el Liucura",
    locale: "es_CL",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#F5F5F3",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-CL" className={`${cormorant.variable} ${josefin.variable} ${manrope.variable}`}>
      <body className="paper-grain">{children}</body>
    </html>
  );
}
