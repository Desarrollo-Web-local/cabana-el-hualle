import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import AdminDashboard from "@/components/admin/AdminDashboard";
import SignOutButton from "@/components/admin/SignOutButton";
import type { Media, Promo, Review } from "@/lib/content";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  const { data: isAdmin } = await supabase.rpc("is_admin");
  if (!isAdmin) {
    return (
      <main className="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center gap-6 px-6 text-center">
        <h1 className="display text-4xl">Sin permisos de edición</h1>
        <p className="text-bosque/75">
          La cuenta {user.email} inició sesión, pero no está registrada como administradora. Agrégala a la tabla
          <code className="mx-1 rounded bg-salvia-claro px-1.5">admins</code>
          desde Supabase (ver <code>supabase/schema.sql</code>).
        </p>
        <SignOutButton />
      </main>
    );
  }

  const [content, promos, reviews, media] = await Promise.all([
    supabase.from("site_content").select("key, value"),
    supabase.from("pricing_promos").select("*").order("sort_order").order("created_at"),
    supabase.from("reviews").select("*").order("created_at", { ascending: false }),
    supabase.from("media").select("*").order("sort_order").order("created_at"),
  ]);

  return (
    <AdminDashboard
      email={user.email ?? ""}
      initialContent={Object.fromEntries((content.data ?? []).map((r) => [r.key, r.value]))}
      initialPromos={(promos.data ?? []) as Promo[]}
      initialReviews={(reviews.data ?? []) as Review[]}
      initialMedia={(media.data ?? []) as Media[]}
    />
  );
}
