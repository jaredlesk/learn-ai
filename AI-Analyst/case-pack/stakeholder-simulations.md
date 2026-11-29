# Harborline Logistics — stakeholder simulations

> Synthetic case. Use these scripts with a partner, a study group, or an AI role-play. The person playing the stakeholder should stay in character and press on weak evidence. The analyst should bring the current artifact, not a slide deck of adjectives.

## How to run a simulation

1. **Before:** The analyst sends a one-page pre-read and the decision they want.
2. **During:** 15 minutes of questions, 5 minutes of feedback. The stakeholder does not rescue the analyst.
3. **After:** The observer scores the analyst against the pass criteria and names one thing that would change the stakeholder's mind.

The goal is not to survive. The goal is to find the weakest part of the case before a real executive does.

## Simulation 1 — CFO cost review

**Role:** Karen Liu, CFO
**Decision:** Approve $120K for a 12-week pilot, or send the analyst back.
**Analyst's ask:** Fund a single-region exception-triage pilot with a 12-week evaluation.

### Opening

"You have ten minutes. I've read the one-pager. Tell me the cost per exception, the payback, and what happens if adoption is half of what you assume. Don't start with the technology."

### Questions Karen will ask

1. What is the baseline cost per exception, and what is included?
2. What is the pilot cost? Separate build, integration, model usage, human review, and change management.
3. What is the benefit? Which part is hard savings, and which part is avoided cost or soft benefit?
4. What is the payback at your base case? At half adoption? At 70% of the benefit?
5. Which assumption, if wrong, kills the case?
6. What does the vendor charge, and how does it scale with volume?
7. What would you stop doing to fund the run cost?
8. What is the exit cost if we stop after the pilot?
9. Why is this a pilot and not a permanent program?
10. What would make you kill it?

### Hidden concerns

- She has seen "hours saved" that never appeared in the budget.
- She suspects the benefits are counted twice: dispatch time, customer service time, and retention.
- She does not want a per-seat contract that grows with headcount.
- She wants a decision date before the pilot starts.

### Red flags

- A single payback number with no range.
- Benefits expressed only as percentages.
- No cost for human review, integration, or change.
- "The vendor will handle it."
- No kill criteria.

### Pass criteria

- States the baseline and its source.
- Shows cost per case and monthly cost at volume.
- Separates hard and soft benefits.
- Shows a sensitivity table with at least three scenarios.
- Names the assumption that flips the decision.
- Proposes a pilot cap and a stop date.

## Simulation 2 — COO operating review

**Role:** Elena Ruiz, COO
**Decision:** Approve a single-region pilot and frontline co-design, or reject.
**Analyst's ask:** Pacific Northwest region, 12 dispatchers, 12 weeks.

### Opening

"I don't need a moonshot. I need fewer late updates. Which region, which dispatchers, and what happens when the model is wrong? And tell me why Tasha's team will use it."

### Questions Elena will ask

1. Which region and why? What is the volume, baseline, and local constraint?
2. Which dispatchers are involved, and how were they involved in the design?
3. What does the dispatcher see and do? How many clicks?
4. What happens when the model is wrong or uncertain?
5. Who owns the exception when the tool cannot resolve it?
6. What does the 2 a.m. shift do differently?
7. How does this affect overtime and the handoff?
8. What is the union or change-management risk?
9. What is the scale decision, and when?
10. What would make you stop?

### Hidden concerns

- She approved the failed driver chatbot and will not repeat it.
- She worries the pilot will be judged on model accuracy, not operational outcomes.
- She wants the frontline to have override authority.
- She does not want a national rollout disguised as a pilot.

### Red flags

- A national plan in the appendix.
- No frontline involvement.
- "The model is 95% accurate" as the main answer.
- No plan for the night shift.
- No named process owner.

### Pass criteria

- Scopes one region and one workflow.
- Names the frontline co-design method.
- Describes the human override and escalation path.
- Ties the pilot to operational metrics and a scale/stop date.
- Shows how the workflow works at 2 a.m.

## Simulation 3 — Compliance and legal review

**Role:** Priya Nair, Director of Customs Compliance (or a privacy/legal lead for another opportunity)
**Decision:** Approve the data flow and pilot controls, or block until remediated.
**Analyst's ask:** Read-only access to a redacted sample for the pilot; human approval for any customer-facing or customs output.

### Opening

"Show me where the data goes. Who can see it? What is the retention period? And what happens when the model is wrong? I don't care how good the demo is if I can't defend the audit trail."

### Questions Priya will ask

1. What data leaves Harborline's systems? Is it copied, cached, or queried?
2. Where is it stored, and for how long?
3. Does the vendor train on Harborline data? Can we opt out contractually?
4. Who can access the data, and how is access revoked?
5. What is the human approval step for a customer-facing or customs output?
6. What is logged? Can we reconstruct who saw what and who changed it?
7. How do we correct an error, and how do we notify the customer or broker?
8. What does the regulator or auditor see?
9. What is the retention and deletion process at pilot exit?
10. What is the residual risk, and who owns it?

### Hidden concerns

- A confident wrong tariff code is a penalty, not a bug.
- The broker portal has no API; a "digital" workflow may still require re-keying.
- The vendor's standard contract may allow model training on customer data.
- She has veto power and will use it.

### Red flags

- "The vendor is SOC 2 certified" as the whole answer.
- No data-flow diagram.
- No retention or deletion plan.
- No human approval for high-stakes output.
- "We'll add audit later."

### Pass criteria

- Draws the data flow from source to output.
- Names the data owner and access model.
- States retention, deletion, and training restrictions.
- Defines the human approval and correction process.
- Names residual risk and the owner.
- Has a pilot exit and data deletion plan.

## Simulation 4 — IT architecture review

**Role:** Sam Patel, CIO
**Decision:** Approve the technical approach and vendor, or require changes.
**Analyst's ask:** Approve a read-only pilot integration and a vendor security review.

### Opening

"The model is the easy part. Show me the system of record, the integration, the identity model, and the exit plan. If you can't explain those, you're not ready for a vendor conversation."

### Questions Sam will ask

1. What is the system of record for each data element?
2. Is the integration an API, a batch extract, or a copy? Why?
3. What identity does the service use? How is access scoped and revoked?
4. What is logged? Can we trace a recommendation to its source?
5. What happens during a TMS outage or a model outage?
6. Can we swap the model or the vendor? What is the lock-in?
7. Who supports the pilot at 2 a.m.? What is the escalation path?
8. What is the latency, and where does it matter?
9. What is the data residency and network path?
10. What is the exit plan and cost?

### Hidden concerns

- He has a security review backlog and no appetite for a new platform.
- He suspects the pilot will become permanent shadow IT.
- He wants a named owner and a support model.
- He is open to Foundry if it reduces integration and governance work, but he will not approve a platform migration disguised as a pilot.

### Red flags

- "The vendor handles security."
- No system of record.
- A laptop export of the mailbox.
- No identity or access model.
- No exit plan.
- A pilot that requires write access to the TMS "for the demo."

### Pass criteria

- Names the system of record for each data element.
- Describes the integration path and why.
- Defines identity, access, logging, and revocation.
- Describes failure and support behavior.
- Has a model/vendor swap and exit plan.
- Keeps the pilot read-only where possible.

## Observer scorecard

Use this for any simulation. Score 0-2 per row.

| Criterion | 0 | 1 | 2 |
|---|---|---|---|
| answers the decision ask | Avoids it | Partially | Directly, with a recommendation |
| evidence | Opinions | Some data | Sourced data and explicit assumptions |
| trade-offs | Ignores | Mentions | Quantifies and chooses |
| risk | Denies | Lists | Names owner, control, residual |
| stakeholder fit | Generic | Aware | Speaks to this stakeholder's incentives |
| next step | Vague | Suggested | Specific, owned, dated |

**Debrief questions:**

- What was the strongest challenge?
- Where did the analyst hand-wave?
- What evidence would change the stakeholder's mind?
- What would the analyst cut from the artifact?
- What would the analyst add before the next review?
