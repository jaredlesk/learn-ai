# Executive readout — [opportunity name]

**Analyst:** [your name]
**Date:** [date]
**Version:** [0.1]
**Decision owner:** [name, role]
**Decision requested:** [approve / approve with conditions / defer / stop]
**Audience:** [names and roles in the room]
**Meeting date:** [date]
**Related artifacts:** [Module 07 evaluation plan, Module 08 cost model, Module 09 risk register, Module 10 handoff pack]

---

## 1. Decision

**The decision:** [one sentence. Name the choice, not the technology.]

**The ask:** [complete: "I am asking ___ to ___ for ___ by ___, with ___."]

**In scope:** [region, workflow, users, duration]

**Out of scope:** [what this decision explicitly does not approve]

**Decision date:** [date]
**Kill date:** [date]

> `[decision: ...]`

---

## 2. BLUF memo (one page)

### Bottom line

[Two sentences: the recommendation, the scope, and the ask. No preamble.]

### Decision and owner

[Who decides, what they decide, and why they are the right owner.]

### Context and why now

[The business pressure: Q4 peak, the 30-minute Tier 1 SLA, the failed 2025 chatbot, the board's growth commitment. Two or three sentences.]

### Three numbers

| # | Number | Value | Source | What it proves |
|---|---|---|---:|---|
| 1 | Baseline | [value] | `[source: ...]` | [the problem is real and measured] |
| 2 | Target | [value] | `[source: ... or assumption: ...]` | [the change is worth testing] |
| 3 | Cost or return | [value] | `[source: ...]` | [the organization can afford the test] |

### Cost and return

[Pilot cost, cost per exception at volume, payback, and the adoption assumption that makes it work. If nine-month payback is not credible, say so and explain what would make it credible.]

### Main risk and control

[The one risk that could hurt a customer, a driver, or a regulator. The control. The owner. The residual risk.]

### The ask

[Approve / fund / name an owner / set a date. One sentence with a name and a date.]

---

## 3. Three numbers — detail

| Metric | Current | Target | Measurement window | Source | Type |
|---|---:|---:|---|---|---|
| Median first update | 47 minutes | under 30 minutes | 12 weeks | `[source: process-notes.md]` | Fact |
| Rework | 22% | no increase (guardrail) | 12 weeks | `[source: process-notes.md]` | Fact |
| Cost per exception | $18 | [target] | 12 weeks | `[source: stakeholders.md]` | Estimate |
| Proactive update rate | about 40% | 80% | 12 weeks | `[source: interview-transcripts.md]` | Contested estimate |

**What the baseline does not tell you:** [data quality, definition, or attribution gap. For example, the $18 may exclude rework and customer-service time.]

---

## 4. Stakeholder map

| Stakeholder | Role | Influence | Interest | Veto? | What they need | What they fear | Artifact that answers them | Who presents |
|---|---|---|---|---|---|---|---|---|
| Elena Ruiz | COO | High | High | Yes — rollout | One region, frontline co-design, kill date | Another permanent pilot | 90-day roadmap and change plan | [name] |
| Karen Liu | CFO | High | High | Yes — funding | Cost per exception, payback, sensitivity | Soft benefits, hidden run costs | Cost model and sensitivity | [name] |
| Priya Nair | Compliance | High | Medium | Yes — customs data | Human sign-off, audit trail, retention | Invented tariff code, data leakage | Data-flow page and approval gate | [name] |
| Sam Patel | CIO | High | Medium | Yes — technical | System of record, identity, exit | Shadow IT, lock-in | One-page architecture and exit plan | [name] |
| Tasha Brooks | Dispatch lead | Medium | High | Yes — adoption | One screen, evidence, override | Clicks, surveillance, blame | Demo and workflow sketch | [name] |
| Marcus Chen | Customer Service | Medium-high | High | Yes — customer process | Draft only, escalation, no second queue | Wrong ETA reaching a Tier 1 account | Failure demo and repeat-call metric | [name] |
| Andre Silva | Network Operations | Medium-high | High | No — process owner | Rework, overtime, exception path | A pilot that only works on clean cases | Roadmap and guardrail metrics | [name] |

**Who must be briefed before the meeting:** [names and the one question each will ask]

**Who must not be surprised in the room:** [names and why]

---

## 5. Objections and responses

| # | Objection | From | Evidence | Response | Concession | What would change my mind |
|---|---|---|---|---|---|---|
| 1 | "The cost per exception excludes rework and customer-service time." | Karen | `[source: stakeholders.md]` | [response] | [what you concede] | [condition] |
| 2 | "A wrong draft could reach a Tier 1 customer." | Marcus / Elena | `[source: example-evidence.md risk register]` | [response] | [what you concede] | [condition] |
| 3 | "There is no audit trail for a customer-facing output." | Priya | `[source: stakeholders.md]` | [response] | [what you concede] | [condition] |
| 4 | "This adds a second system and another data copy." | Sam | `[source: interview-transcripts.md]` | [response] | [what you concede] | [condition] |
| 5 | "It will add clicks and the night shift will ignore it." | Tasha / Andre | `[source: interview-transcripts.md]` | [response] | [what you concede] | [condition] |

**The objection I have not answered:** [name it. If it can block the decision, it is a condition precedent.]

---

## 6. 90-day pilot roadmap

| Phase | Weeks | What happens | Gate metric | Decision at gate | Owner |
|---|---|---|---|---|---|
| 1. Co-design and instrument | 1-2 | [frontline sessions, baseline validation, data access, redaction] | [baseline confirmed; all 12 dispatchers trained] | [proceed / fix / stop] | [name] |
| 2. Supervised use | 3-6 | [draft-only, one region, sample audit, weekly readout] | [proactive update rate, rework, handle time] | [continue / change scope / stop] | [name] |
| 3. Evaluate and decide | 7-12 | [full pilot period, evaluation against test set, cost reconciliation] | [primary metric and guardrails] | [scale / extend / stop] | [name] |

**Kill date:** [date]
**Kill criteria:** [specific, measurable conditions]
**What we would stop doing:** [the work the pilot replaces, and who confirms it]

---

## 7. Demo script (or link to `demo-script.md`)

**Length:** [5:00]
**Audience:** [names]
**Setup:** [the synthetic shipment, the region, the customer tier]

| Time | Beat | What the audience sees | What it proves |
|---|---|---|---|
| 0:00 | Frame the case | [Tier 1 shipment, carrier email says trailer down, TMS says on time] | The problem is a reconciliation problem |
| 0:45 | Happy path | [suggested priority, draft update, cited source, dispatcher sends] | The workflow works on a clean case |
| 2:00 | Failure case | [model suggests an ETA the carrier cannot support; citation shows the conflict] | The model can be wrong and the system knows it |
| 3:15 | Control | [dispatcher rejects the ETA, edits, sends; approval recorded] | The human decision and the audit trail work |
| 4:15 | Close | [what the pilot will measure, what would stop it] | The decision is bounded |

**What the audience should conclude:** [one sentence]

**What I will not show:** [the feature tour, the model benchmark, the vendor logo]

---

## 8. Change and adoption plan

| Question | Answer |
|---|---|
| Who does the work differently? | [role, shift, region] |
| What do they lose? | [time, autonomy, familiar workaround] |
| What do they gain? | [fewer copies, a source, less rework] |
| Who is trained, on what, by whom? | [role, content, trainer, hours] |
| How does the 2 a.m. shift work? | [support path, escalation, approval] |
| What is the adoption threshold? | [percentage of intended users, measured how] |
| Who owns the change after the pilot? | [name, role, date] |
| How will we know it is being used as designed? | [usage metric, override rate, sample audit] |

**The workaround we must design out:** [the second system, the copy-paste, the cheat sheet]

**The frontline co-design method:** [who, when, what they decide]

### Communication plan

| Audience | What they need to hear | When | Channel | Owner |
|---|---|---|---|---|
| Dispatch floor | [why the change, what it does to their day, how to override] | [before training] | [shift huddle] | [Tasha Brooks] |
| Customer service | [what changes for customers, who owns the conversation] | [before pilot] | [team meeting] | [Marcus Chen] |
| Compliance | [data flow, approval, audit] | [before access] | [review] | [Priya Nair] |
| IT | [system of record, identity, support] | [before build] | [architecture review] | [Sam Patel] |
| Executive committee | [decision, evidence, kill date] | [decision date] | [operating review] | [Elena Ruiz] |

---

## 9. Ask, owner, and date

**Ask:** [one sentence]

**Owner:** [name, role]

**Decision date:** [date]

**Kill date:** [date]

**Next step if approved:** [who does what by when]

**Next step if deferred:** [what evidence is missing and who will get it]

**Next step if rejected:** [what we stop doing and what we learned]

### 90-second readout

[Write the spoken version: the decision and the ask, three numbers, one risk and the control, the scope and kill date. Time it. Do not read the memo aloud.]

---

## 10. Source log

| Claim | Source file | Section / quote | Type | Accessed |
|---|---|---|---|---|
| [claim] | [file] | [section] | Fact / estimate / opinion | [date] |
| [claim] | [file] | [section] | Fact / estimate / opinion | [date] |
| [claim] | [file] | [section] | Fact / estimate / opinion | [date] |

## 11. Assumption log

| Assumption | Why we need it | Confidence | Validation method | Owner |
|---|---|---|---|---|
| `[assumption: ...]` | [decision it supports] | High / medium / low | [method] | [role] |
| `[assumption: ...]` | [decision it supports] | High / medium / low | [method] | [role] |

## 12. What would change my mind

- [Evidence that would flip the recommendation]
- [Evidence that would change the scope]
- [Evidence that would change the kill criteria]

## Review record

| Reviewer | Role | Hardest question | Response | Date |
|---|---|---|---|---|
| [name] | [CFO / COO / compliance / IT / dispatch] | [question] | [answer] | [date] |

## Version history

| Version | Date | Change | Author |
|---|---|---|---|
| 0.1 | [date] | First draft | [name] |
