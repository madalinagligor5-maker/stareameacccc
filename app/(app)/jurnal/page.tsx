"use client";

import { useStareStore } from "@/lib/store";
import { AddJournalEntry } from "@/components/journal/add-journal-entry";
import { tiparEnergieScazuta, ceAAjutatSaptamanaAsta } from "@/lib/insights";
import { Sparkles, TrendingUp } from "lucide-react";

export default function JurnalPage() {
  const entries = useStareStore((s) => s.journalEntries);
  const checkIns = useStareStore((s) => s.checkIns);

  const tipar = tiparEnergieScazuta(checkIns);
  const ceAAjutat = ceAAjutatSaptamanaAsta(entries);

  return (
    <div className="space-y-6">
      <h1 className="font-display text-xl font-bold">Jurnal &amp; Insight-uri</h1>

      <AddJournalEntry />

      {(tipar || ceAAjutat.length > 0) && (
        <div className="space-y-3">
          {tipar && (
            <div className="flex items-start gap-3 rounded-2xl border border-border bg-card p-4">
              <TrendingUp className="mt-0.5 size-5 shrink-0 text-primary" />
              <p className="text-sm">
                Ai notat energie scăzută de câteva ori {tipar.zi === "sâmbătă" || tipar.zi === "duminică" ? "" : "dimineața "}
                {tipar.zi}. E doar o observație — poate ajută să programezi mai puțin atunci.
              </p>
            </div>
          )}
          {ceAAjutat.length > 0 && (
            <div className="space-y-2 rounded-2xl border border-border bg-card p-4">
              <div className="flex items-center gap-2 font-display text-sm font-bold">
                <Sparkles className="size-4 text-primary" /> Ce te-a ajutat săptămâna asta
              </div>
              <ul className="space-y-1 pl-4 text-sm text-muted-foreground">
                {ceAAjutat.slice(0, 5).map((text, i) => (
                  <li key={i} className="list-disc">
                    {text}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      <div className="space-y-2">
        <h2 className="font-display text-sm font-bold">Notițe anterioare</h2>
        {entries.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border p-6 text-center">
            <p className="text-sm text-muted-foreground">Nimic aici încă — și e ok.</p>
          </div>
        ) : (
          <div className="space-y-2">
            {entries.map((e) => (
              <div key={e.id} className="rounded-2xl border border-border bg-card p-3.5 text-sm">
                <p className="mb-1 text-xs text-muted-foreground">
                  {new Date(e.data).toLocaleDateString("ro-RO", { day: "numeric", month: "long" })}
                </p>
                {e.ceAMers && <p><span className="font-medium">A mers:</span> {e.ceAMers}</p>}
                {e.ceNuAMers && <p><span className="font-medium">Nu a mers:</span> {e.ceNuAMers}</p>}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
