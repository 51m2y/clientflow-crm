"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export function QuickAddMenu() {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <Button size="icon" onClick={() => setOpen((value) => !value)} aria-label="Quick add">
        <Plus className="h-4 w-4" />
      </Button>
      {open ? (
        <div className="absolute right-0 top-12 z-30 w-48 rounded-lg border border-cf-border bg-white p-2 shadow-soft dark:border-cf-dark-border dark:bg-cf-dark-surface">
          {["Add Lead", "Add Task", "Log Call"].map((item) => (
            <button key={item} className="block w-full rounded-md px-3 py-2 text-left text-sm hover:bg-cf-blue-light dark:hover:bg-cf-dark-border" onClick={() => setOpen(false)}>
              {item}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
