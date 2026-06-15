"use client";

import { useAppStore } from "@/store/useAppStore";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatDate, getPriorityColor } from "@/utils/helpers";

export function UpcomingTasks() {
  const tasks = useAppStore((state) => state.tasks).filter((task) => task.status !== "Completed").slice(0, 3);
  return (
    <Card>
      <h2 className="font-semibold">Upcoming Tasks</h2>
      <div className="mt-4 space-y-3">
        {tasks.map((task) => (
          <div key={task.id} className="rounded-md border border-cf-border p-3 text-sm dark:border-cf-dark-border">
            <div className="flex items-center justify-between gap-2"><p className="font-medium">{task.title}</p><Badge className={getPriorityColor(task.priority)}>{task.priority}</Badge></div>
            <p className="mt-1 text-xs text-cf-muted">{formatDate(task.dueDate)} - {task.assignedTo}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}
