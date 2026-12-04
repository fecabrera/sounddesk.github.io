import { cva } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const tooltipStyles = cva(
  "pointer-events-none absolute right-0 bottom-full z-10 mb-2 inline-flex items-center gap-1 rounded-md bg-foreground px-2 py-1 text-xs font-medium text-background",
);

export function Tooltip({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      role="tooltip"
      className={cn(tooltipStyles(), className)}
      {...props}
    />
  );
}
