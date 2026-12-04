import { cva } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const inputGroupRootStyles = cva("flex rounded-md border border-border bg-background/35");
const inputGroupInputStyles = cva("min-w-0 flex-1 rounded-l-md bg-transparent px-3 py-2");
const inputGroupButtonStyles = cva(
  "inline-flex min-h-10 min-w-10 shrink-0 items-center justify-center rounded-r-md border-l border-border px-2 text-primary transition-colors hover:bg-primary/8",
);

function InputGroupRoot({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn(inputGroupRootStyles(), className)} {...props} />;
}

function InputGroupInput({ className, ...props }: ComponentProps<"input">) {
  return <input className={cn(inputGroupInputStyles(), className)} {...props} />;
}

function InputGroupButton({ className, type = "button", ...props }: ComponentProps<"button">) {
  return (
    <button
      type={type}
      className={cn(inputGroupButtonStyles(), className)}
      {...props}
    />
  );
}

export const InputGroup = {
  Root: InputGroupRoot,
  Input: InputGroupInput,
  Button: InputGroupButton,
};
