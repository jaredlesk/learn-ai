# Pilot observatory — O1 exception triage shadow

**Analyst:** [your name]
**Date:** [date]
**Version:** [0.1]
**Pilot owner:** [name, role]
**Decision owner:** [name, role]
**Pilot window:** [three weeks, dates]
**Users:** [five synthetic personas]
**Decision requested at close:** [scale / extend with conditions / stop]
**Data status:** [simulated / prototype / tabletop — state it clearly]

---

## 1. Pilot charter

| Element | Detail | Source / decision |
|---|---|---|
| Opportunity | O1 exception triage and response copilot | `[source: opportunity-longlist.md]` |
| Scope | Three-week shadow of the 12-week, 12-dispatcher PNW pilot | `[source: capstone-package.md]` |
| Users | Five personas: day-shift dispatcher, night-shift dispatcher, Tier 1 account lead, compliance reviewer, customer-service agent | `[assumption: synthetic personas — replace with real roles if available]` |
| Duration | Three weeks | `[source: lesson brief]` |
| Data | Synthetic exception cases, including a reefer and a customs case | `[assumption: synthetic — no real customer data]` |
| Output scope | Draft only; human edits and sends | `[source: interview-transcripts.md]` |
| Primary metric | Proactive update rate, about 40% to 80% | `[source: interview-transcripts.md]` |
| Guardrails | Rework 22%, CSAT 4.1, handle time 12 minutes | `[source: process-notes.md]` |
| Scale rule | [pre-agreed condition] | `[decision: ...]` |
| Extend rule | [pre-agreed condition and new date] | `[decision: ...]` |
| Stop rule | [pre-agreed measurable condition] | `[decision: ...]` |

### Learning questions

1. Does the draft raise the proactive update rate for Tier 1 shipments? → [metric]
2. Does it reduce the median time to first update without increasing rework? → [metrics]
3. Do dispatchers trust it enough to use it on the night shift? → [metrics]
4. Does the customer experience improve, or do repeat calls move? → [metrics]
5. Can the workflow produce an audit trail that compliance accepts? → [evidence]

**What this pilot cannot answer:** [scale economics, national rollout, other regions, other exception types]

---

## 2. Instrumentation plan

| Metric | Definition | Population | Source | Cadence | Owner | Threshold | If breached |
|---|---|---|---|---|---|---|---|
| Proactive update rate | [exception detected in TMS → outbound customer message before the customer calls] | Tier 1 PNW shipments | [TMS and sent-mail timestamps] | Weekly | [name] | 80% target | [review / change / stop] |
| Median first update | [TMS exception timestamp → first outbound message] | All pilot shipments | [TMS and sent-mail timestamps] | Weekly | [name] | under 30 minutes | [review] |
| Rework | [customer asks again or dispatcher reopens] | All pilot shipments | [Ticketing sample] | Weekly | [name] | 22% guardrail | [pause and review] |
| CSAT | [customer survey score] | Pilot customers | [Survey] | Weekly | [name] | 4.1 guardrail | [review] |
| Adoption | [active users who used the tool as designed] | 5 personas | [Event log] | Weekly | [name] | [adoption threshold] | [change support] |
| Override rate | [drafts edited or rejected / drafts shown] | All draft events | [Event log] | Weekly | [name] | [threshold] | [review prompts] |

**What is observed:** [timestamps, draft events, overrides, corrections, send events]
**What is self-reported:** [trust, workload, clarity — survey]
**What is not collected:** [keystrokes, screen recordings, personal productivity rankings]
**Privacy and retention:** [what is stored, who can see it, how long, deletion date]
**Known measurement risk:** [timestamp ambiguity, missing channel, small sample]

---

## 3. Weekly readouts

### Week 1

**Bottom line:** [the miss first, then the headline]

| Metric | Baseline | Week 1 | Threshold | Status |
|---|---:|---:|---|---|
| Proactive update rate | about 40% | [value] | 80% target | [on track / behind] |
| Median first update | 47 minutes | [value] | under 30 | [on track / behind] |
| Rework | 22% | [value] | 22% guardrail | [ok / breach] |
| CSAT | 4.1 | [value] | 4.1 guardrail | [ok / breach] |
| Adoption | — | [value] | [threshold] | [ok / behind] |

**Guardrails:** [what held, what breached, what it means]
**Issues:** [issue IDs opened or updated]
**User feedback:** [one or two verbatim quotes]
**Decisions:** [decision IDs]
**Next week's question:** [one question]

### Week 2

**Bottom line:** [the miss first, then the headline]

| Metric | Baseline | Week 2 | Threshold | Status |
|---|---:|---:|---|---|
| Proactive update rate | about 40% | [value] | 80% target | [on track / behind] |
| Median first update | 47 minutes | [value] | under 30 | [on track / behind] |
| Rework | 22% | [value] | 22% guardrail | [ok / breach] |
| CSAT | 4.1 | [value] | 4.1 guardrail | [ok / breach] |
| Adoption | — | [value] | [threshold] | [ok / behind] |

**Guardrails:** [what held, what breached, what it means]
**Issues:** [issue IDs opened or updated]
**User feedback:** [one or two verbatim quotes]
**Decisions:** [decision IDs]
**Next week's question:** [one question]

### Week 3

**Bottom line:** [the miss first, then the headline]

| Metric | Baseline | Week 3 | Threshold | Status |
|---|---:|---:|---|---|
| Proactive update rate | about 40% | [value] | 80% target | [on track / behind] |
| Median first update | 47 minutes | [value] | under 30 | [on track / behind] |
| Rework | 22% | [value] | 22% guardrail | [ok / breach] |
| CSAT | 4.1 | [value] | 4.1 guardrail | [ok / breach] |
| Adoption | — | [value] | [threshold] | [ok / behind] |

**Guardrails:** [what held, what breached, what it means]
**Issues:** [issue IDs opened or updated]
**User feedback:** [one or two verbatim quotes]
**Decisions:** [decision IDs]
**Next week's question:** [what the final analysis must resolve]

---

## 4. Issue log

| ID | Issue | Severity | User / process affected | Owner | Opened | Status | Decision it forced |
|---|---|---|---|---|---|---|---|
| I-01 | Data access arrived late | High | All | [name] | [date] | [open / closed] | [decision] |
| I-02 | Night-shift coverage gap | High | Night dispatch | [name] | [date] | [open / closed] | [decision] |
| I-03 | Dispatcher built a workaround | Medium | Day shift | [name] | [date] | [open / closed] | [decision] |
| I-04 | Model error on a reefer case | High | Tier 1 customer | [name] | [date] | [open / closed] | [decision] |
| I-05 | Model error on a customs case | High | Compliance | [name] | [date] | [open / closed] | [decision] |
| I-06 | Tier 2 drafts too formal | Medium | Customer service | [name] | [date] | [open / closed] | [decision] |
| I-07 | Mailbox noise and duplicate threads | Medium | Dispatch | [name] | [date] | [open / closed] | [decision] |
| I-08 | Vendor latency at peak | Medium | All | [name] | [date] | [open / closed] | [decision] |
| I-09 | Adoption below threshold | High | All | [name] | [date] | [open / closed] | [decision] |

**Unresolved high-severity issues:** [list. If any, the final recommendation must account for it.]

---

## 5. Feedback synthesis

| Theme | What users said (verbatim) | Who | What users did | What we changed | Evidence |
|---|---|---|---|---|---|
| [theme] | “[quote]” | [persona] | [behavior] | [change] | `[source: session note]` |
| [theme] | “[quote]” | [persona] | [behavior] | [change] | `[source: session note]` |
| [theme] | “[quote]” | [persona] | [behavior] | [change] | `[source: session note]` |
| [theme] | “[quote]” | [persona] | [behavior] | [change] | `[source: session note]` |
| [theme] | “[quote]” | [persona] | [behavior] | [change] | `[source: session note]` |
| [theme] | “[quote]” | [persona] | [behavior] | [change] | `[source: session note]` |

**Where words and behavior disagree:** [the most important discrepancy]
**The user voice missing from this synthesis:** [who, and how to get it]

---

## 6. Metric tracker

| Metric | Baseline | W1 | W2 | W3 | Threshold | Trend | Alternative explanation | Check performed | Verdict |
|---|---:|---:|---:|---:|---|---|---|---|---|
| Proactive update rate | about 40% | [v] | [v] | [v] | 80% | [up/down/flat] | [timestamp, population] | [check] | Signal / noise / inconclusive |
| Median first update | 47 min | [v] | [v] | [v] | under 30 | [up/down/flat] | [skipped steps, channel] | [check] | Signal / noise / inconclusive |
| Rework | 22% | [v] | [v] | [v] | 22% guardrail | [up/down/flat] | [Tier 2 tone, night shift] | [check] | Signal / noise / inconclusive |
| CSAT | 4.1 | [v] | [v] | [v] | 4.1 guardrail | [up/down/flat] | [response rate, mix] | [check] | Signal / noise / inconclusive |
| Adoption | — | [v] | [v] | [v] | [threshold] | [up/down/flat] | [mandatory training, shift] | [check] | Signal / noise / inconclusive |
| Override rate | — | [v] | [v] | [v] | [threshold] | [up/down/flat] | [automation bias, trust] | [check] | Signal / noise / inconclusive |

**The metric I trust least:** [name and why]
**The metric that moved for the wrong reason:** [name and the evidence]

---

## 7. Decision log

| ID | Date | Decision | Rationale | Evidence | Owner | Effect on pilot |
|---|---|---|---|---|---|---|
| D-01 | [date] | [decision] | [why] | [readout / issue] | [name] | [change] |
| D-02 | [date] | [decision] | [why] | [readout / issue] | [name] | [change] |
| D-03 | [date] | [decision] | [why] | [readout / issue] | [name] | [change] |
| D-04 | [date] | [decision] | [why] | [readout / issue] | [name] | [change] |
| D-05 | [date] | [decision] | [why] | [readout / issue] | [name] | [change] |

**Change-control entries:** [what changed in the model, prompt, workflow, data, or metric definition, when, and why]

---

## 8. Go/no-go recommendation

**Recommendation:** [scale / extend with conditions / stop]

**Why:** [three sentences. The primary metric, the guardrail, and the adoption evidence.]

**What the pilot proved:** [the claims the evidence supports]

**What the pilot did not prove:** [the claims it cannot support]

**If scale:** [scope, owners, training, support, data, next decision date]

**If extend:** [conditions, new evidence date, new kill criteria, owner]

**If stop:** [data deletion, communication, team release, lessons]

### What would change my mind

 [the evidence that would flip the recommendation]

---

## 9. Lessons learned

| Lesson | Evidence | What we would do differently | Who owns it |
|---|---|---|---|
| [lesson] | [readout / issue / quote] | [change] | [name] |
| [lesson] | [readout / issue / quote] | [change] | [name] |
| [lesson] | [readout / issue / quote] | [change] | [name] |

**What was opinion, not evidence:** [name it. This is the honesty test.]

---

## 10. 90-day scale or stop plan

| Week | Action | Owner | Evidence / gate | Decision |
|---|---|---|---|---|
| 1-2 | [action] | [name] | [metric] | [continue / stop] |
| 3-6 | [action] | [name] | [metric] | [continue / stop] |
| 7-12 | [action] | [name] | [metric] | [scale / extend / stop] |

**Data handling at close:** [retention, deletion, export]
**Communication:** [who is told what, when, by whom]
**Next decision date:** [date]
**Open risks carried forward:** [risk, owner, control]

---

## 11. Source log

| Claim | Source file | Section / quote | Type | Accessed |
|---|---|---|---|---|
| [claim] | [file] | [section] | Fact / estimate / opinion / simulated | [date] |
| [claim] | [file] | [section] | Fact / estimate / opinion / simulated | [date] |
| [claim] | [file] | [section] | Fact / estimate / opinion / simulated | [date] |

## 12. Assumption log

| Assumption or simulated value | Why we need it | Confidence | Validation method | Owner |
|---|---|---|---|---|
| `[assumption: ...]` | [decision] | High / medium / low | [method] | [role] |
| `[assumption: ...]` | [decision] | High / medium / low | [method] | [role] |

## Version history

| Version | Date | Change | Author |
|---|---|---|---|
| 0.1 | [date] | First draft | [name] |
