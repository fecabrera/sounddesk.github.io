import { cva, type VariantProps } from "class-variance-authority";
import type { LucideIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const iconBadgeStyles = cva(
  "flex shrink-0 items-center justify-center rounded-lg border border-primary/20 bg-primary/8 text-primary",
  {
    variants: {
      size: { default: "size-11", large: "size-12" },
    },
    defaultVariants: { size: "default" },
  },
);

type IconBadgeProps = Omit<ComponentProps<"span">, "children"> &
  VariantProps<typeof iconBadgeStyles> & { icon: LucideIcon };

export function IconBadge({ icon: Icon, size, className, ...props }: IconBadgeProps) {
  return (
    <span aria-hidden="true" className={cn(iconBadgeStyles({ size }), className)} {...props}>
      <Icon size={size === "large" ? 24 : 22} strokeWidth={1.6} />
    </span>
  );
}
