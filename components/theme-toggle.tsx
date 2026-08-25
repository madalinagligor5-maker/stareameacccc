"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
import { cn } from "@/lib/utils";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [montat, setMontat] = useState(false);

  useEffect(() => setMontat(true), []);

  if (!montat) return <div className="h-10 w-full rounded-2xl bg-muted" />;

  const eDark = theme === "dark";

  return (
    <div className="flex items-center justify-between rounded-2xl border border-border bg-card p-1">
      {(["light", "dark"] as const).map((mod) => (
        <button
          key={mod}
          type="button"
          onClick={() => setTheme(mod)}
          className={cn(
            "flex flex-1 items-center justify-center gap-1.5 rounded-xl py-2 text-sm font-medium transition-colors",
            theme === mod ? "bg-secondary text-foreground" : "text-muted-foreground"
          )}
        >
          {mod === "light" ? <Sun className="size-4" /> : <Moon className="size-4" />}
          {mod === "light" ? "Luminos" : "Întunecat"}
        </button>
      ))}
      <span className="sr-only">{eDark ? "Mod întunecat activ" : "Mod luminos activ"}</span>
    </div>
  );
}
