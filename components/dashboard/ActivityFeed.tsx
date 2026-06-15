import { mockActivity } from "@/data/activity";
import { Card } from "@/components/ui/card";

export function ActivityFeed() {
  return (
    <Card>
      <h2 className="font-semibold">Recent Activity</h2>
      <div className="mt-4 space-y-4">
        {mockActivity.map((item) => (
          <div key={item.id} className="flex gap-3 text-sm">
            <span className="mt-1 h-2 w-2 rounded-full bg-cf-blue" />
            <div><p>{item.text}</p><p className="text-xs text-cf-muted">{item.time} by {item.user}</p></div>
          </div>
        ))}
      </div>
    </Card>
  );
}
