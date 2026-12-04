# Shared UI components

Use [`src/components/ui/button.tsx`](src/components/ui/button.tsx) as the reference when adding or updating styled components in `src/components/ui`.

- Define reusable Tailwind classes in a module-level `cva` recipe from `class-variance-authority`.
- When a component offers style options, define them in `variants` and set `defaultVariants` as needed. Derive style prop types with `VariantProps<typeof recipe>`.
- Type native element or primitive props with React's `ComponentProps`. Forward those props and merge caller overrides with `cn(recipe(...), className)` from `@/lib/utils`.

## Compound component exports

Export a compound component as one named object `A` with each part exposed as a property `B`. Keep the individual part implementations private. Consumers import only `A` and render its parts as `<A.B />`.

For example, `InputGroup` exports the parts `Root`, `Input`, and `Button`:

```tsx
import { InputGroup } from "@/components/ui/input-group";

<InputGroup.Root>
  <InputGroup.Input aria-label="Search query" />
  <InputGroup.Button>Search</InputGroup.Button>
</InputGroup.Root>
```
