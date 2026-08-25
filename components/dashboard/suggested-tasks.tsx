"use client";

import Link from "next/link";
import { useStareStore } from "@/lib/store";
import { TaskItem } from "@/components/tasks/task-item";
import type { NivelStare, Task } from "@/lib/types";
import { ArrowRight } from "lucide-react";

const ORDINE: Record<NivelStare, NivelStare[]> = {
  mica: ["mica"],
  medie: ["medie", "mica"],
  mare: ["mare", "medie", "mica"],
};

const LIMITA: Record<NivelStare, number> = { mica: 1, medie: 2, mare: 3 };

function alegeSugestii(tasks: Task[], energie: NivelStare): Task[] {
  const active = tasks.filter((t) => !t.finalizat);
  const ordineNivele = ORDINE[energie];
  const sortate = [...active].sort(
    (a, b) => ordineNivele.indexOf(a.nivelEnergie) - ordineNivele.indexOf(b.nivelEnergie)
  );
  return sortate.filter((t) => ordineNivele.includes(t.nivelEnergie)).slice(0, LIMITA[energie]);
}

export function SuggestedTasks({ energie }: { energie: NivelStare }) {
  const tasks = useStareStore((s) => s.tasks);
  const sugestii = alegeSugestii(tasks, energie);

  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-base font-bold">Ce fac acum?</h2>
        <Link href="/task-uri" className="flex items-center gap-0.5 text-xs font-medium text-primary">
          Toate task-urile <ArrowRight className="size-3.5" />
        </Link>
      </div>

      {sugestii.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border p-5 text-center">
          <p className="text-sm text-muted-foreground">
            Nimic aici încă — și e ok. Adaugă un task mic când ești gata.
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          {energie === "mica" && (
            <p className="text-xs text-muted-foreground">
              Azi e ok să faci doar un singur lucru mic.
            </p>
          )}
          {sugestii.map((task) => (
            <TaskItem key={task.id} task={task} compact />
          ))}
        </div>
      )}
    </section>
  );
}
