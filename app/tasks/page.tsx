"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { useAppStore } from "@/store/useAppStore";
import { formatDate, getPriorityColor } from "@/utils/helpers";
import type { Task } from "@/types";

function parseDateOnly(date: string) {
  const [year, month, day] = date.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function isOverdue(task: Task) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return task.status !== "Completed" && parseDateOnly(task.dueDate) < today;
}

export default function TasksPage() {
  const { tasks, addTask, toggleTask, deleteTask, updateTask } = useAppStore();
  const [view, setView] = useState<"List" | "Board">("List");
  const [modal, setModal] = useState(false);
  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    addTask({ id: crypto.randomUUID(), title: String(data.get("title")), description: String(data.get("description")), dueDate: String(data.get("dueDate")), priority: String(data.get("priority")) as Task["priority"], status: "Pending", assignedTo: String(data.get("assignedTo")), relatedLead: null });
    setModal(false);
  };
  return (
    <AppLayout>
      <div className="mb-6 flex items-center justify-between"><div><p className="text-sm text-cf-muted">Dashboard &gt; Tasks</p><h1 className="text-2xl font-semibold">Task Manager</h1></div><Button onClick={() => setModal(true)}>+ Add Task</Button></div>
      <div className="mb-4 flex gap-2"><Button variant={view === "List" ? "primary" : "outline"} onClick={() => setView("List")}>List</Button><Button variant={view === "Board" ? "primary" : "outline"} onClick={() => setView("Board")}>Board</Button></div>
      {view === "List" ? <Card><div className="overflow-x-auto"><table className="w-full min-w-[760px] text-sm"><tbody>{tasks.map((task) => <tr key={task.id} className="border-b border-cf-border last:border-0 dark:border-cf-dark-border"><td className="py-3"><input type="checkbox" checked={task.status === "Completed"} onChange={() => toggleTask(task.id)} /></td><td className="py-3 font-medium">{task.title}<p className="text-xs font-normal text-cf-muted">{task.description}</p></td><td><Badge className={getPriorityColor(task.priority)}>{task.priority}</Badge></td><td className={isOverdue(task) ? "text-cf-red" : ""}>{formatDate(task.dueDate)}</td><td>{task.assignedTo}</td><td><Button variant="ghost" size="icon" onClick={() => deleteTask(task.id)}><Trash2 className="h-4 w-4" /></Button></td></tr>)}</tbody></table></div></Card> : <div className="grid gap-4 md:grid-cols-3">{(["Pending", "In Progress", "Completed"] as Task["status"][]).map((status) => <div key={status} className="rounded-lg border border-cf-border bg-gray-50 p-3 dark:border-cf-dark-border dark:bg-cf-dark-surface/60"><h2 className="font-semibold">{status === "Pending" ? "To Do" : status === "Completed" ? "Done" : status}</h2><div className="mt-3 space-y-3">{tasks.filter((task) => task.status === status).map((task) => <Card key={task.id} draggable className="p-4"><p className="font-medium">{task.title}</p><Badge className={getPriorityColor(task.priority)}>{task.priority}</Badge><div className="mt-3 flex gap-2"><Button size="sm" variant="outline" onClick={() => updateTask(task.id, { status: "In Progress" })}>Start</Button><Button size="sm" onClick={() => updateTask(task.id, { status: "Completed" })}>Done</Button></div></Card>)}</div></div>)}</div>}
      {modal ? <div className="fixed inset-0 z-40 grid place-items-center bg-black/40 p-4"><Card className="w-full max-w-lg"><h2 className="mb-4 text-lg font-semibold">Add Task</h2><form onSubmit={submit} className="space-y-3"><Input required name="title" placeholder="Title" /><textarea required name="description" className="w-full rounded-md border border-cf-border p-3" placeholder="Description" /><Input required name="dueDate" type="date" /><select name="priority" className="h-10 w-full rounded-md border border-cf-border px-3"><option>High</option><option>Medium</option><option>Low</option></select><Input required name="assignedTo" placeholder="Assign To" /><div className="flex gap-2"><Button>Add Task</Button><Button type="button" variant="outline" onClick={() => setModal(false)}>Cancel</Button></div></form></Card></div> : null}
    </AppLayout>
  );
}
