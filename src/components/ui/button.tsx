import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold whitespace-nowrap transition-colors [&_svg]:size-4",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        outline: "border border-border bg-background/35 text-foreground hover:bg-white/8 hover:border-white/25",
        ghost: "text-foreground",
      },
      disabled: {
        true: "bg-neutral-500 hover:bg-neutral-500 cursor-not-allowed text-neutral-800"
      },
    },
    defaultVariants: { variant: "default", disabled: false },
  },
);

type ButtonLinkProps = ComponentProps<"a"> & VariantProps<typeof buttonVariants>;

export function ButtonLink({ className, variant, disabled, ...props }: ButtonLinkProps) {
  return <a data-slot="button" className={cn(buttonVariants({ variant, disabled }), className)} {...props} />;
}
