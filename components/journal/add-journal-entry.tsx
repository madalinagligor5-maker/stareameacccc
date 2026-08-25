"use client";

import { useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useStareStore } from "@/lib/store";
import { toast } from "sonner";

export function AddJournalEntry() {
  const [ceAMers, setCeAMers] = useState("");
  const [ceNuAMers, setCeNuAMers] = useState("");
  const addJournalEntry = useStareStore((s) => s.addJournalEntry);
  const checkIn = useStareStore((s) => s.checkInAzi());

  function salveaza() {
    if (!ceAMers.trim() && !ceNuAMers.trim()) return;
    addJournalEntry({ ceAMers, ceNuAMers, stare: checkIn?.energie ?? null });
    setCeAMers("");
    setCeNuAMers("");
    toast("Notiță salvată.");
  }

  return (
    <div className="space-y-3 rounded-2xl border border-border bg-card p-4">
      <div className="space-y-1.5">
        <Label htmlFor="ce-a-mers">Ce a mers azi?</Label>
        <Textarea
          id="ce-a-mers"
          value={ceAMers}
          onChange={(e) => setCeAMers(e.target.value)}
          placeholder="Un lucru, oricât de mic."
          rows={2}
        />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="ce-nu-a-mers">Ce nu a mers?</Label>
        <Textarea
          id="ce-nu-a-mers"
          value={ceNuAMers}
          onChange={(e) => setCeNuAMers(e.target.value)}
          placeholder="Fără judecată — doar o observație."
          rows={2}
        />
      </div>
      <Button onClick={salveaza} className="w-full rounded-2xl">
        Salvează notița
      </Button>
    </div>
  );
}
