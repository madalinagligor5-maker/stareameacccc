"use client";

import { useEffect, useState } from "react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

const MESAJE = [
  "Lucrezi liniștit, fără presiune.",
  "Nu trebuie să vorbești cu nimeni — doar prezența contează.",
  "Un pas mic, dus la capăt, e suficient acum.",
];

export function BodyDoubling() {
  const [activ, setActiv] = useState(false);
  const [mesajIndex, setMesajIndex] = useState(0);

  useEffect(() => {
    if (!activ) return;
    const t = setInterval(() => setMesajIndex((i) => (i + 1) % MESAJE.length), 8000);
    return () => clearInterval(t);
  }, [activ]);

  return (
    <div className="space-y-3 rounded-2xl border border-border bg-card p-4">
      <div className="flex items-center justify-between">
        <div>
          <Label htmlFor="body-doubling" className="font-display text-sm font-bold">
            Body doubling virtual
          </Label>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Un însoțitor tăcut, ca să nu lucrezi complet singur.
          </p>
        </div>
        <Switch id="body-doubling" checked={activ} onCheckedChange={setActiv} />
      </div>

      {activ && (
        <div className="flex items-center gap-3 rounded-xl bg-secondary p-3">
          <span className="relative flex size-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
            <span className="relative inline-flex size-3 rounded-full bg-primary" />
          </span>
          <p className="text-xs text-foreground/80">{MESAJE[mesajIndex]}</p>
        </div>
      )}
    </div>
  );
}
