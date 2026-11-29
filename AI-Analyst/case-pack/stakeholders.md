# Harborline Logistics — stakeholder map

> Synthetic case. Use this file to practice stakeholder analysis, interview planning, and executive communication. The quotes are invented but written to sound like real operators.

## At a glance

| Stakeholder | Role | What they want | What they fear | Influence | Evidence they trust |
|---|---|---|---|---|---|
| Elena Ruiz | COO | Reliable service, lower cost, growth without chaos | Another failed pilot; dispatcher backlash; union friction | High — sponsor and rollout gate | A single-region pilot with operational metrics |
| Karen Liu | CFO | Payback, unit economics, predictable costs | Soft benefits, hidden run costs, vendor lock-in | High — funding gate | Cost per case, sensitivity, three-year TCO |
| Marcus Chen | VP Customer Service | Faster response, higher CSAT, retention | Headcount cuts; customers losing trust; agents bypassing the tool | Medium-high — owns customer-facing process | Customer metrics, call deflection, quality samples |
| Priya Nair | Director, Customs Compliance | Accuracy, auditability, no penalties | A model inventing a tariff code; data leakage; regulator findings | High for customs — veto power | Audit trail, human sign-off, accuracy evidence |
| Sam Patel | CIO | Secure integration, clean architecture, vendor consolidation | Shadow IT, data sprawl, lock-in, support burden | High — technical gate | Data-flow diagram, identity model, exit plan |
| Tasha Brooks | Dispatch Team Lead | Fewer repetitive emails, clear priorities, fair workload | A tool that adds clicks, surveillance, being blamed for model errors | High for adoption — frontline voice | Workflow fit, time saved, override control |
| Andre Silva | VP Network Operations | Throughput, SLA compliance, fewer escalations | Exceptions spilling into customer service; overtime | Medium-high — process owner | Exception rate, resolution time, overtime |

## Profiles

### Elena Ruiz — Chief Operating Officer

Elena has run Harborline's network for nine years. She is accountable for on-time performance, cost per shipment, and the Q4 peak. She approved the failed driver chatbot and has told the team she will not approve another pilot without a frontline co-design process and a kill date.

- **Success for Elena:** one region, one workflow, measurable improvement in 90 days, dispatchers say it helps, and a clear decision to scale or stop.
- **What she will ask:** "Which region? Which dispatchers? What happens when the model is wrong? How many clicks? What does this do to overtime? When do we kill it?"
- **What loses her:** a national rollout plan before a pilot; a demo with no baseline; a vendor who has never worked in a 24/7 operation.
- **Useful quote:** "I don't need a moonshot. I need fewer late updates and fewer escalations."

### Karen Liu — Chief Financial Officer

Karen has seen three AI business cases in the last year. Two had "soft benefits" doing most of the work. She funds pilots that can show a cost per case and a path to payback, and she is comfortable saying no.

- **Success for Karen:** cost per exception below the current $18, payback within nine months at a defensible volume, sensitivity showing what happens if adoption is half of plan.
- **What she will ask:** "What is the baseline? What is the unit cost? What is assumed? What is the range? What is the cost of being wrong? What is the exit cost?"
- **What loses her:** "productivity" without a denominator; benefits counted twice; a three-year TCO that omits human review, integration, or change management.
- **Useful quote:** "Cost per exception, not cost per demo."

### Marcus Chen — VP Customer Service

Marcus owns 40 agents and a 2,400-call-a-day queue. About 35% of calls are "where is my shipment?" and another 20% are exception-related. He is measured on CSAT, first-contact resolution, and retention. He is skeptical of anything that creates a second queue.

- **Success for Marcus:** fewer repeat calls, proactive updates that customers trust, agents who can see the same truth as dispatch.
- **What he will ask:** "Does this reduce calls or move them? Who owns the customer conversation? What does the agent see? What happens when the model is uncertain?"
- **What loses him:** a customer-facing bot with no escalation path; a tool that makes agents copy information into another system.
- **Useful quote:** "The second late update is what loses the customer."

### Priya Nair — Director, Customs Compliance

Priya's team handles 300 import/export shipments a day. An 18% document exception rate creates broker delays, detention, and penalty exposure. She is interested in extraction and completeness checks, not autonomous classification.

- **Success for Priya:** every extracted value cites the source document and page; a human approves any tariff code; an audit trail shows who changed what, when, and why.
- **What she will ask:** "Where does the data go? Who can see it? What is the retention period? How do we correct an error? What does the regulator see?"
- **What loses her:** a demo that confidently invents a tariff code; a vendor that wants to train on her documents; a workflow with no human sign-off.
- **Useful quote:** "A confident wrong tariff code is worse than a slow correct one."

### Sam Patel — Chief Information Officer

Sam has 38 people, a six-person data team, and a security review backlog. He is not opposed to AI; he is opposed to data copies, unmanaged vendors, and pilots that become permanent shadow IT.

- **Success for Sam:** a clear system of record, API-first integration where possible, identity-based access, logged model calls, a named owner, and an exit plan.
- **What he will ask:** "Where does the data live? Is it copied? Who owns the model? How do we revoke access? What is the latency? What is the support model? How do we leave?"
- **What loses him:** "the vendor handles security"; a pilot that exports the mailbox to a laptop; a model that cannot be swapped.
- **Useful quote:** "Show me where the data lives and who can see it."

### Tasha Brooks — Dispatch Team Lead

Tasha has been on the dispatch floor for 11 years. She knows which carriers answer email, which customers call twice, and which escalation rules are written down versus tribal. She will decide whether the tool is used.

- **Success for Tasha:** the tool reads the exception, shows the evidence, drafts the update, and lets her edit and send without leaving the TMS. It learns the team's escalation rules.
- **What she will ask:** "How many clicks? Can I see why it suggested that? Can I override it? Does it watch me? What happens at 2 a.m. when the carrier sends a PDF?"
- **What loses her:** a tool that adds a tab; a model that hides its reasoning; a pilot that measures keystrokes instead of resolution.
- **Useful quote:** "If it makes me check two systems, it's not helping."

### Andre Silva — VP Network Operations

Andre owns the exception queue and the overtime budget. He wants throughput and predictability. He is willing to test a copilot if it reduces rework and does not create a new escalation path.

- **Success for Andre:** lower rework, faster resolution, fewer exceptions that reach the customer, and a clear operating model for the pilot.
- **What he will ask:** "What is the exception rate? What is the rework rate? Who handles the exceptions the model cannot? What is the overtime impact?"
- **What loses him:** a pilot that only works on clean examples; a model that escalates everything.
- **Useful quote:** "Every exception is somebody's bad day. Don't make it two."

## Influence and interest

```text
High influence
    │  Priya (customs)        Elena (COO)
    │  Sam (CIO)             Karen (CFO)
    │
    │  Andre (network)       Marcus (customer service)
    │
    │  Tasha (dispatch)
    └──────────────────────────────────────────
       Low interest                     High interest
```

Use this map to decide who needs what, when. The sponsor needs a decision-ready case. The veto holders need controls. The frontline needs a workflow that does not add work. The CFO needs a number that survives a challenge.
