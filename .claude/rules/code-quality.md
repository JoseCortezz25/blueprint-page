---
paths:
  - "src/**/*.{ts,tsx,astro}"
---

# Code quality

## TypeScript

- The config is strict. Use `unknown` plus narrowing for untrusted input, never
  explicit `any`.
- Define authored finite value sets as a const object with `as const` and derive
  the union. Do not rewrite generated or library type definitions this way.
- Name nested object shapes with interfaces instead of anonymous nested types.
- Use `import type` for type-only imports and reuse utility types.
- Remove unused code. `_` marks an intentionally unused argument.
- Keep production console output intentional. No leftover debugging.
- Use `astro/zod` for Astro-owned schema APIs (content collections, Actions) and
  the installed `zod` for standalone code. Infer types from schemas.

```typescript
const STATUS = { ACTIVE: "active", INACTIVE: "inactive" } as const;
type Status = (typeof STATUS)[keyof typeof STATUS];

interface UserAddress {
  street: string;
}
interface User {
  address: UserAddress;
  status: Status;
}
```

## Tests

- For behavior changes, write a focused regression test and watch it fail before
  the fix when a meaningful deterministic test exists. Rerun it after, then run
  `pnpm check`.
- Vitest covers pure functions, schemas and services. Testing Library covers React
  interaction. Colocate tests with the component.
- Test through the public interface and assert every observable effect.

## Accessibility

Keep semantic HTML, labels, keyboard access, focus, contrast and reduced-motion
behavior in scope. A passing build does not prove any of them.
