import { Menu as MenuPrimitive } from "@base-ui/react/menu";
import { cva } from "class-variance-authority";
import { Check } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const dropdownMenuContentStyles = cva(
  "max-h-(--available-height) min-w-40 overflow-y-auto rounded-lg border border-border bg-popover p-1 shadow-lg",
);
const dropdownMenuPositionerStyles = cva("z-30");
const dropdownMenuRadioItemStyles = cva(
  "flex cursor-default items-center gap-3 rounded-md px-3 py-2 text-sm outline-none data-highlighted:bg-primary/12 data-highlighted:text-primary data-disabled:pointer-events-none data-disabled:opacity-50",
);
const dropdownMenuIndicatorStyles = cva("text-primary");

function DropdownMenuTrigger(props: ComponentProps<typeof MenuPrimitive.Trigger>) {
  return <MenuPrimitive.Trigger data-slot="dropdown-menu-trigger" {...props} />;
}

type DropdownMenuContentProps = Omit<ComponentProps<typeof MenuPrimitive.Popup>, "className"> &
  Pick<ComponentProps<typeof MenuPrimitive.Positioner>, "align" | "alignOffset" | "side" | "sideOffset"> &
  { className?: string };

function DropdownMenuContent({
  align = "start", alignOffset, side, sideOffset = 4, className, ...props
}: DropdownMenuContentProps) {
  return (
    <MenuPrimitive.Portal>
      <MenuPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
        className={dropdownMenuPositionerStyles()}
      >
        <MenuPrimitive.Popup
          data-slot="dropdown-menu-content"
          className={cn(dropdownMenuContentStyles(), className)}
          {...props}
        />
      </MenuPrimitive.Positioner>
    </MenuPrimitive.Portal>
  );
}

function DropdownMenuRadioGroup(props: ComponentProps<typeof MenuPrimitive.RadioGroup>) {
  return <MenuPrimitive.RadioGroup data-slot="dropdown-menu-radio-group" {...props} />;
}

type DropdownMenuRadioItemProps = Omit<ComponentProps<typeof MenuPrimitive.RadioItem>, "className"> &
  { className?: string };

function DropdownMenuRadioItem({ className, children, ...props }: DropdownMenuRadioItemProps) {
  return (
    <MenuPrimitive.RadioItem
      data-slot="dropdown-menu-radio-item"
      className={cn(dropdownMenuRadioItemStyles(), className)}
      {...props}
    >
      {children}
      <MenuPrimitive.RadioItemIndicator
        data-slot="dropdown-menu-radio-item-indicator"
        className={dropdownMenuIndicatorStyles()}
      >
        <Check size={16} aria-hidden="true" />
      </MenuPrimitive.RadioItemIndicator>
    </MenuPrimitive.RadioItem>
  );
}

export const DropdownMenu = {
  Root: MenuPrimitive.Root,
  Trigger: DropdownMenuTrigger,
  Content: DropdownMenuContent,
  RadioGroup: DropdownMenuRadioGroup,
  RadioItem: DropdownMenuRadioItem,
};
