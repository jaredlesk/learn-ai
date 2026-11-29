# evaluation-plan

This is your workspace for Module 07. The full brief, milestones, and acceptance criteria are in [`../lesson.html`](../lesson.html).

## The short version

Design the evidence for a pilot before it starts. Use the Module 06 blueprint and the default opportunity **O1 — exception triage and response copilot**. Write a falsifiable hypothesis, a measured baseline, three business metrics, two model metrics, two guardrail metrics, a 20-case synthetic test set with slices, pass/fail/kill thresholds, a Pacific Northwest pilot with 12 dispatchers over 12 weeks, the instrumentation, the weekly readout, and the stop-early rules. The plan should make a “stop” as legitimate as a “scale.”

## Files

- [`TEMPLATE.md`](TEMPLATE.md) — the fill-in structure, including a seeded 20-case test set. Copy it to `evaluation-plan.md` and complete it.
- [`RUBRIC.md`](RUBRIC.md) — the standard your artifact will be judged against.
- `evaluation-plan.md` — your plan (create it).
- `test-set.md` — your 20 synthetic cases with expected behavior (create it; you may split the template section out).
- `sources.md` — every number and claim traced to a case-pack file (create it).
- `assumptions.md` — every threshold, target, or belief not yet verified (create it).

## How to use it

1. Re-read the Module 06 blueprint. Mark the outcome, human check, and failure modes the evaluation must test.
2. Write the hypothesis as a falsifiable sentence: population, change, metric, threshold, window.
3. Build the baseline table from the case pack. Mark the 40% proactive rate and the $18 cost as contested or estimated, not fact.
4. Complete the metric tree: three business, two model, two guardrail.
5. Review the 20 seeded test cases, adapt them to your scope, and write the expected behavior for each.
6. Set pass, fail, and kill thresholds with a rationale and an owner.
7. Design the pilot: scope, sample, duration, comparison, instrumentation, roles, and weekly readout.
8. Run the CFO/quality-lead review, then finalize the stop-early table and the logs.

## Definition of done

- The hypothesis names a population, a change, a metric, a threshold, and a window, and can be falsified.
- The baseline table gives a value, definition, source, and confidence for every metric; contested numbers are labeled.
- The plan has three business metrics, two model metrics, and two guardrail metrics, each with an owner and cadence.
- `test-set.md` has 20 synthetic cases with slices, expected behavior, and failure conditions.
- Every threshold has a rationale, a check date, and an owner; kill criteria are pre-agreed and dated.
- The pilot scope is Pacific Northwest, 12 dispatchers, 12 weeks, with inclusion rules and a sample plan.
- Instrumentation covers timestamps, traces, edits, approvals, test-set runs, and incidents.
- The weekly readout has a named owner, a fixed agenda, and a decision log.
- No real personal data; every number is sourced or labeled `[assumption]`; no vendor names.

## Rules

- Use only the case pack plus sources you cite. Do not invent a baseline or a test result.
- Synthetic case only. Do not add real customer, driver, or employee data to the test set.
- Every threshold that is not in the case pack is an assumption: label it, say how to validate it, and name an owner.
- Do not present Marcus's ~40% proactive-update estimate or Karen's $18 cost as settled fact.
- Name Foundry capabilities where the brief asks, but do not recommend a commercial vendor or product.
- No code, SDK calls, or provisioning steps. This is an evidence design artifact.
- A pilot without a kill criterion is a sales pitch, not an evaluation.
