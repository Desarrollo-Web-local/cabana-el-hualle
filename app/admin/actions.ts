"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

/** Regenera la landing tras un cambio en el panel (solo administradores) */
export async function revalidateSite() {
  const supabase = await createClient();
  const { data: isAdmin } = await supabase.rpc("is_admin");
  if (!isAdmin) return { ok: false };
  revalidatePath("/");
  return { ok: true };
}
