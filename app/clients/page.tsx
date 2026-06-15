"use client";

import { useMemo, useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { mockClients } from "@/data/clients";
import { formatCurrency, formatDate } from "@/utils/helpers";

export default function ClientsPage() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<(typeof mockClients)[number] | null>(null);
  const clients = useMemo(() => mockClients.filter((client) => `${client.name} ${client.company} ${client.industry}`.toLowerCase().includes(query.toLowerCase())), [query]);
  return (
    <AppLayout>
      <div className="mb-6"><p className="text-sm text-cf-muted">Dashboard &gt; Clients</p><h1 className="text-2xl font-semibold">Client Directory</h1></div>
      <div className="mb-4 grid gap-3 md:grid-cols-3"><Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search clients..." /><select className="h-10 rounded-md border border-cf-border px-3 dark:border-cf-dark-border dark:bg-cf-dark-bg"><option>Industry</option><option>Finance</option><option>Retail</option></select><select className="h-10 rounded-md border border-cf-border px-3 dark:border-cf-dark-border dark:bg-cf-dark-bg"><option>Status</option><option>Active</option><option>Inactive</option></select></div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">{clients.map((client) => <Card key={client.id}><div className="flex items-start justify-between"><span className="grid h-12 w-12 place-items-center rounded-full bg-cf-blue text-sm font-semibold text-white">{client.name.split(" ").map((part) => part[0]).join("")}</span><Badge className={client.status === "Active" ? "bg-green-50 text-cf-green" : "bg-gray-100 text-gray-700"}>{client.status}</Badge></div><h2 className="mt-4 font-semibold">{client.name}</h2><p className="text-sm text-cf-muted">{client.company}</p><Badge className="mt-3 bg-cf-blue-light text-cf-blue">{client.industry}</Badge><p className="mt-4 text-sm">Total value <span className="font-semibold">{formatCurrency(client.value)}</span></p><p className="mt-1 text-xs text-cf-muted">Assigned to {client.assignedTo}</p><button className="mt-4 text-sm font-medium text-cf-blue" onClick={() => setSelected(client)}>View Details</button></Card>)}</div>
      {selected ? <aside className="fixed right-0 top-0 z-40 h-screen w-full max-w-lg border-l border-cf-border bg-white p-6 shadow-soft dark:border-cf-dark-border dark:bg-cf-dark-surface"><button className="text-sm text-cf-blue" onClick={() => setSelected(null)}>Close</button><h2 className="mt-4 text-2xl font-semibold">{selected.company}</h2><p className="text-cf-muted">{selected.name} - {selected.industry}</p><div className="mt-6 space-y-2 text-sm"><p>{selected.email}</p><p>{selected.phone}</p><p>Client since {formatDate(selected.since)}</p><p>Deal history: {formatCurrency(selected.value)} retained revenue</p><p>Tasks: onboarding review, quarterly growth planning</p></div></aside> : null}
    </AppLayout>
  );
}
