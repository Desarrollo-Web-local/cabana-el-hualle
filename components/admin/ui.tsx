"use client";

import { useState } from "react";

export const inputClass =
  "w-full rounded-[4px] border border-bosque/20 bg-white/70 px-3.5 py-2.5 text-[15px] text-bosque placeholder:text-bosque/35 transition-colors duration-300 focus:border-salvia focus:outline-none";

export function Card({ title, children, actions }: { title?: string; children: React.ReactNode; actions?: React.ReactNode }) {
  return (
    <section className="rounded-[4px] border border-bosque/10 bg-white/50 p-6 md:p-8">
      {(title || actions) && (
        <div className="mb-6 flex items-center justify-between gap-4">
          {title && <h2 className="display text-3xl">{title}</h2>}
          {actions}
        </div>
      )}
      {children}
    </section>
  );
}

export function Field({ label, help, children }: { label: string; help?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="label mb-2 block !text-[0.65rem] text-bosque/70">{label}</span>
      {children}
      {help && <span className="mt-1.5 block text-[13px] text-bosque/50">{help}</span>}
    </label>
  );
}

export type Notice = { kind: "ok" | "error"; text: string } | null;

export function useNotice() {
  const [notice, setNotice] = useState<Notice>(null);
  const show = (n: Notice) => {
    setNotice(n);
    if (n) window.setTimeout(() => setNotice((cur) => (cur === n ? null : cur)), 4000);
  };
  return [notice, show] as const;
}

export function NoticeText({ notice }: { notice: Notice }) {
  if (!notice) return null;
  return (
    <span role="status" className={`text-[14px] ${notice.kind === "ok" ? "text-salvia" : "text-[#9a4b3c]"}`}>
      {notice.text}
    </span>
  );
}

export const smallBtn =
  "rounded-[4px] border border-bosque/20 px-3 py-1.5 text-[13px] transition-colors duration-300 hover:border-miel hover:text-miel disabled:opacity-40 disabled:hover:border-bosque/20 disabled:hover:text-current";

export const dangerBtn =
  "rounded-[4px] border border-[#9a4b3c]/30 px-3 py-1.5 text-[13px] text-[#9a4b3c] transition-colors duration-300 hover:bg-[#9a4b3c] hover:text-white";
