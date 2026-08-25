"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { supabaseConfigured } from "@/lib/supabase/is-configured";

const EROARE_NECONFIGURAT = "Supabase nu e conectat încă — vezi .env.local.example.";

export async function autentifica(formData: FormData) {
  if (!supabaseConfigured) {
    redirect(`/login?eroare=${encodeURIComponent(EROARE_NECONFIGURAT)}`);
  }

  const email = String(formData.get("email") ?? "");
  const parola = String(formData.get("parola") ?? "");

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password: parola });

  if (error) {
    redirect(`/login?eroare=${encodeURIComponent(error.message)}`);
  }
  redirect("/dashboard");
}

export async function inregistreaza(formData: FormData) {
  if (!supabaseConfigured) {
    redirect(`/inregistrare?eroare=${encodeURIComponent(EROARE_NECONFIGURAT)}`);
  }

  const email = String(formData.get("email") ?? "");
  const parola = String(formData.get("parola") ?? "");

  const supabase = await createClient();
  const { error } = await supabase.auth.signUp({ email, password: parola });

  if (error) {
    redirect(`/inregistrare?eroare=${encodeURIComponent(error.message)}`);
  }
  redirect("/login?mesaj=verifica-email");
}

export async function delogheaza() {
  if (!supabaseConfigured) {
    redirect("/login");
  }

  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}
