"use client";

import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Scissors, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { CULORI_NIVEL } from "@/lib/stare-utils";
import type { Task } from "@/lib/types";
import { useStareStore } from "@/lib/store";

const ETICHETA_SCURTA = { mica: "energie mică", medie: "energie medie", mare: "energie mare" } as const;

export function TaskItem({ task, compact = false }: { task: Task; compact?: boolean }) {
  const toggleTask = useStareStore((s) => s.toggleTask);
  const removeTask = useStareStore((s) => s.removeTask);
  const spargeTask = useStareStore((s) => s.spargeTask);
  const [pasiVizibili, setPasiVizibili] = useState(false);

  const culoare = CULORI_NIVEL[task.nivelEnergie];

  function spargeInPasi() {
    const pasi = [
      `Pregătește tot ce ai nevoie pentru „${task.titlu}"`,
      `Lucrează doar 2 minute la asta — atât`,
      `Decide dacă mai continui sau te oprești aici`,
    ];
    spargeTask(task.id, pasi);
    setPasiVizibili(true);
  }

  return (
    <div
      className={cn(
        "rounded-2xl border border-border bg-card p-3.5 transition-opacity",
        task.finalizat && "opacity-60"
      )}
    >
      <div className="flex items-start gap-3">
        <Checkbox
          checked={task.finalizat}
          onCheckedChange={() => toggleTask(task.id)}
          className="mt-0.5 size-5"
          aria-label={`Marchează „${task.titlu}" ca finalizat`}
        />
        <div className="min-w-0 flex-1">
          <p className={cn("text-sm font-medium leading-snug", task.finalizat && "line-through")}>
            {task.titlu}
          </p>
          {!compact && (
            <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
              <Badge variant="secondary" className={cn("rounded-full font-normal", culoare.soft, culoare.text)}>
                {ETICHETA_SCURTA[task.nivelEnergie]}
              </Badge>
              {task.rutina && (
                <Badge variant="outline" className="rounded-full font-normal capitalize">
                  {task.rutina}
                </Badge>
              )}
            </div>
          )}
        </div>
        {!compact && !task.finalizat && (
          <div className="flex shrink-0 items-center gap-1">
            {task.pasi.length === 0 && (
              <Button
                size="icon"
                variant="ghost"
                className="size-8 text-muted-foreground"
                onClick={spargeInPasi}
                aria-label="Sparge task-ul în pași mici"
                title="Sparge task-ul"
              >
                <Scissors className="size-4" />
              </Button>
            )}
            <Button
              size="icon"
              variant="ghost"
              className="size-8 text-muted-foreground hover:text-destructive"
              onClick={() => removeTask(task.id)}
              aria-label="Șterge task-ul"
            >
              <Trash2 className="size-4" />
            </Button>
          </div>
        )}
      </div>

      {task.pasi.length > 0 && (pasiVizibili || compact) && (
        <ul className="mt-3 space-y-1.5 border-t border-border pt-3 pl-8 text-xs text-muted-foreground">
          {task.pasi.map((pas, i) => (
            <li key={i} className="list-disc">
              {pas}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
