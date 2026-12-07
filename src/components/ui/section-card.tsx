import { cva, type VariantProps } from "class-variance-authority";
import type { LucideIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { IconBadge } from "@/components/ui/icon-badge";
import { cn } from "@/lib/utils";

const sectionCardStyles = cva(
  "rounded-2xl border border-border bg-[#1b1f16] [--section-card-padding:calc(var(--spacing)*6)] sm:[--section-card-padding:calc(var(--spacing)*8)] lg:[--section-card-padding:calc(var(--spacing)*10)]",
  {
    variants: {
      padded: { true: "p-(--section-card-padding)", false: null },
    },
    defaultVariants: { padded: true },
  },
);
const sectionCardHeadingStyles = cva("text-[clamp(1.85rem,4vw,2.45rem)]");

type SectionCardRootProps = ComponentProps<"div"> & VariantProps<typeof sectionCardStyles>;
type SectionCardHeaderProps = ComponentProps<"h2"> & { icon?: LucideIcon };

function SectionCardRoot({ className, padded, ...props }: SectionCardRootProps) {
  return <div className={cn(sectionCardStyles({ padded }), className)} {...props} />;
}

function SectionCardHeader({ icon, className, ...props }: SectionCardHeaderProps) {
  return (
    <header>
      {icon && <IconBadge icon={icon} />}
      <h2 className={cn(sectionCardHeadingStyles(), className)} {...props} />
    </header>
  );
}

export const SectionCard = {
  Root: SectionCardRoot,
  Header: SectionCardHeader,
};
