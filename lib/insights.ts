import type { CheckIn, JournalEntry } from "@/lib/types";

const ZILE_RO = ["duminică", "luni", "marți", "miercuri", "joi", "vineri", "sâmbătă"];

function inUltimeleZile(dataIso: string, zile: number): boolean {
  const data = new Date(dataIso);
  const limita = new Date();
  limita.setDate(limita.getDate() - zile);
  return data >= limita;
}

export function tiparEnergieScazuta(checkIns: CheckIn[]): { zi: string; count: number } | null {
  const recente = checkIns.filter((c) => inUltimeleZile(c.data, 28) && c.energie === "mica");
  if (recente.length === 0) return null;

  const perZi = new Map<string, number>();
  for (const c of recente) {
    const zi = ZILE_RO[new Date(c.data).getDay()];
    perZi.set(zi, (perZi.get(zi) ?? 0) + 1);
  }

  let ziTop: string | null = null;
  let maxCount = 0;
  for (const [zi, count] of perZi) {
    if (count > maxCount) {
      maxCount = count;
      ziTop = zi;
    }
  }

  if (!ziTop || maxCount < 2) return null;
  return { zi: ziTop, count: maxCount };
}

export function ceAAjutatSaptamanaAsta(entries: JournalEntry[]): string[] {
  return entries
    .filter((e) => inUltimeleZile(e.data, 7) && e.ceAMers.trim().length > 0)
    .map((e) => e.ceAMers.trim());
}
