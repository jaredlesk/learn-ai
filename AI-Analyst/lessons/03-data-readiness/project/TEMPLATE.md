# Data readiness scorecard — [opportunity and pilot scope]

**Analyst:** [your name]
**Date:** [date]
**Version:** [0.1]
**Decision owner:** [name, role]
**Decision requested:** [go / conditional go / no-go]
**Opportunity ID:** [O1, O2, etc.]
**Prior artifact:** [link to your Module 02 discovery pack]

---

## 1. Decision and data question

**Pilot decision this data must support:** [one sentence]

**Pilot scope:** [process, exception population, region or shift]

**Data question:** [complete: "Can we get ___, may we use it for ___, and is it good enough to ___?"]

**Go/no-go review date:** [date]
**Data owner for the decision:** [name, role]

**What makes this a no-go:** [the conditions that stop the pilot, before you score anything]

**Decision rule:** [decision: what evidence turns this from no-go to conditional go]

---

## 2. Source inventory

| ID | Source | What it contains | Owner | Format / access | Volume | History | Sensitivity | Retention | Notes |
|---|---|---|---|---|---|---|---|---|---|
| D1 | TMS shipment events | [fields] | [owner] | [API / query / export] | [volume] | [months] | [classification] | [rule] | [note] |
| D2 | Exception mailbox | [content] | [owner] | [access] | [volume] | [months] | [classification] | [rule] | [note] |
| D5 | Customer master | [content] | [owner] | [access] | [volume] | [current] | [classification] | [rule] | [note] |
| D8 | Historical resolutions | [content] | [owner] | [access] | [volume] | [months] | [classification] | [rule] | [note] |
| D10 | Customer SLA / contracts | [content] | [owner] | [access] | [volume] | [current] | [classification] | [rule] | [note] |
| [D?] | [source] | [content] | [owner] | [access] | [volume] | [history] | [classification] | [rule] | [note] |
| [D?] | [source] | [content] | [owner] | [access] | [volume] | [history] | [classification] | [rule] | [note] |
| [D?] | [source] | [content] | [owner] | [access] | [volume] | [history] | [classification] | [rule] | [note] |

**Sources deliberately excluded from the pilot:** [source and why]

---

## 3. Readiness scoring table

**Scoring rule:** Green = ready now with evidence; Amber = usable with a named mitigation and date; Red = blocks the pilot until resolved. Score all six dimensions for every source.

| Source | Availability | Access | Quality | Sensitivity | Volume | Freshness | Worst dimension | Evidence | Confidence |
|---|---|---|---|---|---|---|---|---|---|
| D1 | Green | Amber | Green | Amber | Green | Green | [dimension] | [source: file / section] | High |
| D2 | Green | Red | Amber | Red | Green | Green | Access / sensitivity | [source: ...] | High |
| D5 | Green | Green | Green | Amber | Green | Green | [dimension] | [source: ...] | Medium |
| D8 | Green | Amber | Red | Green | Green | Amber | [dimension] | [source: ...] | Medium |
| D10 | Green | Red | Green | Red | Green | Green | [dimension] | [source: ...] | Medium |
| [D?] | [R/A/G] | [R/A/G] | [R/A/G] | [R/A/G] | [R/A/G] | [R/A/G] | [dimension] | [source: ...] | [confidence] |
| [D?] | [R/A/G] | [R/A/G] | [R/A/G] | [R/A/G] | [R/A/G] | [R/A/G] | [dimension] | [source: ...] | [confidence] |
| [D?] | [R/A/G] | [R/A/G] | [R/A/G] | [R/A/G] | [R/A/G] | [R/A/G] | [dimension] | [source: ...] | [confidence] |

**The worst dimension across the must-have set:** [dimension, source, and why it cannot be averaged away]

**What would turn the worst red green:** [specific evidence or approval]

---

## 4. Data-flow map

```text
[source systems]
   TMS ─┐
 mailbox ─┼──→ [approved access: API / query / governed export]
 CRM ─────┘             │
                        ├──→ [redaction / PII handling]
                        │
                        ├──→ [model or retrieval] ──→ [human review]
                        │                              │
                        └──→ [logs]                    └──→ [system of record: TMS note]
                                                              │
                                                              └──→ [retention / deletion]
```

**Copies:** [where data is copied, or "none"]
**Trust boundaries:** [Harborline → vendor, region, identity, network]
**Redaction point:** [where PII is removed or masked]
**Audit point:** [where access and output are logged]

---

## 5. Sensitivity and retention

| Source | Classification | Legal or contract basis | Retention | Deletion at exit | Vendor training allowed? | Residency | Access approver | Revocation method |
|---|---|---|---|---|---|---|---|---|
| [D?] | [classification] | [basis] | [period] | [method] | [yes / no / unknown] | [US / other] | [role] | [method] |
| [D?] | [classification] | [basis] | [period] | [method] | [yes / no / unknown] | [US / other] | [role] | [method] |
| [D?] | [classification] | [basis] | [period] | [method] | [yes / no / unknown] | [US / other] | [role] | [method] |

**Privacy and access note:** [Where data lives, whether it is copied, who can see it, how access is revoked, what is logged, and what the vendor may do with it.]

**Human sign-off:** [which output requires approval, by whom, and what the audit trail records]

---

## 6. Blockers and mitigations

| ID | Blocker | Source | Dimension | Severity | Evidence | Mitigation | Owner | Date | Residual risk | Fallback |
|---|---|---|---|---|---|---|---|---|---|---|
| B1 | [blocker] | [D?] | [dimension] | Killer / major / minor | [evidence] | [action] | [role] | [date] | [residual] | [fallback] |
| B2 | [blocker] | [D?] | [dimension] | Killer / major / minor | [evidence] | [action] | [role] | [date] | [residual] | [fallback] |
| B3 | [blocker] | [D?] | [dimension] | Killer / major / minor | [evidence] | [action] | [role] | [date] | [residual] | [fallback] |

**The blocker that could kill the pilot on its own:** [ID, condition, and the date by which it must be resolved]

---

## 7. Minimum viable data set

| Data element | Source | Why the decision needs it | Sufficient volume or history | Access condition | Redaction | Fallback if denied |
|---|---|---|---|---|---|---|
| TMS shipment events | D1 | [why] | [region and period] | [read-only] | [none / fields] | [fallback] |
| Exception mailbox messages | D2 | [why] | [same shipments] | [approved query] | [PII redaction] | [fallback] |
| Customer tier and SLA | D5, D10 | [why] | [accounts in scope] | [read-only] | [account fields only] | [fallback] |
| Historical resolutions | D8 | [why] | [sample with human labels] | [export or query] | [redact names] | [fallback] |
| Redaction and retention plan | — | [why] | [not applicable] | [signed] | [plan] | [no pilot] |
| Approved read-only path | — | [why] | [not applicable] | [CIO approval] | [scope] | [no pilot] |

**Explicitly not required for this pilot:** [sources and why]
**What would make the set larger:** [condition]

---

## 8. Go/no-go

**Recommendation:** [Go / Conditional go / No-go]

**Conditions:** [the specific approvals, access paths, and mitigations that must be true]

**Owner and date:** [who confirms each condition, by when]

**If the conditions are not met:** [what happens — narrower pilot, defer, or stop]

**Kill criterion:** [the data condition that ends the pilot]

**What would change this recommendation:** [new evidence that would move it up or down]

---

## 9. What would change my mind

- [evidence that would turn the killer blocker green]
- [evidence that the minimum viable set is insufficient]
- [evidence that a smaller or different source could test the decision]
- [evidence that the retention or vendor term cannot be agreed]

---

## Source log

| Claim or score | Source file | Section or row | Accessed | Type |
|---|---|---|---|---|
| [claim] | [file] | [section] | [date] | Fact / estimate / opinion |
| [claim] | [file] | [section] | [date] | Fact / estimate / opinion |
| [claim] | [file] | [section] | [date] | Fact / estimate / opinion |

## Assumption log

| Assumption | Why it is needed | Confidence | Validation method | Owner |
|---|---|---|---|---|
| [assumption: ...] | [decision it supports] | High / medium / low | [method] | [role] |
| [assumption: ...] | [decision it supports] | High / medium / low | [method] | [role] |
| [assumption: ...] | [decision it supports] | High / medium / low | [method] | [role] |

## Review record

| Reviewer | Role | Hardest question | Response | Date |
|---|---|---|---|---|
| [name] | [CIO / compliance / security / operations] | [question] | [answer] | [date] |

## Version history

| Version | Date | Change | Author |
|---|---|---|---|
| 0.1 | [date] | First draft | [name] |
