# Example evidence — weak vs. strong

> Synthetic case. These examples show the difference between an artifact that sounds plausible and one that can survive a stakeholder review. Do not copy the strong versions; use them as a standard.

## 1. Problem statement

**Weak:** "Harborline's exception process is inefficient and could benefit from AI to improve customer satisfaction."

Why it fails: no decision, no user, no baseline, no evidence, technology first.

**Strong:** "Cascade Peak Grocers (Tier 1) requires a proactive update within 30 minutes of a known exception. Today only about 40% of exception shipments get one before the customer calls, and median time to first update is 47 minutes. The dispatcher reconciles the TMS, carrier email, and customer portal by hand, then writes the same update in three places. The decision is whether a dispatcher-assist pilot can raise the proactive-update rate above 80% without increasing rework or handle time."

Why it works: names the customer, the commitment, the baseline, the current work, the decision, and the outcome.

## 2. Metric

**Weak:** "Improve dispatcher productivity by 30%."

Why it fails: no denominator, no definition, no baseline, no link to a business outcome.

**Strong:** "Reduce median time from exception detection to first customer update from 47 minutes to under 30 minutes for Tier 1 shipments in the Pacific Northwest, with no increase in rework (baseline 22%) and no decrease in CSAT (baseline 4.1). Measured from TMS exception timestamp to outbound message timestamp over 12 weeks."

Why it works: defined start/end, population, threshold, guardrails, and measurement window.

## 3. Cost model

**Weak:** "The vendor quote is $8,000 per month, so the pilot costs $96,000 per year and pays back in six months."

Why it fails: omits integration, human review, change management, model usage, support, and exit. It also treats the license as the whole cost.

**Strong:**

| Cost line | Pilot (12 weeks) | Annual at scale | Assumption |
|---|---:|---:|---|
| Platform / model usage | $18,000 | $72,000 | 1,200 exceptions/day × 3 model calls × $0.002 avg |
| Integration | $35,000 | $10,000 | Read-only TMS + mailbox + CRM; one-time build, annual maintenance |
| Human review | $12,000 | $48,000 | 15% of drafts need >2 minutes of correction |
| Change / training | $10,000 | $5,000 | 12 dispatchers, 4 hours each, plus coaching |
| Support / run | $8,000 | $32,000 | 0.2 FTE at $160K fully loaded |
| Evaluation | $7,000 | $7,000 | 20-case pilot test set, quarterly refresh |
| Exit / data deletion | $3,000 | — | Vendor export and deletion |
| **Total** | **$93,000** | **$174,000** | |

Then show cost per exception at volume, benefit, payback, and sensitivity. The number is less important than the completeness and the assumptions.

## 4. Risk register

**Weak:** "Risk: model accuracy. Mitigation: use a good model."

Why it fails: no cause, no consequence, no owner, no control, no residual risk.

**Strong:**

| Risk | Cause | Consequence | Likelihood | Impact | Control | Residual | Owner |
|---|---|---|---|---|---|---|---|
| Wrong ETA sent to Tier 1 customer | Carrier email and TMS disagree; model picks one | Service credit, trust loss | Medium | High | Draft only; require source citation; human approval for Tier 1 | Medium | Marcus Chen |
| PII in prompt logs | Dispatcher pastes customer email | Privacy incident | Medium | High | Redaction, vendor no-training clause, log retention 30 days | Low | Sam Patel |
| Automation bias | Dispatcher accepts draft without reading | Wrong update, no correction | High | Medium | Show evidence and confidence; sample audit; override tracking | Medium | Tasha Brooks |
| Adoption below 40% | Tool adds clicks; night shift unsupported | Pilot inconclusive | Medium | High | Frontline co-design; one-screen workflow; 2 a.m. test | Medium | Elena Ruiz |
| Vendor lock-in | Proprietary prompt/eval format | Exit cost, pricing leverage | Low | Medium | Exportable prompts and eval data; model abstraction; exit plan | Low | Sam Patel |

## 5. Executive summary

**Weak:** "We propose an AI-powered exception triage solution using an LLM and RAG to transform dispatcher workflows and unlock significant efficiencies."

Why it fails: jargon, no decision, no number, no risk, no ask.

**Strong:**

> **Decision requested:** Approve a 12-week, $93K pilot in the Pacific Northwest to test whether a dispatcher-assist tool can raise Tier 1 proactive updates from 40% to 80% without increasing rework.
>
> **Why now:** Two top customers now require a 30-minute update. Peak volume starts in 10 weeks. The current process adds overtime and rework.
>
> **Evidence:** 1,200 exceptions/day; 47-minute median first update; 22% rework; $18 baseline cost per exception (finance estimate, excludes some customer-service time).
>
> **What we will test:** 12 dispatchers, one region, 12 weeks. Draft-only; dispatcher sends. Primary metric: proactive update rate. Guardrails: rework, CSAT, handle time.
>
> **Cost and return:** $93K pilot; $174K annual at scale; base-case payback 8 months; 14 months at half adoption. The case turns on adoption above 55% and a 5-minute handle-time reduction.
>
> **Risk:** Customer-facing errors are the main risk. Mitigation: source citations, Tier 1 human approval, sample audit, and a kill date.
>
> **Ask:** Approve the pilot and name a process owner by November 15.

Why it works: the decision, the number, the evidence, the test, the risk, and the ask are all visible on one page.

## 6. Pilot readout

**Weak:** "The pilot was a success. Users liked the tool and accuracy was high."

Why it fails: no definition of success, no baseline comparison, no bad news, no decision.

**Strong:**

> **Bottom line:** The pilot met the primary adoption threshold but missed the rework guardrail. Recommend a conditional extension in one region, not scale.
>
> - Proactive update rate: 41% → 68% (target 80%, missed).
> - Median first update: 47 → 33 minutes (target 30, close).
> - Rework: 22% → 26% (guardrail 24%, breached).
> - CSAT: 4.1 → 4.2 (stable).
> - Adoption: 9 of 12 dispatchers used it weekly (target 8).
>
> **Why rework rose:** Tier 2 customers received drafts that were too formal; dispatchers rewrote them. The model was trained on Tier 1 examples.
>
> **What we learned:** The workflow works, but the training data and approval rules need segmentation by customer tier.
>
> **Recommendation:** Extend 8 weeks with tier-specific prompts and a Tier 2 review step. Kill if rework is not below 24% by week 6. Do not scale nationally.

Why it works: it reports the miss, explains it, and makes a bounded decision.

## 7. What "sourced" means

A number is sourced if a reader can trace it to one of:

- A named system and query (TMS exception queue, Q3).
- A named study or sample (time study, 2026; n=40).
- A named stakeholder and date ("Karen Liu, finance review, Oct 2").
- A published external source with a link and access date.
- An explicit assumption with a validation plan ("[Assumption] 1,200 exceptions/day; validate against 12 months of TMS data before pilot").

A number is not sourced because it is in a vendor deck, a previous slide, or a model's output. If you cannot trace it, label it an assumption. If it changes the decision, say so.

## 8. The "so what" test

For every paragraph in an artifact, ask:

1. What decision does this support?
2. What would change if this were wrong?
3. Who needs to see it?
4. Is it evidence, an assumption, or an opinion?
5. Can it be cut without weakening the decision?

If a paragraph fails all five, cut it.
