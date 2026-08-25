"use client";

import { useState } from "react";
import { useStareStore } from "@/lib/store";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const PLANURI = [
  { id: "lunar" as const, nume: "Lunar", pret: "34 lei/lună" },
  { id: "anual" as const, nume: "Anual", pret: "249 lei/an", recomandat: true },
  { id: "lifetime" as const, nume: "Lifetime", pret: "449 lei o dată" },
];

export function PremiumCard() {
  const isPremium = useStareStore((s) => s.isPremium);
  const [seIncarca, setSeIncarca] = useState<string | null>(null);

  async function alegePlan(plan: string) {
    setSeIncarca(plan);
    try {
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        toast(data.error ?? "Plata nu e configurată încă în acest mediu.");
      }
    } catch {
      toast("Nu am putut porni plata. Încearcă din nou.");
    } finally {
      setSeIncarca(null);
    }
  }

  if (isPremium) {
    return (
      <div className="rounded-2xl border border-stare-mare-soft bg-stare-mare-soft p-4">
        <p className="font-display text-sm font-bold text-stare-mare-foreground">Ești pe planul Premium</p>
        <p className="mt-1 text-xs text-stare-mare-foreground/80">
          Task-uri și sesiuni de focus nelimitate, plus toate uneltele de recovery.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-3 gap-2">
        {PLANURI.map((plan) => (
          <button
            key={plan.id}
            type="button"
            onClick={() => alegePlan(plan.id)}
            disabled={seIncarca !== null}
            className={cn(
              "flex flex-col items-center gap-1 rounded-2xl border-2 p-3 text-center transition-all disabled:opacity-60",
              plan.recomandat ? "border-primary bg-secondary" : "border-border"
            )}
          >
            <span className="text-xs font-semibold">{plan.nume}</span>
            <span className="text-[11px] text-muted-foreground">{plan.pret}</span>
          </button>
        ))}
      </div>
      <p className="text-center text-xs text-muted-foreground">
        Plata necesită conectarea unui cont Stripe activ.
      </p>
    </div>
  );
}
