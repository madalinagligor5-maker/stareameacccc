"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { FocusTimer } from "@/components/focus/focus-timer";
import { AmbientSounds } from "@/components/focus/ambient-sounds";
import { BodyDoubling } from "@/components/focus/body-doubling";
import { useStareStore } from "@/lib/store";
import { CULORI_NIVEL } from "@/lib/stare-utils";
import { ETICHETE_NIVEL } from "@/lib/types";
import { cn } from "@/lib/utils";
import type { TipZgomot } from "@/lib/hooks/use-noise-player";

export default function FocusPage() {
  return (
    <div className="space-y-6">
      <h1 className="font-display text-xl font-bold">Mod Focus</h1>

      <Suspense fallback={<FocusTimer />}>
        <FocusPageContent />
      </Suspense>

      <BodyDoubling />
      <IstoricSesiuni />
    </div>
  );
}

function FocusPageContent() {
  const searchParams = useSearchParams();
  const sunetParam = searchParams.get("sunet") as TipZgomot | null;
  const sunetValid: TipZgomot[] = ["maro", "alb", "ploaie"];

  return (
    <>
      <FocusTimer />
      <AmbientSounds autostart={sunetParam && sunetValid.includes(sunetParam) ? sunetParam : null} />
    </>
  );
}

function IstoricSesiuni() {
  const sesiuni = useStareStore((s) => s.focusSessions).slice(0, 6);

  if (sesiuni.length === 0) return null;

  return (
    <div className="space-y-2">
      <h2 className="font-display text-sm font-bold">Sesiuni recente</h2>
      <div className="space-y-1.5">
        {sesiuni.map((s) => {
          const culoare = s.stareInainte ? CULORI_NIVEL[s.stareInainte] : null;
          return (
            <div
              key={s.id}
              className="flex items-center justify-between rounded-xl border border-border bg-card px-3 py-2.5 text-sm"
            >
              <div>
                <p className="font-medium">{s.durataMinute} min · {s.tip === "pomodoro" ? "Pomodoro" : "Liber"}</p>
                <p className="text-xs text-muted-foreground">
                  {new Date(s.createdAt).toLocaleString("ro-RO", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}
                </p>
              </div>
              {culoare && s.stareInainte && (
                <span className={cn("rounded-full px-2.5 py-1 text-[11px] font-medium", culoare.soft, culoare.text)}>
                  {ETICHETE_NIVEL.energie[s.stareInainte]}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
