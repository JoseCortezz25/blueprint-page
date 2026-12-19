---
name: atomic-design
description: Classify, create, split or refactor concrete UI components into atomic responsibilities while respecting Astro pages/layouts. Use for componentization, not general theory questions.
---

# Atomic componentization

Read `.claude/rules/folder-structure.md` for mandatory responsibility boundaries,
naming and Storybook taxonomy; `.claude/knowledge/architecture-patterns.md` owns execution time.

1. Inspect the existing component and its consumers. Reuse protected shadcn
   primitives rather than replacing them. Identify the one responsibility.
2. Classify reusable UI bottom-up: atom (one presentational unit), molecule (one
   coordinated UI task), organism (complete feature section). Atoms/molecules own
   UI state only; domain policy and direct API access belong above those layers.
3. Keep data down/events up through typed props/callbacks. Let parents own outer
   placement. Keep domain services out of UI-only imports. State/context cannot
   implicitly cross separate React islands.
4. Place the component in the existing atomic/capability structure; create only
   the levels actually used. Astro `src/pages/` and `src/layouts/` already own
   pages/templates. Use [folder patterns](references/folder-patterns.md) when
   deciding shared versus capability ownership; use
   [classification examples](references/classification-examples.md) for ambiguous
   responsibilities, not as authority to rename files or add folders.
5. Add supported variants, tests and React stories with the documented taxonomy.
   Primitive stories/tests live outside the protected `src/components/ui/` tree.

Completion: explain the chosen classification, ownership, hydration boundary and
observed checks. Do not introduce a second routing/layout hierarchy.
