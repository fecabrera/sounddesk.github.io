import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export const Tabs = TabsPrimitive.Root;
export const TabsContent = TabsPrimitive.Panel;
export const tabTriggerClassName =
  "inline-flex min-h-10 items-center justify-center gap-1.5 rounded-md px-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground";

type TabsListProps = Omit<ComponentProps<typeof TabsPrimitive.List>, "className"> & { className?: string };

export function TabsList({ className, ...props }: TabsListProps) {
  return <TabsPrimitive.List data-slot="tabs-list" className={cn("flex items-center gap-1", className)} {...props} />;
}

type TabsTriggerProps = Omit<ComponentProps<typeof TabsPrimitive.Tab>, "className"> & { className?: string };

export function TabsTrigger({ className, ...props }: TabsTriggerProps) {
  return (
    <TabsPrimitive.Tab
      data-slot="tabs-trigger"
      className={cn(
        tabTriggerClassName,
        "data-active:bg-primary/12 data-active:text-primary",
        className,
      )}
      {...props}
    />
  );
}
