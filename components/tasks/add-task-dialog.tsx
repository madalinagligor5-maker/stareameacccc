"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { CULORI_NIVEL } from "@/lib/stare-utils";
import type { NivelStare, TipRutina } from "@/lib/types";
import { useStareStore } from "@/lib/store";
import { Plus } from "lucide-react";
import { toast } from "sonner";

const NIVELE: { nivel: NivelStare; label: string }[] = [
  { nivel: "mica", label: "Mică" },
  { nivel: "medie", label: "Medie" },
  { nivel: "mare", label: "Mare" },
];

const RUTINE: { rutina: TipRutina | null; label: string }[] = [
  { rutina: null, label: "Fără rutină" },
  { rutina: "dimineata", label: "Dimineață" },
  { rutina: "lucru", label: "Lucru" },
  { rutina: "seara", label: "Seară" },
  { rutina: "reset", label: "Reset" },
];

export function AddTaskDialog() {
  const [open, setOpen] = useState(false);
  const [titlu, setTitlu] = useState("");
  const [nivelEnergie, setNivelEnergie] = useState<NivelStare>("medie");
  const [rutina, setRutina] = useState<TipRutina | null>(null);

  const addTask = useStareStore((s) => s.addTask);
  const poateAdauga = useStareStore((s) => s.poateAdaugaTask());

  function submit() {
    if (!titlu.trim()) return;
    if (!poateAdauga) {
      toast("Ai atins limita de 5 task-uri active pe planul gratuit.", {
        description: "Treci la Premium pentru task-uri nelimitate.",
      });
      return;
    }
    addTask(titlu.trim(), nivelEnergie, rutina);
    setTitlu("");
    setNivelEnergie("medie");
    setRutina(null);
    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button size="lg" className="w-full rounded-2xl gap-2" />}>
        <Plus className="size-4" /> Adaugă task
      </DialogTrigger>
      <DialogContent className="rounded-3xl">
        <DialogHeader>
          <DialogTitle>Task nou</DialogTitle>
          <DialogDescription>Ține-l mic. Poți oricând să-l „spargi&rdquo; mai târziu.</DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="titlu-task">Ce ai de făcut?</Label>
            <Input
              id="titlu-task"
              value={titlu}
              onChange={(e) => setTitlu(e.target.value)}
              placeholder="ex. Trimite emailul către..."
              onKeyDown={(e) => e.key === "Enter" && submit()}
            />
          </div>

          <div className="space-y-1.5">
            <Label>Cât de multă energie cere?</Label>
            <div className="grid grid-cols-3 gap-2">
              {NIVELE.map(({ nivel, label }) => {
                const culoare = CULORI_NIVEL[nivel];
                const activ = nivelEnergie === nivel;
                return (
                  <button
                    key={nivel}
                    type="button"
                    onClick={() => setNivelEnergie(nivel)}
                    className={cn(
                      "rounded-xl border-2 py-2 text-sm font-medium transition-all",
                      activ ? cn(culoare.soft, culoare.text, "border-transparent") : "border-border"
                    )}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-1.5">
            <Label>Rutină</Label>
            <div className="flex flex-wrap gap-2">
              {RUTINE.map(({ rutina: r, label }) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => setRutina(r)}
                  className={cn(
                    "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                    rutina === r ? "border-primary bg-secondary text-foreground" : "border-border text-muted-foreground"
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button onClick={submit} className="w-full rounded-2xl" size="lg">
            Salvează
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
