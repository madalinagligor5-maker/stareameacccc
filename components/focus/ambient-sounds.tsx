"use client";

import { useEffect } from "react";
import { cn } from "@/lib/utils";
import { useNoisePlayer, type TipZgomot } from "@/lib/hooks/use-noise-player";
import { CloudRain, Volume2, Waves } from "lucide-react";

const OPTIUNI: { tip: TipZgomot; label: string; icon: typeof Waves }[] = [
  { tip: "maro", label: "Zgomot maro", icon: Waves },
  { tip: "alb", label: "Zgomot alb", icon: Volume2 },
  { tip: "ploaie", label: "Ploaie (simulată)", icon: CloudRain },
];

export function AmbientSounds({ autostart }: { autostart?: TipZgomot | null }) {
  const { activ, porneste } = useNoisePlayer();

  useEffect(() => {
    if (autostart) porneste(autostart);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autostart]);

  return (
    <div className="space-y-2">
      <h2 className="font-display text-sm font-bold">Sunet de fundal</h2>
      <div className="grid grid-cols-3 gap-2">
        {OPTIUNI.map(({ tip, label, icon: Icon }) => {
          const este = activ === tip;
          return (
            <button
              key={tip}
              type="button"
              onClick={() => porneste(tip)}
              className={cn(
                "flex flex-col items-center gap-1.5 rounded-2xl border-2 px-2 py-3 text-xs font-medium transition-all",
                este ? "border-transparent bg-secondary text-foreground" : "border-border text-muted-foreground"
              )}
            >
              <Icon className={cn("size-5", este && "text-primary")} />
              {label}
            </button>
          );
        })}
      </div>
      {activ && <p className="text-center text-xs text-muted-foreground">Apasă din nou sunetul ca să-l oprești.</p>}
    </div>
  );
}
