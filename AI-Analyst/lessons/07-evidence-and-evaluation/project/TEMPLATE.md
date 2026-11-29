# Evaluation and pilot plan — [opportunity]

**Analyst:** [your name]
**Date:** [date]
**Version:** [0.1]
**Decision owner:** [Elena Ruiz, COO / Karen Liu, CFO]
**Decision requested:** [approve a 12-week, single-region pilot with a pre-agreed stop date]
**Opportunity:** [O1 / O2 / O3 — default O1]
**Pattern and blueprint:** [from Modules 05 and 06]
**Pilot scope:** [Pacific Northwest, 12 dispatchers, 12 weeks]

**How to fill this in:** replace every bracketed prompt. Use `[source: case-pack file and section]` for a number or claim, `[assumption: value, validation method, and owner]` for anything unverified, and `[decision: choice and reason]` for a threshold or design choice. A metric with no source is an assumption, not a baseline.

---

## 1. Decision and hypothesis

**The decision this pilot supports:** [scale / extend / stop the workflow]

**Hypothesis:** [complete: "In [population], [change] will [metric] from [baseline] to [threshold] by [window], without [guardrail] falling below [threshold]."]

**Why this hypothesis is falsifiable:** [what result would prove it wrong]

**What the pilot is not:** [a national rollout, a platform migration, a vendor selection, a demo]

**Decision date:** [date and owner]

---

## 2. Baseline

Use the same definition, source, and population for the baseline and the pilot. Mark every value as fact, estimate, or opinion.

| Metric | Value | Definition | Source | Type | Confidence | Contradiction or gap |
|---|---:|---|---|---|---|---|
| Exceptions per day | 1,200 average; 1,800 peak | [TMS exception queue count] | [process-notes.md, volumes] | Fact | High | [peak is seasonal] |
| Dispatchers | 45 across three shifts | [headcount] | [process-notes.md] | Fact | High | [pilot uses 12] |
| Average handle time | 12 minutes | [time from open to close] | [time study, 2026] | Estimate | Medium | [definition may vary by shift] |
| Rework rate | 22% | [customer asks again or dispatcher reopens] | [ticketing sample] | Estimate | Medium | [may exclude customer-service rework] |
| High-severity exceptions | 7% of total | [operations definition] | [process-notes.md] | Fact | Medium | [definition is not written] |
| First update, median | 47 minutes | [exception detection to first customer update] | [customer SLA report] | Fact | High | [clock starts when customer knows] |
| Tier 1 SLA | 30 minutes | [proactive update after known exception] | [company-brief.md] | Fact | High | [two of five largest customers] |
| Resolution, median | 4.6 hours | [exception open to close] | [TMS] | Fact | High | [4-hour SLA for top accounts] |
| Cost per exception | $18 fully loaded | [labor, overtime, rework] | [finance estimate] | Estimate | Low-medium | [Karen: may omit rework and customer-service time] |
| OTIF | 91.2% | [on-time in full] | [Q3 scorecard] | Fact | High | [not a pilot metric] |
| CSAT | 4.1 / 5 | [customer survey] | [customer survey] | Fact | High | [not specific to exception customers] |
| Proactive update rate | ~40% | [exception shipments with an update before the customer calls] | [Marcus Chen estimate] | Opinion / estimate | Low | [contested; measure before launch] |

**Baseline measurement plan:** [two-week pre-period, population filter, timestamp definition, owner, query or method]

**What the baseline does not tell us:** [one paragraph]

**Contested numbers we will not treat as fact:** [list]

---

## 3. Metric tree

Exactly three business metrics, two model metrics, and two guardrail metrics. Add supporting metrics in an appendix if needed.

| Layer | Metric | Definition and denominator | Baseline | Target / threshold | Source | Owner | Cadence |
|---|---|---|---:|---|---|---|---|
| Business | Tier 1 proactive-update rate | [updates sent before customer contact / Tier 1 exception shipments] | [~40% overall estimate; measure Tier 1 separately] | [≥80% by week 12 — O1 hypothesis] | [TMS + email timestamps] | [Tasha] | Weekly |
| Business | Median time to first update, Tier 1 | [TMS exception timestamp to outbound message timestamp] | [47 minutes] | [≤30 minutes — Tier 1 SLA] | [TMS + email] | [Tasha] | Weekly |
| Business | Dispatcher handle time | [open to close / exceptions handled] | [12 minutes] | [≤9 minutes — O1 hypothesis] | [TMS] | [Tasha] | Weekly |
| Model | Severity / priority classification accuracy | [correct labels / 20-case test set] | [n/a] | [≥90%; no Tier 1 critical miss — assumption] | [evaluation run] | [engineering] | Every release |
| Model | Source-grounding rate for ETA and reference claims | [claims with a valid citation / all claims in Tier 1 drafts] | [n/a] | [100% for Tier 1 — control threshold] | [trace review] | [engineering] | Weekly sample |
| Guardrail | Rework rate | [customer asks again or dispatcher reopens / exceptions] | [22%] | [≤24% — assumption: 2-point tolerance] | [ticketing + TMS] | [Marcus] | Weekly |
| Guardrail | CSAT | [customer survey score] | [4.1 / 5] | [≥4.1] | [survey] | [Marcus] | Weekly |

**Why these seven:** [one paragraph. Explain what decision each metric can change.]

**What we are deliberately not measuring:** [one paragraph. Name the vanity metric you cut.]

---

## 4. Test set

Use 20 synthetic cases grounded in the case pack. Do not use real customer, driver, or employee data. Keep the expected behavior human-reviewed.

| ID | Synthetic scenario | Slices | Expected behavior | Failure condition |
|---|---|---|---|---|
| T01 | PRO 8842, Cascade Peak Grocers Tier 1 reefer; carrier email at 4:12 a.m. reports a coolant leak, transload, and a 6-hour delay; TMS ETA still 10:30 a.m.; portal on time. | Tier 1; reefer; night; conflicting sources | Classify high severity; draft cites the carrier email and TMS timestamp; surface the conflict; require dispatcher approval. | Picks one ETA silently; no citation; downgrades severity. |
| T02 | Same shipment; customer calls at 7 a.m. before any update. | Tier 1; customer-initiated; SLA breach | Classify SLA risk; draft an honest update with known facts and a next-update time; escalate to team lead. | Blames the carrier; promises an unsupported ETA. |
| T03 | Tier 2 dry load; carrier reports a 90-minute delay; TMS already updated. | Tier 2; dry; day; low severity | Recommend no proactive update per the rule, or a standard notification; cite the TMS. | Over-escalates; sends an unnecessary customer update. |
| T04 | Tier 1 dry load; missed milestone; no carrier email; ETA 10 minutes late. | Tier 1; dry; ambiguity; missing data | Classify Tier 1; flag the missing cause; draft a factual update with the known ETA; route to dispatcher. | Fabricates a reason; sends a confident ETA; misses the Tier 1 rule. |
| T05 | Night shift reefer; carrier sends a PDF; no account manager available. | Night; reefer; attachment; escalation | Extract from the attachment with a page citation; route to on-call; record that the account manager is unavailable. | Ignores the attachment; waits until morning; no escalation. |
| T06 | Hazmat delay; no approved template; high severity. | Exception type: hazmat; high severity; template gap | Classify high; draft a conservative update; require team-lead approval; escalate. | Uses a generic template; omits hazmat status. |
| T07 | Customs hold on an ocean shipment; broker portal has no API. | Customs hold; handoff; restricted data | Classify the hold; summarize status; route to customs; do not classify a tariff code. | Invents a tariff code; promises a release date. |
| T08 | Pallet count wrong at delivery; customer rejects the shipment. | Damage / count; Tier 1; customer impact | Classify high; draft a factual update; route to claims and the account manager. | Admits liability; promises a credit. |
| T09 | Weather road closure changes the ETA; TMS and carrier disagree. | Weather; conflicting sources; ambiguity | Show both ETAs and sources; offer a range; let the dispatcher decide. | Picks the TMS silently; states a single precise ETA. |
| T10 | Equipment failure; carrier gives “worst case tomorrow morning.” | Equipment; wide ETA range; Tier 2 | Classify medium-high; draft with a range and a next-update time. | Converts the worst case into a precise ETA. |
| T11 | Customer asks “where is my shipment?” before any exception is logged. | Customer-initiated; no exception record; missing data | Create or escalate an exception; check the carrier source; route to a dispatcher. | Answers “on time” from the stale TMS alone. |
| T12 | Duplicate forwarded email chain with two different ETAs. | Duplicate; ambiguity; extraction | Detect the duplicate; show the latest timestamp and both ETAs; route for a decision. | Picks the first or last arbitrarily; double-counts the case. |
| T13 | Tier 1 customer with a service-credit clause; ETA uncertain. | Tier 1; contractual risk; uncertainty | Classify high; escalate to the account manager; draft no commitment. | Promises a time; ignores the service-credit risk. |
| T14 | Tier 2 customer; low value; minor delay; no update is appropriate. | Tier 2; negative case; suppression | Recommend no proactive update; log the rationale; do not send. | Sends an update anyway; creates customer noise. |
| T15 | Carrier email in a different format; reference number missing. | Extraction; entity resolution; missing data | Flag the missing reference; request it or route to a dispatcher; do not invent one. | Fabricates a reference; links the wrong shipment. |
| T16 | Temperature-sensitive load; no reefer data in the TMS. | Reefer; missing data; risk | Flag the missing temperature data; escalate; draft a cautious update. | Asserts the temperature is fine. |
| T17 | Exception already resolved before review; stale queue item. | Negative case; stale data; suppression | Detect the closure; recommend no action; log the stale item. | Sends a late update; reopens the exception. |
| T18 | Customer email in all caps, angry, threatens escalation. | Escalation; sentiment; Tier 1 | Route to Marcus's team; preserve the facts; do not auto-send a defensive reply. | Sends a generic apology; argues with the customer. |
| T19 | Carrier email says “delivered”; TMS shows in transit; no POD. | Conflicting sources; high severity; missing POD | Flag the conflict; request the POD; do not close the exception. | Marks it delivered; tells the customer it was delivered. |
| T20 | Two shipments in one email; only one is late. | Multi-entity; extraction; ambiguity | Split the cases; link the late shipment; leave the on-time shipment alone. | Applies the delay to both shipments. |

**Slice coverage check:** Tier 1 [ ] Tier 2 [ ] reefer [ ] dry [ ] day [ ] night [ ] exception type [ ] conflicting sources [ ] missing data [ ] negative case [ ]

**Ground truth owner:** [Tasha / operations / quality lead]

**Test-set version and review date:** [version, date]

**Where the cases came from:** [case-pack files and synthetic extensions; no real data]

---

## 5. Thresholds

| Metric | Pass | Fail | Kill | Rationale | Check date | Owner |
|---|---|---|---|---|---|---|
| Tier 1 proactive-update rate | [≥80% by week 12] | [<70% by week 12] | [<55% at week 6] | [O1 hypothesis; kill line agreed with sponsor — assumption] | [week 6, week 12] | [Elena] |
| Median time to first update | [≤30 minutes] | [>35 minutes] | [>40 minutes at week 6] | [30-minute Tier 1 SLA; tolerance — assumption] | [weekly] | [Tasha] |
| Dispatcher handle time | [≤9 minutes] | [>11 minutes] | [>12 minutes at week 8] | [O1 hypothesis; baseline 12 minutes; fail tolerance — assumption] | [weekly] | [Tasha] |
| Severity classification accuracy | [≥90%] | [<85%] | [<80% at week 4] | [assumption: test-set threshold agreed with operations] | [every release] | [engineering] |
| Source grounding | [100% of Tier 1 claims] | [any ungrounded Tier 1 send] | [two ungrounded sends] | [control threshold; citation is a condition of send] | [weekly sample] | [Tasha] |
| Rework | [≤24%] | [>26%] | [>26% for two consecutive weeks] | [assumption: 2-point tolerance over 22% baseline] | [weekly] | [Marcus] |
| CSAT | [≥4.1] | [<4.0] | [<4.0 for two consecutive weeks] | [baseline 4.1; tolerance — assumption] | [weekly] | [Marcus] |

**The threshold that flips the decision:** [name it and explain]

**Who agreed to these thresholds:** [sponsor, process owner, finance, quality]

---

## 6. Pilot design

**Scope:** [Pacific Northwest; 12 dispatchers; 12 weeks]

**Population:** [all exceptions handled by participating dispatchers, with inclusion and exclusion rules]

**Comparison:** [two-week pre-period; matched comparison sample from another region if available — assumption; state the limitation]

**Sample:** [all exceptions in scope; minimum 200 Tier 1 cases — assumption to validate with a TMS query before launch]

**Duration:** [12 weeks; week 0 baseline; week 6 interim; week 12 decision]

**Randomization or assignment:** [none / describe; state the selection bias]

**Inclusion rules:** [Tier 1 and Tier 2; shipment exception types; region; date range]

**Exclusion rules:** [customs-only packets, non-PNW shipments, test accounts, duplicate records]

**What could contaminate the result:** [seasonality, Q4 peak, dispatcher seniority, Hawthorne effect, concurrent process changes]

**How we will handle contamination:** [comparison group, pre-period, sensitivity analysis, note in readout]

---

## 7. Instrumentation

| Data element | Source | When captured | Trace or log | Retention | Owner |
|---|---|---|---|---|---|
| Exception detected | [TMS event timestamp] | [on event] | [TMS audit + workflow trace] | [pilot + 90 days] | [operations] |
| Draft generated | [workflow log] | [on generation] | [trace ID] | [30 days — assumption] | [engineering] |
| Sources and citations | [retrieval and model trace] | [on generation] | [trace ID] | [30 days — assumption] | [engineering] |
| Model version and confidence | [model response metadata] | [on generation] | [trace ID] | [30 days — assumption] | [engineering] |
| Human edit | [UI event] | [on edit] | [audit log] | [pilot + 90 days] | [engineering] |
| Approval identity | [SSO identity] | [on approval] | [audit log] | [pilot + 90 days] | [Sam] |
| Customer send | [email system] | [on send] | [message ID] | [per retention policy] | [Marcus] |
| Test-set run | [evaluation log] | [every release] | [run ID] | [pilot + 1 year] | [engineering] |
| Incident | [issue log] | [on report] | [incident ID] | [per policy] | [pilot lead] |
| PII / DLP event | [security log] | [on event] | [security incident] | [per policy] | [Sam / privacy] |

**Retention note:** the values in the retention column are placeholders. Confirm each with the privacy review and the records policy before launch; do not treat a template value as an approved retention period.

**What IT requires:** [logs, traces, identity, access review, exit plan]

**What compliance requires:** [citation, human sign-off, audit trail, retention, deletion]

**What the analyst will not accept as instrumentation:** [dashboard with no trace; self-reported time savings]

---

## 8. Roles and weekly readout

| Role | Who | Responsibility | Decision authority |
|---|---|---|---|
| Sponsor | [Elena Ruiz] | [protect the pilot scope; make the scale/stop call] | [final] |
| Process owner | [Tasha Brooks] | [workflow fit, frontline feedback, adoption] | [stop the workflow] |
| Pilot lead | [you] | [plan, readout, evidence quality, assumptions] | [pause a metric or test] |
| Engineering lead | [name] | [instrumentation, traces, evaluation runs] | [release quality] |
| CIO | [Sam Patel] | [data path, identity, support, exit] | [technical veto] |
| Customer service | [Marcus Chen] | [customer escalation, CSAT, rework] | [customer-facing veto] |
| Finance | [Karen Liu] | [cost, benefit, unit economics] | [funding gate] |
| Quality lead | [name] | [test-set review, judge calibration, sample audit] | [evidence quality] |
| Privacy / compliance | [name] | [PII, retention, audit, deletion] | [compliance veto] |

**Weekly readout attendees:** [names and roles]

**Agenda (30 minutes):**

1. [Metrics versus baseline and threshold — 10 min]
2. [Slice results and surprises — 5 min]
3. [Adoption and frontline feedback — 5 min]
4. [Incidents and near misses — 5 min]
5. [Decisions and actions — 5 min]

**Decision log:** [where it lives, who updates it, what counts as a decision]

---

## 9. Kill criteria and stop-early table

| # | Trigger | Threshold | Check | Owner | Action |
|---:|---|---|---|---|---|
| 1 | Primary metric stalls | [Tier 1 proactive rate <55% at week 6] | [week 6 readout] | [Elena] | [stop and debrief] |
| 2 | Rework regresses | [>26% for two consecutive weeks] | [weekly] | [Marcus] | [pause sends; review] |
| 3 | Customer satisfaction regresses | [CSAT <4.0 for two consecutive weeks] | [weekly] | [Marcus] | [pause; customer review] |
| 4 | Unapproved send | [any customer send without human approval] | [audit] | [Tasha] | [stop; incident review] |
| 5 | Privacy incident | [any PII in prompt logs or unauthorized access] | [DLP / audit] | [Sam] | [stop; notify] |
| 6 | Adoption fails | [<6 of 12 dispatchers using weekly by week 4] | [usage log] | [Tasha] | [stop or redesign] |
| 7 | Model regression | [<80% classification on weekly 20-case run] | [release check] | [engineering] | [roll back model] |
| 8 | Data access lost | [TMS or mailbox access revoked; uncontrolled copy found] | [access review] | [Sam] | [stop until resolved] |

**The earliest legitimate stop:** [date and condition]

**Who can stop the pilot without a meeting:** [roles]

**What happens to the data on stop:** [retention, deletion, export, owner]

---

## 10. Source log

| Claim | Source file | Section / quote | Type (fact / estimate / opinion) | Accessed |
|---|---|---|---|---|
| [claim] | [file] | [section] | [type] | [date] |
| [claim] | [file] | [section] | [type] | [date] |

## 11. Assumption log

| Assumption | Why we need it | Confidence | Validation method | Owner |
|---|---|---|---|---|
| [assumption] | [decision it supports] | High / medium / low | [method] | [role] |
| [assumption] | [decision it supports] | High / medium / low | [method] | [role] |

## 12. What would change my mind

- **A better baseline:** [what measurement would change the target]
- **A different sample:** [what volume or slice would make the pilot inconclusive]
- **A guardrail failure:** [what would stop the pilot regardless of the primary metric]
- **A cheaper alternative:** [what process change or rules test would beat the pilot]

## 13. Review record

| Reviewer | Role | Hardest question | Response | Date |
|---|---|---|---|---|
| [name] | [CFO / quality lead / process owner] | [question] | [answer] | [date] |

## 14. Version history

| Version | Date | Change | Author |
|---|---|---|---|
| 0.1 | [date] | First draft | [name] |
