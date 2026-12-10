"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { revalidateSite } from "@/app/admin/actions";
import type { Promo } from "@/lib/content";
import { Card, Field, NoticeText, dangerBtn, inputClass, smallBtn, useNotice } from "./ui";

const empty = { title: "", description: "", highlight: "", valid_until: "" };

export default function PromosManager({ initial }: { initial: Promo[] }) {
  const [promos, setPromos] = useState<Promo[]>(initial);
  const [draft, setDraft] = useState(empty);
  const [editing, setEditing] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useNotice();
  const supabase = createClient();

  async function done(text: string) {
    await revalidateSite();
    setNotice({ kind: "ok", text });
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!draft.title.trim()) return setNotice({ kind: "error", text: "La promoción necesita un título" });
    setBusy(true);
    const payload = {
      title: draft.title.trim(),
      description: draft.description.trim(),
      highlight: draft.highlight.trim(),
      valid_until: draft.valid_until || null,
    };
    if (editing) {
      const { data, error } = await supabase.from("pricing_promos").update(payload).eq("id", editing).select().single();
      setBusy(false);
      if (error) return setNotice({ kind: "error", text: error.message });
      setPromos((ps) => ps.map((p) => (p.id === editing ? (data as Promo) : p)));
      setEditing(null);
      setDraft(empty);
      return done("Promoción actualizada");
    }
    const { data, error } = await supabase
      .from("pricing_promos")
      .insert({ ...payload, active: true, sort_order: promos.length })
      .select()
      .single();
    setBusy(false);
    if (error) return setNotice({ kind: "error", text: error.message });
    setPromos((ps) => [...ps, data as Promo]);
    setDraft(empty);
    done("Promoción creada y activa");
  }

  async function toggle(p: Promo) {
    const { error } = await supabase.from("pricing_promos").update({ active: !p.active }).eq("id", p.id);
    if (error) return setNotice({ kind: "error", text: error.message });
    setPromos((ps) => ps.map((x) => (x.id === p.id ? { ...x, active: !p.active } : x)));
    done(p.active ? "Promoción desactivada" : "Promoción activada");
  }

  async function remove(p: Promo) {
    if (!window.confirm(`¿Eliminar la promoción "${p.title}"?`)) return;
    const { error } = await supabase.from("pricing_promos").delete().eq("id", p.id);
    if (error) return setNotice({ kind: "error", text: error.message });
    setPromos((ps) => ps.filter((x) => x.id !== p.id));
    done("Promoción eliminada");
  }

  function edit(p: Promo) {
    setEditing(p.id);
    setDraft({ title: p.title, description: p.description, highlight: p.highlight, valid_until: p.valid_until ?? "" });
  }

  return (
    <Card title="Promociones" actions={<NoticeText notice={notice} />}>
      {promos.length === 0 ? (
        <p className="text-bosque/60">Aún no hay promociones.</p>
      ) : (
        <ul className="divide-y divide-bosque/10">
          {promos.map((p) => (
            <li key={p.id} className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div className={p.active ? "" : "opacity-50"}>
                <p className="font-medium">
                  {p.title}
                  {p.highlight && <span className="ml-2 text-[13px] text-miel">{p.highlight}</span>}
                </p>
                <p className="text-[14px] text-bosque/60">
                  {p.active ? "Activa" : "Inactiva"}
                  {p.valid_until ? ` · hasta ${p.valid_until}` : ""}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button type="button" className={smallBtn} onClick={() => toggle(p)}>
                  {p.active ? "Desactivar" : "Activar"}
                </button>
                <button type="button" className={smallBtn} onClick={() => edit(p)}>
                  Editar
                </button>
                <button type="button" className={dangerBtn} onClick={() => remove(p)}>
                  Eliminar
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <form onSubmit={submit} className="mt-8 grid gap-5 border-t border-bosque/10 pt-8 md:grid-cols-2">
        <p className="label text-salvia md:col-span-2">{editing ? "Editar promoción" : "Nueva promoción"}</p>
        <Field label="Título">
          <input className={inputClass} value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} placeholder="Ej: Escapada de invierno" />
        </Field>
        <Field label="Destacado" help="Texto corto, ej: 15% dcto. o 3 noches por 2">
          <input className={inputClass} value={draft.highlight} onChange={(e) => setDraft({ ...draft, highlight: e.target.value })} />
        </Field>
        <div className="md:col-span-2">
          <Field label="Descripción">
            <textarea rows={2} className={inputClass} value={draft.description} onChange={(e) => setDraft({ ...draft, description: e.target.value })} />
          </Field>
        </div>
        <Field label="Válida hasta (opcional)">
          <input type="date" className={inputClass} value={draft.valid_until} onChange={(e) => setDraft({ ...draft, valid_until: e.target.value })} />
        </Field>
        <div className="flex items-end gap-3">
          <button type="submit" disabled={busy} className="btn btn-primary !py-3 disabled:opacity-50">
            {editing ? "Guardar cambios" : "Crear promoción"}
          </button>
          {editing && (
            <button type="button" className={smallBtn} onClick={() => { setEditing(null); setDraft(empty); }}>
              Cancelar
            </button>
          )}
        </div>
      </form>
    </Card>
  );
}
