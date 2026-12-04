import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip";
import { cva } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const tooltipStyles = cva(
  "inline-flex items-center gap-1 rounded-md bg-foreground px-2 py-1 text-xs font-medium text-background",
);
const tooltipPositionerStyles = cva("z-10");

type TooltipContentProps = Omit<ComponentProps<typeof TooltipPrimitive.Popup>, "className"> & { className?: string };

function TooltipContent({ className, ...props }: TooltipContentProps) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Positioner side="top" align="end" sideOffset={8} className={tooltipPositionerStyles()}>
        <TooltipPrimitive.Popup className={cn(tooltipStyles(), className)} {...props} />
      </TooltipPrimitive.Positioner>
    </TooltipPrimitive.Portal>
  );
}

export const Tooltip = {
  Root: TooltipPrimitive.Root,
  Trigger: TooltipPrimitive.Trigger,
  Content: TooltipContent,
};
