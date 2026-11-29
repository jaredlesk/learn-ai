# Solution blueprint and requirements brief — [opportunity]

**Analyst:** [your name]
**Date:** [date]
**Version:** [0.1]
**Decision owner:** [name, role]
**Decision requested:** [approve the blueprint for build and a read-only pilot]
**Opportunity:** [O1 / O2 / O3 — default O1]
**Pattern:** [from Module 05]
**Pilot boundary:** [Pacific Northwest, 12 dispatchers, 12 weeks — or the agreed scope]

**How to fill this in:** replace every bracketed prompt. Use `[source: case-pack file and section]` for a claim, `[assumption: value and validation method]` for anything unverified, and `[decision: choice and reason]` for a design choice. A box with no evidence is an open question, not a requirement.

---

## 1. Decision

**The decision this blueprint supports:** [one sentence. Name the workflow and the outcome.]

**What must be true to build:** [access, sponsor, frontline time, legal review, named owner]

**What is out of scope:** [write-back, automatic send, national rollout, model selection, pricing]

**Decision statement:** [complete: "Approve a ___ pilot that ___ so that ___ can ___ within ___."]

---

## 2. Blueprint diagram

Draw the spine in one page. Use text, a table, or an ASCII flow. Add the exception branch as a separate line.

```text
TRIGGER ──▶ INPUTS ──▶ AI STEP(S) ──▶ HUMAN CHECK ──▶ SYSTEM OF RECORD ──▶ OUTCOME
   │                       │                              │
   │                       └── low confidence ────────────┤
   │                                                       │
   └── missing data / outage ──▶ EXCEPTION PATH ◀──────────┘
```

**Trigger:** [what starts the work — TMS event, carrier email, customer call]

**Inputs:** [the sources and fields the AI step reads]

**AI step(s):** [classify, extract, retrieve, draft — one line each]

**Human check:** [who sees what, and what authority they have]

**System of record:** [where the event, decision, and output land]

**Outcome:** [what the customer, dispatcher, or business sees]

**Exception branch:** [where each failure goes]

---

## 3. Components

| Component | What it does | Existing or new | Owner | Depends on | Testable? |
|---|---|---|---|---|---|
| [trigger] | [starts the workflow] | [existing / new] | [role] | [TMS / mailbox] | [yes / no] |
| [input adapter] | [reads and normalizes] | [existing / new] | [role] | [API / export] | [yes / no] |
| [AI step] | [classify / extract / draft] | [new] | [role] | [model, knowledge] | [yes / no] |
| [human check] | [review, edit, send] | [existing process] | [role] | [UI, evidence] | [yes / no] |
| [system of record] | [stores the result] | [existing] | [role] | [TMS / email] | [yes / no] |
| [monitoring] | [logs, traces, alerts] | [new] | [role] | [observability] | [yes / no] |

---

## 4. Data flow

| Step | Data element | From | To | Format | Access | Sensitivity | Control |
|---:|---|---|---|---|---|---|---|
| 1 | [shipment event] | [TMS] | [workflow] | [API] | [read-only] | [Confidential] | [RBAC] |
| 2 | [carrier email] | [mailbox] | [workflow] | [text, attachments] | [read-only] | [PII] | [redaction] |
| 3 | [customer tier] | [CRM] | [workflow] | [API] | [read-only] | [Confidential] | [field-level access] |
| 4 | [draft] | [workflow] | [dispatcher] | [UI] | [human] | [Internal] | [approval gate] |
| 5 | [sent message] | [dispatcher] | [customer] | [email] | [human] | [PII] | [human send] |
| 6 | [dispatch note] | [dispatcher] | [TMS] | [manual] | [write — human] | [Confidential] | [audit log] |

**Data copied outside Harborline:** [none / what, where, why, retention]

**PII handling:** [redaction, retention, access, training restriction]

### Trust boundaries

| Boundary | Data or authority that crosses | From → to | Control | Owner | Residual risk |
|---|---|---|---|---|---|
| Mailbox → workflow | [email content, attachments, PII] | [Harborline mailbox → service] | [read-only, redaction, no training] | [Sam] | [medium] |
| Model → dispatcher | [draft, confidence, citations] | [service → review UI] | [evidence panel, edit required] | [Tasha] | [automation bias] |
| Dispatcher → customer | [customer update] | [Harborline → customer] | [human send, Tier 1 approval] | [Marcus] | [wrong ETA] |
| Vendor → Harborline | [logs, model calls, data copies] | [vendor platform → Harborline] | [DPA, retention, exit plan] | [Sam] | [lock-in] |

**The boundary with the weakest control:** [name it and say what would strengthen it]

---

## 5. System of record

| Data element | System of record | Why it is authoritative | Who corrects it | Conflict rule |
|---|---|---|---|---|
| Shipment event and ETA | [TMS] | [official milestone record] | [dispatcher] | [TMS is authoritative for the event; carrier email is evidence of a change] |
| Customer tier and SLA | [CRM / contract] | [account master] | [Sales Operations] | [CRM wins for tier; contract wins for SLA] |
| Carrier email and reference | [shared mailbox] | [source of the carrier claim] | [dispatcher] | [email is evidence, not the shipment record] |
| Customer portal ETA | [portal] | [not authoritative] | [not corrected in pilot] | [portal is not a source of truth] |
| Draft and sent message | [email system] | [record of customer communication] | [dispatcher] | [sent message is the record] |
| Disposition and note | [TMS] | [operational history] | [dispatcher] | [note records what was done] |

**The element with no clear owner:** [name it and say who must decide before build]

---

## 6. Human roles

| Role | Who | What they see | Authority | Timing | Escalation |
|---|---|---|---|---|---|
| Reviewer | [dispatcher] | [source email, TMS timestamp, tier, draft, confidence] | [edit, reject, send] | [before send] | [Tier 1 conflicting ETA → team lead] |
| Approver | [dispatcher / team lead for Tier 1] | [same, plus approval control] | [approve or block] | [before send] | [Marcus for angry customer] |
| Override | [dispatcher] | [priority recommendation and evidence] | [change priority] | [at review] | [Tasha for rule ambiguity] |
| Escalation | [Tasha / Marcus / account manager] | [case summary and history] | [take over, call customer] | [within the SLA clock] | [Elena for service credit] |

**Automation-bias control:** [sampling, edit-rate monitoring, challenge prompt, approval gate]

**Workload check:** [how many clicks, how long, what the dispatcher stops doing]

---

## 7. Exception path

| Exception | Detection | Route | Owner | Customer impact | Recovery |
|---|---|---|---|---|---|
| Missing data | [required field absent] | [dispatcher queue] | [dispatcher] | [none if caught] | [request from carrier; manual note] |
| Low confidence | [score below threshold] | [dispatcher queue with reason] | [dispatcher] | [delay] | [manual review] |
| Conflicting sources | [TMS and email disagree] | [dispatcher decides; show both] | [dispatcher / Tasha] | [possible wrong ETA] | [call customer; correct note] |
| Model outage | [health check fails] | [manual process] | [Sam / support] | [delay] | [resume queue; incident log] |
| TMS outage | [API error] | [shared mailbox and manual note] | [operations] | [delay] | [reconcile when restored] |
| Angry or high-value customer | [tier or sentiment] | [Marcus's team] | [Marcus] | [relationship risk] | [human call; service recovery] |
| PII in prompt | [DLP or audit] | [block, log, notify] | [Sam / privacy] | [privacy incident] | [delete, notify, review] |

**The 2 a.m. path:** [who is awake, what they can do, and what waits until morning]

---

## 8. Requirements: user stories and acceptance criteria

| # | User story | Acceptance criteria (given / when / then) | Test method | Owner |
|---:|---|---|---|---|
| 1 | As a dispatcher, I need to see the source email and TMS timestamp behind the proposed ETA so that I can defend the update. | Given a draft with an ETA, when I open the evidence panel, then I see the source email, the TMS event, and the timestamp for each. | [UAT script] | [Tasha] |
| 2 | As a dispatcher, I need the draft to flag a conflict between the carrier email and the TMS so that I do not send a false ETA. | Given a conflict, when the draft is generated, then both values are shown with sources and the send is blocked until I choose. | [test case] | [Tasha] |
| 3 | As a dispatcher, I need to edit and send the draft myself so that the customer receives a message I approve. | Given a draft, when I click send, then the system records my identity, the edit, and the timestamp; no automatic send exists. | [UAT] | [Marcus] |
| 4 | As a team lead, I need Tier 1 drafts to require explicit approval so that a high-value customer is not sent an uncertain update. | Given a Tier 1 case, when the draft is ready, then send is disabled until approval by an authorized role. | [permission test] | [Tasha] |
| 5 | As a dispatcher, I need low-confidence cases routed to me with the reason so that I can decide rather than guess. | Given confidence below the threshold, when the case is processed, then it appears in my queue with the missing or conflicting field named. | [test case] | [Tasha] |
| 6 | As a compliance reviewer, I need every extracted field to cite the source page so that I can audit a classification. | Given an extracted field, when I open the citation, then the source document and page are visible. | [audit sample] | [Priya] |
| 7 | As the CIO, I need every model call and human action logged so that I can reconstruct a decision after the fact. | Given a sent update, when I search the trace, then I see the inputs, model version, draft, edit, approver, and timestamp. | [trace review] | [Sam] |
| 8 | As the COO, I need a weekly readout of adoption, response time, rework, and incidents so that I can decide to continue or stop. | Given a pilot week, when the readout is produced, then each metric shows baseline, current, threshold, and owner. | [report review] | [Elena] |

**The story with no test:** [name it and fix it before build]

---

## 9. Non-functional requirements

| NFR | Requirement | Target or constraint | Measurement | Owner | Failure response |
|---|---|---|---|---|---|
| Latency | [draft ready within the dispatcher's review window] | [target — assumption to validate] | [p50 / p95 timestamps] | [Sam] | [queue; manual process] |
| Availability | [workflow available during dispatch shifts] | [target — assumption to validate] | [uptime, error rate] | [Sam] | [fallback to manual] |
| Audit | [every recommendation and action traceable] | [100% of sends] | [trace sample] | [Sam] | [block release] |
| Privacy | [no unnecessary PII in prompts or logs] | [redaction rule] | [DLP scan, audit] | [Sam / privacy] | [incident process] |
| Support | [named support at 2 a.m.] | [runbook, on-call] | [incident log] | [operations] | [escalate] |

**What “fast” means here:** [specific target and why; label as assumption if not in case pack]

---

## 10. Failure modes

| # | Failure | Cause | Consequence | Detection | Response | Owner | Residual risk |
|---:|---|---|---|---|---|---|---|
| 1 | [wrong ETA sent] | [conflicting sources] | [service credit, trust loss] | [citation check; complaint] | [correct and call] | [Marcus] | [medium] |
| 2 | [missed Tier 1 update] | [queue overload; low confidence] | [SLA breach] | [timer; weekly audit] | [escalate; manual update] | [Tasha] | [medium] |
| 3 | [invented reference number] | [extraction gap] | [wrong shipment linked] | [schema validation] | [block; manual lookup] | [Tasha] | [low] |
| 4 | [PII in logs] | [unredacted email] | [privacy incident] | [DLP; log audit] | [delete; notify] | [Sam] | [low] |
| 5 | [automation bias] | [dispatcher trusts draft] | [wrong update] | [edit rate; sample audit] | [coaching; challenge prompt] | [Tasha] | [medium] |
| 6 | [model outage] | [service failure] | [delay] | [health check] | [manual process] | [Sam] | [low] |

**The failure we are least prepared for:** [one paragraph]

---

## 11. Open questions for engineering

| # | Question | Why it matters | Who can answer | Needed by |
|---:|---|---|---|---|
| 1 | [Can the workflow read the mailbox without exporting it?] | [data copy and privacy] | [Sam] | [date] |
| 2 | [What identity does the service use, and how is it revoked?] | [access control] | [Sam] | [date] |
| 3 | [Can every ETA claim cite the source email and TMS timestamp?] | [trust and audit] | [engineering] | [date] |
| 4 | [What happens when the TMS rate limit is hit?] | [availability] | [engineering] | [date] |
| 5 | [Can we disable the workflow without changing the manual process?] | [rollback] | [Sam / operations] | [date] |

---

## 12. Rollback and exit

**Stop the workflow:** [feature flag, queue drain, who can stop it, how fast]

**Restore the manual process:** [the current steps, the owner, the training needed]

**Revoke access:** [identity, tokens, vendor access, mailbox permissions]

**Return or delete data:** [what is deleted, what is retained, who certifies, by when]

**Exit cost and effort:** [estimate, source, owner]

**Decision date:** [the date the pilot is reviewed, and who decides]

---

## Source log

| Claim | Source file | Section / quote | Type (fact / estimate / opinion) | Accessed |
|---|---|---|---|---|
| [claim] | [file] | [section] | [type] | [date] |
| [claim] | [file] | [section] | [type] | [date] |

## Assumption log

| Assumption | Why we need it | Confidence | Validation method | Owner |
|---|---|---|---|---|
| [assumption] | [design decision it supports] | High / medium / low | [method] | [role] |
| [assumption] | [design decision it supports] | High / medium / low | [method] | [role] |

## What would change my mind

- **Evidence that would change the blueprint:** [test, interview, access finding]
- **Constraint that would change the scope:** [write-back, cost, vendor review, regulation]
- **Failure that would stop the build:** [specific, observable condition]

## Review record

| Reviewer | Role | Hardest question | Response | Date |
|---|---|---|---|---|
| [name] | [CIO / dispatch lead / compliance] | [question] | [answer] | [date] |

## Version history

| Version | Date | Change | Author |
|---|---|---|---|
| 0.1 | [date] | First draft | [name] |
