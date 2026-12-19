---
name: react-19
description: "Use when implementing or reviewing React islands in this Astro project."
license: Apache-2.0
metadata:
  version: "2.0"
---

# React islands in Astro

Read `.claude/knowledge/architecture-patterns.md` for rendering boundaries and
`docs/guides/development.md` for tests and stories.

## Implementation

1. Inspect the calling `.astro` file and decide whether browser interaction is
   needed. Add an explicit `client:*` directive at that boundary when it is.
2. Use ordinary React hooks and typed props within the island. Prefer local
   state; split roots do not share React context automatically.
3. Keep credentials and server adapters outside its browser import graph.
   Receive explicit public DTOs rather than entire backend records.
4. Use named value imports where convenient and namespace type imports when
   established by an existing primitive. Follow the installed lint config.
5. React Compiler is not enabled merely by installing React 19. Check actual
   configuration before assuming automatic memoization; optimize measured
   bottlenecks rather than requiring or banning useMemo/useCallback.

## React 19 APIs

A function component may receive a typed `ref` prop. Existing library primitives
using `forwardRef` do not require a gratuitous rewrite. Use `use()` for supported
promise/context reads only when its Suspense/data lifecycle is established;
it is not a reason to pass an unserializable promise across an Astro boundary.

React form state APIs do not install a server runtime. Use Astro Actions or
endpoints only after the architecture guide's deployment and authorization
requirements are satisfied. Next.js directives and revalidation helpers are
not this project's server boundary.

## Completion

Return the hydration choice and observed React test/story results. Report page
hydration and browser accessibility as unverified if no browser was exercised.
