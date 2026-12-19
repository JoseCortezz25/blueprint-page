---
paths:
  - "src/**/*.{ts,tsx,astro}"
---

# Naming conventions

Team policy, not a claim that ESLint enforces every line. Preserve library
primitives in `src/components/ui/` and framework-owned filenames (`index.astro`,
`[slug].astro`, `content.config.ts`, `actions/index.ts`).

## Files and folders

- Identifiers are English. Folders and component files use kebab-case.
- `login-form.tsx` exports a named `LoginForm`. Astro files are kebab-case too:
  `hero-card.astro`. Dynamic routes keep Astro syntax: `[slug].astro`, `[...path].astro`.
- Hooks: `use-auth.ts` exports `useAuth`.
- Purpose suffixes: `.schema.ts`, `.types.ts`, `.service.ts`, `.util.ts`, and
  `.store.ts` only when a store is genuinely needed. Keep the existing `src/lib/utils.ts`.
- Respect default exports where a framework, config or story metadata API requires them.

## Symbols

- Variables and functions: descriptive camelCase. Booleans start with `is`, `has`,
  `should` or `can`. Global immutable constants use SCREAMING_SNAKE_CASE.
- Handler implementations use `handleSubmit`. Callback props use `onSubmit`.
- Data access: `fetch`, `get` or `load` plus the resource. Transformations: verb plus
  object, such as `formatColorToHex`.
- Props: `LoginFormProps`. Types and interfaces are PascalCase with no `I` or
  `Interface` prefix.
- Zod values: camelCase plus `Schema` (`loginSchema`). Derive the type with
  `z.infer<typeof loginSchema>` and name it `Login`.

```typescript
// Good
export const loginSchema = z.object({ email: z.string().email() });
export type Login = z.infer<typeof loginSchema>;
interface LoginFormProps {
  onSubmit: (value: Login) => void;
}

// Bad
export const LoginSchema = ...;
interface ILoginFormProps { ... }
```

The `warn-naming-convention` hook reports violations in `src/**/*.{ts,tsx,astro}` as
warnings. It does not block.
