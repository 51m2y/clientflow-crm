import * as React from "react";
import { cn } from "@/utils/helpers";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "icon";
};

export function Button({ className, variant = "primary", size = "md", ...props }: ButtonProps) {
  const variants = {
    primary: "bg-cf-blue text-white hover:bg-cf-blue-hover",
    secondary: "bg-gray-100 text-gray-900 hover:bg-gray-200 dark:bg-cf-dark-border dark:text-cf-dark-text",
    outline: "border border-cf-border bg-white text-cf-text hover:bg-gray-50 dark:border-cf-dark-border dark:bg-cf-dark-surface dark:text-cf-dark-text",
    ghost: "text-cf-muted hover:bg-cf-blue-light hover:text-cf-blue dark:text-cf-dark-muted dark:hover:bg-cf-dark-border",
    danger: "bg-cf-red text-white hover:bg-red-700"
  };
  const sizes = { sm: "h-8 px-3 text-xs", md: "h-10 px-4 text-sm", icon: "h-10 w-10 p-0" };
  return <button className={cn("inline-flex items-center justify-center gap-2 rounded-md font-medium transition", variants[variant], sizes[size], className)} {...props} />;
}
