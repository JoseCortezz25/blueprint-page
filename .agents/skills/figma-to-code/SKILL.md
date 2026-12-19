---
name: figma-to-code
description: Implement a supplied Figma reference using this project's verified tokens and Astro rendering boundaries. Use for design-to-code work, Figma aliases, and token mapping.
---

# Figma to Astro UI

## Inspect before implementation

1. Read `AGENTS.md`, `RULES.md`, `.claude/knowledge/architecture-patterns.md` and
   `.claude/rules/styling.md`. A design reference alone is not permission
   to edit; follow the user's requested output (analysis, plan or implementation).
2. Inspect the supplied Figma frame, component, variants and exact values through
   available authorized Figma tools. Load any tool-specific prerequisite skills.
   If access is unavailable, mark those values **Unresolved** and request the
   missing export/reference; never invent measured values or claim inspection.
3. Read `src/styles/global.css`, including `@theme inline`, `:root` and `.dark`,
   and inspect existing primitives before proposing new tokens or components.

## Resolve each design value

Apply this order to colors, fonts, weights, sizes, leading, tracking, spacing,
radius and shadows. Record the mapping or unresolved source for each value used.

1. **Existing token:** use its Tailwind utility rather than a literal or a
   redundant arbitrary-variable class. `--color-primary` maps to `bg-primary`,
   `text-primary` or `border-primary`; `--text-heading-l` maps to `text-heading-l`.
   Use existing `--leading-*`, `--tracking-*` and `--font-*` tokens similarly.
2. **Figma alias:** normalize `/` to `-` and resolve the actual CSS token.
   `var(--brand/red, #f00)` → `--brand/red` → `--color-brand-red` → `bg-brand-red`.
   Check the alias target in `:root`/`.dark`; a fallback literal is not proof of
   the project's semantic color. Preserve theme behavior, not just one hex match.
3. **Equivalent value:** check the whole stylesheet, including variables outside
   `@theme inline`, before adding anything. Reuse a semantic equivalent only when
   its purpose and both light/dark meanings match the design.
4. **New reusable value:** when implementation is authorized and no equivalent
   exists, register a descriptive token in `@theme inline`. Back semantic theme
   colors with appropriate `:root`/`.dark` values when needed. Do not silently
   change an existing token's meaning to fit a single component.
5. **One-off value:** use a Tailwind arbitrary value only when no appropriate
   token exists, for example `leading-[1.4]`. Standard utilities such as `text-sm`
   and `font-bold` remain appropriate when no custom typography token exists.

## Compose and check

- Use utilities and existing variants first; use `cn()` for React conditional
  classes and `class:list` in Astro. Static design values do not need inline styles.
- For extracted repeated CSS, use `@apply` for supported utilities; keep raw CSS
  for unsupported properties, complex gradients or scoped Astro behavior where
  utilities do not express the requirement. A plain `.text-display-m` CSS class
  is not automatically an `@apply` utility: resolve its underlying registered
  typography utilities rather than applying an unregistered shorthand.
- Preserve the team naming, text ownership, atomic classification and Storybook
  taxonomy. Compose static markup in `.astro`; hydrate React only for interaction.
  Keep generated CSS/TSX free of decorative comments; retain explanations only
  when they document a non-obvious constraint.
- Run applicable checks from `docs/guides/development.md`. Compare against the
  reference in a browser when available, including responsive and supported
  theme/state variants. Report unexercised visual checks as pending.

## Completion

Return changed paths, design-to-token mappings, any new reusable tokens, hydration
choice, observed checks and **Unresolved** values. A build is not visual proof.
