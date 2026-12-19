---
name: typescript
description: Use when writing or reviewing TypeScript types, schemas, status sets, interfaces or generics in this project.
license: Apache-2.0
metadata:
  version: "2.0"
---

# TypeScript implementation

Read `.claude/rules/code-quality.md` and `.claude/rules/naming-conventions.md` for the team's type/naming policy and
`docs/guides/development.md` for runnable checks. Generated library primitives
retain their upstream conventions.

1. Identify untrusted boundaries. Accept `unknown`, validate/narrow it and infer
   types from Zod schemas where available; a cast is not runtime validation.
2. Define finite status/value sets as const objects and derive their union types.
   Extract nested object shapes into named interfaces; reuse existing shapes
   and utility types (`Pick`, `Omit`, `Partial`, `Record`) instead of duplicating.
3. Use `import type` for type-only imports. Preserve runtime values when actually
   needed. Prefer generics to erased `any`; keep returns and callbacks typed.
4. Check what may enter a browser graph or serialized island prop. Type safety
   does not authorize exposing a server record or credential.
5. Run the relevant deterministic tests and `pnpm typecheck`; report diagnostics
   rather than claiming strictness alone proves behavior.

Completion: typed boundaries, reused source-of-truth schemas/constants and
observed test/typecheck results. Do not rewrite unrelated library definitions.
