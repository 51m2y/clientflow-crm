"use client";

import { Bar, BarChart, CartesianGrid, Cell, ComposedChart, Legend, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card } from "@/components/ui/card";
import { conversionData, leadSourceData, pipelineValueByStage, revenueData } from "@/data/analytics";

const team = [{ name: "Chanda", sales: 46000 }, { name: "Natasha", sales: 53000 }, { name: "Kelvin", sales: 28400 }];
const funnel = [{ stage: "New", count: 47 }, { stage: "Contacted", count: 34 }, { stage: "Qualified", count: 22 }, { stage: "Proposal", count: 14 }, { stage: "Won", count: 8 }];
const colors = ["#2563EB", "#16A34A", "#D97706", "#7C3AED", "#6B7280"];

export function AnalyticsCharts() {
  return (
    <div className="mt-6 grid gap-4 xl:grid-cols-2">
      <Chart title="Revenue vs Target"><ResponsiveContainer width="100%" height={280}><ComposedChart data={revenueData}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="month" /><YAxis /><Tooltip /><Legend /><Bar dataKey="revenue" fill="#2563EB" /><Line dataKey="target" stroke="#D97706" /></ComposedChart></ResponsiveContainer></Chart>
      <Chart title="Lead Conversion Funnel"><ResponsiveContainer width="100%" height={280}><BarChart data={funnel} layout="vertical"><XAxis type="number" /><YAxis dataKey="stage" type="category" /><Tooltip /><Bar dataKey="count" fill="#2563EB" /></BarChart></ResponsiveContainer></Chart>
      <Chart title="Lead Sources"><ResponsiveContainer width="100%" height={280}><PieChart><Pie data={leadSourceData} dataKey="value" nameKey="source" outerRadius={95}>{leadSourceData.map((entry, i) => <Cell key={entry.source} fill={colors[i]} />)}</Pie><Tooltip /><Legend /></PieChart></ResponsiveContainer></Chart>
      <Chart title="Sales by Team Member"><ResponsiveContainer width="100%" height={280}><BarChart data={team} layout="vertical"><XAxis type="number" /><YAxis dataKey="name" type="category" /><Tooltip /><Bar dataKey="sales" fill="#16A34A" /></BarChart></ResponsiveContainer></Chart>
      <Chart title="Conversion Rate Trend"><ResponsiveContainer width="100%" height={280}><LineChart data={conversionData}><XAxis dataKey="month" /><YAxis /><Tooltip /><Line dataKey="rate" stroke="#7C3AED" strokeWidth={3} /></LineChart></ResponsiveContainer></Chart>
      <Chart title="Pipeline Value by Stage"><ResponsiveContainer width="100%" height={280}><BarChart data={pipelineValueByStage}><XAxis dataKey="stage" /><YAxis /><Tooltip /><Bar dataKey="value" fill="#D97706" /></BarChart></ResponsiveContainer></Chart>
    </div>
  );
}

function Chart({ title, children }: { title: string; children: React.ReactNode }) {
  return <Card><h2 className="mb-4 font-semibold">{title}</h2>{children}</Card>;
}
