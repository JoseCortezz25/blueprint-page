---
paths:
  - "src/**/*.stories.{ts,tsx}"
---

# Storybook

Storybook uses the React renderer. It documents React components. It does not
render `.astro` pages and does not prove hydration.

## Format

- Use `*.stories.tsx`, typed metadata and args, and `tags: ["autodocs"]`.
- Decorators provide only the contexts the component needs.
- Document the supported states and variants (default, disabled, loading, error).
  Do not invent a matrix the component does not support.

## Titles

When a Figma reference exists, read its page, group, name and variant hierarchy and
mirror it in the story title. A page with only a type is shared scope
(`Atoms/Buttons/Button`). An entity plus a type is that capability, entity first.
Keep existing titles such as `UI/Button` unless the requested design supplies a
different taxonomy. Without a Figma taxonomy, classify from responsibility and do
not claim a design-system match.

## Placement

- Colocate stories and tests with their authored component. Capability stories stay
  with their capability.
- Primitives in `src/components/ui/` are protected. Put their story and test one
  level up, in `src/components/button.stories.tsx` and `src/components/button.test.tsx`,
  importing `./ui/button`. No guard exception is needed.
