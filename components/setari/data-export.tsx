"use client";

import { Button } from "@/components/ui/button";
import { useStareStore } from "@/lib/store";
import { Download, Lock } from "lucide-react";

export function DataExport() {
  const isPremium = useStareStore((s) => s.isPremium);
  const checkIns = useStareStore((s) => s.checkIns);
  const tasks = useStareStore((s) => s.tasks);
  const journalEntries = useStareStore((s) => s.journalEntries);
  const focusSessions = useStareStore((s) => s.focusSessions);

  function exporta() {
    const date = { checkIns, tasks, journalEntries, focusSessions, exportatLa: new Date().toISOString() };
    const blob = new Blob([JSON.stringify(date, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `starea-mea-export-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <Button
      variant="outline"
      className="w-full gap-2 rounded-2xl"
      disabled={!isPremium}
      onClick={exporta}
    >
      {isPremium ? <Download className="size-4" /> : <Lock className="size-4" />}
      Exportă datele mele {!isPremium && "(Premium)"}
    </Button>
  );
}
