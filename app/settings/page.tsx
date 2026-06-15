"use client";

import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { mockTeam } from "@/data/team";
import { ThemeToggle } from "@/components/shared/ThemeToggle";

const tabs = ["Profile", "Team", "Billing", "Notifications", "Appearance"];

export default function SettingsPage() {
  const [tab, setTab] = useState("Profile");
  return (
    <AppLayout>
      <div className="mb-6"><p className="text-sm text-cf-muted">Dashboard &gt; Settings</p><h1 className="text-2xl font-semibold">Settings</h1></div>
      <div className="mb-4 flex flex-wrap gap-2">{tabs.map((item) => <Button key={item} variant={tab === item ? "primary" : "outline"} onClick={() => setTab(item)}>{item}</Button>)}</div>
      <Card>
        {tab === "Profile" ? <section className="max-w-2xl space-y-3"><span className="grid h-16 w-16 place-items-center rounded-full bg-cf-blue font-semibold text-white">DU</span>{["Name", "Email", "Company", "Role", "Phone"].map((label) => <label key={label} className="block text-sm font-medium">{label}<Input className="mt-1" defaultValue={label === "Email" ? "demo@clientflow.io" : label === "Company" ? "Apex Agency" : label === "Role" ? "Admin" : ""} /></label>)}<Button onClick={() => alert("Settings saved")}>Save Changes</Button></section> : null}
        {tab === "Team" ? <section><Button className="mb-4">Invite Member</Button><div className="divide-y divide-cf-border dark:divide-cf-dark-border">{mockTeam.map((member) => <div key={member.id} className="flex items-center gap-3 py-3"><span className="grid h-10 w-10 place-items-center rounded-full bg-cf-blue text-xs font-semibold text-white">{member.avatar}</span><span className="flex-1"><span className="block font-medium">{member.name}</span><span className="text-sm text-cf-muted">{member.role} - {member.email}</span></span><span className={`h-2.5 w-2.5 rounded-full ${member.status === "online" ? "bg-green-500" : member.status === "away" ? "bg-amber-500" : "bg-gray-400"}`} /><Button variant="outline" size="sm">Remove</Button></div>)}</div></section> : null}
        {tab === "Billing" ? <section className="space-y-4"><h2 className="text-xl font-semibold">Current Plan: Growth - K599/month</h2><p>Next billing date: July 1, 2026</p><p>Usage: 6/20 team seats used</p><div className="h-3 rounded-full bg-gray-100"><div className="h-3 rounded-full bg-cf-blue" style={{ width: "30%" }} /></div><div className="flex gap-2"><Button>Upgrade to Enterprise</Button><Button variant="outline">Cancel Plan</Button></div><p>Payment method: **** **** **** 4242 (Visa)</p><Button variant="outline">Update payment method</Button></section> : null}
        {tab === "Notifications" ? <section className="space-y-4">{["Email notifications", "New lead assigned", "Deal won", "Task overdue", "In-app notifications", "Weekly digest email"].map((label) => <label key={label} className="flex items-center justify-between rounded-md border border-cf-border p-3 dark:border-cf-dark-border">{label}<input type="checkbox" defaultChecked /></label>)}</section> : null}
        {tab === "Appearance" ? <section className="space-y-5"><div><h2 className="font-semibold">Theme</h2><div className="mt-2 flex items-center gap-3"><ThemeToggle /><span className="text-sm text-cf-muted">Light / Dark / System supported via persisted local preference.</span></div></div><label className="block">Sidebar<select className="mt-1 h-10 w-full max-w-sm rounded-md border border-cf-border px-3"><option>Expanded</option><option>Collapsed</option></select></label><label className="block">Density<select className="mt-1 h-10 w-full max-w-sm rounded-md border border-cf-border px-3"><option>Comfortable</option><option>Compact</option></select></label></section> : null}
      </Card>
    </AppLayout>
  );
}
