# Documentation index

`docs/` is the shared, tool-neutral reference for humans and AI assistants.
Start with the task, then load its reference. Root instructions route here;
provider folders contain adapters rather than duplicate standards.

| Task                                                     | Reference                                   |
| -------------------------------------------------------- | ------------------------------------------- |
| Rendering, data flow, file placement, stack, constraints | [Project knowledge](../.claude/knowledge/)  |
| Naming, quality, copy, styling, forms and stories        | [Project rules](../.claude/rules/)          |
| Develop, test and deliver a change                       | [Development](guides/development.md)        |
| Configure agents or write a prompt                       | [AI harness](guides/ai-harness.md)          |
| Run a specialist role                                    | [Specialist workflows](workflows/README.md) |
| Record a consequential project choice                    | [Decision records](decisions/README.md)     |

## Add knowledge where it belongs

- `.claude/knowledge/`: current cross-cutting boundaries, structure and stack facts.
- `.claude/rules/`: path-scoped conventions that say what to do and avoid.
- `guides/`: repeatable procedures with commands and a completion check.
- `decisions/`: dated decisions with rationale, alternatives and status.
- For a real business capability, add `features/<capability>.md` only when needed:
  scope, user-visible rules, data ownership, errors, examples and test locations.
  No fictional users, entities or permissions are preinstalled by this template.

## Maintenance contract

The contributor changing behavior updates its authoritative document in the same
change. Link new durable references from this index and the relevant router row.
Keep one owner per fact: versions/scripts in `package.json`, aliases in config,
architecture and conventions in `.claude/knowledge/` and `.claude/rules/`, provider wiring in provider folders. Keep historical notes
out of automatically loaded instruction directories.

When a decision changes, mark the previous record superseded and link its
replacement. Recheck version-sensitive research during upgrades. At review,
resolve every changed local link, compare documented commands with scripts and
walk one representative prompt through its router. Never claim an agent runtime
was tested when only static files were inspected.

- [Project rules](../RULES.md): the short policy card every agent reads.
- [Specialist workflows](workflows/README.md): role procedures, evidence and handoffs.
