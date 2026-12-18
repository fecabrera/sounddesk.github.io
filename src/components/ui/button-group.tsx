import { Separator as SeparatorPrimitive } from "@base-ui/react/separator";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const buttonGroupStyles = cva("flex w-fit items-stretch *:focus-visible:relative *:focus-visible:z-10", {
  variants: {
    orientation: {
      horizontal: "[&>[data-slot]:has(~[data-slot])]:rounded-e-none [&>[data-slot]~[data-slot]]:rounded-s-none [&>[data-slot]~[data-slot]]:border-s-0",
      vertical: "flex-col [&>[data-slot]:has(~[data-slot])]:rounded-b-none [&>[data-slot]~[data-slot]]:rounded-t-none [&>[data-slot]~[data-slot]]:border-t-0",
    },
  },
  defaultVariants: { orientation: "horizontal" },
});
const buttonGroupSeparatorStyles = cva("shrink-0 self-stretch bg-border data-horizontal:h-px data-vertical:w-px");

type ButtonGroupRootProps = ComponentProps<"div"> & VariantProps<typeof buttonGroupStyles>;

function ButtonGroupRoot({ className, orientation = "horizontal", ...props }: ButtonGroupRootProps) {
  return (
    <div
      role="group"
      data-slot="button-group"
      data-orientation={orientation}
      className={cn(buttonGroupStyles({ orientation }), className)}
      {...props}
    />
  );
}

type ButtonGroupSeparatorProps = Omit<ComponentProps<typeof SeparatorPrimitive>, "className"> &
  { className?: string };

function ButtonGroupSeparator({ className, orientation = "vertical", ...props }: ButtonGroupSeparatorProps) {
  return (
    <SeparatorPrimitive
      data-slot="button-group-separator"
      orientation={orientation}
      className={cn(buttonGroupSeparatorStyles(), className)}
      {...props}
    />
  );
}

export const ButtonGroup = {
  Root: ButtonGroupRoot,
  Separator: ButtonGroupSeparator,
};
