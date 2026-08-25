"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CheckIn, FocusSession, JournalEntry, NivelStare, Task, TipRutina } from "@/lib/types";

export const LIMITE_FREE = {
  taskuriActive: 5,
  sesiuniFocusPeZi: 3,
};

function azi(): string {
  return new Date().toISOString().slice(0, 10);
}

function idNou(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

interface StareStore {
  checkIns: CheckIn[];
  tasks: Task[];
  journalEntries: JournalEntry[];
  focusSessions: FocusSession[];
  isPremium: boolean;
  notificariActive: boolean;

  checkInAzi: () => CheckIn | undefined;
  setCheckIn: (partial: Partial<Pick<CheckIn, "energie" | "focus" | "dispozitie">>) => void;

  taskuriActive: () => Task[];
  poateAdaugaTask: () => boolean;
  addTask: (titlu: string, nivelEnergie: NivelStare, rutina?: TipRutina | null) => void;
  toggleTask: (id: string) => void;
  removeTask: (id: string) => void;
  spargeTask: (id: string, pasi: string[]) => void;

  addJournalEntry: (entry: Pick<JournalEntry, "ceAMers" | "ceNuAMers" | "stare">) => void;

  sesiuniFocusAzi: () => FocusSession[];
  poateStartaFocus: () => boolean;
  addFocusSession: (durataMinute: number, tip: "pomodoro" | "liber") => void;

  setPremium: (val: boolean) => void;
  setNotificari: (val: boolean) => void;
}

export const useStareStore = create<StareStore>()(
  persist(
    (set, get) => ({
      checkIns: [],
      tasks: [],
      journalEntries: [],
      focusSessions: [],
      isPremium: false,
      notificariActive: true,

      checkInAzi: () => get().checkIns.find((c) => c.data === azi()),

      setCheckIn: (partial) => {
        const ziua = azi();
        set((state) => {
          const existent = state.checkIns.find((c) => c.data === ziua);
          if (existent) {
            return {
              checkIns: state.checkIns.map((c) =>
                c.data === ziua ? { ...c, ...partial } : c
              ),
            };
          }
          const nou: CheckIn = {
            id: idNou(),
            data: ziua,
            energie: partial.energie ?? "medie",
            focus: partial.focus ?? "medie",
            dispozitie: partial.dispozitie ?? "medie",
            createdAt: Date.now(),
          };
          return { checkIns: [...state.checkIns, nou] };
        });
      },

      taskuriActive: () => get().tasks.filter((t) => !t.finalizat),

      poateAdaugaTask: () => {
        if (get().isPremium) return true;
        return get().taskuriActive().length < LIMITE_FREE.taskuriActive;
      },

      addTask: (titlu, nivelEnergie, rutina = null) => {
        if (!get().poateAdaugaTask()) return;
        const task: Task = {
          id: idNou(),
          titlu,
          nivelEnergie,
          finalizat: false,
          pasi: [],
          rutina,
          createdAt: Date.now(),
        };
        set((state) => ({ tasks: [task, ...state.tasks] }));
      },

      toggleTask: (id) =>
        set((state) => ({
          tasks: state.tasks.map((t) =>
            t.id === id
              ? { ...t, finalizat: !t.finalizat, finalizatAt: !t.finalizat ? Date.now() : undefined }
              : t
          ),
        })),

      removeTask: (id) =>
        set((state) => ({ tasks: state.tasks.filter((t) => t.id !== id) })),

      spargeTask: (id, pasi) =>
        set((state) => ({
          tasks: state.tasks.map((t) => (t.id === id ? { ...t, pasi } : t)),
        })),

      addJournalEntry: (entry) => {
        const nou: JournalEntry = {
          id: idNou(),
          data: azi(),
          ceAMers: entry.ceAMers,
          ceNuAMers: entry.ceNuAMers,
          stare: entry.stare,
          createdAt: Date.now(),
        };
        set((state) => ({ journalEntries: [nou, ...state.journalEntries] }));
      },

      sesiuniFocusAzi: () => {
        const ziua = azi();
        return get().focusSessions.filter(
          (s) => new Date(s.createdAt).toISOString().slice(0, 10) === ziua
        );
      },

      poateStartaFocus: () => {
        if (get().isPremium) return true;
        return get().sesiuniFocusAzi().length < LIMITE_FREE.sesiuniFocusPeZi;
      },

      addFocusSession: (durataMinute, tip) => {
        const checkIn = get().checkInAzi();
        const sesiune: FocusSession = {
          id: idNou(),
          durataMinute,
          tip,
          stareInainte: checkIn?.energie ?? null,
          createdAt: Date.now(),
        };
        set((state) => ({ focusSessions: [sesiune, ...state.focusSessions] }));
      },

      setPremium: (val) => set({ isPremium: val }),
      setNotificari: (val) => set({ notificariActive: val }),
    }),
    { name: "starea-mea-store" }
  )
);
