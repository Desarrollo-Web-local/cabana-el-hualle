"use client";

import { useState } from "react";
import Logo from "@/components/Logo";
import SignOutButton from "./SignOutButton";
import ContentEditor from "./ContentEditor";
import PromosManager from "./PromosManager";
import PhotosManager from "./PhotosManager";
import ReviewsManager from "./ReviewsManager";
import type { Media, Promo, Review } from "@/lib/content";

const TABS = [
  { id: "textos", label: "Textos" },
  { id: "contacto", label: "Contacto" },
  { id: "tarifas", label: "Tarifas" },
  { id: "fotos", label: "Fotos" },
  { id: "resenas", label: "Reseñas" },
] as const;
type Tab = (typeof TABS)[number]["id"];

export default function AdminDashboard({
  email,
  initialContent,
  initialPromos,
  initialReviews,
  initialMedia,
}: {
  email: string;
  initialContent: Record<string, string>;
  initialPromos: Promo[];
  initialReviews: Review[];
  initialMedia: Media[];
}) {
  const [tab, setTab] = useState<Tab>("textos");
  const pending = initialReviews.filter((r) => !r.approved).length;

  return (
    <div className="pb-24">
      <header className="sticky top-0 z-30 border-b border-bosque/10 bg-niebla/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-3">
          <a href="/" target="_blank" className="flex items-center gap-3" title="Ver sitio">
            <Logo size={44} />
            <span className="label hidden text-bosque/70 sm:inline">Panel</span>
          </a>
          <div className="flex items-center gap-5">
            <span className="hidden text-[13px] text-bosque/50 md:inline">{email}</span>
            <SignOutButton />
          </div>
        </div>
        <nav className="mx-auto flex max-w-5xl gap-1 overflow-x-auto px-3" aria-label="Secciones del panel">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`label whitespace-nowrap border-b px-3 py-3 transition-colors duration-300 ${
                tab === t.id ? "border-salvia text-bosque" : "border-transparent text-bosque/50 hover:text-bosque"
              }`}
            >
              {t.label}
              {t.id === "resenas" && pending > 0 && (
                <span className="ml-2 rounded-full bg-miel px-1.5 py-0.5 text-[10px] tracking-normal text-white">{pending}</span>
              )}
            </button>
          ))}
        </nav>
      </header>

      <main className="mx-auto max-w-5xl px-5 pt-10">
        {/* Se mantienen montados para no perder cambios sin guardar al cambiar de pestaña */}
        <div hidden={tab !== "textos"}>
          <ContentEditor initial={initialContent} groups="textos" />
        </div>
        <div hidden={tab !== "contacto"}>
          <ContentEditor initial={initialContent} groups="contacto" />
        </div>
        <div hidden={tab !== "tarifas"}>
          <ContentEditor initial={initialContent} groups="tarifas" />
          <div className="mt-14">
            <PromosManager initial={initialPromos} />
          </div>
        </div>
        <div hidden={tab !== "fotos"}>
          <PhotosManager initial={initialMedia} />
        </div>
        <div hidden={tab !== "resenas"}>
          <ReviewsManager initial={initialReviews} />
        </div>
      </main>
    </div>
  );
}
