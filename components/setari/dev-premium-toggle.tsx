"use client";

import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { useStareStore } from "@/lib/store";

/** Vizibil doar în development — util pentru a testa ecranele Premium fără Stripe live. */
export function DevPremiumToggle() {
  const isPremium = useStareStore((s) => s.isPremium);
  const setPremium = useStareStore((s) => s.setPremium);

  if (process.env.NODE_ENV === "production") return null;

  return (
    <div className="flex items-center justify-between rounded-2xl border border-dashed border-border p-4">
      <div>
        <Label htmlFor="dev-premium" className="font-medium">
          Mod testare Premium
        </Label>
        <p className="mt-0.5 text-xs text-muted-foreground">Vizibil doar în development.</p>
      </div>
      <Switch id="dev-premium" checked={isPremium} onCheckedChange={setPremium} />
    </div>
  );
}
