import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip";
import { cva } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const tooltipStyles = cva(
  "inline-flex items-center gap-1 rounded-md bg-foreground px-2 py-1 text-xs font-medium text-background",
);
const tooltipPositionerStyles = cva("z-10");

function TooltipTrigger(props: ComponentProps<typeof TooltipPrimitive.Trigger>) {
  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />;
}

type TooltipContentProps = Omit<ComponentProps<typeof TooltipPrimitive.Popup>, "className"> &
  Pick<ComponentProps<typeof TooltipPrimitive.Positioner>, "align" | "alignOffset" | "side" | "sideOffset"> &
  { className?: string };

function TooltipContent({
  align = "end", alignOffset, side = "top", sideOffset = 8, className, ...props
}: TooltipContentProps) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
        className={tooltipPositionerStyles()}
      >
        <TooltipPrimitive.Popup data-slot="tooltip-content" className={cn(tooltipStyles(), className)} {...props} />
      </TooltipPrimitive.Positioner>
    </TooltipPrimitive.Portal>
  );
}

export const Tooltip = {
  Root: TooltipPrimitive.Root,
  Trigger: TooltipTrigger,
  Content: TooltipContent,
};
