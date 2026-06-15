"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { leadSourceData } from "@/data/analytics";

const colors = ["#2563EB", "#16A34A", "#D97706", "#7C3AED", "#6B7280"];

export function LeadSourceChart() {
  return (
    <div className="h-72">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={leadSourceData} dataKey="value" nameKey="source" innerRadius={58} outerRadius={92} paddingAngle={3}>
            {leadSourceData.map((entry, index) => <Cell key={entry.source} fill={colors[index]} />)}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
