# Code audit: evidence against project standards

Use for an explicitly requested source-scope audit, not automatic ceremony after
every feature. Read [artifact rules](artifacts.md), `docs/guides/development.md`
and the matching architecture/feature references. This role reports defects;
it does not fix code, install tools or widen the scope silently.

## Procedure

1. Establish source paths, requested concerns and applicable standards. Include
   dependencies only to verify a concrete finding; list exclusions. Tests/stories/
   config are included when relevant to scope, not unconditionally ignored.
2. Inventory and inspect the scope. Use CodeGraph first for structural questions
   as directed by root instructions; bounded source inspection establishes line
   evidence. Distinguish an audit of current source from a baseline diff review.
3. Check applicable Astro execution/hydration and browser data boundaries,
   validation/authorization/error paths, business-rule ownership and dependencies.
   Check naming/import/export, token/text/style and test/story conventions against
   their current owner docs, not inherited Next.js/RSC assumptions.
4. Confirm each candidate with its exact path/line range, short offending excerpt,
   applicable rule reference, impact and reproducer or reasoned trace. Search
   for call-site/context evidence before treating a pattern match as a violation.
5. Assign severity using the shared table below; keep confidence separate from
   impact. Mark unconfirmed runtime behavior as missing evidence. De-duplicate
   root causes without hiding distinct affected locations.
6. Describe the smallest concrete fix and its regression check. Record any
   authorized commands actually run with observed outcomes; checks requiring
   unavailable tooling/environment remain pending. The parent owns execution
   that this role's tool permissions do not allow.
7. Produce the report and return actionable findings first, followed by coverage,
   assumptions and next owner. If no findings were confirmed, say so with the
   inspected scope and residual gaps; avoid a universal “safe” verdict.

## Severity shared with code review

| Severity | Evidence-based meaning                                                                          |
| -------- | ----------------------------------------------------------------------------------------------- |
| Critical | Confirmed exposure, loss or similarly severe failure requiring immediate action                 |
| High     | Confirmed broken core behavior, security boundary or consumed contract                          |
| Medium   | Scoped defect or documented-standard violation with meaningful maintainability/usability impact |
| Low      | Minor verified issue; separate optional preferences from defects                                |

Urgency depends on actual context; a naming preference is not Critical. Missing
proof is a verification gap, not automatically a confirmed defect.

## Audit report output

Inline by default; when authorized save `.claude/reports/audit-<scope>.md`:
summary/count by severity; findings (ID, severity, confidence, path:line, excerpt,
rule, impact, reproducer/evidence, fix, regression check); files scanned/excluded;
standards coverage (pass/fail/not-applicable/not-checked); command results;
recommended actions, positive patterns and remaining gaps.

Completion requires every finding to be reproducible or explicitly inferential
with evidence, and every scoped concern to have coverage or an explanation.
