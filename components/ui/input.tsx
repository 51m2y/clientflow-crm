import * as React from "react";
import { cn } from "@/utils/helpers";

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={cn(
        "h-10 w-full rounded-md border border-cf-border bg-white px-3 text-sm text-cf-text placeholder:text-cf-muted dark:border-cf-dark-border dark:bg-cf-dark-bg dark:text-cf-dark-text",
        props.className
      )}
    />
  );
}
