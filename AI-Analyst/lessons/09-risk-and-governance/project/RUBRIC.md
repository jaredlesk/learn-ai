# Rubric — Risk register + governance checklist

Score each criterion 1–4. **Proficient is 3**; the artifact is complete when every row is at least 3 and every must-pass condition is met.

| Criterion | Proficient evidence | Red flag | Score |
|---|---|---|---|
| **1. Problem framing and evidence** | Ten risks are specific, observable, and grounded in case facts or quotes. Each has a cause, consequence, and affected party. Failure modes are not generic categories. | “Model accuracy” or “adoption” rows with no failure path. Risks copied from a template with no Harborline detail. | ___ / 4 |
| **2. Data and feasibility** | The trust-boundary diagram shows every data copy, vendor, access point, and action. Vendor controls cover no training, retention, deletion, audit, residency, identity, and exit. Blockers are named with mitigations. | “The vendor handles security.” No data-flow diagram. A pilot that needs an uncontrolled data copy. | ___ / 4 |
| **3. Composition and human role** | Human oversight names the role, evidence, approval point, override authority, and sampling method. Automation bias is treated as a design risk. The system abstains or escalates when it lacks a source. | A click-through approval called human-in-the-loop. No escalation path. The model is trusted to “be accurate.” | ___ / 4 |
| **4. Value, cost, and risk** | Likelihood and impact scales are defined. Inherent and residual risk are scored. Every high residual has an owner and a test. Three go/no-go conditions are measurable. The red-team plan covers the five required attack classes. | Controls listed with no residual. Likelihood scores with no basis. No owner for high-severity risk. | ___ / 4 |
| **5. Communication and decision** | The artifact opens with a clear go, go-with-conditions, or no-go recommendation. The stop list is specific enough to trigger without debate. Veto holders can find their conditions in one place. | A risk list with no decision. “It depends” or “monitor.” A stop condition that requires a committee to interpret. | ___ / 4 |

## Must-pass conditions

- No generic risk row. Every risk has a failure mode, cause, consequence, likelihood, impact, control, residual, and owner.
- No high-severity residual risk without a named owner and a testable control.
- Every customer-facing or customs output has a human approval step with authority and evidence.
- The trust-boundary diagram shows where data is copied, stored, and accessed.
- Vendor controls include no training on Harborline data, retention, deletion, audit, residency, identity, and exit.
- Three go/no-go conditions have an owner, a date, and a pass criterion.
- The stop list names specific failures and the role with authority to stop the pilot.
- No real personal data, invented regulation, invented vendor claim, or invented Foundry limit appears in the artifact.

## Feedback format

1. **Decision:** What is the artifact asking for, and is it clear?
2. **Strongest control:** Which control would survive a Priya or Sam challenge?
3. **Weakest risk row:** Which failure is vague, unscored, or unowned?
4. **Missing boundary:** Which data flow or vendor access is not drawn?
5. **One rewrite:** The single highest-leverage improvement.
