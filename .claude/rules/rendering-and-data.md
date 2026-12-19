---
paths:
  - "src/**/*.{ts,tsx,astro}"
---

# Rendering and data

Astro-first. Decide the execution time before writing code: build, request or browser.
Full reasoning in `.claude/knowledge/architecture-patterns.md`.

## Rendering

- Default to `.astro` for markup. Add a React island only for browser interaction.
- Every island declares its directive on purpose: `client:load` for immediate
  interaction, `client:visible` below the fold, `client:idle` for non-critical UI.
  `client:only="react"` is for browser-only code.
- Separate islands share no React context. Use one cohesive island, or explicit
  events or a store when sharing is real.
- Static frontmatter keeps its fetched data until the next build. Do not assume
  freshness. Personalized or per-request pages need an adapter and a deliberate
  prerender policy.

## Data

- Structured editorial data goes through content collections (`src/content.config.ts`).
- External systems sit behind a focused server-side function. A repository
  interface appears only when it earns its cost.
- Only explicit public DTOs become island props. Never serialize private records,
  credentials or repository objects into the browser.
- Domain code does not import Astro request types or React.

## Not this framework

No `use client`, `use server`, `next/*`, Server Actions, `revalidatePath` or
RSC-first design. Astro Actions are different from Server Actions.
