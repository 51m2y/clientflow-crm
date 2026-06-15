import dynamic from "next/dynamic";
import { Sidebar } from "@/components/layout/Sidebar";
import { TopNav } from "@/components/layout/TopNav";
import { MobileNav } from "@/components/layout/MobileNav";

const CommandPalette = dynamic(() => import("@/components/shared/CommandPalette").then((mod) => mod.CommandPalette), { ssr: false });
const KeyboardShortcutsModal = dynamic(() => import("@/components/shared/KeyboardShortcutsModal").then((mod) => mod.KeyboardShortcutsModal), { ssr: false });
const AIAssistantPanel = dynamic(() => import("@/components/shared/AIAssistantPanel").then((mod) => mod.AIAssistantPanel), { ssr: false });

export function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-cf-bg text-cf-text dark:bg-cf-dark-bg dark:text-cf-dark-text">
      <div className="flex">
        <Sidebar />
        <div className="min-w-0 flex-1 pb-20 md:pb-0">
          <TopNav />
          <main className="p-4 lg:p-6">{children}</main>
        </div>
      </div>
      <MobileNav />
      <CommandPalette />
      <KeyboardShortcutsModal />
      <AIAssistantPanel />
    </div>
  );
}
