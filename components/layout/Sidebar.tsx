"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { BarChart3, CalendarDays, CheckSquare, ChevronLeft, ChevronRight, KanbanSquare, LayoutDashboard, LogOut, MessageSquare, Settings, Users, WalletCards } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/store/useAppStore";
import { cn } from "@/utils/helpers";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/leads", label: "Leads", icon: Users },
  { href: "/pipeline", label: "Pipeline", icon: KanbanSquare },
  { href: "/clients", label: "Clients", icon: WalletCards },
  { href: "/tasks", label: "Tasks", icon: CheckSquare },
  { href: "/calendar", label: "Calendar", icon: CalendarDays },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/messages", label: "Messages", icon: MessageSquare },
  { href: "/settings", label: "Settings", icon: Settings }
];

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { sidebarCollapsed, toggleSidebar } = useAppStore();
  return (
    <aside className={cn("sticky top-0 hidden h-screen shrink-0 border-r border-cf-border bg-white transition-all dark:border-cf-dark-border dark:bg-cf-dark-surface md:block", sidebarCollapsed ? "w-20" : "w-64")}>
      <div className="flex h-full flex-col p-4">
        <div className="flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-md bg-cf-blue text-sm font-bold text-white">CF</span>
            {!sidebarCollapsed ? <span className="font-semibold">ClientFlow</span> : null}
          </Link>
          <Button variant="ghost" size="icon" onClick={toggleSidebar} aria-label="Collapse sidebar">
            {sidebarCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </Button>
        </div>
        <nav className="mt-8 space-y-1">
          {navItems.map((item) => {
            const active = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link key={item.href} href={item.href} className={cn("flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-cf-muted transition hover:bg-cf-blue-light hover:text-cf-blue dark:text-cf-dark-muted dark:hover:bg-cf-dark-border", active && "bg-cf-blue-light text-cf-blue dark:bg-cf-dark-border", sidebarCollapsed && "justify-center px-2")} title={item.label}>
                <Icon className="h-4 w-4 shrink-0" />
                {!sidebarCollapsed ? item.label : null}
              </Link>
            );
          })}
        </nav>
        <div className="mt-auto">
          <div className={cn("mb-3 flex items-center gap-3 rounded-md border border-cf-border p-3 dark:border-cf-dark-border", sidebarCollapsed && "justify-center p-2")}>
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-cf-blue text-xs font-semibold text-white">DU</span>
            {!sidebarCollapsed ? (
              <span className="min-w-0">
                <span className="block truncate text-sm font-semibold">Demo User</span>
                <span className="block truncate text-xs text-cf-muted dark:text-cf-dark-muted">Admin</span>
              </span>
            ) : null}
          </div>
          <Button variant="ghost" className={cn("w-full justify-start", sidebarCollapsed && "justify-center px-0")} onClick={() => router.push("/login")}>
            <LogOut className="h-4 w-4" />
            {!sidebarCollapsed ? "Log Out" : null}
          </Button>
        </div>
      </div>
    </aside>
  );
}
