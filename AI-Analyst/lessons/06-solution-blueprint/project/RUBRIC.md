# Rubric — solution blueprint and requirements brief

Score each criterion 1-4. **Proficient (3) is the completion threshold.** A 4 is exemplary, not required.

| Criterion | Proficient evidence | Red flag | Score |
|---|---|---|---|
| **Problem framing and evidence** | The blueprint starts from a concrete trigger and a real Harborline case. Scope is bounded, the outcome is measurable, and every number is sourced or labeled `[assumption]`. | An architecture diagram with no trigger, user, or case; scope creep to write-back or national rollout; unsourced claims | |
| **Data readiness and feasibility** | Every data element has a source, owner, access path, sensitivity, and system of record. Conflicting sources have a stated rule. At least one blocker is named with a mitigation. | "The data is available"; no system of record; a data copy with no control; ignores the mailbox PII or broker-portal handoff | |
| **Solution composition and human role** | The six spine boxes are complete and coherent. Human roles have authority, information, and timing. The exception path covers missing data, low confidence, conflict, outage, and escalation. Requirements are testable. | A model box and an arrow to “customer”; human review with no authority; no exception path; “should be accurate” as a requirement | |
| **Value, cost, and risk** | The design ties to operational metrics and the cost of error. Failure modes have detection, response, owner, and residual risk. Rollback and exit are executable. | No failure table; no owner; no rollback; risks listed but unowned; benefits assumed | |
| **Communication and decision** | One page for the blueprint, four to six pages for the brief. Decision-first, one diagram, clear scope and asks. An engineer can estimate the build; a reviewer can find the control. | A slide deck; no scope boundary; requirements that cannot be tested; missing ask or decision date | |

## Must-pass conditions

- The trigger-to-outcome spine is complete and includes the exception path.
- Every data element has a named system of record; the customer portal is not treated as authoritative.
- Every customer-facing send has a human approval step; Tier 1 requires explicit approval.
- All eight user stories have testable given/when/then acceptance criteria.
- The five NFRs cover latency, availability, audit, privacy, and support.
- The failure-mode table has at least six rows with detection, response, and owner.
- The rollback and exit plan covers stopping the workflow, restoring the manual process, revoking access, and deleting data.
- No write-back to the TMS is assumed in the pilot; no unsourced number, no real personal data, no invented Foundry limits, no vendor names.

## Feedback

- **Strongest evidence:**
- **Weakest assumption:**
- **Missing control:**
- **One rewrite:**
- **Scores:** 1 ___ 2 ___ 3 ___ 4 ___ 5 ___
