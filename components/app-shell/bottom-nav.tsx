"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Home, ListChecks, Timer, NotebookPen, BookOpen } from "lucide-react";

const ITEMS = [
  { href: "/dashboard", label: "Acasă", icon: Home },
  { href: "/task-uri", label: "Task-uri", icon: ListChecks },
  { href: "/focus", label: "Focus", icon: Timer },
  { href: "/jurnal", label: "Jurnal", icon: NotebookPen },
  { href: "/resurse", label: "Resurse", icon: BookOpen },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      className="fixed bottom-0 inset-x-0 z-40 border-t border-border bg-card/95 backdrop-blur supports-backdrop-blur:bg-card/80 pb-[env(safe-area-inset-bottom)]"
      aria-label="Navigare principală"
    >
      <ul className="mx-auto flex max-w-md items-stretch justify-between px-2">
        {ITEMS.map(({ href, label, icon: Icon }) => {
          const activ = pathname === href || pathname.startsWith(href + "/");
          return (
            <li key={href} className="flex-1">
              <Link
                href={href}
                className={cn(
                  "flex flex-col items-center gap-1 py-2.5 text-xs font-medium transition-colors rounded-2xl mx-1 my-1",
                  activ
                    ? "text-primary bg-secondary"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <Icon className="size-5" strokeWidth={activ ? 2.4 : 2} />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
