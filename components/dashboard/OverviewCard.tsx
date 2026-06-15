import { LucideIcon, TrendingUp } from "lucide-react";
import { Card } from "@/components/ui/card";

export function OverviewCard({ title, value, trend, icon: Icon, tone = "blue" }: { title: string; value: string; trend: string; icon: LucideIcon; tone?: "blue" | "green" | "amber" | "red" }) {
  const tones = { blue: "text-cf-blue bg-cf-blue-light", green: "text-cf-green bg-green-50", amber: "text-cf-amber bg-amber-50", red: "text-cf-red bg-red-50" };
  return (
    <Card>
      <div className="flex items-start justify-between">
        <span className={`grid h-10 w-10 place-items-center rounded-md ${tones[tone]}`}><Icon className="h-5 w-5" /></span>
        <span className="flex items-center gap-1 text-xs text-cf-green"><TrendingUp className="h-3 w-3" /> {trend}</span>
      </div>
      <p className="mt-5 text-sm text-cf-muted dark:text-cf-dark-muted">{title}</p>
      <p className="mt-1 text-2xl font-semibold">{value}</p>
      <div className="mt-4 flex h-7 items-end gap-1">{[35, 55, 42, 70, 62, 86, 74].map((h, i) => <span key={i} className="w-full rounded-t bg-cf-blue/20" style={{ height: `${h}%` }} />)}</div>
    </Card>
  );
}
