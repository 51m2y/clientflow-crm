"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function KeyboardShortcutsModal() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "?") setOpen(true);
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4">
      <div className="w-full max-w-lg rounded-lg bg-white p-5 shadow-soft dark:bg-cf-dark-surface">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Keyboard Shortcuts</h2>
          <Button variant="ghost" size="icon" onClick={() => setOpen(false)} aria-label="Close shortcuts">
            <X className="h-4 w-4" />
          </Button>
        </div>
        <div className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
          <Shortcut title="Navigation" items={["G then D - Go to Dashboard", "G then L - Go to Leads", "G then P - Go to Pipeline", "G then A - Go to Analytics"]} />
          <Shortcut title="Actions" items={["Cmd+K - Open command palette", "N - New lead", "T - New task", "Escape - Close modal", "? - Show shortcuts"]} />
        </div>
      </div>
    </div>
  );
}

function Shortcut({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="font-semibold">{title}</h3>
      <div className="mt-2 space-y-2 text-cf-muted dark:text-cf-dark-muted">
        {items.map((item) => (
          <p key={item}>{item}</p>
        ))}
      </div>
    </div>
  );
}
