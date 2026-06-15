import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(value: number): string {
  return `K${value.toLocaleString("en-ZM")}`;
}

export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString("en-ZM", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}

export function getPriorityColor(priority: string): string {
  return { High: "text-red-600 bg-red-50", Medium: "text-amber-600 bg-amber-50", Low: "text-green-600 bg-green-50" }[priority] ?? "";
}

export function getStatusColor(status: string): string {
  const map: Record<string, string> = {
    "New Lead": "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-200",
    Contacted: "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-200",
    Qualified: "bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-200",
    "Proposal Sent": "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-200",
    Negotiation: "bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-200",
    "Closed Won": "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-200",
    "Closed Lost": "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-200"
  };
  return map[status] ?? "bg-gray-100 text-gray-700";
}
