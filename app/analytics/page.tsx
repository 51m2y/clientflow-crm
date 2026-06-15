"use client";

import dynamic from "next/dynamic";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card } from "@/components/ui/card";

const AnalyticsCharts = dynamic(() => import("@/components/dashboard/AnalyticsCharts").then((mod) => mod.AnalyticsCharts), {
  ssr: false,
  loading: () => <div className="mt-6 grid gap-4 xl:grid-cols-2">{Array.from({ length: 6 }).map((_, index) => <Card key={index} className="h-[348px] animate-pulse bg-gray-100 dark:bg-cf-dark-surface" />)}</div>
});

export default function AnalyticsPage() {
  return (
    <AppLayout>
      <div className="mb-6"><p className="text-sm text-cf-muted">Dashboard &gt; Analytics</p><h1 className="text-2xl font-semibold">Analytics Dashboard</h1></div>
      <div className="grid gap-4 md:grid-cols-4">{[["Total Revenue (YTD)", "K127,400", "+34% YoY"], ["Avg Deal Size", "K15,925", "+12%"], ["Conversion Rate", "34%", "+8pts"], ["Avg Sales Cycle", "18 days", "-3 days"]].map(([title, value, trend]) => <Card key={title}><p className="text-sm text-cf-muted">{title}</p><p className="mt-2 text-2xl font-semibold">{value}</p><p className="mt-1 text-sm text-cf-green">{trend}</p></Card>)}</div>
      <AnalyticsCharts />
      <Card className="mt-6"><h2 className="font-semibold">Revenue Forecasting</h2><div className="mt-4 grid gap-3 md:grid-cols-3"><p>Likely close (&gt;70%): <b>K57,000</b></p><p>Possible close (40-70%): <b>K32,800</b></p><p>Total forecast: <b>K89,800</b></p></div><div className="mt-4 h-3 rounded-full bg-gray-100"><div className="h-3 rounded-full bg-cf-blue" style={{ width: "89.8%" }} /></div><p className="mt-2 text-sm text-cf-muted">89.8% towards K100,000 quarterly target</p></Card>
    </AppLayout>
  );
}
