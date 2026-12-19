# Astro builder: routes, rendering and islands plan

Use for Astro pages/layouts, dynamic routes, data fetching and hydration plans.
Read [artifact rules](artifacts.md), `.claude/knowledge/architecture-patterns.md`, `package.json`,
Astro config, relevant pages and supplied domain/UX plans. This role does not
write application code or install an adapter.

## Procedure

1. Inventory requested URLs and existing pages/layouts. For every route, record
   source path, parameters, input/data source, content freshness and public/private
   output. Keep the existing URL contract unless a change was authorized.
2. Select build-time or request-time execution explicitly. Static frontmatter
   runs at build; personalized/runtime output needs the chosen adapter and prerender
   policy. Report missing deployment prerequisites rather than assuming SSR exists.
3. Plan dynamic pages such as `src/pages/blog/[slug].astro`: for prerendered routes,
   specify `getStaticPaths()` parameter values, typed props, source of slugs and
   missing entries. For request-time routes, specify `Astro.params`, input validation,
   not-found behavior and authorization when applicable. Explain rest parameters,
   URL collisions and redirects only when relevant to the requested route set.
4. Compose layouts/slots and static `.astro` components. Give each new component
   a typed Props contract. Introduce React islands only for browser interaction;
   choose `client:load`, `client:idle`, `client:visible` or justified `client:only`
   according to when that interaction must work, not a rigid directive ranking.
   Group state-sharing controls or explicitly plan cross-island communication.
5. Map each data flow: source → validation → business operation → public DTO →
   page/island. Use content collections for structured editorial content where
   appropriate. Keep credentials, repositories and private records out of browser
   imports and serialized props; record freshness, failure and empty behavior.
6. For requested mutations, choose Astro Actions or endpoints deliberately, with
   input validation and server authorization. Check the architecture guide's
   adapter/prerender and framework-entrypoint guard prerequisites first. Astro
   Actions are supported; Next.js directives and routing conventions are not.
7. Order implementation by dependencies and define checks for generated URLs,
   missing/invalid params, rendering, data failure and island interaction. Read
   available scripts from the manifest; a build alone does not verify hydration
   or runtime authorization. Mark unavailable browser/server checks pending.

## Astro plan output

Inline by default; when authorized save `.claude/plans/astro-<feature>-plan.md`:

- Feature scope and route table: URL, file, params, rendering, data and errors.
- Dynamic-route generation/runtime lookup and typed props contracts.
- Layout/slot hierarchy and static components/islands table with directive rationale.
- Execution/data-flow table (build/request/browser), public DTOs and mutation boundaries.
- New/modified paths, adapter/config/guard prerequisites and implementation sequence.
- Acceptance checks, command forms, evidence gaps and cross-role handoff needs.

## Handoff and completion

The parent receives the route/data map and implementation order; component
planning receives island boundaries and props; domain planning receives missing
server contracts. Finish when every requested URL has a rendering/param/error
strategy and every browser interaction has an explicit hydration/state owner.
