"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useStareStore } from "@/lib/store";
import { CheckInRitual } from "@/components/dashboard/check-in-ritual";
import { SuggestedTasks } from "@/components/dashboard/suggested-tasks";
import { OverwhelmSheet } from "@/components/dashboard/overwhelm-sheet";
import { Button } from "@/components/ui/button";
import { CULORI_NIVEL, salutDupaOra, dataDeAzi, esteAzi } from "@/lib/stare-utils";
import { ETICHETE_NIVEL, type CheckIn, type NivelStare } from "@/lib/types";
import { Play, HeartHandshake } from "lucide-react";
import { cn } from "@/lib/utils";

type Raspunsuri = Partial<Pick<CheckIn, "energie" | "focus" | "dispozitie">>;

export default function DashboardPage() {
  const checkIn = useStareStore((s) => s.checkInAzi());
  const setCheckInStore = useStareStore((s) => s.setCheckIn);
  const tasks = useStareStore((s) => s.tasks);
  const focusSessions = useStareStore((s) => s.focusSessions);

  const [raspunsuri, setRaspunsuri] = useState<Raspunsuri>({});
  const [modificare, setModificare] = useState(false);
  const [copleșitDeschis, setCopleșitDeschis] = useState(false);

  useEffect(() => {
    if (checkIn) {
      setRaspunsuri({ energie: checkIn.energie, focus: checkIn.focus, dispozitie: checkIn.dispozitie });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [checkIn?.id, checkIn?.energie, checkIn?.focus, checkIn?.dispozitie]);

  function alegeNivel(dim: "energie" | "focus" | "dispozitie", nivel: NivelStare) {
    setRaspunsuri((prev) => ({ ...prev, [dim]: nivel }));

    if (checkIn) {
      setCheckInStore({ [dim]: nivel });
    }
  }

  useEffect(() => {
    if (!checkIn && raspunsuri.energie && raspunsuri.focus && raspunsuri.dispozitie) {
      setCheckInStore(raspunsuri);
      setModificare(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [checkIn, raspunsuri.energie, raspunsuri.focus, raspunsuri.dispozitie]);

  const taskuriFinalizateAzi = tasks.filter((t) => t.finalizat && t.finalizatAt && esteAzi(t.finalizatAt)).length;
  const sesiuniFocusAziCount = focusSessions.filter((f) => esteAzi(f.createdAt)).length;
  const totalBifat = taskuriFinalizateAzi + sesiuniFocusAziCount;

  const arataRitual = !checkIn || modificare;

  return (
    <div className="space-y-7">
      {arataRitual ? (
        <CheckInRitual checkIn={raspunsuri} onSelect={alegeNivel} />
      ) : (
        <ResumatStare checkIn={checkIn!} onSchimba={() => setModificare(true)} />
      )}

      {checkIn && !arataRitual && (
        <>
          <SuggestedTasks energie={checkIn.energie} />

          <Button
            size="lg"
            className="h-14 w-full rounded-2xl gap-2 text-base font-semibold"
            nativeButton={false}
            render={<Link href="/focus" />}
          >
            <Play className="size-5" /> Start Focus
          </Button>

          <button
            type="button"
            onClick={() => setCopleșitDeschis(true)}
            className="flex w-full items-center justify-center gap-2 rounded-2xl border border-overwhelm-soft bg-overwhelm-soft/60 py-3.5 text-sm font-semibold text-overwhelm-foreground transition-colors active:scale-[0.99]"
          >
            <HeartHandshake className="size-4" /> Sunt copleșit
          </button>

          <p className="text-center text-xs text-muted-foreground">
            {totalBifat > 0
              ? `Azi ai bifat ${totalBifat} ${totalBifat === 1 ? "lucru" : "lucruri"}.`
              : "Nimic bifat încă azi — și e ok să începi oricând."}
          </p>

          <OverwhelmSheet open={copleșitDeschis} onOpenChange={setCopleșitDeschis} />
        </>
      )}
    </div>
  );
}

function ResumatStare({ checkIn, onSchimba }: { checkIn: CheckIn; onSchimba: () => void }) {
  const dimensiuni: { key: "energie" | "focus" | "dispozitie"; nivel: NivelStare }[] = [
    { key: "energie", nivel: checkIn.energie },
    { key: "focus", nivel: checkIn.focus },
    { key: "dispozitie", nivel: checkIn.dispozitie },
  ];

  return (
    <div className="space-y-3">
      <p className="text-sm text-muted-foreground">
        {salutDupaOra()} · <span className="capitalize">{dataDeAzi()}</span>
      </p>
      <div className="rounded-2xl border border-border bg-card p-4">
        <div className="flex items-center justify-between">
          <h1 className="font-display text-base font-bold">Starea ta azi</h1>
          <button type="button" onClick={onSchimba} className="text-xs font-medium text-primary">
            Schimbă starea
          </button>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {dimensiuni.map(({ key, nivel }) => {
            const culoare = CULORI_NIVEL[nivel];
            return (
              <div key={key} className={cn("rounded-xl p-2.5 text-center", culoare.soft)}>
                <p className={cn("text-[11px] font-medium", culoare.text)}>{ETICHETE_NIVEL[key][nivel]}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
