"use client";

import { useRef, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { revalidateSite } from "@/app/admin/actions";
import { compressImage, formatBytes, TARGET_SIZE_KB } from "@/utils/imageCompression";
import { MEDIA_SECTIONS, type Media, type MediaSection } from "@/lib/content";
import { Card, Field, NoticeText, dangerBtn, inputClass, smallBtn, useNotice } from "./ui";

const BUCKET = "cabana-media";

type Job = {
  id: string;
  name: string;
  status: "comprimiendo" | "subiendo" | "listo" | "error";
  original: number;
  compressed?: number;
  dims?: string;
  error?: string;
};

const SECTION_HINTS: Record<MediaSection, string> = {
  hero: "Se usa la primera foto. Ideal horizontal, la cabaña entre los robles.",
  espacios:
    "Recorrido por la casa, en el orden de la lista: living, cocina, estufa, cocina-living, tres dormitorios, baño y terraza. El pie de foto se muestra bajo cada imagen.",
  afuera: "Tres fotos en fila: quincho, juegos y la cabaña de noche. La tercera se muestra más grande.",
  coilaco: "Se usa la primera foto, vertical.",
  liucura: "Se usa la primera foto, vertical.",
  entorno: "Se usa la primera foto, a todo el ancho bajo Los ríos. Ideal horizontal.",
  anfitrion: "Se usa la primera foto, se recorta en círculo.",
};

export default function PhotosManager({ initial }: { initial: Media[] }) {
  const [media, setMedia] = useState<Media[]>(initial);
  const [section, setSection] = useState<MediaSection>("espacios");
  const [jobs, setJobs] = useState<Job[]>([]);
  const [notice, setNotice] = useNotice();
  const inputRef = useRef<HTMLInputElement>(null);
  const supabase = createClient();

  const updateJob = (id: string, patch: Partial<Job>) =>
    setJobs((js) => js.map((j) => (j.id === id ? { ...j, ...patch } : j)));

  async function onFiles(files: FileList | null) {
    if (!files?.length) return;
    const list = Array.from(files);
    const targetSection = section;
    const newJobs: Job[] = list.map((f) => ({
      id: crypto.randomUUID(),
      name: f.name,
      status: "comprimiendo",
      original: f.size,
    }));
    setJobs((js) => [...newJobs, ...js]);

    let order = media.filter((m) => m.section === targetSection).length;
    let uploaded = 0;

    for (let i = 0; i < list.length; i++) {
      const file = list[i];
      const job = newJobs[i];
      try {
        const result = await compressImage(file);
        updateJob(job.id, {
          status: "subiendo",
          compressed: result.compressedSize,
          dims: `${result.width}×${result.height}`,
        });

        const path = `${targetSection}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}-${result.file.name}`;
        const { error: upErr } = await supabase.storage.from(BUCKET).upload(path, result.file, {
          contentType: "image/webp",
          cacheControl: "31536000",
          upsert: false,
        });
        if (upErr) throw upErr;

        const { data: pub } = supabase.storage.from(BUCKET).getPublicUrl(path);
        const { data: row, error: dbErr } = await supabase
          .from("media")
          .insert({
            section: targetSection,
            path,
            url: pub.publicUrl,
            caption: "",
            alt: "",
            sort_order: order++,
            original_size: result.originalSize,
            compressed_size: result.compressedSize,
            width: result.width || null,
            height: result.height || null,
          })
          .select()
          .single();
        if (dbErr) {
          await supabase.storage.from(BUCKET).remove([path]);
          throw dbErr;
        }
        setMedia((ms) => [...ms, row as Media]);
        updateJob(job.id, { status: "listo" });
        uploaded++;
      } catch (err) {
        updateJob(job.id, { status: "error", error: err instanceof Error ? err.message : "Error desconocido" });
      }
    }

    if (inputRef.current) inputRef.current.value = "";
    if (uploaded) {
      await revalidateSite();
      setNotice({ kind: "ok", text: `${uploaded} foto(s) publicada(s)` });
    }
  }

  async function saveCaption(m: Media, caption: string, alt: string) {
    if (caption === m.caption && alt === m.alt) return;
    const { error } = await supabase.from("media").update({ caption, alt }).eq("id", m.id);
    if (error) return setNotice({ kind: "error", text: error.message });
    setMedia((ms) => ms.map((x) => (x.id === m.id ? { ...x, caption, alt } : x)));
    await revalidateSite();
    setNotice({ kind: "ok", text: "Pie de foto guardado" });
  }

  async function move(sec: MediaSection, index: number, dir: -1 | 1) {
    const items = media.filter((m) => m.section === sec).sort((a, b) => a.sort_order - b.sort_order);
    const j = index + dir;
    if (j < 0 || j >= items.length) return;
    [items[index], items[j]] = [items[j], items[index]];
    const reordered = items.map((m, i) => ({ ...m, sort_order: i }));
    const changed = reordered.filter((m) => media.find((x) => x.id === m.id)?.sort_order !== m.sort_order);

    setMedia((ms) => ms.map((m) => reordered.find((r) => r.id === m.id) ?? m));
    const results = await Promise.all(
      changed.map((m) => supabase.from("media").update({ sort_order: m.sort_order }).eq("id", m.id))
    );
    const failed = results.find((r) => r.error);
    if (failed?.error) return setNotice({ kind: "error", text: failed.error.message });
    await revalidateSite();
    setNotice({ kind: "ok", text: "Orden actualizado" });
  }

  async function remove(m: Media) {
    if (!window.confirm("¿Eliminar esta foto? No se puede deshacer.")) return;
    const { error } = await supabase.from("media").delete().eq("id", m.id);
    if (error) return setNotice({ kind: "error", text: error.message });
    await supabase.storage.from(BUCKET).remove([m.path]);
    setMedia((ms) => ms.filter((x) => x.id !== m.id));
    await revalidateSite();
    setNotice({ kind: "ok", text: "Foto eliminada" });
  }

  return (
    <div className="space-y-8">
      <Card title="Subir fotos" actions={<NoticeText notice={notice} />}>
        <div className="grid gap-5 md:grid-cols-[1fr_1.4fr] md:items-end">
          <Field label="Sección" help={SECTION_HINTS[section]}>
            <select className={inputClass} value={section} onChange={(e) => setSection(e.target.value as MediaSection)}>
              {MEDIA_SECTIONS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
          </Field>
          <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-[4px] border border-dashed border-salvia/60 bg-salvia-claro/40 px-6 py-8 text-center transition-colors duration-300 hover:bg-salvia-claro">
            <span className="label text-bosque">Elegir imágenes</span>
            <span className="text-[13px] text-bosque/60">
              Se convierten a WebP (máx. 1920 px, objetivo bajo {TARGET_SIZE_KB} KB) antes de subir
            </span>
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              multiple
              className="sr-only"
              onChange={(e) => onFiles(e.target.files)}
            />
          </label>
        </div>

        {jobs.length > 0 && (
          <ul className="mt-6 divide-y divide-bosque/10 text-[14px]">
            {jobs.map((j) => {
              const saving = j.compressed ? Math.max(0, Math.round((1 - j.compressed / j.original) * 100)) : 0;
              return (
                <li key={j.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
                  <span className="max-w-[50%] truncate">{j.name}</span>
                  <span className="flex flex-wrap items-center gap-3 text-bosque/70">
                    <span>{formatBytes(j.original)}</span>
                    {j.compressed !== undefined && (
                      <>
                        <span aria-hidden>→</span>
                        <span className="font-medium text-bosque">{formatBytes(j.compressed)}</span>
                        <span className="text-salvia">−{saving}%</span>
                        {j.dims && <span className="text-bosque/50">{j.dims}</span>}
                      </>
                    )}
                    <span
                      className={`label !text-[0.6rem] ${
                        j.status === "error" ? "text-[#9a4b3c]" : j.status === "listo" ? "text-salvia" : "text-miel"
                      }`}
                      title={j.error}
                    >
                      {j.status}
                    </span>
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </Card>

      {MEDIA_SECTIONS.map((s) => {
        const items = media.filter((m) => m.section === s.id).sort((a, b) => a.sort_order - b.sort_order);
        return (
          <Card key={s.id} title={`${s.label} (${items.length})`}>
            {items.length === 0 ? (
              <p className="text-bosque/70">Sin fotos propias: el sitio muestra las fotos incluidas por defecto. Al subir la primera, reemplaza a esas en esta sección.</p>
            ) : (
              <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((m, i) => (
                  <PhotoItem
                    key={m.id}
                    media={m}
                    first={i === 0}
                    last={i === items.length - 1}
                    onUp={() => move(s.id, i, -1)}
                    onDown={() => move(s.id, i, 1)}
                    onDelete={() => remove(m)}
                    onSave={(caption, alt) => saveCaption(m, caption, alt)}
                  />
                ))}
              </ul>
            )}
          </Card>
        );
      })}
    </div>
  );
}

function PhotoItem({
  media,
  first,
  last,
  onUp,
  onDown,
  onDelete,
  onSave,
}: {
  media: Media;
  first: boolean;
  last: boolean;
  onUp: () => void;
  onDown: () => void;
  onDelete: () => void;
  onSave: (caption: string, alt: string) => void;
}) {
  const [caption, setCaption] = useState(media.caption);
  const [alt, setAlt] = useState(media.alt);
  const dirty = caption !== media.caption || alt !== media.alt;

  return (
    <li className="flex flex-col gap-3">
      <div className="relative aspect-[4/3] overflow-hidden rounded-[4px] bg-salvia-claro">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={media.url} alt={media.alt || media.caption} className="h-full w-full object-cover" loading="lazy" />
        {first && <span className="label absolute left-2 top-2 rounded-[4px] bg-niebla/90 px-2 py-1 !text-[0.55rem]">Principal</span>}
      </div>
      {media.compressed_size && (
        <p className="text-[12px] text-bosque/50">
          {media.original_size ? `${formatBytes(media.original_size)} → ` : ""}
          {formatBytes(media.compressed_size)} WebP
        </p>
      )}
      <input
        className={inputClass}
        placeholder="Pie de foto (una línea)"
        value={caption}
        maxLength={80}
        onChange={(e) => setCaption(e.target.value)}
      />
      <input
        className={inputClass}
        placeholder="Texto alternativo (accesibilidad)"
        value={alt}
        maxLength={160}
        onChange={(e) => setAlt(e.target.value)}
      />
      <div className="flex flex-wrap gap-2">
        {dirty && (
          <button type="button" className="btn btn-primary !px-3 !py-1.5" onClick={() => onSave(caption.trim(), alt.trim())}>
            Guardar
          </button>
        )}
        <button type="button" className={smallBtn} onClick={onUp} disabled={first} aria-label="Subir en el orden">
          ↑
        </button>
        <button type="button" className={smallBtn} onClick={onDown} disabled={last} aria-label="Bajar en el orden">
          ↓
        </button>
        <button type="button" className={`${dangerBtn} ml-auto`} onClick={onDelete}>
          Eliminar
        </button>
      </div>
    </li>
  );
}
