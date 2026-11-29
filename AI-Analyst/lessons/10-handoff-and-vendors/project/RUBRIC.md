# Rubric — Handoff pack + vendor scorecard

Score each criterion 1–4. **Proficient is 3**; the artifact is complete when every row is at least 3 and every must-pass condition is met.

| Criterion | Proficient evidence | Red flag | Score |
|---|---|---|---|
| **1. Problem framing and evidence** | The outcome and success measures trace to the blueprint and evaluation plan. Eight stories cover the happy path, failure path, and escalation. Every requirement has a source or an `[assumption]` label. | A feature list with no outcome. Stories that cannot be traced to the workflow or the evaluation plan. | ___ / 4 |
| **2. Data and feasibility** | Five NFRs have thresholds and test methods. Data contracts show fields, source, direction, identity, retention, and owner. Access is read-only where required and every copy is marked. | “Fast,” “secure,” or “scalable” with no threshold. No data-flow or retention plan. A pilot that depends on an uncontrolled copy. | ___ / 4 |
| **3. Composition and human role** | Acceptance criteria are given/when/then and testable. The failure path is scripted. Human approval and escalation are designed, not assumed. The workflow fits the dispatcher's screen and the 2 a.m. shift. | Only the happy path. “Human in the loop” with no evidence or authority. A tool that adds a second system. | ___ / 4 |
| **4. Value, cost, and risk** | The scorecard has six criteria, weights sum to 100, a 0–3 evidence guide, and zero points for missing evidence. The commercial and exit terms connect to the cost model and risk register. Reference checks and ten engineering questions are included. | A gut-feel ranking. A vendor that wins on demo polish despite missing security evidence. No exit cost. | ___ / 4 |
| **5. Communication and decision** | The pack is usable by two vendors and scorable by one reviewer. The 30-minute demo script covers happy path, failure path, and data flow. The recommendation is build, buy, or partner, with a shortlist and the evidence still missing. | A slide deck instead of requirements. No recommendation. A demo script that only shows the happy path. | ___ / 4 |

## Must-pass conditions

- Every acceptance criterion is testable; two reviewers can agree on pass or fail.
- Three failure-case demos exist, including a conflicting source, PII leakage, and a 2 a.m. outage or fallback.
- Five NFRs cover latency, availability, audit, privacy, and support, each with a threshold and a test method.
- The scorecard has six criteria, weights that sum to 100, and a 0–3 guide; missing evidence scores zero.
- Ten engineering questions cover data flow, identity, logging, model swap, outage, support, latency, residency, and exit.
- The exit plan names export, deletion, unwind, replacement, time, cost, and owner.
- No real vendor name, invented vendor capability, invented NFR target, or invented Foundry limit appears in the artifact.
- The recommendation is explicit: build, buy, or partner, with a shortlist or a no-bid and the conditions.

## Feedback format

1. **Decision:** What is the pack asking for, and is it clear?
2. **Strongest requirement:** Which story or NFR would protect the pilot in a vendor review?
3. **Weakest criterion:** Which acceptance criterion is still untestable?
4. **Missing evidence:** Which scorecard criterion has no proof requirement?
5. **One rewrite:** The single highest-leverage improvement.
