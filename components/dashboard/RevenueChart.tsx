"use client";

import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { revenueData } from "@/data/analytics";

export function RevenueChart() {
  return (
    <div className="h-72">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={revenueData}>
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip formatter={(value) => `K${Number(value).toLocaleString()}`} />
          <Line type="monotone" dataKey="target" stroke="#9CA3AF" strokeDasharray="4 4" />
          <Line type="monotone" dataKey="revenue" stroke="#2563EB" strokeWidth={3} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
