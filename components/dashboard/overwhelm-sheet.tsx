"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Wind, TimerReset, Waves, ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";

type Unealta = "meniu" | "respiratie" | "pauza" | "sunet";

export function OverwhelmSheet({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [unealta, setUnealta] = useState<Unealta>("meniu");

  useEffect(() => {
    if (!open) setUnealta("meniu");
  }, [open]);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="bottom" className="rounded-t-3xl border-overwhelm-soft">
        <SheetHeader className="text-left">
          {unealta !== "meniu" && (
            <button
              type="button"
              onClick={() => setUnealta("meniu")}
              className="mb-1 flex items-center gap-1 text-sm text-muted-foreground"
            >
              <ArrowLeft className="size-4" /> Înapoi
            </button>
          )}
          <SheetTitle className="font-display text-lg">
            {unealta === "meniu" && "E ok. Hai să reducem puțin din presiune."}
            {unealta === "respiratie" && "Respiră cu mine"}
            {unealta === "pauza" && "Oprește-te 2 minute"}
            {unealta === "sunet" && "Sunet de fundal"}
          </SheetTitle>
          {unealta === "meniu" && (
            <SheetDescription>Alege ce te ajută acum. Durează 2-3 minute.</SheetDescription>
          )}
        </SheetHeader>

        <div className="px-4 pb-8">
          {unealta === "meniu" && (
            <div className="grid gap-3">
              <OptiuneReset
                icon={Wind}
                titlu="Respiră cu mine"
                descriere="Un ciclu scurt de respirație ghidată"
                onClick={() => setUnealta("respiratie")}
              />
              <OptiuneReset
                icon={TimerReset}
                titlu="Oprește-te 2 minute"
                descriere="Un timer blând, fără nimic altceva de făcut"
                onClick={() => setUnealta("pauza")}
              />
              <OptiuneReset
                icon={Waves}
                titlu="Sunet de fundal"
                descriere="Zgomot maro pentru puțină liniște în minte"
                onClick={() => setUnealta("sunet")}
              />
            </div>
          )}

          {unealta === "respiratie" && <RespiratieGhidata />}
          {unealta === "pauza" && <PauzaScurta />}
          {unealta === "sunet" && (
            <div className="space-y-4 pt-2 text-center">
              <p className="text-sm text-muted-foreground">
                Te ducem în Mod Focus, cu zgomot maro pornit — nu trebuie să faci nimic altceva.
              </p>
              <Button
                size="lg"
                className="w-full rounded-2xl"
                onClick={() => onOpenChange(false)}
                nativeButton={false}
                render={<Link href="/focus?sunet=maro" />}
              >
                Pornește sunetul
              </Button>
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}

function OptiuneReset({
  icon: Icon,
  titlu,
  descriere,
  onClick,
}: {
  icon: typeof Wind;
  titlu: string;
  descriere: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 text-left transition-colors active:scale-[0.98] hover:bg-secondary"
    >
      <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-overwhelm-soft text-overwhelm-foreground">
        <Icon className="size-5" />
      </span>
      <span>
        <span className="block text-sm font-semibold">{titlu}</span>
        <span className="block text-xs text-muted-foreground">{descriere}</span>
      </span>
    </button>
  );
}

function RespiratieGhidata() {
  const [faza, setFaza] = useState<"inspira" | "tine" | "expira">("inspira");

  useEffect(() => {
    const secvente: [typeof faza, number][] = [
      ["inspira", 4000],
      ["tine", 2000],
      ["expira", 5000],
    ];
    let activ = true;
    let idTimeout: ReturnType<typeof setTimeout>;

    function ruleaza(index: number) {
      if (!activ) return;
      const [f, durata] = secvente[index % secvente.length];
      setFaza(f);
      idTimeout = setTimeout(() => ruleaza(index + 1), durata);
    }
    ruleaza(0);

    return () => {
      activ = false;
      clearTimeout(idTimeout);
    };
  }, []);

  const scala = faza === "inspira" ? "scale-100" : faza === "tine" ? "scale-100" : "scale-50";
  const durataTranzitie = faza === "inspira" ? "duration-[4000ms]" : faza === "expira" ? "duration-[5000ms]" : "duration-500";

  return (
    <div className="flex flex-col items-center gap-6 py-6">
      <div className="relative flex size-48 items-center justify-center">
        <div
          className={cn(
            "absolute inset-0 rounded-full bg-stare-mica-soft transition-transform ease-in-out",
            durataTranzitie,
            scala
          )}
        />
        <span className="relative font-display text-lg font-semibold text-stare-mica-foreground">
          {faza === "inspira" && "Inspiră..."}
          {faza === "tine" && "Ține..."}
          {faza === "expira" && "Expiră..."}
        </span>
      </div>
      <p className="text-center text-sm text-muted-foreground">
        Urmează cercul. Câteva cicluri sunt suficiente — nu trebuie să fie perfect.
      </p>
    </div>
  );
}

function PauzaScurta() {
  const [secunde, setSecunde] = useState(120);
  const [pornit, setPornit] = useState(true);

  useEffect(() => {
    if (!pornit || secunde <= 0) return;
    const t = setTimeout(() => setSecunde((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [pornit, secunde]);

  const minute = Math.floor(secunde / 60);
  const rest = secunde % 60;

  return (
    <div className="flex flex-col items-center gap-5 py-6">
      <div className="font-display text-5xl font-bold tabular-nums text-foreground">
        {minute}:{rest.toString().padStart(2, "0")}
      </div>
      <p className="text-center text-sm text-muted-foreground">
        {secunde > 0
          ? "Nu trebuie să faci nimic. Doar stai puțin."
          : "Gata. Ai făcut o pauză — asta contează."}
      </p>
      <Button
        variant="outline"
        className="rounded-2xl"
        onClick={() => {
          setSecunde(120);
          setPornit(true);
        }}
      >
        Ia-o de la capăt
      </Button>
    </div>
  );
}
