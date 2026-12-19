# Specialist workflows

Use the smallest specialty that answers the task. These procedures recover the
role capabilities from `7623815`, with current Astro boundaries replacing stale
Next.js assumptions. They are shared by both provider adapters; they do not
require running all eight roles for every feature.

## Choose a workflow

| Need                                                | Role and canonical procedure                | Durable output when authorized                |
| --------------------------------------------------- | ------------------------------------------- | --------------------------------------------- |
| Turn an idea into an agreed scope                   | [business-analyst](business-analyst.md)     | `product.md` or an existing PRD               |
| Model business rules and operations                 | [domain-architect](domain-architect.md)     | `.claude/plans/domain-<feature>-plan.md`      |
| Design journeys, states and accessible interactions | [ux-ui-designer](ux-ui-designer.md)         | `.claude/plans/ux-<feature>-plan.md`          |
| Plan pages, dynamic routes and islands              | [astro-builder](astro-builder.md)           | `.claude/plans/astro-<feature>-plan.md`       |
| Select, compose and verify UI primitives            | [shadcn-builder](shadcn-builder.md)         | `.claude/plans/shadcn-<feature>-plan.md`      |
| Audit a source scope against standards              | [code-audit](code-audit.md)                 | `.claude/reports/audit-<scope>.md`            |
| Review a change against its baseline                | [code-reviewer](code-reviewer.md)           | `.claude/reports/review-<feature>.md`         |
| Recover context or ingest approved knowledge        | [project-consultant](project-consultant.md) | Context report or an owning `docs/` reference |

## Run a role

1. Read [artifact and handoff rules](artifacts.md), then the selected procedure.
2. Supply the requested outcome verbatim, source paths, constraints, baseline
   for reviews, relevant prior artifacts, and whether document writes are authorized.
   Supply the existing task/log path when one exists.
3. Inspect evidence, perform the procedure and return its output contract. If a
   product decision blocks progress, ask one focused question and wait.
4. Pass the resulting artifact to the next role only when it needs that output.
   For example: requirements → domain/UX → Astro/component plans → implementation
   by the parent → scoped review. Independent specialties need not wait for each other.

Claude adapters live in `.claude/agents/<role>.md`; OpenCode adapters live in
`.opencode/agents/<role>.md`. Ask the runtime to use the named role, or follow its
canonical procedure directly when delegation is unavailable. Neither adapter
pins a model, invents a tool connection or authorizes application edits.
The `.claude/plans/` and `.claude/reports/` paths are shared legacy artifact
locations, not a restriction to Claude. Both providers use the same artifacts.

## Verify maintenance

Check all eight names and canonical links in both adapter directories, confirm
that each output covers every procedure step, and resolve changed local links.
Compare prompts for the same task against the same canonical procedure.
Static adapter checks establish routing parity, not runtime loading or identical
permissions. Fresh Claude/OpenCode discovery and invocation checks remain manual.
Adapter syntax references: [Claude subagents](https://code.claude.com/docs/en/sub-agents)
and [OpenCode agents](https://opencode.ai/docs/agents/), checked 2026-12-01.
