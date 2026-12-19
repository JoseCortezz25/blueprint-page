# Artifact and handoff contract

Inspection, analysis, review and planning requests are read-only by default.
Return their deliverable in chat unless the user or parent explicitly authorizes
saving that document. A request to implement includes necessary in-scope docs;
it does not authorize dependency changes, publishing or application edits by
these specialist planning roles.

## Before work

Read `AGENTS.md`, the selected workflow, its routed project reference and the
supplied task/log. Reuse existing requirements and decisions. State missing evidence instead of filling
it with fictional users, rules, measurements or tool results.

## Persist documents only within authorized scope

- Reuse the existing PRD; otherwise `product.md` is the default when creating a
  PRD was requested.
- Save plans under `.claude/plans/` and audits/reviews/context reports under
  `.claude/reports/`, using the selected procedure's filename. Reuse the existing
  feature's artifact.
- Keep institutional knowledge in its owning `docs/` file and link new references
  from `docs/README.md`. Provider folders route there instead of holding copies.
- Keep the parent-owned feature/task document as the coordination source of truth.
  If ODD tracking already exists, append the handoff to its Log through the parent;
  do not edit a shared log concurrently.
- Preserve unrelated content. Read back saved files, resolve links and report
  exact changed paths. A denied write remains denied across tools/providers.

## Return a bounded handoff

Include: requested scope; covered requirement IDs when supplied; artifact path
or inline result; verified decisions with source paths; assumptions and remaining
questions; exact checks and observed results; blockers; and the next owner/action.
A recommendation is not implementation approval. Label checks as passed, failed,
skipped or pending; record why evidence is unavailable. Completion requires every
applicable output section, with inapplicable sections explained rather than invented.
