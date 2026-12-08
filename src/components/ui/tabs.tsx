import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import { useRender } from "@base-ui/react/use-render";
import { cva } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const tabsBarStyles = cva("flex flex-wrap items-center gap-1 px-0.5 pb-2");
const tabsListStyles = cva("flex w-full flex-wrap items-center gap-1");
const tabTriggerStyles = cva([
  "inline-flex min-h-10 items-center justify-center gap-1.5 rounded-md px-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground",
  "data-active:bg-primary/12 data-active:text-primary",
  "aria-[current=location]:bg-primary/12 aria-[current=location]:text-primary",
]);

function TabsRoot(props: ComponentProps<typeof TabsPrimitive.Root>) {
  return <TabsPrimitive.Root data-slot="tabs" {...props} />;
}

function TabsBar({ as = "div", className, ref, ...props }: ComponentProps<"nav"> & { as?: "div" | "nav" }) {
  return useRender({
    defaultTagName: as,
    ref,
    props: { "data-slot": "tabs-bar", className: cn(tabsBarStyles(), className), ...props },
  });
}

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

function TabsContent(props: ComponentProps<typeof TabsPrimitive.Panel>) {
  return <TabsPrimitive.Panel data-slot="tabs-content" {...props} />;
}

function TabsLink({ className, ref, ...props }: ComponentProps<"a">) {
  return useRender({
    defaultTagName: "a",
    ref,
    props: { "data-slot": "tabs-trigger", className: cn(tabTriggerStyles(), className), ...props },
  });
}

export const Tabs = {
  Root: TabsRoot,
  Bar: TabsBar,
  List: TabsList,
  Trigger: TabsTrigger,
  Content: TabsContent,
  Link: TabsLink,
};
