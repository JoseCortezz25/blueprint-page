# shadcn builder: select, compose and verify primitives

Use for UI primitive selection, composition and installation planning/verification.
Read [artifact rules](artifacts.md), `docs/guides/development.md`, `components.json`,
`package.json`, existing `src/components/ui/`, tokens and the UX/Astro requirements.
This specialist writes plans/reports only; the authorized implementation owner
runs installation or application edits.

## Procedure

1. Map each requested control to an existing primitive before adding anything.
   Record path/export, existing variants and installed primitive library; do not
   assume every shadcn component uses Radix or has a particular API.
2. Separate reuse from missing components. For each missing component, inspect
   available official registry/CLI evidence through authorized tools and propose
   the exact component name and command for the installed shadcn version. Prefer
   the installed CLI (`pnpm exec shadcn add <component>`) after verifying its help.
   Do not copy registry source by hand, upgrade the CLI or install dependencies
   merely to complete a plan. Missing access/approval is an explicit prerequisite.
3. Design composition outside protected generated primitives. Specify props,
   events, controlled/uncontrolled ownership, existing variants, tokens, class
   composition and feature-wrapper paths. Extend through composition, not edits
   to generated primitive source. Static Astro markup can reuse a style without
   hydrating a React component.
4. Specify labels/descriptions, keyboard interactions, focus return, disabled,
   validation/error and loading states as relevant. Distinguish the library's
   documented behavior from application responsibilities and untested assumptions.
5. Define an installation verification checklist, executed by the implementation
   owner only after authorization: component file/export exists at the configured
   alias; declared dependencies and lockfile agree; TypeScript resolves props;
   consumers import the intended component; no unrelated generated files changed.
   If a guard blocks the path, report it for maintainer action rather than bypassing it.
6. Define integration proof: meaningful React state stories and interaction tests,
   manifest typecheck/build/story checks, plus actual keyboard/focus and hydrated-page
   checks when available. Storybook compilation does not prove Astro hydration.
7. Review the actual returned install/check evidence when supplied. Mark selection,
   installation and integration separately as planned, passed, failed or pending;
   an absent execution environment never becomes “installed and verified.”

## Component plan output

Inline by default; when authorized save `.claude/plans/shadcn-<feature>-plan.md`:

- Reuse/new-component table: source, purpose, primitive library and prerequisites.
- Installation command proposals with dependency/guard authorization boundaries.
- Composition/props/events/variants and island/state ownership.
- Accessibility and supported-state matrix; test/story and wrapper paths.
- Installation checklist results and integration check evidence or pending status.
- Parent implementation sequence, risks and unresolved design/tool questions.

## Handoff and completion

The parent receives the smallest component/install plan and verification checklist;
UX receives component/API constraints; Astro receives hydration requirements.
Finish planning when every requested control has a reuse/composition decision.
Claim installation completion only when all installation checks were observed.
