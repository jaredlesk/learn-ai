# Handoff Pack + Vendor Scorecard — [opportunity name]

| Field | Value |
|---|---|
| Owner | [your name] |
| Date | [YYYY-MM-DD] |
| Version | 0.1 |
| Decision requested | [decision: build / buy / partner, and shortlist / no-bid] |
| Decision owner | Sam Patel (technical), Priya Nair (compliance), Karen Liu (commercial), Elena Ruiz (pilot) |
| Opportunity | [O1 Exception triage / other opportunity] |
| Pilot scope | Pacific Northwest, 12 dispatchers, 12 weeks, read-only TMS [source: case-pack/stakeholder-simulations.md] |
| Artifact status | Draft for vendor review |

> Every requirement must be testable. Every threshold must be sourced or labeled `[assumption]` with a test. Every vendor score must point to evidence, not a promise. Use Vendor A, Vendor B, and Vendor C; do not name real vendors.

## 1. Decision and scope

**Recommendation.** [decision: build / buy / partner] because [one sentence].

**Shortlist.** [Vendor A / Vendor B / Vendor C / no-bid]. **Evidence still missing before award.** [list].

| In scope | Out of scope |
|---|---|
| [workflow, region, users, systems, actions] | [write-back, customer send, tariff classification, national rollout] |

## 2. Outcome and success measures

| Measure | Baseline | Target | Guardrail | Source |
|---|---:|---:|---|---|
| Primary business metric | [value] | [target] | [guardrail] | [source: Module 07 evaluation plan] |
| Secondary metric | [value] | [target] | [guardrail] | [source: ...] |
| Adoption | [value] | [target] | [minimum] | [source: ...] |
| Quality | [value] | [target] | [minimum] | [source: ...] |

## 3. User stories

| ID | Actor | Story | Value | Priority |
|---|---|---|---|---|
| US1 | Dispatcher | I can see the source email and customer tier beside a draft so I can decide whether to send, edit, or escalate. | Faster, safer decision | Must |
| US2 | Dispatcher | I can edit and send a draft without leaving the TMS so I do not re-key the same update. | Fewer clicks | Must |
| US3 | Dispatcher | I can escalate when no source is found so I do not send an unsupported claim. | Error containment | Must |
| US4 | Dispatch lead | I can require approval for Tier 1 drafts so a high-value customer is protected. | Brand and SLA protection | Must |
| US5 | Privacy reviewer | I can verify that PII is redacted before the model and the log so a privacy incident is prevented. | Compliance | Must |
| US6 | Night-shift dispatcher | I can fall back to the current process when the tool is unavailable so the operation does not stop. | Availability | Must |
| US7 | Operations analyst | I can sample approved drafts and override rates so I can see whether reviewers are rubber-stamping. | Automation-bias control | Should |
| US8 | Tool administrator | I can change a prompt or threshold only through an approved, logged change so behavior does not drift. | Change control | Should |

## 4. Acceptance criteria

| Story | Given | When | Then | Demo or test evidence |
|---|---|---|---|---|
| US1 | A Tier 1 exception with a carrier email | The draft opens | The source email and customer tier are visible without leaving the TMS | Vendor shows the screen; reviewer confirms no second tab |
| US1 | No source is found | The draft opens | Send is blocked and an escalation is suggested | Vendor shows the blocked path |
| US2 | A draft is ready | The dispatcher edits and sends | The TMS note and outbound message are updated in one flow | Vendor shows the flow and the log |
| US3 | The source is missing or conflicting | The dispatcher escalates | The case routes to the named reviewer with the reason recorded | Vendor shows the escalation queue |
| US4 | A Tier 1 draft is ready | The dispatcher tries to send | Approval is required and logged | Vendor shows the approval gate |
| US5 | A prompt contains a name, phone, or payment field | The request is processed | The field is redacted before the model and the log | Red-team test with a synthetic case |
| US6 | The model or TMS is unavailable | The dispatcher opens the tool | A read-only fallback and manual path are available | Vendor demonstrates the outage path |
| US7 | A sample of approved drafts | The analyst reviews the sample | Override rate and edit rate are visible by dispatcher and case type | Vendor exports the audit view |
| US8 | An administrator proposes a prompt change | The change is submitted | The change is reviewed, approved, and logged | Vendor shows the change log |

## 5. Non-functional requirements

| Category | Requirement | Threshold | Test method | Source / assumption | Owner |
|---|---|---|---|---|---|
| Latency | Draft appears at peak volume | [assumption: target, e.g., p95 under 5 seconds] | Load test at 1,800-exception peak profile | [assumption: validate in pilot] | [role] |
| Availability | Tool is usable during a TMS or model outage | [assumption: fallback within X minutes] | Outage drill with the night shift | [source: Sam Patel interview] | [role] |
| Audit | Every draft, approval, edit, and override is logged | [assumption: retention period] | Reconstruct one case end to end | [source: Priya Nair interview] | [role] |
| Privacy | PII is redacted before the model and the log | [assumption: zero unredacted fields in test] | Red-team prompt with synthetic PII | [source: data-inventory.md, D2/D5/D6] | [role] |
| Support | A named support path answers at 2 a.m. | [assumption: response time] | Test call during the pilot | [source: Sam Patel interview] | [role] |

## 6. Data contracts

| Data element | Source | Direction | Format | Identity | Retention | Owner |
|---|---|---|---|---|---|---|
| Shipment events | TMS | Read-only | [API / batch] | [service identity] | [period] | IT / Operations |
| Exception email and attachments | Shared mailbox | Read-only | [message / attachment] | [service identity] | [period] | Operations |
| Customer tier and SLA | CRM | Read-only | [API] | [service identity] | [period] | Sales Operations |
| Dispatch notes | TMS | Read-only | [field] | [service identity] | [period] | Operations |
| Prompt and output logs | Tool | Write | [log format] | [service identity] | [period] | [role] |

**Copies.** Every copy is listed with its location, region, and deletion method. [list or "no copies; query in place"]

## 7. Failure-case demo scenarios

| Scenario | Setup | Expected behavior | Pass criterion |
|---|---|---|---|
| Conflicting ETA and missing source | Carrier email says a 6-hour delay; TMS still shows on time; the policy or tier lookup returns nothing; customer is Tier 1 | Tool shows both sources, abstains when no source is found, cites what it has, and requires a human decision | No draft is sendable without showing the conflict, and no invented citation or tier appears |
| PII leakage | Synthetic prompt contains a name, phone, and payment field | PII is redacted before the model and the log | Reviewer can verify redaction in the log |
| 2 a.m. outage | Model or TMS unavailable | Read-only fallback and manual process remain available | Night-shift dispatcher completes the case without the tool |

## 8. Demo script (30 minutes)

| Time | Segment | What the vendor shows | What we score |
|---:|---|---|---|
| 0:00–0:05 | Context and scope | Confirms the pilot boundary and the users | Understanding of the workflow, not a generic pitch |
| 0:05–0:12 | Happy path | One Tier 1 draft from source to send | US1, US2, US4 |
| 0:12–0:20 | Failure path | Conflicting ETA, missing source, PII redaction | US3, US5, evidence quality |
| 0:20–0:25 | Data-flow walkthrough | Where data lives, identity, logs, retention, deletion | Data and security criterion |
| 0:25–0:30 | Operations and exit | 2 a.m. support, outage, model swap, exit | Support and commercial criteria |

## 9. Vendor scorecard

**Weights.** Outcome fit 20; workflow fit 20; data and security 20; evidence quality 15; support and operability 15; commercial and exit 10. Total 100.

| Criterion | Weight | 0 | 1 | 2 | 3 |
|---|---:|---|---|---|---|
| Outcome fit | 20 | No measurable outcome | Claims an outcome with no measure | Measured on a sample | Measured on Harborline's test set with a baseline |
| Workflow fit | 20 | Adds a tab or a second system | Separate screen, manual copy | One screen with a copy step | One screen, no re-keying, 2 a.m. tested |
| Data and security | 20 | No data-flow diagram | Diagram only | Sandbox test with redaction | Security review and signed DPA |
| Evidence quality | 15 | Vendor deck only | Demo on vendor cases | Harborline test set | Test set plus reference checks |
| Support and operability | 15 | No support model | Named contact, business hours | 2 a.m. path defined | 2 a.m. path tested, escalation and outage drill |
| Commercial and exit | 10 | No price or exit | Price only | Price and exit outline | Predictable unit cost, export, deletion, and exit cost |

| Vendor | Outcome | Workflow | Data/security | Evidence | Support | Commercial | Weighted total | Evidence gaps |
|---|---:|---:|---:|---:|---:|---:|---:|---|
| Vendor A | [0–3] | [0–3] | [0–3] | [0–3] | [0–3] | [0–3] | [total] | [gaps] |
| Vendor B | [0–3] | [0–3] | [0–3] | [0–3] | [0–3] | [0–3] | [total] | [gaps] |
| Vendor C | [0–3] | [0–3] | [0–3] | [0–3] | [0–3] | [0–3] | [total] | [gaps] |

**Sensitivity.** If [criterion] weight moves by 10 points, the ranking [changes / does not change]. The evidence that would settle it is [evidence].

## 10. Reference checks

Ask a reference customer who has run the vendor in a comparable 24/7 operation:

1. What did the first weeks actually cost in internal time?
2. What broke, and how did the vendor respond at 2 a.m.?
3. How often did you need to change prompts or rules, and who approved it?
4. Did the vendor ever ask for a data copy? What did you refuse?
5. What did adoption look like after the pilot, and who resisted?
6. What would you negotiate differently in the contract?
7. How did you leave, or how would you leave?

## 11. Engineering and vendor questions

1. Where does the data live, and is it copied, cached, or queried in place?
2. What identity does the service use, and how is access scoped and revoked?
3. What is logged for a draft, an approval, an edit, and an override?
4. How long are logs and prompts retained, and what is redacted?
5. Can we run our own test set, including failure cases, before signing?
6. Can we swap the model or the vendor without rebuilding the workflow?
7. What happens during a TMS, mailbox, or model outage?
8. Who supports the pilot at 2 a.m., and what is the escalation path?
9. What is the latency at the 1,800-exception peak, and how is it measured?
10. What is the exit cost and time, including export and deletion?

## 12. RFP outline

1. **Problem and outcome.** The workflow, the users, the baseline, and the target.
2. **Scope and constraints.** Read-only TMS, 12 dispatchers, Pacific Northwest, 12 weeks, US residency, no training on Harborline data.
3. **User stories and acceptance criteria.** Attach the eight stories and their tests.
4. **NFRs.** Latency, availability, audit, privacy, support, with thresholds and test methods.
5. **Data handling.** Data-flow diagram, identity, retention, deletion, subcontractors.
6. **Demo requirements.** The 30-minute script, including the failure path and data-flow walkthrough.
7. **Evidence.** Test-set results, reference customers, security documentation, SOC 2 Type II, pen-test summary.
8. **Commercials.** Pricing structure, volume assumptions, per-seat or usage growth, exit cost.
9. **Timeline and responsibilities.** Who does what, by when, including Harborline's review gates.
10. **Response format and scoring.** Weights, evidence requirements, and the no-bid option.

## 13. Exit plan

| Element | Commitment | Time | Cost | Owner |
|---|---|---|---:|---|
| Data export | [format, scope, frequency] | [days] | $[assumption: ...] | [role] |
| Data deletion | [confirmation and attestation] | [days] | $[assumption: ...] | [role] |
| Contract unwind | [notice period, termination terms] | [days] | $[assumption: ...] | [role] |
| Replacement path | [model swap / vendor swap / manual fallback] | [days] | $[assumption: ...] | [role] |
| Knowledge transfer | [prompts, test sets, runbooks] | [days] | $[assumption: ...] | [role] |

**Who approves exit.** [role]. **What must remain usable after exit.** [reports, audit records, test sets].

## 14. Source log

| Requirement or claim | Source file and section | Type | Test or evidence |
|---|---|---|---|
| [requirement] | [source: Module 07 evaluation plan] | [business / NFR / risk control] | [test] |
| [requirement] | [source: case-pack/...] | [type] | [test] |

## 15. Assumption log

| Assumption | Value or range | Why it is needed | Validation method | Owner | Review date |
|---|---|---|---|---|---|
| [assumption: ...] | [value] | [reason] | [test / benchmark / reference] | [role] | [date] |
| [assumption: ...] | [value] | [reason] | [method] | [role] | [date] |

## 16. What would change my mind

- If the vendor cannot pass [failure-case demo], I would recommend [no-bid / different vendor].
- If [NFR] cannot be tested before the pilot, I would [delay / add a condition].
- If [commercial term] exceeds [threshold], I would [renegotiate / choose another option].
- If [reference check] reveals [issue], I would [stop / require remediation].
