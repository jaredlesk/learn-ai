# Rubric — evaluation and pilot plan

Score each criterion 1-4. **Proficient (3) is the completion threshold.** A 4 is exemplary, not required.

| Criterion | Proficient evidence | Red flag | Score |
|---|---|---|---|
| **Problem framing and evidence** | A falsifiable hypothesis with a population, change, metric, threshold, and window. Baseline values are sourced, defined, and dated; contested numbers (the ~40% proactive rate, the $18 cost) are labeled. | "We will measure accuracy"; no baseline; a single vendor benchmark; a baseline borrowed from a different population; the 40% estimate presented as fact | |
| **Data readiness and feasibility** | A 20-case synthetic test set with slices, expected behavior, and failure conditions. The pilot sample, duration, comparison, and inclusion rules are realistic. Data access and PII constraints are named. | A clean-case test set; no Tier 1 or night-shift slice; no sample plan; real customer data; assumes the mailbox can be exported freely | |
| **Solution composition and human role** | Model metrics are tied to the blueprint's AI step and human check. The plan tests citation, refusal, and escalation, not just label accuracy. Human review is part of the evidence. | Only model accuracy; no citation or refusal test; no human calibration for LLM-as-judge; treats the model as the whole solution | |
| **Value, cost, and risk** | Three business metrics and two guardrails connect to the decision. Thresholds have rationales and owners. Kill criteria are pre-agreed, dated, and executable. | No guardrail; thresholds chosen after launch; no kill criterion; a pilot that cannot fail; ignores rework or CSAT | |
| **Communication and decision** | Five to seven pages, decision-first, one metric tree, a clear weekly readout, and a scale/extend/stop rule. A reader can predict the week-12 decision under three outcomes. | A metrics dump; no decision rule; no owner; a plan that only describes success; more than seven pages | |

## Must-pass conditions

- The hypothesis is falsifiable and names a population, change, metric, threshold, and window.
- The baseline has a source, definition, and population for every metric; the ~40% proactive rate and $18 cost are not presented as settled fact.
- The plan has three business metrics, two model metrics, and two guardrail metrics.
- The test set has 20 synthetic cases with slices, expected behavior, and failure conditions; no real personal data.
- Every threshold has a rationale, a check date, and an owner; kill criteria are pre-agreed and dated.
- The pilot scope is Pacific Northwest, 12 dispatchers, 12 weeks, with inclusion rules and a sample plan.
- Instrumentation covers timestamps, traces, edits, approvals, test-set runs, and incidents.
- No vendor names, no invented Foundry limits, no unsourced numbers.

## Feedback

- **Strongest evidence:**
- **Weakest assumption:**
- **Missing control:**
- **One rewrite:**
- **Scores:** 1 ___ 2 ___ 3 ___ 4 ___ 5 ___
