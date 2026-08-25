import Link from "next/link";
import { Settings } from "lucide-react";
import { Logo } from "@/components/logo";

export function TopBar() {
  return (
    <header className="sticky top-0 z-30 border-b border-border/70 bg-background/90 backdrop-blur supports-backdrop-blur:bg-background/70">
      <div className="mx-auto flex max-w-md items-center justify-between px-4 py-3">
        <Link href="/dashboard" className="flex items-center gap-2">
          <Logo className="size-8" />
          <span className="font-display text-base font-bold tracking-tight">Starea mea</span>
        </Link>
        <Link
          href="/setari"
          aria-label="Setări"
          className="flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
        >
          <Settings className="size-5" />
        </Link>
      </div>
    </header>
  );
}
