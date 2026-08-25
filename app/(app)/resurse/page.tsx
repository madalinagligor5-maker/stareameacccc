import Link from "next/link";
import { RESURSE } from "@/lib/resurse-data";
import { Clock } from "lucide-react";

export default function ResursePage() {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-xl font-bold">Resurse</h1>
        <p className="mt-1 text-sm text-muted-foreground">Ghiduri scurte, practice — 2-5 minute fiecare.</p>
      </div>

      <div className="space-y-2.5">
        {RESURSE.map((r) => (
          <Link
            key={r.slug}
            href={`/resurse/${r.slug}`}
            className="block rounded-2xl border border-border bg-card p-4 transition-colors hover:bg-secondary"
          >
            <h2 className="font-display text-sm font-bold">{r.titlu}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{r.rezumat}</p>
            <div className="mt-2 flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="size-3.5" /> {r.minute} min citire
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
