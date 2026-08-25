"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useStareStore, LIMITE_FREE } from "@/lib/store";
import { esteAzi } from "@/lib/stare-utils";
import { Pause, Play, RotateCcw, Check } from "lucide-react";
import { toast } from "sonner";

const LUCRU_SEC = 25 * 60;
const PAUZA_SEC = 5 * 60;

function formateaza(sec: number) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function FocusTimer() {
  const [mod, setMod] = useState<"pomodoro" | "liber">("pomodoro");
  const [faza, setFaza] = useState<"lucru" | "pauza">("lucru");
  const [secunde, setSecunde] = useState(LUCRU_SEC);
  const [rulează, setRulează] = useState(false);

  const addFocusSession = useStareStore((s) => s.addFocusSession);
  const poateStarta = useStareStore((s) => s.poateStartaFocus());
  const focusSessions = useStareStore((s) => s.focusSessions);
  const isPremium = useStareStore((s) => s.isPremium);
  const sesiuniAzi = focusSessions.filter((f) => esteAzi(f.createdAt)).length;

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!rulează) return;

    intervalRef.current = setInterval(() => {
      setSecunde((s) => {
        if (mod === "liber") return s + 1;

        if (s <= 1) {
          if (faza === "lucru") {
            addFocusSession(25, "pomodoro");
            toast("Sesiune de focus salvată. Acum urmează o pauză.");
            setFaza("pauza");
            return PAUZA_SEC;
          }
          setRulează(false);
          setFaza("lucru");
          return LUCRU_SEC;
        }
        return s - 1;
      });
    }, 1000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [rulează, mod, faza, addFocusSession]);

  function schimbaMod(nou: "pomodoro" | "liber") {
    setRulează(false);
    setMod(nou);
    setFaza("lucru");
    setSecunde(nou === "pomodoro" ? LUCRU_SEC : 0);
  }

  function start() {
    if (!poateStarta) {
      toast("Ai folosit sesiunile de focus gratuite pe azi.", {
        description: `Planul gratuit include ${LIMITE_FREE.sesiuniFocusPeZi} sesiuni pe zi.`,
      });
      return;
    }
    setRulează(true);
  }

  function reseteaza() {
    setRulează(false);
    setFaza("lucru");
    setSecunde(mod === "pomodoro" ? LUCRU_SEC : 0);
  }

  function terminaSesiuneLibera() {
    setRulează(false);
    const minute = Math.max(1, Math.round(secunde / 60));
    addFocusSession(minute, "liber");
    toast(`Sesiune de ${minute} min salvată.`);
    setSecunde(0);
  }

  return (
    <div className="space-y-5 rounded-3xl border border-border bg-card p-5">
      <Tabs value={mod} onValueChange={(v) => schimbaMod(v as "pomodoro" | "liber")}>
        <TabsList className="w-full">
          <TabsTrigger value="pomodoro" className="flex-1">
            Pomodoro
          </TabsTrigger>
          <TabsTrigger value="liber" className="flex-1">
            Liber
          </TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="flex flex-col items-center gap-1 py-4">
        {mod === "pomodoro" && (
          <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            {faza === "lucru" ? "Concentrare" : "Pauză"}
          </span>
        )}
        <span className="font-display text-6xl font-bold tabular-nums">{formateaza(secunde)}</span>
      </div>

      <div className="flex items-center justify-center gap-3">
        {mod === "liber" && secunde > 0 && !rulează ? null : (
          <Button
            size="lg"
            onClick={() => (rulează ? setRulează(false) : start())}
            className="h-14 flex-1 rounded-2xl gap-2 text-base font-semibold"
          >
            {rulează ? <Pause className="size-5" /> : <Play className="size-5" />}
            {rulează ? "Pauză" : "Start"}
          </Button>
        )}
        {mod === "liber" && secunde > 0 && !rulează && (
          <Button
            size="lg"
            onClick={terminaSesiuneLibera}
            className="h-14 flex-1 rounded-2xl gap-2 text-base font-semibold"
          >
            <Check className="size-5" /> Am terminat
          </Button>
        )}
        <Button
          size="icon"
          variant="outline"
          onClick={reseteaza}
          className="size-14 rounded-2xl"
          aria-label="Resetează timer-ul"
        >
          <RotateCcw className="size-5" />
        </Button>
      </div>

      <p className="text-center text-xs text-muted-foreground">
        {isPremium
          ? `${sesiuniAzi} sesiuni azi`
          : `${sesiuniAzi}/${LIMITE_FREE.sesiuniFocusPeZi} sesiuni azi pe planul gratuit`}
      </p>
    </div>
  );
}
