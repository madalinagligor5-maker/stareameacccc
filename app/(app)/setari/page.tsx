import { createClient } from "@/lib/supabase/server";
import { supabaseConfigured } from "@/lib/supabase/is-configured";
import { delogheaza } from "@/lib/auth-actions";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { PremiumCard } from "@/components/setari/premium-card";
import { NotificariToggle } from "@/components/setari/notificari-toggle";
import { DataExport } from "@/components/setari/data-export";
import { DevPremiumToggle } from "@/components/setari/dev-premium-toggle";
import { LogOut } from "lucide-react";

export default async function SetariPage() {
  const email = supabaseConfigured ? await getEmail() : null;

  return (
    <div className="space-y-7">
      <h1 className="font-display text-xl font-bold">Cont &amp; Setări</h1>

      <section className="space-y-2">
        <h2 className="text-sm font-semibold text-muted-foreground">Cont</h2>
        <div className="rounded-2xl border border-border bg-card p-4">
          <p className="text-sm font-medium">{email ?? "Neautentificat"}</p>
          {!supabaseConfigured && (
            <p className="mt-1 text-xs text-muted-foreground">
              Supabase nu e conectat încă — vezi .env.local.example.
            </p>
          )}
        </div>
      </section>

      <section className="space-y-2">
        <h2 className="text-sm font-semibold text-muted-foreground">Abonament</h2>
        <PremiumCard />
      </section>

      <section className="space-y-2">
        <h2 className="text-sm font-semibold text-muted-foreground">Notificări</h2>
        <NotificariToggle />
      </section>

      <section className="space-y-2">
        <h2 className="text-sm font-semibold text-muted-foreground">Aspect</h2>
        <ThemeToggle />
      </section>

      <section className="space-y-2">
        <h2 className="text-sm font-semibold text-muted-foreground">Datele mele</h2>
        <DataExport />
      </section>

      <section className="space-y-2">
        <DevPremiumToggle />
      </section>

      {supabaseConfigured && (
        <form action={delogheaza}>
          <Button variant="ghost" type="submit" className="w-full gap-2 text-muted-foreground">
            <LogOut className="size-4" /> Ieși din cont
          </Button>
        </form>
      )}
    </div>
  );
}

async function getEmail() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user?.email;
}
