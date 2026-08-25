"use client";

import { useEffect, useState } from "react";
import { useStareStore } from "@/lib/store";

/**
 * Starea persistă în localStorage, indisponibil pe server — fără acest gate,
 * randarea inițială pe server (fără date) și cea din client (cu date) diferă
 * și React aruncă o eroare de hidratare. Așteptăm rehidratarea înainte de a
 * reda conținutul care depinde de store.
 */
export function HydrationGate({ children }: { children: React.ReactNode }) {
  const [hidratat, setHidratat] = useState(false);

  useEffect(() => {
    setHidratat(useStareStore.persist.hasHydrated());
    const unsub = useStareStore.persist.onFinishHydration(() => setHidratat(true));
    return unsub;
  }, []);

  if (!hidratat) {
    return (
      <div className="flex flex-1 items-center justify-center py-24">
        <div className="size-8 animate-pulse rounded-full bg-secondary" />
      </div>
    );
  }

  return <>{children}</>;
}
