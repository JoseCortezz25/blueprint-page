# Shared AI harness

One project policy, two provider entrypoints. The harness is provider-neutral;
it does not select a model, install remote tools or assume access to secrets.

## Entrypoints and loading

| Runtime     | Entry                                              | Task context                                           |
| ----------- | -------------------------------------------------- | ------------------------------------------------------ |
| Claude Code | `CLAUDE.md` imports `AGENTS.md` using `@AGENTS.md` | Scoped `.claude/rules/` hold the path-scoped rules     |
| OpenCode    | Root `AGENTS.md` discovered by the runtime         | Root `RULES.md` and task references are read on demand |

`opencode.json` declares the official schema and MCP servers without duplicating
the root instructions or pinning a provider. OpenCode does not automatically apply
Claude rules/hooks as equivalent enforcement. Its behavior is driven by
`AGENTS.md`, its native permissions and the selected runtime's configuration.
See [Claude memory/imports](https://code.claude.com/docs/en/memory),
[OpenCode instructions](https://opencode.ai/docs/instructions/) and
[OpenCode config](https://opencode.ai/docs/config/).

Claude hooks in `.claude/settings.json` are preserved: secret/config/barrel/git
guards plus formatting and naming checks. They cover their configured tool
events, not every possible access path. Project prose is guidance, not a sandbox.
When a guard blocks authorized work, report the exact path and maintainer action;
do not turn an alternate tool into an escape hatch. OpenCode has no equivalent
custom hooks installed by this template. Never claim cross-provider parity.

## Task commands

Both providers have Markdown commands in their native `commands/` folders:

- `/astro-plan <task>`: read-only rendering/data-boundary proposal.
- `/astro-check <scope>`: run existing checks, report evidence; no fixes.
- `/figma-to-code <reference>`: implement an explicitly requested design using
  existing tokens; report inaccessible design data rather than guessing it.
- `/ui-to-json <brief>`: produce/refine detailed `web_structure` JSON without
  application code; save a prompt file only when explicitly requested.

The small adapters route to canonical task procedures. Design commands load
`.agents/skills/figma-to-code/SKILL.md` and `.agents/skills/ui-to-json/SKILL.md`.
All project skills live in `.agents/skills/`; `.claude/skills` and
`.opencode/skills` are relative symlinks to that same source. MCP servers
(`shadcn`, `chrome-devtools`, `figma-desktop`) are declared in `.mcp.json` for
Claude and `opencode.json` for OpenCode; keep both lists identical. They launch
through `npx` on demand and Figma needs the desktop app running locally, so a
declared server is not proof it is reachable. The eight [role workflows](../workflows/README.md) have
native adapters in `.claude/agents/` and `.opencode/agents/`; their scope includes
authorized document-only outputs as well as implementation/planning/review where
the workflow permits. A role never expands the user's authorization. See
[Claude commands](https://code.claude.com/docs/en/skills) and
[OpenCode commands](https://opencode.ai/docs/commands/).

## Prompt contract

Give the model the outcome, relevant paths, constraints, acceptance examples
and requested evidence. Label assumptions and distinguish a plan from permission
to edit. Prefer a short observable completion criterion over persona emphasis
or demands for private chain-of-thought. Anthropic recommends specific context
and feedback loops; the same concrete contract is usable by generic models.
See [Claude best practices](https://code.claude.com/docs/en/best-practices).

```text
Plan only: add a newsletter form to src/pages/index.astro.
Read AGENTS.md and .claude/knowledge/architecture-patterns.md. Explain static vs request-time
tradeoffs, validation and deployment needs. Do not edit files or add services.
Return affected paths, assumptions and acceptance checks.
```

```text
Implement an accessible pricing toggle as one React island.
Read AGENTS.md and docs/guides/development.md. Reuse existing UI/tokens.
Acceptance: keyboard activation switches monthly/annual prices and the selected
state is announced. No backend or global store. Add a React regression test
and stories for supported states. Report the hydration choice and check results.
```

```text
Review only the changed data path for secret leakage and validation failures.
Read AGENTS.md and .claude/knowledge/architecture-patterns.md. Return findings with path:line,
impact and a reproducer; distinguish observed defects from missing evidence.
Do not change files. Do not claim a test passed unless you ran it.
```

For a smaller-context generic model, request one bounded behavior at a time,
name the exact files/docs and require a short handoff (changed paths, decisions,
checks, blockers). For Claude, optional plan mode and role delegation can aid
exploration; they do not change scope or authorization. Never require a specific
Task-tool invocation or a vendor's hidden reasoning.

## Command procedures

**Plan:** inspect affected source, choose rendering time and hydration boundary,
identify input validation/data ownership, then list the smallest implementation
and verification steps. Mark unknown deployment/authentication needs explicitly.

**Check:** inspect scripts and requested scope; run applicable non-mutating
checks from the development guide. Report command, exit result and relevant
failure. Do not install dependencies, rewrite files or publish as a side effect.

**Design:** load `.agents/skills/figma-to-code/SKILL.md`. Inspect supplied values
with authorized design tools, resolve aliases through the actual theme and use
existing tokens before adding a reusable value or a one-off utility. The skill
owns the detailed resolution order and reporting contract. Astro owns markup;
React islands supply only required interaction. Report unavailable design access
and unexercised visual/browser checks.

**Prompt JSON:** load `.agents/skills/ui-to-json/SKILL.md`. Preserve the inherited
`web_structure` section/block contract, with supplied functionality, copy,
dimensions and styles. Use `tests/fixtures/ui-to-json-output.json` as an
illustration, not as a mandatory product layout. Resolve consequential gaps one
question at a time; return complete JSON after every requested revision.
The skill owns authorized save paths and readback; chat output is the default.

**Policy and retrieval:** `RULES.md` is the short policy card. The detail lives in
`.claude/rules/` (path-scoped conventions) and `.claude/knowledge/` (constraints,
architecture, structure, stack, context and business rules). Claude loads a rule
when it touches a matching file. OpenCode reaches the same files through the router
in `AGENTS.md`. Naming, message ownership, styling, atomic boundaries and story
taxonomy have one owner each, not separate provider interpretations.

## Maintain and smoke-check

Change shared policy in `AGENTS.md`/`RULES.md`/`docs/` and canonical project skills,
not independently per provider. Preserve the relative skill symlinks in checkouts;
validate they resolve after a move rather than making independent provider copies.
After editing instructions, start fresh sessions at the root when validating
loading. In Claude, inspect `/memory`; in either runtime, ask it to identify the
entrypoint and relevant docs for a static landing, a React widget and a data
mutation. Compare the answers with the architecture guide. Then invoke each
custom command with a bounded harmless scope. These are manual acceptance
checks. `tests/commands.test.ts` checks adapter destinations, token-contract
markers and the JSON fixture; it does not execute an AI model, inspect Figma,
verify semantic compliance or exercise a live provider session.
