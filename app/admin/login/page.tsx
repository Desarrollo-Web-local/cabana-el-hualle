"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import Logo from "@/components/Logo";

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setLoading(true);
    setError("");
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({
      email: String(form.get("email")),
      password: String(form.get("password")),
    });
    if (error) {
      setLoading(false);
      setError("Correo o contraseña incorrectos");
      return;
    }
    router.replace("/admin");
    router.refresh();
  }

  const field =
    "w-full rounded-[4px] border border-bosque/20 bg-white/60 px-4 py-3 text-[16px] focus:border-salvia focus:outline-none transition-colors duration-300";

  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <form onSubmit={onSubmit} className="w-full max-w-sm space-y-6">
        <div className="flex flex-col items-center text-center">
          <Logo size={88} />
          <p className="label mt-8 text-salvia">Panel de administración</p>
          <h1 className="display mt-3 text-4xl">Hola de nuevo</h1>
        </div>
        <label className="block">
          <span className="label mb-2 block text-bosque/70">Correo</span>
          <input name="email" type="email" required autoComplete="email" className={field} />
        </label>
        <label className="block">
          <span className="label mb-2 block text-bosque/70">Contraseña</span>
          <input name="password" type="password" required autoComplete="current-password" className={field} />
        </label>
        {error && <p className="text-sm text-[#9a4b3c]">{error}</p>}
        <button disabled={loading} className="btn btn-primary w-full disabled:opacity-60">
          {loading ? "Entrando…" : "Entrar"}
        </button>
        <p className="text-center">
          <a href="/" className="label text-bosque/50 hover:text-miel transition-colors duration-300">Volver al sitio</a>
        </p>
      </form>
    </main>
  );
}
