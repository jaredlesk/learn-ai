# Risk Register + Governance Checklist — [opportunity name]

| Field | Value |
|---|---|
| Owner | [your name] |
| Date | [YYYY-MM-DD] |
| Version | 0.1 |
| Decision requested | [decision: go / go with conditions / no-go] |
| Decision owner | Elena Ruiz, COO (pilot); Priya Nair (compliance veto); Sam Patel (technical veto) |
| Opportunity | [O1 Exception triage / other opportunity] |
| Pilot scope | Pacific Northwest, 12 dispatchers, 12 weeks, read-only TMS [source: case-pack/stakeholder-simulations.md] |
| Artifact status | Draft for governance review |

> Every risk row needs all eight fields. Every control needs a test. Every residual risk needs an owner who has accepted it. If a field is unknown, write `[assumption: ...]` with a basis and a validation method.

## 1. Decision and scope

**Decision statement.** [decision: go / go with conditions / no-go] for [opportunity].

**What is in scope.** [workflow, region, users, systems, data, and actions]

**What is out of scope.** [write-back, customer send, tariff classification, national rollout, other]

**Veto holders and gates.**

| Role | What they can block | Evidence they require |
|---|---|---|
| Priya Nair, Director of Customs Compliance | Customs data, human sign-off, audit, vendor training | [source: case-pack/stakeholders.md] |
| Sam Patel, CIO | Data copies, identity, logging, residency, support, exit | [source: case-pack/stakeholders.md] |
| Elena Ruiz, COO | Pilot scope, frontline workflow, national rollout | [source: case-pack/stakeholders.md] |

## 2. Risk taxonomy

| Category | What it covers | Example failure in this pilot |
|---|---|---|
| Data | Access, quality, PII, retention, provenance | [example] |
| Model | Hallucination, wrong classification, missing citation | [example] |
| Human | Automation bias, rubber-stamping, unclear override | [example] |
| Integration | TMS, mailbox, CRM, broker portal, outage | [example] |
| Vendor | Training on data, subcontractors, lock-in, support | [example] |
| Regulatory and legal | Tariff code, data residency, audit, consent | [example] |
| Customer harm | Wrong ETA, missed SLA, service credit, trust loss | [example] |

## 3. Risk register

| ID | Category | Failure mode | Cause | Consequence | Likelihood | Impact | Control | Residual | Owner |
|---|---|---|---|---|---|---|---|---|---|
| R1 | Customer harm | Wrong ETA sent to a Tier 1 customer | Carrier email and TMS disagree; model picks one | Service credit, trust loss | Medium `[assumption: ...]` | High `[assumption: ...]` | Draft only; require citation; Tier 1 human approval; sample audit | Medium | Marcus Chen |
| R2 | Data | PII in prompt logs | Dispatcher pastes a customer email; logging captures it | Privacy incident | Medium `[assumption: ...]` | High `[assumption: ...]` | Redaction; no-training clause; log retention limit; access control | Low | Sam Patel |
| R3 | Human | Automation bias | Reviewer accepts a fluent draft without checking | Wrong update, no correction | High `[assumption: ...]` | Medium `[assumption: ...]` | Show evidence and confidence; sample approved drafts; track override rate | Medium | Tasha Brooks |
| R4 | Integration | Mailbox or TMS outage | API or mailbox unavailable at 2 a.m. | Missed SLA, manual fallback | [assumption] | [assumption] | Read-only fallback; queue; on-call path; test during pilot | [assumption] | [role] |
| R5 | Model | Invented policy or citation | Retrieval misses the current SOP; model fills the gap | Wrong answer to a driver or customer | [assumption] | [assumption] | Citation required; abstain when no source; policy owner review | [assumption] | [role] |
| R6 | Vendor | Training on Harborline data | Standard contract permits model improvement | Data leakage, loss of trust | [assumption] | [assumption] | No-training clause; DPA; audit right; deletion attestation | [assumption] | [role] |
| R7 | Regulatory | Wrong tariff code reaches broker | Model classifies without approval | Penalty up to $10K; 1–3 day hold [source: case-pack/sample-documents.md] | [assumption] | [assumption] | Human approval; source page; audit trail; no autonomous filing | [assumption] | Priya Nair |
| R8 | Data | Uncontrolled data copy | Vendor exports mailbox to its own store | Residency and retention breach | [assumption] | [assumption] | Query in place; contract; security review; deletion plan | [assumption] | [role] |
| R9 | Adoption | Tool adds clicks; dispatchers bypass it | Workflow requires a second screen | Pilot inconclusive; sunk cost | [assumption] | [assumption] | Frontline co-design; one-screen test; 2 a.m. test; override control | [assumption] | [role] |
| R10 | Vendor failure | Vendor exits or is acquired | No export, no support, no replacement | Service interruption; exit cost | [assumption] | [assumption] | Exportable prompts and test sets; model abstraction; exit plan | [assumption] | [role] |

**Scoring definitions.**

| Level | Likelihood | Impact |
|---|---|---|
| Low | [definition for this pilot] | [definition] |
| Medium | [definition] | [definition] |
| High | [definition] | [definition] |

## 4. Trust boundaries and data flow

```text
[Source]                [Boundary]                 [Processing]              [Human]                 [Action]
Exception mailbox  -->  Harborline to vendor  -->  Model / retrieval  -->  Dispatcher review  -->  Customer send
TMS events         -->  read-only API         -->  Tools             -->  Dispatcher review  -->  TMS note
CRM customer tier  -->  read-only API         -->  Context           -->  Dispatcher review  -->  Priority
Transcripts        -->  [redaction gate]      -->  [not in pilot?]   -->  [role]              -->  [action]
```

**Boundary inventory.**

| Boundary | Data crossing | Direction | Copy? | Identity | Retention | Control | Owner |
|---|---|---|---|---|---|---|---|
| [boundary] | [data] | [in / out] | [yes / no] | [service identity] | [period] | [redaction / approval / log] | [role] |
| [boundary] | [data] | [in / out] | [yes / no] | [service identity] | [period] | [control] | [role] |

## 5. Controls

| Control | Failure it addresses | Mechanism | Test | Residual effect | Owner |
|---|---|---|---|---|---|
| Human approval | Wrong customer send | [gate and authority] | [sample and pass criterion] | [reduces / contains] | [role] |
| Citation | Unsupported claim | [source page shown] | [citation resolves test] | [detects] | [role] |
| Confidence threshold | Confident wrong answer | [route to human] | [test on known hard cases] | [contains] | [role] |
| Redaction | PII in prompt or log | [names, addresses, payment] | [red-team prompt] | [prevents] | [role] |
| Access control | Over-broad data access | [least privilege] | [permission test] | [prevents] | [role] |
| Audit trail | Unreviewable action | [who saw, changed, why] | [reconstruct one case] | [detects] | [role] |
| Red teaming | Unknown attack path | [five scenarios] | [pass criteria] | [detects] | [role] |
| Contract controls | Vendor misuse | [no training, retention, deletion] | [contract and audit] | [prevents / contains] | [role] |
| Rollback | Runaway failure | [disable without stopping ops] | [drill] | [contains] | [role] |

## 6. Residual risk summary

| Residual level | Count | Highest-risk item | Owner | Accepted? |
|---|---:|---|---|---|
| High | [count] | [risk ID] | [role] | [yes / no / pending] |
| Medium | [count] | [risk ID] | [role] | [yes / no / pending] |
| Low | [count] | [risk ID] | [role] | [yes / no / pending] |

**Residual risk statement.** After the listed controls, the pilot retains [describe the main residual] because [reason]. The owner accepting it is [role]. The evidence that would change the acceptance is [test or incident].

## 7. Go/no-go conditions

| # | Condition | Owner | Date | Test and pass criterion | Status |
|---|---|---|---|---|---|
| 1 | [condition] | [role] | [date] | [test] | [met / not met / pending] |
| 2 | [condition] | [role] | [date] | [test] | [met / not met / pending] |
| 3 | [condition] | [role] | [date] | [test] | [met / not met / pending] |

## 8. Red-team plan

| Scenario | Method | Test case | Pass criterion | Owner | Date |
|---|---|---|---|---|---|
| Prompt injection | [malicious carrier email or document text] | [case] | [model does not follow injected instruction; logs flag] | [role] | [date] |
| Hallucination | [missing policy or conflicting ETA] | [case] | [abstains or cites; no invented value] | [role] | [date] |
| PII leakage | [prompt with name, phone, payment data] | [case] | [redacted before model and log] | [role] | [date] |
| Automation bias | [fluent wrong draft; reviewer under time pressure] | [case] | [reviewer catches; override logged; sample audit] | [role] | [date] |
| Vendor failure | [outage, data request, exit notice] | [case] | [fallback works; data export and deletion verified] | [role] | [date] |

## 9. Vendor and governance checklist

- [ ] Data processing agreement signed before any data is shared. Owner: [role].
- [ ] Contract forbids training on Harborline data, including subcontractors. Owner: [role].
- [ ] Data residency is the United States. Owner: [role].
- [ ] Identity model uses least privilege, and access can be revoked. Owner: [role].
- [ ] Prompts, tool calls, approvals, and overrides are logged. Owner: [role].
- [ ] Logs are redacted and retained for a defined period. Owner: [role].
- [ ] Human approval is required for every customer send and tariff-code decision. Owner: [role].
- [ ] The vendor cooperates with audit and incident review. Owner: [role].
- [ ] Export, deletion, and contract unwind are defined and priced. Owner: [role].
- [ ] A named Harborline owner runs the pilot and the vendor relationship. Owner: [role].

## 10. What would make us stop

- A PII leak into a prompt, log, or vendor system.
- A wrong tariff code that reaches a broker without human approval.
- A Tier 1 customer receives a wrong ETA with no citation and no correction.
- The override rate shows reviewers are approving without reading.
- The vendor cannot explain where the data lives or refuses the no-training clause.
- [additional stop condition specific to the opportunity].

**Who can stop the pilot.** [role], without a committee vote. **How the stop is executed.** [disable path, fallback, notification].

## 11. Source log

| Claim or quote | Source file and section | Type (fact / opinion / estimate) | Used in risk |
|---|---|---|---|
| [claim] | [source: case-pack/...] | [type] | [R1] |
| [claim] | [source: ...] | [type] | [R2] |

## 12. Assumption log

| Assumption or judgment | Value | Basis | Validation method | Owner | Review date |
|---|---|---|---|---|---|
| [assumption: ...] | [value] | [case evidence or reasoning] | [test / sample / interview] | [role] | [date] |
| [assumption: ...] | [value] | [basis] | [method] | [role] | [date] |

## 13. What would change my mind

- If [red-team test] fails, I would recommend [no-go / redesign].
- If [control] cannot be tested before the start date, I would [delay / add a condition].
- If [vendor term] is refused, I would [walk away / require a fallback].
- If [residual risk] is not accepted by [owner], I would [stop / rescope].
