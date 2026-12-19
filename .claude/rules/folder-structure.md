---
paths:
  - "src/**/*"
---

# Folder structure

See `.claude/knowledge/file-structure.md` for the full layout and the growth path.

## Placement

- Routes in `src/pages/`, layouts in `src/layouts/`. Astro owns these; do not build a
  parallel template or page component hierarchy.
- Reusable UI in `src/components/{atoms,molecules,organisms,layout}`. Primitives in
  `src/components/ui/` are generated and protected.
- Domain-independent helpers in `src/lib/`. A business capability gets its own
  folder (`src/features/<capability>/`) only when one really exists.
- Create a folder when a real file needs it, never in advance.

## Component boundaries

- **Atom:** one presentational unit. **Molecule:** one coordinated UI task.
  **Organism:** a complete feature section.
- Atoms and molecules receive props and emit callbacks. They own UI state, not
  domain policy and not direct API calls.
- Organisms may coordinate feature hooks and services. Domain rules live in focused
  services.
- The layout or parent owns external margins and positioning.
- Avoid business prop drilling through UI-only layers. Scope context to one cohesive
  island, because separate islands do not share it.

## Imports

- Use explicit imports and the `@/*` alias. Do not create barrel files.
- Exactly two `index.ts` files are allowed: `src/utils/index.ts` and the Astro
  Actions entrypoint `src/actions/index.ts`, which must only register actions.
- Features expose narrow interfaces. Do not import another capability's internals.
