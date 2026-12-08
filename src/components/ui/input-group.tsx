import { Input as InputPrimitive } from "@base-ui/react/input";
import { cva } from "class-variance-authority";
import type { ComponentProps } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const inputGroupRootStyles = cva("flex rounded-md border border-border bg-background/35");
const inputGroupInputStyles = cva("min-w-0 flex-1 rounded-l-md bg-transparent px-3 py-2");
const inputGroupButtonStyles = cva(
  "min-w-10 shrink-0 rounded-l-none rounded-r-md border-l border-border px-2 text-primary hover:bg-primary/8",
);

function InputGroupRoot({ className, ...props }: ComponentProps<"div">) {
  return <div data-slot="input-group" role="group" className={cn(inputGroupRootStyles(), className)} {...props} />;
}

function InputGroupInput({ className, ...props }: ComponentProps<"input">) {
  return (
    <InputPrimitive
      data-slot="input-group-control"
      className={cn(inputGroupInputStyles(), className)}
      {...props}
    />
  );
}

function InputGroupButton({
  className, type = "button", variant = "ghost", ...props
}: ComponentProps<typeof Button>) {
  return (
    <Button
      type={type}
      variant={variant}
      data-slot="input-group-button"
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
