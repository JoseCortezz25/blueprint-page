# Architecture patterns

Use the framework's rendering boundary first. Add domain layers only when they
hide real business complexity. A landing page needs no repository, state library
or domain interview.

## Choose the execution model

| Workload                 | Default                                             | Add only when needed                               |
| ------------------------ | --------------------------------------------------- | -------------------------------------------------- |
| Landing or brochure      | `.astro` pages/layouts and static content           | A script or a small React island for interaction   |
| Blog, docs or catalog    | Content collections with a validated schema         | A remote loader or request-time data for freshness |
| Personalized application | Explicit request-time routes and deployment adapter | Feature services, repositories and authorization   |

The starter ships no server adapter. Choose an adapter and a prerender policy
deliberately before building personalized pages, server islands or mutations.
See [on-demand rendering](https://docs.astro.build/en/guides/on-demand-rendering/).

## Islands

Astro renders framework components to HTML unless a `client:*` directive asks
for hydration.

- `client:load`: interaction needed immediately.
- `client:visible`: below-the-fold widgets.
- `client:idle`: non-critical UI.
- `client:only="react"`: skips server rendering; browser-only code only.

Separate islands are separate React roots. Ordinary React context does not cross
them. Prefer one cohesive island, or explicit events or a store when sharing is
real. Static markup does not need React just to reuse a style.
See [islands](https://docs.astro.build/en/concepts/islands/).

## Data flow

```text
Static:       content/loader -> schema -> page/layout -> HTML + public props
Request-time: request -> authorization/validation -> use case -> repository -> DTO -> response
Browser:      hydrated island -> action/endpoint -> validated result -> local UI state
```

- Static frontmatter keeps the data it fetched at build time until the next build.
- Content collections are the boundary for structured editorial data. Keep schemas
  and loaders in `src/content.config.ts` and use the collection APIs instead of
  wrapping every Markdown file in a repository. Check the installed Astro version
  for the `astro/zod` import. See [collections](https://docs.astro.build/en/guides/content-collections/).
- Application data sits behind a focused server-side function. Add a repository
  interface only when domain policy, several storage implementations, repeated
  queries or test substitution justify it.
- A service or use case owns business rules. An adapter owns SQL or HTTP details.
  Domain code never imports Astro request types or React.
- Inject the implementation at the route or action boundary. No global service locator.
- Handle forbidden, invalid, missing and upstream failure separately when the
  capability needs them.

## Mutations and state

- Astro Actions are typed, validated backend functions. Register them in
  `src/actions/index.ts`, validate input, and authorize protected operations in
  the handler. Use endpoints for webhooks and custom HTTP contracts. Actions and
  HTML form calls to them need an on-demand rendered page and an adapter.
  See [Actions](https://docs.astro.build/en/guides/actions/).
- Local React state covers island interaction. Add a cross-island store or a
  server-cache library only with a concrete lifecycle and ownership requirement.
- React Hook Form is optional for complex React forms. Plain HTML forms are valid.

## Organization that grows with the product

Keep `src/pages/`, `src/layouts/`, `src/components/ui/` and `src/lib/`. When real
business capabilities appear, group them by capability, not by technical layer.
See `file-structure.md` for the layout. This is conditional screaming architecture:
never generate folders ahead of need.
