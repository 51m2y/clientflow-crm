"use client";

import { useEffect, useState } from "react";
import "driver.js/dist/driver.css";
import dynamic from "next/dynamic";
import { Briefcase, CheckSquare, Users, WalletCards } from "lucide-react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card } from "@/components/ui/card";
import { OverviewCard } from "@/components/dashboard/OverviewCard";
import { ActivityFeed } from "@/components/dashboard/ActivityFeed";
import { UpcomingTasks } from "@/components/dashboard/UpcomingTasks";

const RevenueChart = dynamic(() => import("@/components/dashboard/RevenueChart").then((mod) => mod.RevenueChart), {
  ssr: false,
  loading: () => <ChartSkeleton />
});
const LeadSourceChart = dynamic(() => import("@/components/dashboard/LeadSourceChart").then((mod) => mod.LeadSourceChart), {
  ssr: false,
  loading: () => <ChartSkeleton />
});

export default function DashboardPage() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 300);
    if (!sessionStorage.getItem("cf-tour-done")) {
      const tourTimer = setTimeout(async () => {
        const { driver } = await import("driver.js");
        driver({
          steps: [
            { element: "aside", popover: { title: "Sidebar", description: "Navigate between modules here" } },
            { element: "#overview", popover: { title: "Overview cards", description: "Your key metrics at a glance" } },
            { element: "#revenue-chart", popover: { title: "Revenue chart", description: "Track performance over time" } },
            { element: "header button[aria-label='Quick add']", popover: { title: "Quick add", description: "Add leads and tasks instantly" } }
          ]
        }).drive();
        sessionStorage.setItem("cf-tour-done", "true");
      }, 600);
      return () => {
        clearTimeout(timer);
        clearTimeout(tourTimer);
      };
    }
    return () => clearTimeout(timer);
  }, []);
  return (
    <AppLayout>
      <div className="mb-6">
        <p className="text-sm text-cf-muted dark:text-cf-dark-muted">Dashboard</p>
        <h1 className="text-2xl font-semibold">Apex Agency Command Center</h1>
      </div>
      {loading ? (
        <div className="grid gap-4 md:grid-cols-4">{Array.from({ length: 4 }).map((_, i) => <Card key={i} className="h-40 animate-pulse bg-gray-100 dark:bg-cf-dark-surface" />)}</div>
      ) : (
        <>
          <section id="overview" className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <OverviewCard title="Total Leads" value="47" trend="+8 this month" icon={Users} />
            <OverviewCard title="Active Clients" value="12" trend="+2 this month" icon={Briefcase} tone="green" />
            <OverviewCard title="Revenue (MTD)" value="K31,200" trend="+18%" icon={WalletCards} tone="amber" />
            <OverviewCard title="Tasks Due" value="3" trend="2 overdue" icon={CheckSquare} tone="red" />
          </section>
          <section className="mt-6 grid gap-4 xl:grid-cols-[1.5fr_1fr]">
            <Card id="revenue-chart"><div className="mb-4 flex items-center justify-between"><h2 className="font-semibold">Monthly Revenue</h2><span className="text-xs text-cf-muted">7d 30d 90d 1y</span></div><RevenueChart /></Card>
            <Card><h2 className="mb-4 font-semibold">Lead Sources</h2><LeadSourceChart /></Card>
          </section>
          <section className="mt-6 grid gap-4 xl:grid-cols-[1.3fr_0.7fr]"><ActivityFeed /><UpcomingTasks /></section>
        </>
      )}
    </AppLayout>
  );
}

function ChartSkeleton() {
  return <div className="h-72 animate-pulse rounded-md bg-gray-100 dark:bg-cf-dark-border" />;
}
