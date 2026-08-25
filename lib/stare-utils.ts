import type { NivelStare } from "@/lib/types";

export const NIVELE: NivelStare[] = ["mica", "medie", "mare"];

export const CULORI_NIVEL: Record<NivelStare, { bg: string; text: string; soft: string; ring: string }> = {
  mica: {
    bg: "bg-stare-mica",
    text: "text-stare-mica-foreground",
    soft: "bg-stare-mica-soft",
    ring: "ring-stare-mica",
  },
  medie: {
    bg: "bg-stare-medie",
    text: "text-stare-medie-foreground",
    soft: "bg-stare-medie-soft",
    ring: "ring-stare-medie",
  },
  mare: {
    bg: "bg-stare-mare",
    text: "text-stare-mare-foreground",
    soft: "bg-stare-mare-soft",
    ring: "ring-stare-mare",
  },
};

export function salutDupaOra(): string {
  const ora = new Date().getHours();
  if (ora < 12) return "Bună dimineața";
  if (ora < 18) return "Bună ziua";
  return "Bună seara";
}

export function dataDeAzi(): string {
  const azi = new Date();
  return azi.toLocaleDateString("ro-RO", { weekday: "long", day: "numeric", month: "long" });
}

export function esteAzi(timestamp: number): boolean {
  return new Date(timestamp).toDateString() === new Date().toDateString();
}
