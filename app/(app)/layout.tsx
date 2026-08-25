import { TopBar } from "@/components/app-shell/top-bar";
import { BottomNav } from "@/components/app-shell/bottom-nav";
import { HydrationGate } from "@/components/app-shell/hydration-gate";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <TopBar />
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col px-4 pb-28 pt-4">
        <HydrationGate>{children}</HydrationGate>
      </main>
      <BottomNav />
    </div>
  );
}
