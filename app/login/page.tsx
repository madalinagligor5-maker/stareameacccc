import Link from "next/link";
import { autentifica } from "@/lib/auth-actions";
import { GoogleButton } from "@/components/auth/google-button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ eroare?: string; mesaj?: string }>;
}) {
  const { eroare, mesaj } = await searchParams;

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-6 py-10">
      <div className="w-full max-w-sm space-y-6">
        <div className="flex flex-col items-center gap-2 text-center">
          <Logo className="size-12" />
          <h1 className="font-display text-xl font-bold">Bine ai revenit</h1>
          <p className="text-sm text-muted-foreground">Hai să vedem cum e starea ta azi.</p>
        </div>

        {mesaj === "verifica-email" && (
          <p className="rounded-2xl bg-stare-mare-soft p-3 text-center text-sm text-stare-mare-foreground">
            Ți-am trimis un email de confirmare. Verifică-ți inboxul.
          </p>
        )}
        {eroare && (
          <p className="rounded-2xl bg-overwhelm-soft p-3 text-center text-sm text-overwhelm-foreground">
            {eroare}
          </p>
        )}

        <form action={autentifica} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="email">Email</Label>
            <Input id="email" name="email" type="email" required placeholder="tu@exemplu.com" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="parola">Parolă</Label>
            <Input id="parola" name="parola" type="password" required minLength={6} />
          </div>
          <Button type="submit" size="lg" className="w-full rounded-2xl">
            Intră în cont
          </Button>
        </form>

        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span className="h-px flex-1 bg-border" /> sau <span className="h-px flex-1 bg-border" />
        </div>

        <GoogleButton />

        <p className="text-center text-sm text-muted-foreground">
          Nu ai cont încă?{" "}
          <Link href="/inregistrare" className="font-medium text-primary">
            Creează unul
          </Link>
        </p>
      </div>
    </div>
  );
}
