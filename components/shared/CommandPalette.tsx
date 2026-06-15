"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import { useAppStore } from "@/store/useAppStore";

const nav = [
  ["Go to Dashboard", "/dashboard"],
  ["Go to Leads", "/leads"],
  ["Go to Pipeline", "/pipeline"],
  ["Go to Clients", "/clients"],
  ["Go to Tasks", "/tasks"],
  ["Go to Analytics", "/analytics"],
  ["Go to Messages", "/messages"],
  ["Go to Settings", "/settings"]
];

export function CommandPalette() {
  const router = useRouter();
  const { commandOpen, setCommandOpen, leads } = useAppStore();
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setCommandOpen]);
  if (!commandOpen) return null;
  const run = (href: string) => {
    router.push(href);
    setCommandOpen(false);
  };
  return (
    <div className="fixed inset-0 z-50 bg-black/50 p-4 pt-[12vh]" onClick={() => setCommandOpen(false)}>
      <Command className="mx-auto max-w-2xl overflow-hidden rounded-lg bg-[#111827] text-white shadow-soft" onClick={(event) => event.stopPropagation()}>
        <Command.Input autoFocus placeholder="Search commands, actions, and leads..." className="w-full border-b border-white/10 bg-transparent px-4 py-4 text-sm outline-none" />
        <Command.List className="max-h-96 overflow-auto p-2">
          <Command.Empty className="px-3 py-8 text-center text-sm text-gray-400">No results found.</Command.Empty>
          <Command.Group heading="Navigation" className="text-xs text-gray-400">
            {nav.map(([label, href]) => (
              <Command.Item key={href} onSelect={() => run(href)} className="cursor-pointer rounded-md px-3 py-2 text-sm text-white aria-selected:bg-white/10">
                {label}
              </Command.Item>
            ))}
          </Command.Group>
          <Command.Group heading="Actions" className="mt-2 text-xs text-gray-400">
            {["Add New Lead", "Add New Task", "Log a Call", "View Notifications"].map((label) => (
              <Command.Item key={label} className="cursor-pointer rounded-md px-3 py-2 text-sm text-white aria-selected:bg-white/10">
                {label}
              </Command.Item>
            ))}
          </Command.Group>
          <Command.Group heading="Leads" className="mt-2 text-xs text-gray-400">
            {leads.map((lead) => (
              <Command.Item key={lead.id} value={`${lead.name} ${lead.company}`} onSelect={() => run("/leads")} className="cursor-pointer rounded-md px-3 py-2 text-sm text-white aria-selected:bg-white/10">
                {lead.name} - {lead.company}
              </Command.Item>
            ))}
          </Command.Group>
        </Command.List>
        <div className="border-t border-white/10 px-4 py-2 font-mono text-xs text-gray-400">Cmd+K / Ctrl+K</div>
      </Command>
    </div>
  );
}
