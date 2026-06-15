"use client";

import { Search, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/store/useAppStore";
import { NotificationDropdown } from "@/components/shared/NotificationDropdown";
import { QuickAddMenu } from "@/components/shared/QuickAddMenu";
import { ThemeToggle } from "@/components/shared/ThemeToggle";

export function TopNav() {
  const setCommandOpen = useAppStore((state) => state.setCommandOpen);
  return (
    <header className="sticky top-0 z-20 border-b border-cf-border bg-white/90 px-4 py-3 backdrop-blur dark:border-cf-dark-border dark:bg-cf-dark-surface/90 lg:px-6">
      <div className="flex items-center gap-3">
        <button onClick={() => setCommandOpen(true)} className="flex h-10 flex-1 items-center gap-3 rounded-md border border-cf-border bg-cf-bg px-3 text-left text-sm text-cf-muted dark:border-cf-dark-border dark:bg-cf-dark-bg dark:text-cf-dark-muted">
          <Search className="h-4 w-4" />
          Search leads, clients, commands...
          <span className="ml-auto hidden rounded border border-cf-border px-2 py-0.5 font-mono text-xs dark:border-cf-dark-border sm:inline">Cmd K</span>
        </button>
        <NotificationDropdown />
        <QuickAddMenu />
        <ThemeToggle />
        <Button variant="ghost" size="icon" aria-label="User menu">
          <User className="h-4 w-4" />
        </Button>
      </div>
    </header>
  );
}
