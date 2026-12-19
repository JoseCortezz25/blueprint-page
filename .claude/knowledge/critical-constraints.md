# Critical constraints

Non-negotiable rules for this Astro starter. Violating one is a defect, not a
style choice. Rules in `.claude/rules/` explain how to comply per file type.

## Authorization

- Investigation, explanation, review and planning requests are read-only.
- Dependency, deployment adapter and credential changes need explicit scope.
- Commits, pushes, pull requests, publishing and destructive operations each need
  their own authorization. A task does not imply them.
- A blocked tool call is a maintainer decision. Do not route around a guard with
  a shell write, another tool or another provider.

## Execution boundaries

- Astro renders `.astro` and framework components to HTML on the server. React
  hydrates only when a `client:*` directive asks for it.
- Never put server credentials, repository implementations or private records in
  a browser import graph or in serialized island props. Only explicit public DTOs
  cross to an island.
- Frontmatter runs at build time on static pages and per request on on-demand
  pages. Decide which before designing a data flow.
- This is not Next.js. There is no `use client`, `use server`, `next/*`,
  Server Actions, `revalidatePath` or RSC-first model here.
- Validate every external input with Zod. A schema is not authorization: protected
  operations check the actor on the server.

## Protected code

- `src/components/ui/` is generated shadcn code. Never hand-edit it. Primitive
  stories and tests live in `src/components/`, importing `./ui/<name>`.
- Secrets files (`.env*` other than `.env.example`) are never read or written.
- Configuration files (`package.json`, lockfile, `astro.config.mjs`, `tsconfig.json`,
  lint and format configs) change only with explicit scope.
- Barrel files are forbidden. Two `index.ts` files are allowed: `src/utils/index.ts`
  and the Astro Actions entrypoint `src/actions/index.ts`.

## Language and copy

- Source identifiers and new technical artifacts are in English.
- Preserve the language of supplied product copy. Never translate it silently.

## Enforcement

Claude hooks guard secrets, config files, barrels and dangerous Git commands.
Husky and CI run `pnpm check` independently of the agent provider. Hooks are tool
guardrails, not a sandbox. OpenCode does not execute Claude hooks, so it relies on
Git hooks and CI.
