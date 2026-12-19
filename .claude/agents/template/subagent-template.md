# Author a specialist adapter

This is an authoring note, not an agent definition. Add a specialty only when
recurring work benefits from it; put its procedure, output and completion check
in `docs/workflows/<role>.md` and route it from `docs/workflows/README.md`.

Create `.claude/agents/<role>.md` with `name`, `description` and the minimal tool
set, and `.opencode/agents/<role>.md` with `description` and `mode: subagent`.
Point both bodies to `AGENTS.md`, `docs/workflows/artifacts.md` and that same
procedure. Describe when to invoke the role in its description; do not pin a
provider model or copy canonical policy into two places.

For document-producing roles, permit only authorized artifact work in the
procedure; tool availability alone is not authorization. Keep application writes,
commands and installs with the implementation owner. Require evidence, output
path or inline result, checks/gaps, assumptions and next owner. Verify both adapters and their links statically;
claim live discovery only after testing fresh sessions in each runtime.
