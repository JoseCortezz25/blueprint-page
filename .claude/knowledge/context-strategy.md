# Context strategy

Retrieve only what the task needs. Loading everything by default hides the
important facts and wastes the context window.

## Retrieve in this order

1. Load `AGENTS.md` and the one reference its router names for the task. Recover an
   existing task artifact when there is one. Never invent files.
2. For architecture, dependency or call-flow questions, use CodeGraph before broad
   filesystem searches. If it is unavailable or fails, say so and fall back to
   targeted searches.
3. When the path is known, read the affected symbol and its caller. When it is
   unknown, search names and headings first, then read bounded sections and one or
   two sibling examples.
4. For a cross-cutting change, retrieve each boundary separately: input, policy,
   persistence or transport, UI. Report contradictions between docs and code. A
   token estimate is not evidence of understanding.
5. Before acting, account for the requested behavior, the affected execution times
   (build, request, browser), ownership and the runnable verification. Return exact
   paths, unresolved evidence and the next authorized step.

## Route the implementation

| Need                    | Owner and execution boundary                                                   |
| ----------------------- | ------------------------------------------------------------------------------ |
| Static page or content  | `src/pages/`, `src/layouts/`, validated content collections. Build time        |
| Browser interaction     | Small React island, explicit `client:*`, local UI state                        |
| Request-specific data   | Explicit on-demand route plus adapter, public DTOs                             |
| Mutation                | Authorized, validated Astro Action or endpoint. Domain service for real policy |
| External storage/API    | Focused server adapter. Repository interface only when justified               |
| Shared or capability UI | Existing atomic components or capability-local components                      |
| Design conversion       | `.agents/skills/figma-to-code/SKILL.md`                                        |
| Wireframe prompt        | `.agents/skills/ui-to-json/SKILL.md`                                           |
| Specialist workflow     | `docs/workflows/README.md`                                                     |

Read `architecture-patterns.md` before choosing hydration, request-time rendering
or shared state. A frontend prompt does not authorize a backend, a deployment
adapter, a dependency install or a remote operation.
