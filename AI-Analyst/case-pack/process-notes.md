# Harborline Logistics — current-state process notes

> Synthetic case. These notes are the analyst's raw material: volumes, steps, systems, workarounds, and metrics. They are intentionally incomplete and occasionally contradictory. Part of the work is noticing what is missing.

## 1. Shipment exception handling

### What triggers an exception

- A TMS milestone is missed or projected late.
- A carrier emails that a pickup, linehaul, or delivery failed.
- A customer calls or emails asking where a shipment is.
- Customs places a shipment on hold.
- Weather, road closure, or equipment failure changes the ETA.
- A trailer is damaged or a pallet count is wrong.

### Current process

1. A dispatcher monitors the TMS exception queue and the shared `exceptions@harborline` mailbox.
2. The dispatcher opens the shipment in the TMS, checks the last scanned milestone, the ETA, the customer, and the carrier.
3. If the carrier emailed, the dispatcher opens the email, copies the carrier's reference number, and pastes it into the TMS note.
4. The dispatcher calls or emails the carrier for a new ETA. Some carriers answer in minutes; some take hours.
5. The dispatcher decides whether the customer needs a proactive update. The written rule is "high-value, high-priority, or more than two hours late." The unwritten rule depends on the customer, the account manager, and how the day is going.
6. If an update is needed, the dispatcher drafts an email or calls the customer. There is no approved template for "carrier says tomorrow, but the TMS says today."
7. The dispatcher updates the TMS note and closes the exception. If the shipment is high-severity, they escalate to the network operations center and the account manager.
8. At shift handoff, open exceptions are summarized in a shared document. The summary is often incomplete.

### Volumes and baseline

| Metric | Value | Source |
|---|---:|---|
| Exceptions per day | 1,200 average; 1,800 peak | TMS exception queue, Q3 |
| Dispatchers | 45 across three shifts | Operations |
| Average handle time | 12 minutes | Time study, 2026 |
| Rework rate | 22% (customer asks again or dispatcher reopens) | Ticketing sample |
| High-severity exceptions | 7% of total | Operations definition |
| Response time (first update) | 47 minutes median; 30-minute SLA | Customer SLA report |
| Resolution time | 4.6 hours median; 4-hour SLA for top accounts | TMS |
| Cost per exception | $18 fully loaded (labor, overtime, rework) | Finance estimate |
| After-hours exceptions | 18% of total | Operations estimate; validate against TMS timestamps |
| OTIF | 91.2% | Q3 scorecard |
| CSAT | 4.1 / 5 | Customer survey |

### Pain points heard on the floor

- The TMS, the carrier email, and the customer's portal disagree about the ETA. The dispatcher becomes the reconciliation layer.
- The exception inbox has no priority. A hazmat delay and a missing packing list look the same in the list.
- Dispatchers copy and paste the same information into the TMS, the customer email, and the shift handoff.
- Escalation rules live in a 40-page SOP, a one-page cheat sheet, and Tasha's head.
- The 30-minute SLA starts when the customer knows, not when Harborline knows. The clock is often already running.
- At 2 a.m., the night shift has fewer carriers awake and fewer account managers to approve an exception.

### Why this process is a candidate for AI

The work is language-heavy, context-heavy, and exception-heavy: read an email, reconcile systems, decide urgency, draft a customer update, and record the outcome. It is not a stable rules problem. But it also has a system of record, a human decision, and a customer consequence — three things a pilot must respect.

## 2. Customs document processing

### Current process

1. A customs specialist receives a commercial invoice, packing list, bill of lading, and sometimes a certificate of origin.
2. The specialist checks that the documents agree: shipper, consignee, value, currency, quantity, weight, country of origin, tariff code.
3. Missing or inconsistent fields go back to the customer or broker by email.
4. The specialist enters the data into the customs broker portal and the ERP.
5. A second specialist reviews high-value or restricted shipments.
6. The broker files the entry. Harborline keeps the packet for seven years.

### Volumes and baseline

| Metric | Value |
|---|---:|
| Shipments per day | 300 |
| Specialists | 6 |
| Document exception rate | 18% |
| Average review time | 25 minutes |
| Rework | 9% |
| Penalty exposure | Up to $10K per misclassification; none in the last 24 months |

### Pain points

- Documents arrive as PDFs, scans, and email bodies. Some are photographed at an angle.
- The same field has different names on different documents.
- Tariff codes are high-stakes. Priya will not let a model choose one without human approval.
- The broker portal has no API for the review step; the specialist re-keys data.
- The audit trail is a shared folder and an email chain.

## 3. Driver support

### Current process

1. A driver calls or emails the driver support line.
2. An agent identifies the driver, the load, and the issue: pay, route, equipment, hours of service, or paperwork.
3. The agent looks up the policy in SharePoint or asks a supervisor.
4. The agent resolves the issue or creates a ticket.
5. Pay disputes go to payroll; safety issues go to the safety team; equipment issues go to maintenance.

### Volumes and baseline

| Metric | Value |
|---|---:|
| Contacts per day | 600 |
| Agents | 40 |
| Repeat contacts | 31% |
| Average handle time | 8 minutes |
| CSAT (driver) | 3.6 / 5 |
| Policy articles | 120, last reviewed 2024 |

### Pain points

- The policy knowledge base is stale and contradictory.
- Drivers call because they do not trust the app or the last answer.
- The 2025 chatbot failed because it answered from an outdated policy and did not cite the source.
- Pay questions require data from HR and the TMS; the agent cannot see both in one screen.

## 4. Maintenance work orders

### Current process

1. A driver or telematics alert creates a work order.
2. A maintenance coordinator reads the fault code and the driver's description.
3. The coordinator classifies the work order (preventive, repair, accident, warranty) and assigns a vendor.
4. Parts are ordered; the truck is scheduled.
5. The coordinator closes the work order and records the cost.

### Volumes and baseline

| Metric | Value |
|---|---:|
| Work orders per day | 220 |
| Coordinators | 8 |
| Misclassification rate | 14% |
| Average time to classify | 6 minutes |
| Vendor network | 140 shops |

### Pain points

- Fault codes and driver descriptions disagree.
- Warranty versus repair classification changes who pays.
- The coordinator spends time calling shops to find capacity.
- Historical work orders are inconsistent; the same fault has five descriptions.

## Cross-process observations

- The same customer, carrier, and shipment data appears in the TMS, CRM, ERP, and email with different identifiers.
- The exception inbox is the de facto integration layer for the company.
- Operations has more data than it can use and less information than it needs.
- The 2025 chatbot failure is a cultural constraint, not just a technical one. Any new solution must show its source, its confidence, and its escalation path.
- The COO will fund a pilot in one region. The CFO will fund a pilot with a credible unit cost. The CIO will block a pilot with an uncontrolled data copy. The compliance owners will block a pilot with no human sign-off.

## Open questions for discovery

- What percentage of exceptions are known before the customer calls?
- Which customers get proactive updates today, and why?
- How often does the TMS ETA disagree with the carrier's ETA?
- What is the actual cost of a rework? Is $18 fully loaded or labor only?
- Which exception types have stable resolution playbooks, and which require judgment?
- What does the night shift do differently?
- Who owns the exception inbox, and who can change the retention policy?
- What would dispatchers stop doing if the tool worked?
- What does "good" look like to a customer who is already angry?
