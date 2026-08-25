"use client";

import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { useStareStore } from "@/lib/store";

export function NotificariToggle() {
  const notificariActive = useStareStore((s) => s.notificariActive);
  const setNotificari = useStareStore((s) => s.setNotificari);

  return (
    <div className="flex items-center justify-between rounded-2xl border border-border bg-card p-4">
      <div>
        <Label htmlFor="notificari" className="font-medium">
          Îți amintim blând
        </Label>
        <p className="mt-0.5 text-xs text-muted-foreground">
          Un mesaj cald din când în când — niciodată „ai ratat”.
        </p>
      </div>
      <Switch id="notificari" checked={notificariActive} onCheckedChange={setNotificari} />
    </div>
  );
}
