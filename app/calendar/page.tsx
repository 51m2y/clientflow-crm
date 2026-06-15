"use client";

import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const events = [
  { day: 9, title: "Follow-up call - Chipo Mutale", tone: "bg-amber-100 text-amber-700" },
  { day: 10, title: "Onboarding call - Mutinta Chileshe", tone: "bg-blue-100 text-blue-700" },
  { day: 12, title: "Cold email batch deadline", tone: "bg-gray-100 text-gray-700" },
  { day: 15, title: "Team standup", tone: "bg-green-100 text-green-700" },
  { day: 18, title: "Proposal deadline - African Sun Hotels", tone: "bg-amber-100 text-amber-700" },
  { day: 22, title: "Q3 strategy meeting", tone: "bg-blue-100 text-blue-700" }
];

export default function CalendarPage() {
  const [view, setView] = useState("Month");
  const [selected, setSelected] = useState(9);
  return (
    <AppLayout>
      <div className="mb-6 flex items-center justify-between"><div><p className="text-sm text-cf-muted">Dashboard &gt; Calendar</p><h1 className="text-2xl font-semibold">Calendar</h1></div><Button>+ Add Event</Button></div>
      <div className="mb-4 flex gap-2">{["Month", "Week", "Day"].map((item) => <Button key={item} variant={view === item ? "primary" : "outline"} onClick={() => setView(item)}>{item}</Button>)}</div>
      <div className="grid gap-4 xl:grid-cols-[1fr_320px]"><Card><div className="grid grid-cols-7 gap-px overflow-hidden rounded-md border border-cf-border bg-cf-border text-sm dark:border-cf-dark-border">{["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map((d) => <div key={d} className="bg-gray-50 p-2 font-medium dark:bg-cf-dark-bg">{d}</div>)}{Array.from({ length: 35 }).map((_, i) => { const day = i + 1; return <button key={day} onClick={() => setSelected(day)} className="min-h-28 bg-white p-2 text-left align-top dark:bg-cf-dark-surface"><span className="font-medium">{day}</span>{events.filter((event) => event.day === day).map((event) => <span key={event.title} className={`mt-2 block rounded px-2 py-1 text-xs ${event.tone}`}>{event.title}</span>)}</button>; })}</div></Card><Card><h2 className="font-semibold">June {selected}</h2><div className="mt-4 space-y-2">{events.filter((event) => event.day === selected).map((event) => <button key={event.title} className={`block w-full rounded-md px-3 py-2 text-left text-sm ${event.tone}`}>{event.title}</button>)}{!events.some((event) => event.day === selected) ? <p className="text-sm text-cf-muted">No events scheduled.</p> : null}</div></Card></div>
    </AppLayout>
  );
}
