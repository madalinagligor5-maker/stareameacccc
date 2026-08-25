import Link from "next/link";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Battery, Brain, Smile, Timer, HeartHandshake, ListChecks } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="mx-auto flex max-w-lg flex-col gap-16 px-6 pb-20 pt-8 sm:max-w-2xl">
      <nav className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Logo className="size-8" />
          <span className="font-display text-base font-bold">Starea mea</span>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" nativeButton={false} render={<Link href="/login" />}>
            Intră în cont
          </Button>
          <Button size="sm" className="rounded-full" nativeButton={false} render={<Link href="/inregistrare" />}>
            Începe gratuit
          </Button>
        </div>
      </nav>

      <header className="space-y-5 text-center">
        <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
          Care e starea mea <span className="text-primary">acum?</span>
        </h1>
        <p className="mx-auto max-w-md text-base text-muted-foreground">
          O aplicație blândă pentru minți ADHD. Verifică-ți energia, focusul și dispoziția — și lasă
          restul zilei să se adapteze la ce simți cu adevărat, nu la un task list care te judecă.
        </p>
        <div className="flex justify-center gap-3">
          <Button size="lg" className="rounded-2xl" nativeButton={false} render={<Link href="/inregistrare" />}>
            Începe gratuit
          </Button>
        </div>
      </header>

      <CheckInPreview />

      <section className="grid gap-3 sm:grid-cols-2">
        <FeatureCard
          icon={ListChecks}
          titlu="Task-uri adaptate stării"
          descriere="Nu-ți arătăm 30 de task-uri când ai energie mică. Doar 1-3, potrivite pentru azi."
        />
        <FeatureCard
          icon={Timer}
          titlu="Mod Focus flexibil"
          descriere="Pomodoro, sesiuni libere, sunet de fundal și body doubling virtual."
        />
        <FeatureCard
          icon={HeartHandshake}
          titlu="Sunt copleșit"
          descriere="Un buton, 2-3 minute, și o resetare blândă — fără să te forțezi să continui."
        />
        <FeatureCard
          icon={Brain}
          titlu="Tipare, nu vinovăție"
          descriere="Jurnalul îți arată tipare reale în timp, fără streak-uri sau bife roșii."
        />
      </section>

      <section className="rounded-3xl bg-secondary p-6 text-center">
        <p className="font-display text-lg font-bold">„Lucrează cu creierul ADHD, nu împotriva lui.”</p>
        <p className="mt-3 text-sm text-muted-foreground">
          Fără streak-uri rupte. Fără procente de eșec. Fără „ar trebui să...”.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-center font-display text-xl font-bold">Planuri simple</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-border bg-card p-5">
            <h3 className="font-display text-sm font-bold">Gratuit</h3>
            <p className="mt-1 text-2xl font-bold">0 lei</p>
            <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
              <li>5 task-uri active</li>
              <li>3 sesiuni de focus / zi</li>
              <li>Jurnal limitat</li>
              <li>Resurse de bază</li>
            </ul>
          </div>
          <div className="rounded-2xl border-2 border-primary bg-card p-5">
            <h3 className="font-display text-sm font-bold text-primary">Premium</h3>
            <p className="mt-1 text-2xl font-bold">de la 34 lei/lună</p>
            <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
              <li>Task-uri și rutine nelimitate</li>
              <li>Sesiuni de focus nelimitate</li>
              <li>Jurnal și insight-uri complete</li>
              <li>Unelte de recovery pentru overwhelm</li>
            </ul>
            <p className="mt-3 text-xs text-muted-foreground">
              249 lei/an sau 449 lei o singură dată (lifetime).
            </p>
          </div>
        </div>
      </section>

      <footer className="border-t border-border pt-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Starea mea.
      </footer>
    </div>
  );
}

function FeatureCard({
  icon: Icon,
  titlu,
  descriere,
}: {
  icon: typeof Battery;
  titlu: string;
  descriere: string;
}) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <span className="flex size-10 items-center justify-center rounded-full bg-secondary">
        <Icon className="size-5 text-primary" />
      </span>
      <h3 className="mt-3 font-display text-sm font-bold">{titlu}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{descriere}</p>
    </div>
  );
}

function CheckInPreview() {
  const randuri = [
    { label: "Energie", icon: Battery, opțiuni: ["Scăzută", "Medie", "Plină"], activ: 2 },
    { label: "Focus", icon: Brain, opțiuni: ["Împrăștiat", "Ok", "Clar"], activ: 1 },
    { label: "Dispoziție", icon: Smile, opțiuni: ["Grea", "Neutră", "Bună"], activ: 2 },
  ];

  return (
    <div className="mx-auto w-full max-w-sm space-y-4 rounded-3xl border border-border bg-card p-5 shadow-sm">
      {randuri.map(({ label, icon: Icon, opțiuni, activ }) => (
        <div key={label} className="space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
            <Icon className="size-3.5" /> {label}
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {opțiuni.map((opt, i) => (
              <div
                key={opt}
                className={
                  i === activ
                    ? "rounded-xl bg-stare-mare-soft py-2 text-center text-xs font-medium text-stare-mare-foreground"
                    : "rounded-xl border border-border py-2 text-center text-xs font-medium text-muted-foreground"
                }
              >
                {opt}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
