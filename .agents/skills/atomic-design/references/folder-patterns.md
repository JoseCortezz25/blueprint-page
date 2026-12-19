# Astro component placement

Keep the existing `src/components/atoms/`, `molecules/`, `organisms/` and protected
`src/components/ui/` conventions. Classify responsibilities without generating
unused folders. Filenames and directories use kebab-case.

```text
src/components/
  ui/button.tsx                 # protected primitive
  button.stories.tsx            # primitive documentation outside protected tree
  button.test.tsx               # primitive consumer regression
  molecules/search-field.tsx
  molecules/search-field.stories.tsx
  organisms/site-header.astro
src/features/booking/
  components/booking-form.tsx   # when a real capability exists
  components/booking-form.stories.tsx
src/layouts/base-layout.astro
src/pages/index.astro
```

A shared component belongs in `src/components/`; a capability-only component
stays with that capability. Reuse existing paths before adding new conventions.
Use explicit imports, not re-export barrels. Astro supplies page/layout levels;
there is no parallel `components/pages/` or `components/templates/` requirement.

See `.claude/rules/storybook.md` for story titles and
`.claude/knowledge/architecture-patterns.md` for execution/data boundaries.
