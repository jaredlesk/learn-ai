# solution-blueprint

This is your workspace for Module 06. The full brief, milestones, and acceptance criteria are in [`../lesson.html`](../lesson.html).

## The short version

Turn the pattern you chose in Module 05 into a one-page blueprint and a requirements brief. The blueprint shows the spine — trigger, inputs, AI step(s), human check, system of record, outcome — plus the controls below the line: data sources, tools, guardrails, metrics, owners, exception path, and rollback. The requirements brief turns the design into eight testable user stories, five non-functional requirements, a failure-mode table, and an exit plan. The default opportunity is **O1 — exception triage and response copilot**, read-only, with a dispatcher who reviews and sends.

## Files

- [`TEMPLATE.md`](TEMPLATE.md) — the fill-in structure. Copy it to `solution-blueprint.md` and complete it.
- [`RUBRIC.md`](RUBRIC.md) — the standard your artifact will be judged against.
- `solution-blueprint.md` — your artifact (create it).
- `sources.md` — every number and claim traced to a case-pack file (create it).
- `assumptions.md` — every unverified number or belief, with a validation method (create it).

## How to use it

1. Re-read your Module 05 pattern memo. Mark the human check and failure modes the blueprint must make true.
2. Walk one Tier 1 exception with a carrier email and a stale TMS ETA. Fill in the six spine boxes.
3. Add the system of record for every data element and the exception branch.
4. Define the human roles: review, approve, override, escalate. Name what they see and how long they have.
5. Write eight user stories with given/when/then acceptance criteria, then five NFRs.
6. Complete the failure-mode table and the rollback/exit plan.
7. Run the CIO challenge prompt and the Sam/Tasha review. Record what you changed.
8. Add the source and assumption logs before you call it done.

## Definition of done

- The one-page blueprint shows the six spine boxes plus the exception branch and trust boundaries.
- Every data element has a named system of record, and conflicting sources have a stated rule.
- Human roles name authority, information, and timing; Tier 1 sends require explicit approval.
- Eight user stories have testable given/when/then acceptance criteria.
- Five NFRs cover latency, availability, audit, privacy, and support, each with a measurement and owner.
- The failure-mode table has at least six rows with detection, response, and owner.
- The rollback and exit plan covers stopping the workflow, restoring the manual process, revoking access, and deleting data.
- No write-back to the TMS is assumed; every number is sourced or labeled `[assumption]`; no vendor names appear.

## Rules

- Use only the case pack plus sources you cite. Do not invent a system, owner, or access path.
- Synthetic case only. Do not add real customer, driver, or employee data.
- Every number is sourced or labeled `[assumption]` with a validation method.
- Name Foundry capabilities where the brief asks, but do not recommend a commercial vendor or product.
- No code, SDK calls, or provisioning steps. This is a design and requirements artifact.
- A requirement that cannot be tested is a wish. Rewrite it or label it as an open question.
