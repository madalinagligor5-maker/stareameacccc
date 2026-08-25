"use client";

import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";
import { toast } from "sonner";

const CONFIGURAT = Boolean(
  process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

export function GoogleButton() {
  async function autentificaCuGoogle() {
    if (!CONFIGURAT) {
      toast("Supabase nu e conectat încă — vezi .env.local.example.");
      return;
    }
    const supabase = createClient();
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/auth/callback` },
    });
  }

  return (
    <Button type="button" variant="outline" className="w-full rounded-2xl" onClick={autentificaCuGoogle}>
      Continuă cu Google
    </Button>
  );
}
