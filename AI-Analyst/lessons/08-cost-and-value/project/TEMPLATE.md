# Cost Model + Business Case — [opportunity name]

| Field | Value |
|---|---|
| Owner | [your name] |
| Date | [YYYY-MM-DD] |
| Version | 0.1 |
| Decision requested | [decision: fund / fund with conditions / decline] |
| Decision owner | Karen Liu, CFO (funding); Elena Ruiz, COO (pilot scope and stop date) |
| Opportunity | [O1 Exception triage / other opportunity] |
| Pilot scope | Pacific Northwest, 12 dispatchers, 12 weeks [source: case-pack/stakeholder-simulations.md] |
| Artifact status | Draft for CFO review |

> Fill every table from the case pack or mark the value `[assumption: ...]` with a validation method. Do not add a vendor price you do not have. A range with a test is better than a point estimate with no source.

## 1. Decision and ask

**Decision statement.** [decision: fund a 12-week pilot / fund with conditions / decline] for [opportunity].

**The ask.**

| Item | Value | Source / note |
|---|---:|---|
| Pilot budget requested | $[assumption: ...] | [source: ...] |
| Pilot duration | 12 weeks | [source: case-pack/stakeholder-simulations.md] |
| Decision date | [date] | [source: ...] |
| Process owner | [name / role] | [source: ...] |
| Kill date | [date] | [source: ...] |

**What the pilot must prove.** [one sentence: the primary business metric and threshold from the Module 07 evaluation plan]

## 2. Volume and baseline

| Metric | Value | Source | Note |
|---|---:|---|---|
| Exceptions per day, average | 1,200 | [source: case-pack/process-notes.md, "Volumes and baseline"] | National |
| Exceptions per day, peak | 1,800 | [source: case-pack/process-notes.md] | Q4 |
| Dispatchers | 45 | [source: case-pack/process-notes.md] | Three shifts |
| Average handle time | 12 minutes | [source: case-pack/process-notes.md] | Time study, 2026 |
| Rework rate | 22% | [source: case-pack/process-notes.md] | Customer asks again or dispatcher reopens |
| Cost per exception | $18 fully loaded | [source: case-pack/process-notes.md; finance estimate] | May exclude rework and customer-service time. Validate. |
| First update | 47 minutes median | [source: case-pack/process-notes.md] | Against 30-minute Tier 1 SLA |
| Tier 1 SLA | 30 minutes | [source: case-pack/process-notes.md] | Proactive update |
| Resolution time | 4.6 hours median | [source: case-pack/process-notes.md] | 4-hour SLA for top accounts |
| CSAT | 4.1 / 5 | [source: case-pack/process-notes.md] | Customer survey |
| Cost per shipment | $142 | [source: case-pack/company-brief.md] | Context, not a pilot metric |
| Pilot volume | [assumption: ...] | [source: ...] | PNW share and 12-dispatcher sample |
| Scale volume | [assumption: ...] | [source: ...] | National, peak included |
| Operating days per year | [assumption: ...] | [source: ...] | Validate against the TMS calendar |

**Baseline range for cost per exception.** $[low] to $[high] [assumption: ...]. Included: [labor, overtime, ...]. Excluded: [rework, customer-service time, service credits, ...]. Validation: [method and owner].

## 3. Cost per case

Formula: **cost per case = fixed cost allocated per case + variable cost per case + step cost allocated per case.**

| Cost line | Fixed / variable / step | Basis | Per-case cost | Monthly at pilot | Monthly at scale | Source / assumption |
|---|---|---|---:|---:|---:|---|
| Model and token usage | Variable | [calls per case × tokens × unit price] | $[assumption: ...] | $[assumption: ...] | $[assumption: ...] | [source: ...] |
| Retrieval and knowledge | Variable + fixed refresh | [lookups per case; index refresh] | $[assumption: ...] | $[assumption: ...] | $[assumption: ...] | [assumption: ...] |
| Tools and API calls | Variable | [TMS, CRM, mailbox calls] | $[assumption: ...] | $[assumption: ...] | $[assumption: ...] | [assumption: ...] |
| Human review | Variable | [review minutes × loaded rate] | $[assumption: ...] | $[assumption: ...] | $[assumption: ...] | [assumption: ...] |
| Integration and build | Fixed | [one-time build amortized] | $[assumption: ...] | $[assumption: ...] | $[assumption: ...] | [source: ...] |
| Run and support | Fixed + step | [owner, 2 a.m. coverage] | $[assumption: ...] | $[assumption: ...] | $[assumption: ...] | [assumption: ...] |
| Rework and correction | Variable | [rework rate × minutes × rate] | $[assumption: ...] | $[assumption: ...] | $[assumption: ...] | [assumption: ...] |
| Change and prompt updates | Fixed + variable | [changes per quarter] | $[assumption: ...] | $[assumption: ...] | $[assumption: ...] | [assumption: ...] |
| Exit | One-time, amortized | [export, deletion, unwind] | $[assumption: ...] | — | — | [assumption: ...] |
| **Total** | | | **$[assumption: ...]** | **$[assumption: ...]** | **$[assumption: ...]** | |

**Check.** Does the per-case total reconcile to the monthly total divided by monthly volume? [yes / no; explain]

## 4. Monthly and annual cost at volume

| Scenario | Cases per month | Variable cost | Fixed cost | Step cost | Total monthly | Total annual | Source / assumption |
|---|---:|---:|---:|---:|---:|---:|---|
| Pilot volume | [assumption: ...] | $[assumption: ...] | $[assumption: ...] | $[assumption: ...] | $[assumption: ...] | $[assumption: ...] | [source: ...] |
| Average national month | [assumption: ...] | $[assumption: ...] | $[assumption: ...] | $[assumption: ...] | $[assumption: ...] | $[assumption: ...] | [source: ...] |
| Peak national month | [assumption: ...] | $[assumption: ...] | $[assumption: ...] | $[assumption: ...] | $[assumption: ...] | $[assumption: ...] | [source: ...] |

## 5. Three-year TCO

| Cost | Year 1 | Year 2 | Year 3 | Total | Source / assumption |
|---|---:|---:|---:|---:|---|
| Build and integration | $[assumption: ...] | $[assumption: ...] | $[assumption: ...] | $[assumption: ...] | [source: ...] |
| Model, retrieval, tools | $[assumption: ...] | $[assumption: ...] | $[assumption: ...] | $[assumption: ...] | [assumption: ...] |
| Human review | $[assumption: ...] | $[assumption: ...] | $[assumption: ...] | $[assumption: ...] | [assumption: ...] |
| Run and support | $[assumption: ...] | $[assumption: ...] | $[assumption: ...] | $[assumption: ...] | [assumption: ...] |
| Change and evaluation | $[assumption: ...] | $[assumption: ...] | $[assumption: ...] | $[assumption: ...] | [assumption: ...] |
| Vendor management | $[assumption: ...] | $[assumption: ...] | $[assumption: ...] | $[assumption: ...] | [assumption: ...] |
| Exit | — | — | $[assumption: ...] | $[assumption: ...] | [assumption: ...] |
| **Total TCO** | **$[assumption: ...]** | **$[assumption: ...]** | **$[assumption: ...]** | **$[assumption: ...]** | |

**Owner check.** Every recurring cost has a named role in Section 10. [yes / no; list gaps]

## 6. Benefits

| Benefit | Type (hard / soft / risk-avoided) | Mechanism and evidence | Annual value | Budget line or risk | Owner | Source / assumption | Double-count check |
|---|---|---|---|---:|---|---|---|
| Reduced overtime | Hard | [hours removed × loaded rate] | $[assumption: ...] | [budget line] | [role] | [assumption: ...] | Not also counted as time saved |
| Reduced rework | Hard | [22% → target × minutes × rate] | $[assumption: ...] | [budget line] | [role] | [assumption: ...] | Not also counted as CSAT |
| Avoided service credits | Risk-avoided | [credits avoided × probability] | $[assumption: ...] | [risk] | [role] | [assumption: ...] | Not also counted as retention |
| Faster updates | Soft | [47 minutes → target] | $[assumption: ...] | Not budgeted | [role] | [assumption: ...] | Excluded from payback |
| Improved CSAT / retention | Soft or risk-avoided | [mechanism] | $[assumption: ...] | [risk] | [role] | [assumption: ...] | Choose one bucket |

**Total hard benefit used in payback.** $[assumption: ...] per year. **Soft and risk-avoided benefits shown separately.** $[assumption: ...].

## 7. Payback

Formula: **payback months = one-time investment ÷ monthly net benefit.**

| Scenario | Adoption | Handle-time change | Rework | Annual net benefit | One-time investment | Payback months | Source / assumption |
|---|---:|---|---:|---:|---:|---:|---|
| Base | [assumption: ...] | [12 → 9 minutes, source: opportunity-longlist.md] | 22% → [target] | $[assumption: ...] | $[assumption: ...] | [assumption: ...] | [source: ...] |
| Downside | Half of base | No change | 22% (unchanged) | $[assumption: ...] | $[assumption: ...] | [assumption: ...] | [assumption: ...] |
| Upside | [assumption: ...] | [assumption: ...] | [assumption: ...] | $[assumption: ...] | $[assumption: ...] | [assumption: ...] | [assumption: ...] |

**CFO threshold.** Payback within 9 months for the pilot [source: case-pack/company-brief.md]. Base case meets threshold: [yes / no].

## 8. Sensitivity

| Input | Base | Low | High | Payback at low | Payback at high | Flips decision? | Threshold that matters |
|---|---:|---:|---:|---:|---:|---|---|
| Adoption | [assumption: ...] | Half of base | [assumption: ...] | [assumption: ...] | [assumption: ...] | [yes / no] | [threshold] |
| Average handle time | 12 minutes [source: process-notes.md] | No change | [assumption: ...] | [assumption: ...] | [assumption: ...] | [yes / no] | [threshold] |
| Rework | 22% [source: process-notes.md] | [assumption: ...] | [assumption: ...] | [assumption: ...] | [assumption: ...] | [yes / no] | [threshold] |
| Unit cost | $[assumption: ...] | −50% | +50% | [assumption: ...] | [assumption: ...] | [yes / no] | [threshold] |
| Volume | [assumption: ...] | −25% | +25% | [assumption: ...] | [assumption: ...] | [yes / no] | [threshold] |

**The assumption that flips the case.** [one sentence]. **What the pilot must measure first.** [metric and threshold].

## 9. Build / buy / partner

| Option | Time to value | Control | Unit cost at scale | Support burden | Exit | Recommendation |
|---|---|---|---|---|---|---|
| Build | [assessment] | High | $[assumption: ...] | High | [assessment] | [keep / reject / why] |
| Buy | [assessment] | Low–medium | $[assumption: ...] | Medium | [assessment] | [keep / reject / why] |
| Partner | [assessment] | Medium | $[assumption: ...] | Medium | [assessment] | [keep / reject / why] |

**Recommended option.** [decision: ...]. **Why the other two lose.** [two sentences].

## 10. Operating model

| Element | Owner (role) | Cadence | Annual cost | Source / assumption |
|---|---|---|---:|---|
| Business owner | [role / name] | [weekly / monthly] | $[assumption: ...] | [source: ...] |
| Technical owner | [role / name] | [weekly] | $[assumption: ...] | [source: ...] |
| Support and 2 a.m. escalation | [role / vendor] | [24/7] | $[assumption: ...] | [source: ...] |
| Prompt and threshold changes | [role] | [as needed, approved] | $[assumption: ...] | [assumption: ...] |
| Evaluation cadence | [role] | [monthly / quarterly] | $[assumption: ...] | [source: ...] |
| Vendor management | [role] | [quarterly review] | $[assumption: ...] | [assumption: ...] |
| Incident response | [role] | [on call] | $[assumption: ...] | [assumption: ...] |
| Run budget | [role] | [annual] | $[assumption: ...] | [assumption: ...] |

## 11. Recommendation and conditions

**Recommendation.** [decision: fund / fund with conditions / decline].

**Conditions.** [three measurable conditions, each with an owner and a date].

**Kill criteria.** [the pre-agreed numbers or events that stop the pilot].

**Exit cost and process.** $[assumption: ...] for export, deletion, contract unwind, and replacement. Who approves exit: [role]. Time to exit: [assumption: ...].

## 12. Source log

| Claim | Value | Source file and section | Type (fact / estimate / opinion) | Verified? |
|---|---|---|---|---|
| [claim] | [value] | [source: case-pack/...] | [type] | [yes / no] |
| [claim] | [value] | [source: ...] | [type] | [yes / no] |

## 13. Assumption log

| Assumption | Value or range | Why it is needed | Validation method | Owner | Review date |
|---|---|---|---|---|---|
| [assumption: ...] | [value] | [reason] | [test / query / interview] | [role] | [date] |
| [assumption: ...] | [value] | [reason] | [test / query / interview] | [role] | [date] |

## 14. What would change my mind

- If [assumption] falls below [threshold], I would recommend [different decision].
- If [cost line] exceeds [threshold], the payback crosses the nine-month gate and I would [stop / rescope].
- If [benefit] cannot be tied to [budget line], I would remove it from the case and re-evaluate.
- If [exit cost] exceeds [threshold], I would require [contract change] before funding.
