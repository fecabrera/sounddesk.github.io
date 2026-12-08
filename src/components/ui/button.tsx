import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-lg text-sm font-semibold whitespace-nowrap transition-colors [&_svg]:size-4",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        outline: "border border-border bg-background/35 text-foreground hover:bg-white/8 hover:border-white/25",
        ghost: "text-foreground",
      },
      size: {
        icon: "min-h-10 w-10",
        md: "min-h-10 px-4",
      }
    },
    defaultVariants: { variant: "default", size: "md" },
  },
);

type ButtonProps = Omit<ComponentProps<typeof ButtonPrimitive>, "className"> &
  VariantProps<typeof buttonVariants> & { className?: string };

export function Button({ className, variant, size, ...props }: ButtonProps) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

type ButtonLinkProps = ComponentProps<"a"> & VariantProps<typeof buttonVariants>;

export function ButtonLink({ className, variant, ref, ...props }: ButtonLinkProps) {
  return useRender({
    defaultTagName: "a",
    ref,
    props: { "data-slot": "button", className: cn(buttonVariants({ variant }), className), ...props },
  });
}
