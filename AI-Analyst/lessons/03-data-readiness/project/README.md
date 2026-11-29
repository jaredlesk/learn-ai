# data-readiness

This is your workspace for Module 03. The full brief, milestones, and acceptance criteria are in [`../lesson.html`](../lesson.html).

## The short version

Take the O1 pilot scope from your discovery pack and decide whether Harborline can actually get the data, may use it, and has enough of it to test the decision. Score 8-10 sources across availability, access, quality, sensitivity, volume, and freshness. Add ownership and retention. Name at least three blockers, including one that could kill the pilot. Define the minimum viable data set and write a go/no-go that Sam Patel and Priya Nair can act on.

**Artifact:** `data-readiness.md` — a source scorecard, data-flow sketch, blocker register, minimum viable data set, and a data go/no-go.

## Files

- [`TEMPLATE.md`](TEMPLATE.md) — the fill-in structure. Copy it to `data-readiness.md` and complete it.
- [`RUBRIC.md`](RUBRIC.md) — the standard your artifact will be judged against.
- `data-readiness.md` — the memo and go/no-go (create it).
- `scorecard.csv` — one row per source, six dimensions, evidence (create it).
- `data-flow.md` — source-to-output sketch with copies and trust boundaries (create it).
- `sources.md` — every fact traced to a case-pack file (create it).
- `assumptions.md` — every unverified number or belief, with validation (create it).

## Steps

1. Read `data-inventory.md`, `process-notes.md`, and the Sam, Priya, and Tasha interviews.
2. Restate the O1 pilot decision and the minimum viable data set from the case pack.
3. Choose 8-10 sources. Score each dimension with evidence, not a feeling.
4. Check ownership, access path, classification, retention, and deletion for each source.
5. Draw the data flow and mark any copy, redaction point, or trust boundary.
6. Name three blockers and one killer. Give each a mitigation, owner, date, and fallback.
7. Write the go/no-go. Ask a partner or AI to argue for no-go before you finalize.

## Definition of done

- 8-10 sources scored on all six dimensions with evidence and confidence.
- Every source has an owner, access path, classification, and retention rule.
- At least three blockers, including one that could stop the pilot on its own.
- A minimum viable data set with exclusions and fallbacks.
- A data-flow sketch that marks copies and trust boundaries.
- A go/no-go recommendation with conditions, owner, and date.
- Every number sourced or labeled `[assumption]` with a validation method.
- No real personal data and no invented vendor capability or retention term.

## Rules

- Synthetic case only. Do not add real customer, driver, or employee data.
- Score the current access path, not the ideal one.
- A green score needs evidence. A red score needs a mitigation or a no-go.
- Do not average a must-have source's red into a comfortable total.
- Missing information is `[assumption]`, never a guess. Say how you would verify it.
- Do not claim a vendor is secure, compliant, or cheap without a source.
- Do not name a vendor in the memo. Describe the capability and the control, not the product.
