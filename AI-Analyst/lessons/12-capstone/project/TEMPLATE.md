# Capstone package — [opportunity name]

**Analyst:** [your name]
**Date:** [date]
**Version:** [0.1]
**Decision owner:** [name, role]
**Decision requested:** [fund / fund with conditions / defer / stop]
**Amount requested:** [pilot cost]
**Scope:** [region, users, workflow, duration]
**Committee date:** [date]
**Related artifacts:** [Modules 01-11, with file names]

---

## 1. Decision and ask

**The decision:** [one sentence. Name the bet, not the technology.]

**The ask:** [complete: "Fund ___ for ___ to test ___, with ___ as conditions and ___ as the stop date."]

**What the committee gets for a yes:** [a bounded answer to one question, with evidence, by a date]

**What the committee gets for a no:** [what happens to the current process and the cost of waiting]

**Amount:** [pilot cost]
**Owner:** [name, role]
**Decision date:** [date]
**Kill date:** [date]

> `[decision: ...]`

---

## 2. Executive summary (one page)

### Decision requested

[Two sentences: the amount, the scope, the question the pilot answers, and what the committee is asked to approve.]

### Why now

[Q4 peak, 30-minute Tier 1 SLA, the failed 2025 chatbot, the board growth commitment. Two or three sentences.]

### Evidence in three numbers

| # | Number | Value | Source | What it proves |
|---|---|---|---:|---|
| 1 | Baseline | [47 minutes / 22% / 40% / $18] | `[source: ...]` | [the problem is real and measured] |
| 2 | Target | [under 30 minutes / 80% / no rework increase] | `[source: ...]` | [the change is worth testing] |
| 3 | Cost or return | [pilot cost / cost per exception / payback] | `[source: ... or assumption: ...]` | [the bet is bounded] |

### What the pilot will test

[One paragraph: 12 dispatchers, Pacific Northwest, 12 weeks, read-only TMS, draft-only updates, human send. Primary metric and guardrails.]

### Cost and return

[Pilot cost, cost per exception at volume, payback, and the adoption assumption that makes it work. If nine-month payback is not credible, say so.]

### Main risk and control

[The risk that could hurt a customer or a regulator. The control. The owner. The residual rating.]

### Conditions and stop rule

[The conditions precedent, the gate metrics, and the kill criteria. One sentence each.]

### The ask

[Fund the pilot, name the process owner, and confirm the kill date. One sentence with names and dates.]

---

## 3. Evidence chain

| # | Link | Claim | Source | Owning artifact | Confidence | Gap |
|---|---|---|---|---|---|---|
| 1 | Problem | [whose decision, how often, why now] | `[source: ...]` | [Module 01/02] | High / medium / low | [gap] |
| 2 | Baseline | [47 minutes, 22% rework, 40% proactive] | `[source: process-notes.md]` | [Module 02] | High / medium / low | [gap] |
| 3 | Data | [D1, D2, D5; read-only; PII] | `[source: data-inventory.md]` | [Module 03] | High / medium / low | [gap] |
| 4 | Pattern | [classify, draft, human sends] | `[source: ...]` | [Module 05] | High / medium / low | [gap] |
| 5 | Blueprint | [trigger to outcome; one screen] | `[source: ...]` | [Module 06] | High / medium / low | [gap] |
| 6 | Evaluation | [primary metric, guardrails, test set] | `[source: ...]` | [Module 07] | High / medium / low | [gap] |
| 7 | Cost | [pilot cost, cost per exception, payback] | `[source: ...]` | [Module 08] | High / medium / low | [gap] |
| 8 | Risk | [top risks, owners, controls] | `[source: ...]` | [Module 09] | High / medium / low | [gap] |
| 9 | Handoff | [owners, support, exit] | `[source: ...]` | [Module 10] | High / medium / low | [gap] |
| 10 | Decision | [fund, conditions, stop] | `[source: ...]` | [Module 11/12] | High / medium / low | [gap] |

**The weakest link:** [which link, and why]

**The weakest assumption:** [the one belief that, if wrong, makes the case fail]

**How the pilot tests it early:** [the cheapest, earliest test]

**Contradictions resolved:** [where two artifacts disagreed and what you chose]

---

## 4. Pilot charter

| Element | Detail | Source / decision |
|---|---|---|
| Opportunity | O1 exception triage and response copilot | `[source: opportunity-longlist.md]` |
| Region | Pacific Northwest | `[source: interview-transcripts.md]` |
| Users | 12 dispatchers across shifts | `[source: ...]` |
| Duration | 12 weeks | `[source: ...]` |
| Data access | Read-only TMS events, exception mailbox, CRM tier | `[source: data-inventory.md]` |
| Output scope | Draft only; dispatcher edits and sends | `[source: interview-transcripts.md]` |
| System of record | TMS; customer email sent from existing channel | `[source: ...]` |
| Roles | Process owner, technical owner, change owner, evaluation owner | `[names]` |
| Sample | [which exceptions, which customers, which shifts] | `[source: ...]` |
| Primary metric | Proactive update rate, about 40% to 80% | `[source: ...]` |
| Guardrails | Rework 22%, CSAT 4.1, handle time 12 minutes | `[source: process-notes.md]` |
| Stop rule | [measurable conditions and owner] | `[decision: ...]` |

**Out of scope:** [write-back to TMS, national rollout, autonomous send, customs classification, other regions]

---

## 5. Evaluation summary

| Question | Answer |
|---|---|
| Primary business metric | [proactive update rate; definition, start and end timestamps] |
| Guardrail metrics | [rework, CSAT, handle time; thresholds] |
| Model metrics | [groundedness, citation rate, severity classification accuracy] |
| Test set | [size, source, human-reviewed labels, inclusion of hard cases] |
| Baseline | [47 minutes, 22% rework, 4.1 CSAT, 40% proactive, 12-minute handle time] |
| Measurement window | [12 weeks; weekly readouts; gate at week 6] |
| Pass threshold | [primary metric and guardrails] |
| Kill threshold | [what stops the pilot early] |
| Who evaluates | [name, role] |
| What would invalidate the result | [contamination, adoption below threshold, data delay] |

---

## 6. Cost and benefit

| Cost line | Pilot (12 weeks) | Annual at scale | Assumption |
|---|---:|---:|---|
| Platform / model usage | [amount] | [amount] | `[assumption: ...]` |
| Integration | [amount] | [amount] | `[assumption: ...]` |
| Human review | [amount] | [amount] | `[assumption: ...]` |
| Change / training | [amount] | [amount] | `[assumption: ...]` |
| Support / run | [amount] | [amount] | `[assumption: ...]` |
| Evaluation | [amount] | [amount] | `[assumption: ...]` |
| Exit / data deletion | [amount] | — | `[assumption: ...]` |
| **Total** | **[amount]** | **[amount]** | |

**Cost per exception:** [pilot and at-scale; compare with the $18 baseline]

**Hard benefits:** [what shows up in the budget]

**Soft benefits:** [CSAT, retention, risk reduction — separate them]

**Payback:** [base case and half-adoption case]

**The assumption that flips the case:** [name it and give the threshold]

### Sensitivity

| Scenario | Adoption | Handle-time change | Rework | Cost per exception | Payback | Fund? |
|---|---|---|---|---|---|---|
| Low | [low] | [value] | [value] | [value] | [value] | [no / conditional] |
| Base | [base] | [value] | [value] | [value] | [value] | [yes / conditional] |
| High | [high] | [value] | [value] | [value] | [value] | [yes] |

---

## 7. Risk summary

| Risk | Cause | Consequence | Likelihood | Impact | Control | Residual | Owner |
|---|---|---|---|---|---|---|---|
| Wrong ETA sent to a Tier 1 customer | Carrier email and TMS disagree | Service credit, trust loss | Medium | High | Draft only; citation; human approval | Medium | [name] |
| PII in prompt logs | Dispatcher pastes a customer email | Privacy incident | Medium | High | Redaction; no-training clause; retention limit | Low | [name] |
| Automation bias | Dispatcher accepts without reading | Wrong update, no correction | High | Medium | Show evidence; sample audit; override tracking | Medium | [name] |
| Adoption below threshold | Tool adds clicks; night shift unsupported | Pilot inconclusive | Medium | High | Co-design; one-screen workflow; 2 a.m. test | Medium | [name] |
| Vendor lock-in | Proprietary prompts or evaluation format | Exit cost, pricing leverage | Low | Medium | Exportable assets; model abstraction; exit plan | Low | [name] |

**Highest residual risk:** [name and owner]

**Risk with no control yet:** [name it. If it is high severity, it is a condition precedent.]

---

## 8. Human role

| Step | Who | What they see | What they decide | What is logged |
|---|---|---|---|---|
| Trigger | Dispatcher | Exception in TMS and mailbox | Whether to open the case | Timestamp, shipment ID |
| AI step | System | Suggested priority and draft update | Nothing — no autonomous action | Model version, sources, confidence |
| Review | Dispatcher | Draft, citations, conflict flags | Edit, send, or reject | Edits, override reason |
| Approval | Dispatcher / team lead for Tier 1 | Customer, tier, ETA, source | Send or escalate | Approval identity, timestamp |
| Correction | Dispatcher | Customer reply or error | Correct and record | Correction reason |
| Audit | Process owner | Sample of drafts, overrides, errors | Whether the control works | Audit record |

**Automation-bias control:** [how the workflow forces reading, not accepting]

**Escalation path:** [customer anger, high-value account, claim, 2 a.m.]

---

## 9. Handoff and operating model

| Element | Answer |
|---|---|
| Process owner | [name, role] |
| Technical owner | [name, role] |
| Change owner | [name, role] |
| Support model | [who supports at 2 a.m.; escalation path] |
| System of record | [TMS; customer email channel] |
| Integration | [read-only API; mailbox; CRM] |
| Identity and access | [service identity; scoped; revocable] |
| Logging and retention | [what is logged; how long; who can read] |
| Model or vendor swap | [how; what is exportable] |
| Exit plan | [data deletion, export, cost, date] |

**One-page architecture:** [link or embed]

### 90-day pilot plan

| Phase | Weeks | Action | Owner | Gate metric | Decision at gate |
|---|---|---|---|---|---|
| Co-design | 1-2 | [frontline sessions, baseline validation, access, redaction] | [name] | [baseline confirmed; cohort trained] | [proceed / fix / stop] |
| Supervised use | 3-6 | [draft-only, one region, sample audit, weekly readout] | [name] | [proactive update rate; rework] | [continue / change / stop] |
| Evaluate | 7-12 | [full pilot period, evaluation against test set, cost reconciliation] | [name] | [primary metric and guardrails] | [scale / extend / stop] |

**Decision date:** [date]
**Stop rule:** [measurable conditions and owner]
**What we would stop doing:** [the work the pilot replaces]

---

## 10. Assumptions and conditions

### Assumption log

| Assumption | Affects | Confidence | Validation method | Owner | By when |
|---|---|---|---|---|---|
| `[assumption: ...]` | [decision] | High / medium / low | [method] | [role] | [date] |
| `[assumption: ...]` | [decision] | High / medium / low | [method] | [role] | [date] |

### Conditions precedent

| Condition | Why it blocks the start | Owner | Evidence it is met | Date |
|---|---|---|---|---|
| Read-only TMS access approved | No pilot without a controlled data path | Sam Patel | Signed access approval | [date] |
| Data processing agreement signed | PII and retention | Priya Nair | Executed DPA | [date] |
| All 12 dispatchers trained | Adoption threshold | Tasha Brooks | Training record | [date] |
| Named process owner | Accountability | Elena Ruiz | Written assignment | [date] |
| [condition] | [reason] | [name] | [evidence] | [date] |

---

## 11. Go/no-go and kill criteria

| Gate | Week | Metric | Go if | No-go if | Decision owner |
|---|---:|---|---|---|---|
| Start | 0 | Conditions precedent | All met | Any unmet | Elena Ruiz |
| Midpoint | 6 | Proactive update rate; rework | [threshold] | [threshold] | Elena Ruiz |
| End | 12 | Primary metric and guardrails | [threshold] | [threshold] | Investment committee |

**Kill criteria:** [measurable conditions that stop the pilot before week 12]

**Who declares the stop:** [name, role]

**What happens after a stop:** [data deletion, communication, lessons review]

### What would change my mind

 [evidence that would flip the recommendation]

---

## 12. Q&A bank

| # | Question | From | Short answer | Supporting artifact |
|---|---|---|---|---|
| 1 | What exactly are we funding? | Chair | [answer] | Executive summary |
| 2 | What is the cost per exception? | Karen | [answer] | Cost model |
| 3 | What is payback at half adoption? | Karen | [answer] | Sensitivity |
| 4 | Which assumption flips the case? | Karen | [answer] | Assumption log |
| 5 | Which region and which dispatchers? | Elena | [answer] | Pilot charter |
| 6 | What happens when the model is wrong? | Elena | [answer] | Failure story |
| 7 | Who approves a customer-facing output? | Priya | [answer] | Human role |
| 8 | Where does the data live and how long is it retained? | Priya | [answer] | Data flow |
| 9 | What is the system of record? | Sam | [answer] | Architecture |
| 10 | How do we exit? | Sam | [answer] | Exit plan |
| 11 | Does this reduce calls or move them? | Marcus | [answer] | Evaluation |
| 12 | How many clicks? | Tasha | [answer] | Workflow |
| 13 | What if adoption is below threshold? | Elena | [answer] | Kill criteria |
| 14 | Why not wait? | Karen | [answer] | Cost of inaction |
| 15 | What would make you stop? | Chair | [answer] | Kill criteria |

**The five hostile questions:** 4 (which assumption flips the case), 6 (what happens when the model is wrong), 8 (data retention and access), 13 (adoption below threshold), 14 (why not wait).

---

## 13. Source log

| Claim | Source file | Section / quote | Type | Accessed |
|---|---|---|---|---|
| [claim] | [file] | [section] | Fact / estimate / opinion | [date] |
| [claim] | [file] | [section] | Fact / estimate / opinion | [date] |
| [claim] | [file] | [section] | Fact / estimate / opinion | [date] |

## Review record

| Reviewer | Role | Hardest question | Response | Date |
|---|---|---|---|---|
| [name] | [CFO / COO / compliance / IT / dispatch] | [question] | [answer] | [date] |

## Version history

| Version | Date | Change | Author |
|---|---|---|---|
| 0.1 | [date] | First draft | [name] |
