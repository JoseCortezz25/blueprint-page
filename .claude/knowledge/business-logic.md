# Business logic

The starter ships no users, permissions or business entities. Start from the
user's brief or PRD and from current code. Do not invent an admin role, a state
machine or a domain the user has not named.

## What to recover for a real capability

- **Actors and operations:** who may do what. Authorization is enforced on the server.
- **Entity states:** allowed and forbidden transitions, with examples.
- **Validation:** required fields, constraints and the error each violation returns.
- **Visibility:** the public DTO versus private data for each actor and context.
- **Invariants:** each business rule with its owning service, boundary and test.

## How to retrieve

Retrieve by actor, entity or rule heading instead of reading an entire PRD for
every task. Separate three things in every answer: supplied requirements, verified
behavior and open questions. A missing permission or transition rule needs a human
decision.

## Where it lives

Business rules belong in a focused service next to the capability
(`src/features/<capability>/<capability>.service.ts`), covered by tests. Capture
a capability's scope, rules, data ownership, errors and test locations in
`docs/features/<capability>.md` only when documentation is authorized. The
`domain-architect` and `business-analyst` roles in `docs/workflows/` produce
these artifacts.
