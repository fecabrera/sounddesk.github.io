import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const cardStyles = cva("border border-border", {
  variants: {
    variant: {
      section: "rounded-2xl bg-card p-(--section-card-padding)",
      flush: "rounded-2xl bg-card",
      inset: "flex min-w-0 flex-col rounded-lg bg-background/35",
    },
  },
  compoundVariants: [{
    variant: ["section", "flush"],
    className: "[--section-card-padding:calc(var(--spacing)*6)] sm:[--section-card-padding:calc(var(--spacing)*8)] lg:[--section-card-padding:calc(var(--spacing)*10)]",
  }],
  defaultVariants: { variant: "section" },
});
const cardTitleStyles = cva("text-[clamp(1.85rem,4vw,2.45rem)]");

type CardRootProps = ComponentProps<"div"> & VariantProps<typeof cardStyles>;

function CardRoot({ className, variant, ...props }: CardRootProps) {
  return <div data-slot="card" className={cn(cardStyles({ variant }), className)} {...props} />;
}

function CardHeader(props: ComponentProps<"header">) {
  return <header data-slot="card-header" {...props} />;
}

function CardTitle({ className, ...props }: ComponentProps<"h2">) {
  return <h2 data-slot="card-title" className={cn(cardTitleStyles(), className)} {...props} />;
}

export const Card = {
  Root: CardRoot,
  Header: CardHeader,
  Title: CardTitle,
};
