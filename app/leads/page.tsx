"use client";

import { useMemo, useState } from "react";
import { Bot, Download, Eye, Search, Trash2, Users } from "lucide-react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/shared/EmptyState";
import { useAppStore } from "@/store/useAppStore";
import { formatCurrency, formatDate, getStatusColor } from "@/utils/helpers";
import type { Lead, LeadStatus } from "@/types";

const statuses: LeadStatus[] = ["New Lead", "Contacted", "Qualified", "Proposal Sent", "Negotiation", "Closed Won", "Closed Lost"];

export default function LeadsPage() {
  const { leads, addLead, deleteLead, setSelectedLead, setAiPanelOpen } = useAppStore();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All");
  const [sheet, setSheet] = useState<Lead | null>(null);
  const [modal, setModal] = useState(false);
  const filtered = useMemo(() => leads.filter((lead) => `${lead.name} ${lead.company} ${lead.email}`.toLowerCase().includes(query.toLowerCase()) && (status === "All" || lead.status === status)), [leads, query, status]);
  const create = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    addLead({
      id: crypto.randomUUID(),
      name: String(data.get("name")),
      company: String(data.get("company")),
      email: String(data.get("email")),
      phone: String(data.get("phone")),
      status: String(data.get("status")) as LeadStatus,
      value: Number(data.get("value")),
      assignedTo: String(data.get("assignedTo")),
      source: String(data.get("source")),
      lastContact: new Date().toISOString().slice(0, 10),
      tags: String(data.get("tags")).split(",").map((tag) => tag.trim()).filter(Boolean)
    });
    setModal(false);
  };
  return (
    <AppLayout>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3"><div><p className="text-sm text-cf-muted">Dashboard &gt; Leads</p><h1 className="text-2xl font-semibold">Leads Management</h1></div><div className="flex gap-2"><Button variant="outline" onClick={() => alert("This feature requires a Pro plan")}><Download className="h-4 w-4" /> Export CSV</Button><Button onClick={() => setModal(true)}>+ Add Lead</Button></div></div>
      <Card>
        <div className="mb-4 flex flex-col gap-3 lg:flex-row">
          <div className="relative flex-1"><Search className="absolute left-3 top-3 h-4 w-4 text-cf-muted" /><Input className="pl-9" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search name, company, email..." /></div>
          <select value={status} onChange={(event) => setStatus(event.target.value)} className="h-10 rounded-md border border-cf-border bg-white px-3 text-sm dark:border-cf-dark-border dark:bg-cf-dark-bg"><option>All</option>{statuses.map((item) => <option key={item}>{item}</option>)}</select>
          <select className="h-10 rounded-md border border-cf-border bg-white px-3 text-sm dark:border-cf-dark-border dark:bg-cf-dark-bg"><option>Assigned To</option><option>Chanda M.</option><option>Natasha B.</option><option>Kelvin D.</option></select>
        </div>
        {filtered.length === 0 ? <EmptyState icon={<Users />} title="No leads found" description="Try adjusting your filters or add a new lead." action={{ label: "Add Lead", onClick: () => setModal(true) }} /> : (
          <div className="overflow-x-auto"><table className="w-full min-w-[960px] text-left text-sm"><thead className="border-b border-cf-border text-xs uppercase text-cf-muted dark:border-cf-dark-border"><tr>{["Name", "Company", "Email", "Status", "Value", "Assigned To", "Last Contact", "Tags", "Actions"].map((h) => <th key={h} className="px-3 py-3">{h}</th>)}</tr></thead><tbody>{filtered.map((lead) => <tr key={lead.id} className="border-b border-cf-border last:border-0 dark:border-cf-dark-border"><td className="px-3 py-3"><button className="font-medium text-cf-blue" onClick={() => setSheet(lead)}>{lead.name}</button></td><td className="px-3 py-3">{lead.company}</td><td className="px-3 py-3">{lead.email}</td><td className="px-3 py-3"><Badge className={getStatusColor(lead.status)}>{lead.status}</Badge></td><td className="px-3 py-3">{formatCurrency(lead.value)}</td><td className="px-3 py-3">{lead.assignedTo}</td><td className="px-3 py-3">{formatDate(lead.lastContact)}</td><td className="px-3 py-3">{lead.tags.map((tag) => <Badge key={tag} className="mr-1 bg-gray-100 text-gray-700">{tag}</Badge>)}</td><td className="px-3 py-3"><div className="flex gap-1"><Button variant="ghost" size="icon" onClick={() => setSheet(lead)}><Eye className="h-4 w-4" /></Button><Button variant="ghost" size="icon" onClick={() => deleteLead(lead.id)}><Trash2 className="h-4 w-4" /></Button></div></td></tr>)}</tbody></table></div>
        )}
      </Card>
      {modal ? <div className="fixed inset-0 z-40 grid place-items-center bg-black/40 p-4"><Card className="w-full max-w-2xl"><h2 className="mb-4 text-lg font-semibold">Add Lead</h2><form onSubmit={create} className="grid gap-3 sm:grid-cols-2">{["name", "company", "email", "phone", "value", "assignedTo", "source", "tags"].map((name) => <Input key={name} required name={name} placeholder={name} />)}<select name="status" className="h-10 rounded-md border border-cf-border px-3">{statuses.map((item) => <option key={item}>{item}</option>)}</select><textarea name="notes" className="rounded-md border border-cf-border p-3 sm:col-span-2" placeholder="Notes" /><div className="flex gap-2 sm:col-span-2"><Button>Add Lead</Button><Button type="button" variant="outline" onClick={() => setModal(false)}>Cancel</Button></div></form></Card></div> : null}
      {sheet ? <aside className="fixed right-0 top-0 z-40 h-screen w-full max-w-xl overflow-auto border-l border-cf-border bg-white p-6 shadow-soft dark:border-cf-dark-border dark:bg-cf-dark-surface"><Button variant="ghost" onClick={() => setSheet(null)}>Close</Button><h2 className="mt-4 text-2xl font-semibold">{sheet.name}</h2><p className="text-cf-muted">{sheet.company}</p><div className="mt-6 grid gap-3 text-sm"><p>Email: {sheet.email}</p><p>Phone: {sheet.phone}</p><p>Status: <Badge className={getStatusColor(sheet.status)}>{sheet.status}</Badge></p><p>Value: {formatCurrency(sheet.value)}</p></div><div className="mt-6 rounded-md border border-cf-border p-4 dark:border-cf-dark-border"><h3 className="font-semibold">Activity timeline</h3><p className="mt-2 text-sm text-cf-muted">Call logged, proposal sent, pricing revision requested.</p></div><textarea className="mt-4 min-h-24 w-full rounded-md border border-cf-border p-3" placeholder="Add a note..." /><Button className="mt-4" onClick={() => { setSelectedLead(sheet); setAiPanelOpen(true); }}><Bot className="h-4 w-4" /> AI Insights</Button></aside> : null}
    </AppLayout>
  );
}
