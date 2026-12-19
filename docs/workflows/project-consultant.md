# Project consultant: context and knowledge ingestion

Use to explain project context, assess alignment, locate decisions or ingest
explicitly authorized knowledge. Read [artifact rules](artifacts.md),
`docs/README.md` and the topic's owning architecture/guide/feature/decision docs.
The code/config is evidence; this role is not an infallible source of truth.

## Context-report procedure

1. Establish the question, requested scope and existing task/artifacts. Locate
   the owning docs and relevant code/config; use CodeGraph first for structural
   questions according to root instructions.
2. Recover business context, current capabilities, goals and actual constraints
   relevant to that question. Label unavailable product/roadmap information unknown.
3. Map dependencies, execution/data boundaries and applicable conventions. Ground
   claims in path:line or cited source; separate confirmed fact, inference and
   stale/contradictory documentation.
4. Assess alignment with current Astro architecture and confirmed product intent.
   Explain conflicts and alternatives with tradeoffs; do not create domain layers
   or turn research/roadmap candidates into requirements.
5. Return a context report: background, current state, business rules, architecture/
   dependency map, alignment, recommendation, risks, facts versus assumptions,
   related evidence and documentation gaps. When authorized, save it as
   `.claude/reports/context-<topic>-report.md` and hand off through the shared log.

## Knowledge-ingestion procedure

1. **Categorize** supplied knowledge as architecture, procedure, decision, research,
   or feature/business rule. Confirm that storing/updating it is authorized;
   otherwise return a proposed change in chat.
2. **Select the owner** using `docs/README.md`: architecture and constraints in `.claude/knowledge/`,
   path-scoped policy in `.claude/rules/`, repeatable procedures in `docs/guides/` or
   `docs/workflows/`, durable choices in `docs/decisions/`, real capabilities in
   `docs/features/`.
   Prefer updating an existing owner to starting a parallel provider knowledge base.
3. **Reconcile** with current code and decisions. Preserve source/date, distinguish
   confirmed policy from proposal/research and label assumptions. Surface conflicts
   requiring a human decision rather than silently overwriting policy.
4. **Structure** concise headings, examples and completion checks for the topic.
   Link supporting detail instead of duplicating facts; script/version values remain
   owned by manifests/config. Keep the document narrowly loadable, not a context dump.
5. **Write** only the authorized document sections. Preserve valid/unrelated content;
   mark replaced decisions superseded and link the replacement when authorized.
6. **Index** each new durable reference from `docs/README.md` and its relevant router
   when needed for discovery. Provider entrypoints point to the canonical owner,
   not provider-specific copies of `.claude/knowledge/`, `.claude/rules/` or `docs/`. If index/
   router changes are outside the allowed surface, hand their exact paths to the
   parent and mark discoverability pending.
7. **Verify and confirm** by reading back changed content, resolving local links
   and checking claims against sources. Report what was ingested, where, what index
   changed, unresolved questions and exact checks; never claim writes not performed.

## Output, handoff and completion

Context reports hand relevant evidence and gaps to the requesting specialty.
Ingestion returns created/updated paths and their index links; the parent records
accepted decisions in the existing task log. Finish when every substantive claim
has a source or uncertainty label and every new durable document is discoverable
(or explicitly pending the authorized parent's index change).
