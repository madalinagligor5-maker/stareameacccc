export type NivelStare = "mica" | "medie" | "mare";

export type TipRutina = "dimineata" | "lucru" | "seara" | "reset";

export interface CheckIn {
  id: string;
  data: string; // yyyy-mm-dd, ziua căreia îi aparține check-in-ul
  energie: NivelStare;
  focus: NivelStare;
  dispozitie: NivelStare;
  createdAt: number;
}

export interface Task {
  id: string;
  titlu: string;
  nivelEnergie: NivelStare;
  finalizat: boolean;
  pasi: string[];
  rutina: TipRutina | null;
  createdAt: number;
  finalizatAt?: number;
}

export interface JournalEntry {
  id: string;
  data: string;
  ceAMers: string;
  ceNuAMers: string;
  stare: NivelStare | null;
  createdAt: number;
}

export interface FocusSession {
  id: string;
  durataMinute: number;
  tip: "pomodoro" | "liber";
  stareInainte: NivelStare | null;
  createdAt: number;
}

export const ETICHETE_NIVEL: Record<
  "energie" | "focus" | "dispozitie",
  Record<NivelStare, string>
> = {
  energie: { mica: "Energie scăzută", medie: "Energie medie", mare: "Energie mare" },
  focus: { mica: "Focus dispersat", medie: "Focus ok", mare: "Focus clar" },
  dispozitie: { mica: "Dispoziție grea", medie: "Dispoziție neutră", mare: "Dispoziție bună" },
};
