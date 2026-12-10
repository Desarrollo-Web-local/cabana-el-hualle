"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { revalidateSite } from "@/app/admin/actions";
import { Stars } from "@/components/Icons";
import type { Review } from "@/lib/content";
import { Card, NoticeText, dangerBtn, smallBtn, useNotice } from "./ui";

export default function ReviewsManager({ initial }: { initial: Review[] }) {
  const [reviews, setReviews] = useState<Review[]>(initial);
  const [notice, setNotice] = useNotice();
  const supabase = createClient();

  async function setApproved(r: Review, approved: boolean) {
    const { error } = await supabase.from("reviews").update({ approved }).eq("id", r.id);
    if (error) return setNotice({ kind: "error", text: error.message });
    setReviews((rs) => rs.map((x) => (x.id === r.id ? { ...x, approved } : x)));
    await revalidateSite();
    setNotice({ kind: "ok", text: approved ? "Reseña publicada" : "Reseña ocultada" });
  }

  async function remove(r: Review) {
    if (!window.confirm(`¿Eliminar la reseña de ${r.name}?`)) return;
    const { error } = await supabase.from("reviews").delete().eq("id", r.id);
    if (error) return setNotice({ kind: "error", text: error.message });
    setReviews((rs) => rs.filter((x) => x.id !== r.id));
    await revalidateSite();
    setNotice({ kind: "ok", text: "Reseña eliminada" });
  }

  const pending = reviews.filter((r) => !r.approved);
  const approved = reviews.filter((r) => r.approved);

  const List = ({ items, empty }: { items: Review[]; empty: string }) =>
    items.length === 0 ? (
      <p className="text-bosque/60">{empty}</p>
    ) : (
      <ul className="divide-y divide-bosque/10">
        {items.map((r) => (
          <li key={r.id} className="py-5">
            <div className="flex flex-wrap items-center gap-3">
              <Stars value={r.rating} size={13} />
              <span className="font-medium">{r.name}</span>
              <span className="text-[13px] text-bosque/50">
                {r.stay_date ? `${r.stay_date} · ` : ""}
                enviada el {new Date(r.created_at).toLocaleDateString("es-CL")}
              </span>
            </div>
            <p className="mt-3 whitespace-pre-line text-[15px] text-bosque/80">{r.comment}</p>
            <div className="mt-4 flex gap-2">
              {r.approved ? (
                <button type="button" className={smallBtn} onClick={() => setApproved(r, false)}>
                  Ocultar
                </button>
              ) : (
                <button type="button" className="btn btn-primary !px-4 !py-2" onClick={() => setApproved(r, true)}>
                  Aprobar
                </button>
              )}
              <button type="button" className={dangerBtn} onClick={() => remove(r)}>
                Eliminar
              </button>
            </div>
          </li>
        ))}
      </ul>
    );

  return (
    <div className="space-y-8">
      <Card title={`Pendientes (${pending.length})`} actions={<NoticeText notice={notice} />}>
        <List items={pending} empty="No hay reseñas esperando revisión." />
      </Card>
      <Card title={`Publicadas (${approved.length})`}>
        <List items={approved} empty="Todavía no hay reseñas publicadas." />
      </Card>
    </div>
  );
}
