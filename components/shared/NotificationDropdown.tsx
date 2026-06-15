"use client";

import Link from "next/link";
import { useState } from "react";
import { Bell } from "lucide-react";
import { mockNotifications } from "@/data/notifications";
import { Button } from "@/components/ui/button";

export function NotificationDropdown() {
  const [items, setItems] = useState(mockNotifications);
  const [open, setOpen] = useState(false);
  const unread = items.filter((item) => !item.read).length;
  const colors: Record<string, string> = { alert: "bg-red-500", warning: "bg-amber-500", info: "bg-blue-500", success: "bg-green-500" };
  return (
    <div className="relative">
      <Button variant="ghost" size="icon" onClick={() => setOpen((value) => !value)} aria-label="Notifications">
        <Bell className="h-4 w-4" />
        {unread ? <span className="absolute right-1 top-1 h-2.5 w-2.5 rounded-full bg-cf-red" /> : null}
      </Button>
      {open ? (
        <div className="absolute right-0 top-12 z-30 w-80 rounded-lg border border-cf-border bg-white p-3 shadow-soft dark:border-cf-dark-border dark:bg-cf-dark-surface">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-sm font-semibold">{unread} unread notifications</p>
            <button className="text-xs text-cf-blue" onClick={() => setItems((prev) => prev.map((item) => ({ ...item, read: true })))}>
              Mark all as read
            </button>
          </div>
          <div className="space-y-1">
            {items.map((item) => (
              <Link href={item.href} key={item.id} className="flex gap-3 rounded-md p-2 text-sm hover:bg-cf-blue-light dark:hover:bg-cf-dark-border" onClick={() => setOpen(false)}>
                <span className={`mt-1 h-2 w-2 rounded-full ${colors[item.type]}`} />
                <span>
                  <span className="block text-cf-text dark:text-cf-dark-text">{item.text}</span>
                  <span className="text-xs text-cf-muted dark:text-cf-dark-muted">{item.time}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
