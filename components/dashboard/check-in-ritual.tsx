"use client";

import { cn } from "@/lib/utils";
import { CULORI_NIVEL } from "@/lib/stare-utils";
import type { CheckIn, NivelStare } from "@/lib/types";
import { Battery, Brain, Smile } from "lucide-react";

type Dimensiune = "energie" | "focus" | "dispozitie";

const CONFIG: Record<
  Dimensiune,
  { titlu: string; icon: typeof Battery; opțiuni: { nivel: NivelStare; label: string }[] }
> = {
  energie: {
    titlu: "Energie",
    icon: Battery,
    opțiuni: [
      { nivel: "mica", label: "Scăzută" },
      { nivel: "medie", label: "Medie" },
      { nivel: "mare", label: "Plină" },
    ],
  },
  focus: {
    titlu: "Focus",
    icon: Brain,
    opțiuni: [
      { nivel: "mica", label: "Împrăștiat" },
      { nivel: "medie", label: "Ok" },
      { nivel: "mare", label: "Clar" },
    ],
  },
  dispozitie: {
    titlu: "Dispoziție",
    icon: Smile,
    opțiuni: [
      { nivel: "mica", label: "Grea" },
      { nivel: "medie", label: "Neutră" },
      { nivel: "mare", label: "Bună" },
    ],
  },
};

export function CheckInRitual({
  checkIn,
  onSelect,
}: {
  checkIn?: Partial<Pick<CheckIn, "energie" | "focus" | "dispozitie">>;
  onSelect: (dimensiune: Dimensiune, nivel: NivelStare) => void;
}) {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-xl font-bold">Care e starea mea acum?</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Un tap la fiecare. Fără scoruri, fără presiune — doar ca să știm cu ce lucrăm azi.
        </p>
      </div>

      {(Object.keys(CONFIG) as Dimensiune[]).map((dim) => {
        const { titlu, icon: Icon, opțiuni } = CONFIG[dim];
        const selectat = checkIn?.[dim];
        return (
          <div key={dim} className="space-y-2">
            <div className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
              <Icon className="size-4 text-muted-foreground" />
              {titlu}
            </div>
            <div className="grid grid-cols-3 gap-2">
              {opțiuni.map(({ nivel, label }) => {
                const activ = selectat === nivel;
                const culoare = CULORI_NIVEL[nivel];
                return (
                  <button
                    key={nivel}
                    type="button"
                    onClick={() => onSelect(dim, nivel)}
                    aria-pressed={activ}
                    className={cn(
                      "rounded-2xl border-2 px-2 py-3.5 text-sm font-medium transition-all active:scale-95",
                      activ
                        ? cn(culoare.soft, culoare.text, "border-transparent shadow-sm")
                        : "border-border bg-card text-foreground/80 hover:bg-secondary"
                    )}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
