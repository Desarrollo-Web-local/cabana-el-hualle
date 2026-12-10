"use client";

import { useMemo, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { revalidateSite } from "@/app/admin/actions";
import { CONTENT_GROUPS } from "@/lib/content";
import { Card, Field, NoticeText, inputClass, useNotice } from "./ui";

const GROUP_SETS = {
  textos: ["hero", "bienvenida", "cifras", "espacios", "rios", "entorno", "anfitrion", "info"],
  contacto: ["contacto"],
  tarifas: ["tarifas"],
} as const;

export default function ContentEditor({
  initial,
  groups,
}: {
  initial: Record<string, string>;
  groups: keyof typeof GROUP_SETS;
}) {
  const visible = useMemo(() => CONTENT_GROUPS.filter((g) => (GROUP_SETS[groups] as readonly string[]).includes(g.id)), [groups]);
  const keys = useMemo(() => visible.flatMap((g) => g.fields.map((f) => f.key)), [visible]);

  const startValues = () =>
    Object.fromEntries(visible.flatMap((g) => g.fields.map((f) => [f.key, initial[f.key] ?? f.default])));

  const [values, setValues] = useState<Record<string, string>>(startValues);
  const [saved, setSaved] = useState<Record<string, string>>(startValues);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useNotice();

  const dirty = keys.filter((k) => values[k] !== saved[k]);

  async function save() {
    if (!dirty.length) return;
    setSaving(true);
    const supabase = createClient();
    const rows = dirty.map((key) => ({ key, value: values[key].trim(), updated_at: new Date().toISOString() }));
    const { error } = await supabase.from("site_content").upsert(rows, { onConflict: "key" });
    setSaving(false);
    if (error) return setNotice({ kind: "error", text: `No se pudo guardar: ${error.message}` });
    setSaved((s) => ({ ...s, ...Object.fromEntries(rows.map((r) => [r.key, r.value])) }));
    await revalidateSite();
    setNotice({ kind: "ok", text: "Cambios publicados" });
  }

  return (
    <div className="space-y-8">
      {visible.map((group) => (
        <Card key={group.id} title={group.title}>
          <div className="grid gap-5 md:grid-cols-2">
            {group.fields.map((f) => (
              <div key={f.key} className={f.type === "textarea" ? "md:col-span-2" : ""}>
                <Field label={f.label} help={f.help}>
                  {f.type === "textarea" ? (
                    <textarea
                      rows={3}
                      className={inputClass}
                      value={values[f.key]}
                      onChange={(e) => setValues((v) => ({ ...v, [f.key]: e.target.value }))}
                    />
                  ) : (
                    <input
                      type={f.type === "number" ? "text" : f.type}
                      inputMode={f.type === "number" ? "decimal" : undefined}
                      className={inputClass}
                      value={values[f.key]}
                      placeholder={f.type === "url" ? "https://" : undefined}
                      onChange={(e) => setValues((v) => ({ ...v, [f.key]: e.target.value }))}
                    />
                  )}
                </Field>
              </div>
            ))}
          </div>
        </Card>
      ))}

      <div className="sticky bottom-4 z-20 flex items-center justify-end gap-4 rounded-[4px] border border-bosque/10 bg-niebla/95 p-3 backdrop-blur-sm">
        <NoticeText notice={notice} />
        {dirty.length > 0 && <span className="text-[13px] text-bosque/55">{dirty.length} cambio(s) sin guardar</span>}
        <button type="button" onClick={save} disabled={saving || !dirty.length} className="btn btn-primary !py-3 disabled:opacity-40">
          {saving ? "Guardando…" : "Guardar"}
        </button>
      </div>
    </div>
  );
}
