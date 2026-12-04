import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import { cva } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const tabsListStyles = cva("flex items-center gap-1");
const tabTriggerStyles = cva([
  "inline-flex min-h-10 items-center justify-center gap-1.5 rounded-md px-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground",
  "data-active:bg-primary/12 data-active:text-primary",
  "aria-[current=location]:bg-primary/12 aria-[current=location]:text-primary",
]);

type TabsListProps = Omit<ComponentProps<typeof TabsPrimitive.List>, "className"> & { className?: string };

function TabsList({ className, ...props }: TabsListProps) {
  return <TabsPrimitive.List data-slot="tabs-list" className={cn(tabsListStyles(), className)} {...props} />;
}

type TabsTriggerProps = Omit<ComponentProps<typeof TabsPrimitive.Tab>, "className"> & { className?: string };

function TabsTrigger({ className, ...props }: TabsTriggerProps) {
  return (
    <TabsPrimitive.Tab
      data-slot="tabs-trigger"
      className={cn(tabTriggerStyles(), className)}
      {...props}
    />
  );
}

function TabLink({ className, ...props }: ComponentProps<"a">) {
  return <a data-slot="tabs-trigger" className={cn(tabTriggerStyles(), className)} {...props} />;
}

export const Tabs = {
  Root: TabsPrimitive.Root,
  List: TabsList,
  Trigger: TabsTrigger,
  Content: TabsPrimitive.Panel,
  Link: TabLink,
};
