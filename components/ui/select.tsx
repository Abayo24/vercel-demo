import React from "react";
import { cn } from "@/lib/utils";

export const Select = React.forwardRef<HTMLSelectElement, React.SelectHTMLAttributes<HTMLSelectElement>>(
  ({ className, children, ...props }, ref) => (
    <select
      ref={ref}
      className={cn(
        "w-full rounded-lg border border-black/15 bg-white px-3.5 py-2.5 text-sm outline-none transition-shadow",
        "focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500",
        "dark:bg-neutral-900 dark:border-white/15 dark:text-white",
        "aria-[invalid=true]:border-red-500",
        className
      )}
      {...props}
    >
      {children}
    </select>
  )
);
Select.displayName = "Select";
