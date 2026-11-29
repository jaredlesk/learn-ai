# Pattern selection memo — [opportunity set]

**Analyst:** [your name]
**Date:** [date]
**Version:** [0.1]
**Decision owner:** [name, role]
**Decision requested:** [approve one pattern for the Module 06 blueprint]
**Opportunities covered:** [O1, O2, O3]
**Chosen opportunity:** [O1 / O2 / O3 — default O1]

**How to fill this in:** replace every bracketed prompt. Use `[source: case-pack file and section]` for a claim, `[assumption: value and validation method]` for anything unverified, and `[decision: choice and reason]` for a recommendation. A section with no evidence is an open question, not a finding.

---

## 1. Decision

**The decision this memo supports:** [one sentence. Name the choice the pattern must improve, not the technology.]

**What the reader must decide:** [which opportunity goes to blueprint, and which pattern it uses]

**What is out of scope:** [vendor selection, model selection, build plan, pricing — name the boundaries]

**Decision statement:** [complete: "Use a ___ pattern for ___ so that ___ can decide ___ within ___."]

---

## 2. Pattern library

Use this table to keep the definitions consistent across the three opportunities. Replace the examples with your own if you narrow the scope.

| Pattern | Input → output | What it is good for | What it is not | Typical failure mode | Cost driver |
|---|---|---|---|---|---|
| Classify / triage | [case → label, priority, queue] | [bounded categories] | [not a summary or a recommendation] | [confident misprioritization] | [model calls, review] |
| Extract / validate | [documents → fields, citations] | [cross-document comparison] | [not a legal determination] | [silent omission] | [page volume, review] |
| Summarize | [record → brief with links] | [long records with decision facts] | [not “shorten until it fits”] | [plausible omission] | [context, review] |
| Retrieve / answer | [question + knowledge → cited answer] | [policy and procedure Q&A] | [not a knowledge base] | [stale source, no citation] | [index, retrieval quality] |
| Agentic workflow | [goal + tools → steps and actions] | [multi-step work with tools] | [not a synonym for better] | [compounding error, unbounded action] | [tool calls, oversight] |
| Copilot / assistant | [human task → draft or explanation] | [in-flow assistance] | [not an autonomous worker] | [second system, automation bias] | [seats, latency, change] |
| Decision support | [case + evidence → recommendation] | [judgment with evidence] | [not an autonomous decision] | [false precision] | [evaluation, accountability] |

---

## 3. Opportunity 1 — [O1: exception triage and response]

**Decision supported:** [which exception needs an update, how urgently, and what it should say]

**Pattern:** [classify + draft + workflow / other]

**Why this pattern:** [three sentences. Connect the input, output, and human role to the pattern.]

**Inputs:**

| Input | Source | Format | Access | Sensitivity | Used for |
|---|---|---|---|---|---|
| [TMS exception event] | [D1] | [API, read] | [read-only] | [Confidential] | [severity, ETA] |
| [carrier email] | [D2] | [unstructured] | [shared mailbox] | [PII] | [delay reason, reference] |
| [customer tier / SLA] | [D5 / D10] | [API / PDF] | [read] | [Confidential / Restricted] | [priority] |

**Knowledge and tools:**

| Need | Type (knowledge / tool) | Source | Read or write | Human check |
|---|---|---|---|---|
| [escalation rules] | [knowledge] | [D9, Tasha's cheat sheet] | [read] | [dispatcher confirms] |
| [customer tier] | [tool] | [D5] | [read] | [dispatcher sees source] |
| [draft send] | [tool] | [email] | [write — human] | [dispatcher edits and sends] |

**Human check:** [who reviews, approves, corrects, or escalates; what they see; how long it takes]

**Three failure modes:**

| Failure | How it happens | Who is harmed | Detection | Response |
|---|---|---|---|---|
| [wrong ETA in draft] | [TMS and carrier disagree] | [Tier 1 customer] | [citation missing or conflicting] | [block send; escalate] |
| [missed priority] | [unusual customer or exception type] | [customer, account manager] | [sample audit; complaint] | [dispatcher override; retrain] |
| [automation bias] | [dispatcher accepts without reading] | [customer] | [edit rate near zero; audit] | [require evidence review] |

**Simpler alternative:** [process change / rules or RPA / classical ML / human-only]

**What the simpler alternative handles:** [specific cases, volume, or rules]

**Why it is not sufficient:** [specific evidence from the case pack — variation, unstructured input, judgment, volume]

**Demo checklist:**

- [ ] Shows the source evidence for the severity and ETA.
- [ ] Shows what happens when the carrier email and TMS disagree.
- [ ] Shows a low-confidence case and the refusal or escalation path.
- [ ] Shows the dispatcher edit and send step, not an automatic send.
- [ ] Shows a deliberately ambiguous or failure case: [describe it].
- [ ] Shows what is logged and what the dispatcher can see later.

**Foundry capabilities to discuss:** [capability — why the pattern needs it — question for engineering]

**Open question for engineering:** [the one answer that would change the pattern or the demo plan]

---

## 4. Opportunity 2 — [O2: customs document extraction and completeness]

**Decision supported:** [which fields are missing or inconsistent, and which packet needs human review before filing]

**Pattern:** [extract + validate, with human classification]

**Why this pattern:** [three sentences. Note the legal determination and the no-API handoff.]

**Inputs:**

| Input | Source | Format | Access | Sensitivity | Used for |
|---|---|---|---|---|---|
| [commercial invoice] | [D11] | [PDF/scan] | [restricted] | [financial, PII] | [value, parties, tariff code] |
| [packing list] | [D12] | [PDF/scan] | [restricted] | [Confidential] | [quantity, weight] |
| [bill of lading] | [D13] | [PDF/EDI] | [restricted] | [Confidential] | [carrier, weight, reference] |

**Knowledge and tools:**

| Need | Type (knowledge / tool) | Source | Read or write | Human check |
|---|---|---|---|---|
| [prior classifications] | [knowledge] | [D15] | [read] | [specialist approves any code] |
| [broker portal] | [tool] | [D16] | [manual re-key] | [specialist enters and verifies] |
| [document comparison] | [model step] | [D11–D14] | [read] | [specialist reviews discrepancies] |

**Human check:** [Priya's rule: every extracted value cites the page; a human approves any tariff code; a second specialist reviews high-value or restricted shipments]

**Three failure modes:**

| Failure | How it happens | Who is harmed | Detection | Response |
|---|---|---|---|---|
| [invented tariff code] | [model guesses instead of extracting] | [company, importer] | [no source citation; code not in history] | [block; human classifies] |
| [missed discrepancy] | [two documents disagree; model averages] | [compliance, customer] | [cross-document check; sample audit] | [flag packet; human review] |
| [re-keying adds a step] | [broker portal has no API] | [specialist, throughput] | [time study; user feedback] | [design handoff or stop] |

**Simpler alternative:** [RPA on fixed forms / checklist / human-only]

**What the simpler alternative handles:** [standard formats, known carriers, stable fields]

**Why it is not sufficient:** [scans vary, documents disagree, 18% exception rate, page-level citations required]

**Demo checklist:**

- [ ] Shows a rotated or poor-quality scan and the extraction confidence.
- [ ] Shows a cross-document disagreement and a page citation for each value.
- [ ] Shows a missing certificate of origin and the completeness flag.
- [ ] Shows the human tariff-code approval step.
- [ ] Shows the broker-portal handoff and whether it adds re-keying.
- [ ] Shows a deliberately ambiguous case: [describe it].

**Foundry capabilities to discuss:** [capability — why the pattern needs it — question for engineering]

**Open question for engineering:** [the one answer that would change the pattern or the demo plan]

---

## 5. Opportunity 3 — [O3: driver policy assistant with citations]

**Decision supported:** [what the policy says, whether the answer applies to this driver's situation, and when to escalate]

**Pattern:** [retrieve / answer (RAG) with citations]

**Why this pattern:** [three sentences. Note the stale knowledge base and the trust deficit.]

**Inputs:**

| Input | Source | Format | Access | Sensitivity | Used for |
|---|---|---|---|---|---|
| [driver question] | [D19] | [call/email] | [restricted] | [PII] | [intent, context] |
| [policy knowledge base] | [D17] | [SharePoint, 120 articles] | [internal] | [Internal] | [answer, citation] |
| [pay rules] | [D18] | [HR system] | [restricted] | [Restricted] | [escalation only] |

**Knowledge and tools:**

| Need | Type (knowledge / tool) | Source | Read or write | Human check |
|---|---|---|---|---|
| [current policy] | [knowledge] | [D17, after cleanup] | [read] | [policy owner approves content] |
| [driver record] | [tool] | [D18] | [read] | [agent verifies identity] |
| [ticket creation] | [tool] | [ticketing] | [write — human] | [agent confirms] |

**Human check:** [agent reviews the cited answer; pay disputes go to payroll; unclear or conflicting policy escalates to a supervisor]

**Three failure modes:**

| Failure | How it happens | Who is harmed | Detection | Response |
|---|---|---|---|---|
| [stale answer] | [policy base not updated] | [driver] | [citation date; sample audit] | [block; update content] |
| [confident wrong answer] | [retrieval misses; model fills gap] | [driver, payroll] | [no citation; low similarity] | [refuse and escalate] |
| [trust collapse] | [one wrong per-diem repeats 2025] | [driver, support team] | [complaints; repeat contacts] | [pause; publish correction] |

**Simpler alternative:** [content cleanup + search / human-only / rules for pay]

**What the simpler alternative handles:** [policy lookup, known articles, pay rules]

**Why it is not sufficient:** [120 articles, stale since 2024, contradictory; 31% repeat contacts; drivers do not trust the app]

**Demo checklist:**

- [ ] Shows the exact article and date behind each answer.
- [ ] Shows a question the knowledge base cannot answer, and the refusal/escalation.
- [ ] Shows a contradictory policy pair and which one wins.
- [ ] Shows a pay question routed to a human, not answered.
- [ ] Shows what happens when the driver challenges the answer.
- [ ] Shows a deliberately ambiguous case: [describe it].

**Foundry capabilities to discuss:** [capability — why the pattern needs it — question for engineering]

**Open question for engineering:** [the one answer that would change the pattern or the demo plan]

---

## 6. Pattern-fit table

Score 1–5, where 5 means the pattern fits best. Show evidence, not just the score.

| Criterion | O1 score | Evidence | O2 score | Evidence | O3 score | Evidence |
|---|---:|---|---:|---|---:|---|
| Variation across cases | [ ] | [source] | [ ] | [source] | [ ] | [source] |
| Unstructured input | [ ] | [source] | [ ] | [source] | [ ] | [source] |
| Tolerance for error | [ ] | [source] | [ ] | [source] | [ ] | [source] |
| Data readiness | [ ] | [source] | [ ] | [source] | [ ] | [source] |
| Volume | [ ] | [source] | [ ] | [source] | [ ] | [source] |
| Cost of error | [ ] | [source] | [ ] | [source] | [ ] | [source] |
| **Total** | **[ ]** | | **[ ]** | | **[ ]** | |

**Sensitivity check:** Which single score, changed by two points, would change the chosen opportunity? [answer]

**What evidence would justify that change?** [source, query, interview, or test]

---

## 7. Human role

| Opportunity | Human role | What they see | Authority | Time per case | Failure if the role is under-designed |
|---|---|---|---|---|---|
| [O1] | [dispatcher review and send] | [source evidence, draft, confidence] | [edit, reject, escalate] | [estimate] | [automation bias, wrong send] |
| [O2] | [specialist classification approval] | [extracted fields, page citations] | [approve, correct, block] | [estimate] | [invented tariff code] |
| [O3] | [agent review and escalation] | [cited article, date, confidence] | [answer, escalate, refuse] | [estimate] | [stale answer, trust loss] |

**Automation-bias control:** [what makes the human actually read the evidence — sampling, edit tracking, challenge prompts, approval gate]

---

## 8. Failure modes

Rank the top three across the portfolio here; keep the full nine in the three opportunity sections above.

| Rank | Failure | Opportunity | Cause | Consequence | Detection | Response | Owner |
|---:|---|---|---|---|---|---|---|
| 1 | [failure] | [O1] | [cause] | [consequence] | [signal] | [action] | [role] |
| 2 | [failure] | [O2] | [cause] | [consequence] | [signal] | [action] | [role] |
| 3 | [failure] | [O3] | [cause] | [consequence] | [signal] | [action] | [role] |

**The failure we are least prepared for:** [one paragraph]

---

## 9. Simpler alternative

| Opportunity | Simpler option | What it handles | What it cannot handle | Evidence | Verdict |
|---|---|---|---|---|---|
| [O1] | [rules / RPA / process / human-only] | [cases] | [cases] | [source] | [reject / test in parallel / use first] |
| [O2] | [RPA / checklist / human-only] | [cases] | [cases] | [source] | [verdict] |
| [O3] | [search / content cleanup / human-only] | [cases] | [cases] | [source] | [verdict] |

**What we would test first if the model were unavailable:** [one paragraph]

---

## 10. Demo checklist

| # | What to look for | Why it matters | Pass | Fail |
|---:|---|---|---|---|
| 1 | [source evidence shown] | [trust] | [criteria] | [criteria] |
| 2 | [conflict between sources surfaced] | [honesty] | [criteria] | [criteria] |
| 3 | [refusal or escalation on low confidence] | [containment] | [criteria] | [criteria] |
| 4 | [human edit and send] | [control] | [criteria] | [criteria] |
| 5 | [failure case: describe] | [robustness] | [criteria] | [criteria] |
| 6 | [log and trace visible] | [audit] | [criteria] | [criteria] |

**The failure case I will ask for:** [specific ambiguous or adversarial case grounded in the case pack]

**What a demo cannot prove:** [one paragraph. A demo is not a pilot; it cannot prove adoption, cost, or reliability at volume.]

---

## 11. Foundry composition

Name capabilities, not products. Ask an engineer; do not assume limits.

| Pattern need | Foundry capability to discuss | Why it may be needed | Question for engineering | Status |
|---|---|---|---|---|
| [classify / draft] | [Foundry Models with structured output] | [bounded labels] | [what labels, what happens on low confidence?] | [open] |
| [knowledge] | [Foundry IQ] | [citations, freshness] | [is the index current and permission-aware?] | [open] |
| [tools] | [Agent Service / Toolbox / MCP] | [read-only lookups] | [what can it access, and can it write?] | [open] |
| [evaluation] | [Foundry Evaluations] | [test set, groundedness] | [what test set and threshold?] | [open] |
| [observability] | [Foundry Observability] | [traces, audit] | [what is logged, for how long?] | [open] |

**What we do not need yet:** [capabilities that the simplest pattern does not require]

---

## 12. Chosen opportunity

**Chosen opportunity:** [O1 / O2 / O3; default O1]

**Pattern:** [pattern]

**Why it wins:** [three bullet reasons, each tied to a criterion and evidence]

**Why the others lose:** [two bullets per opportunity, not a dismissal]

**Conditions before blueprint:** [data access, frontline time, sponsor, legal review]

**Open questions for engineering:** [five questions, each with why it matters and who can answer]

**What would change my mind:** [the evidence, event, or constraint that would move the choice]

---

## 13. Open questions

| # | Question | Why it matters | Who can answer | Cheapest way to learn | Deadline |
|---:|---|---|---|---|---|
| 1 | [question] | [decision] | [role] | [interview / query / sample] | [date] |
| 2 | [question] | [decision] | [role] | [method] | [date] |
| 3 | [question] | [decision] | [role] | [method] | [date] |
| 4 | [question] | [decision] | [role] | [method] | [date] |
| 5 | [question] | [decision] | [role] | [method] | [date] |

---

## Source log

| Claim | Source file | Section / quote | Type (fact / estimate / opinion) | Accessed |
|---|---|---|---|---|
| [claim] | [file] | [section] | [type] | [date] |
| [claim] | [file] | [section] | [type] | [date] |
| [claim] | [file] | [section] | [type] | [date] |

## Assumption log

| Assumption | Why we need it | Confidence | Validation method | Owner |
|---|---|---|---|---|
| [assumption] | [decision it supports] | High / medium / low | [method] | [role] |
| [assumption] | [decision it supports] | High / medium / low | [method] | [role] |

## What would change my mind

- **Evidence that would change the pattern:** [specific test or finding]
- **Constraint that would change the chosen opportunity:** [access, cost, sponsor, regulation]
- **Failure that would stop the opportunity:** [specific, observable condition]

## Review record

| Reviewer | Role | Hardest question | Response | Date |
|---|---|---|---|---|
| [name] | [solutions architect / COO / CIO] | [question] | [answer] | [date] |

## Version history

| Version | Date | Change | Author |
|---|---|---|---|
| 0.1 | [date] | First draft | [name] |
