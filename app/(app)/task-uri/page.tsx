"use client";

import { useState } from "react";
import { useStareStore, LIMITE_FREE } from "@/lib/store";
import { TaskItem } from "@/components/tasks/task-item";
import { AddTaskDialog } from "@/components/tasks/add-task-dialog";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import type { TipRutina } from "@/lib/types";

const RUTINE: { value: TipRutina | "toate"; label: string }[] = [
  { value: "toate", label: "Toate" },
  { value: "dimineata", label: "Dimineață" },
  { value: "lucru", label: "Lucru" },
  { value: "seara", label: "Seară" },
  { value: "reset", label: "Reset" },
];

export default function TaskuriPage() {
  const tasks = useStareStore((s) => s.tasks);
  const isPremium = useStareStore((s) => s.isPremium);
  const [tab, setTab] = useState<TipRutina | "toate">("toate");

  const active = tasks.filter((t) => !t.finalizat);
  const finalizate = tasks.filter((t) => t.finalizat);

  const filtrate = tab === "toate" ? active : active.filter((t) => t.rutina === tab);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-xl font-bold">Task-uri &amp; Rutine</h1>
        {!isPremium && (
          <p className="mt-1 text-xs text-muted-foreground">
            {active.length}/{LIMITE_FREE.taskuriActive} task-uri active pe planul gratuit
          </p>
        )}
      </div>

      <AddTaskDialog />

      <Tabs value={tab} onValueChange={(v) => setTab(v as TipRutina | "toate")}>
        <TabsList className="w-full flex-wrap h-auto gap-1 bg-transparent p-0">
          {RUTINE.map(({ value, label }) => (
            <TabsTrigger
              key={value}
              value={value}
              className="rounded-full border border-border data-[state=active]:border-primary data-[state=active]:bg-secondary"
            >
              {label}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value={tab} className="mt-4 space-y-2">
          {filtrate.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border p-6 text-center">
              <p className="text-sm text-muted-foreground">
                Nimic aici încă — și e ok. Adaugă primul task de mai sus.
              </p>
            </div>
          ) : (
            filtrate.map((task) => <TaskItem key={task.id} task={task} />)
          )}
        </TabsContent>
      </Tabs>

      {finalizate.length > 0 && (
        <details className="group">
          <summary className="cursor-pointer text-sm font-medium text-muted-foreground">
            Finalizate ({finalizate.length})
          </summary>
          <div className="mt-2 space-y-2">
            {finalizate.map((task) => (
              <TaskItem key={task.id} task={task} />
            ))}
          </div>
        </details>
      )}
    </div>
  );
}
