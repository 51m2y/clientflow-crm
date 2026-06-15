import * as React from "react";
import { cn } from "@/utils/helpers";

export function Card({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("rounded-lg border border-cf-border bg-white p-5 shadow-sm dark:border-cf-dark-border dark:bg-cf-dark-surface", className)} {...props} />;
}
