import React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        "w-full rounded-lg border border-black/15 bg-white px-3.5 py-2.5 text-sm outline-none transition-shadow",
        "focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500",
        "dark:bg-neutral-900 dark:border-white/15 dark:text-white",
        "aria-[invalid=true]:border-red-500 aria-[invalid=true]:ring-red-200",
        className
      )}
      {...props}
    />
  )
);
Input.displayName = "Input";

export const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(
        "w-full rounded-lg border border-black/15 bg-white px-3.5 py-2.5 text-sm outline-none transition-shadow",
        "focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500",
        "dark:bg-neutral-900 dark:border-white/15 dark:text-white",
        "aria-[invalid=true]:border-red-500 aria-[invalid=true]:ring-red-200",
        className
      )}
      {...props}
    />
  )
);
Textarea.displayName = "Textarea";
