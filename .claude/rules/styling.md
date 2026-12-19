---
paths:
  - "src/**/*.{css,astro,tsx}"
---

# Styling

- Reuse tokens from `src/styles/global.css`, Tailwind utilities and shadcn
  primitives before adding CSS. Read the tokens before inventing a value.
- `cn()` from `src/lib/utils.ts` merges conditional classes in React. Astro files
  use `class:list`. Never build class names by string interpolation.
- Reuse the existing variant helpers for sizes and states. Define new variants the
  same way the component already does.
- Design mobile-first.
- Static values use utilities. Inline styles are for genuinely runtime-dependent
  values only.
- Extract a repeated group of styles into focused component CSS using `@apply`
  with registered utilities. Scoped Astro CSS is valid for component-specific needs
  that utilities cannot express.
- Static markup does not need a React component just to reuse a style.

```tsx
<button
  className={cn("px-4 py-2", isActive && "bg-primary text-primary-foreground")}
/>
```

```astro
<a class:list={["link", { "link--active": isActive }]} href={href}>
  {label}
</a>
```
