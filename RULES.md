# Project rules

Shared policy for every agent and contributor. Each rule has a fuller file in
`.claude/rules/`, scoped to the files it governs. `AGENTS.md` owns authorization and
the task router.

## Architecture

- Astro renders on the server. React hydrates only through an explicit `client:*`
  directive and only for browser interaction.
- Decide build time, request time or browser before designing a data flow.
- Only public DTOs cross into island props. No credentials or private records in a
  browser import graph.
- Validate external input with Zod. A schema is not authorization.
- This is not Next.js: no `use client`, `use server`, `next/*` or Server Actions.

## Code

- English identifiers. Kebab-case folders and component files.
- Strict TypeScript. `unknown` plus narrowing, never explicit `any`.
- Finite value sets are `as const` objects with a derived union.
- Explicit imports with the `@/*` alias. No barrel files; the only `index.ts` files
  are `src/utils/index.ts` and `src/actions/index.ts`.
- `src/components/ui/` is generated and protected. Put primitive stories and tests
  in `src/components/`.

## Copy and styling

- One owner per piece of copy. A real capability keeps its own `messages.ts`.
- Preserve the language of supplied product copy.
- Reuse `src/styles/global.css` tokens and shadcn primitives. `cn()` in React,
  `class:list` in Astro. Mobile-first.

## Verification and delivery

- Behavior changes get a focused regression test. Run `pnpm check` before finishing.
- A passing build does not prove semantics, keyboard behavior or hydration.
- Conventional Commits. No `Co-Authored-By` or AI attribution in commit messages.
- Commits, pushes, pull requests and dependency or deployment changes need their
  own authorization.

## Where the detail lives

| Topic                                 | File                                         |
| ------------------------------------- | -------------------------------------------- |
| Non-negotiables                       | `.claude/knowledge/critical-constraints.md`  |
| Rendering and data                    | `.claude/knowledge/architecture-patterns.md` |
| Layout and placement                  | `.claude/knowledge/file-structure.md`        |
| Stack, commands and enforcement       | `.claude/knowledge/tech-stack.md`            |
| Naming, quality, copy, styling, forms | `.claude/rules/*.md`                         |
