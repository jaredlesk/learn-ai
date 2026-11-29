# Harborline Logistics — data inventory

> Synthetic case. This is a starting inventory, not a complete data catalog. Part of the exercise is finding what is missing, who owns it, and what access path is realistic.

## How to read this

- **Quality** is a judgment, not a measured score. Treat it as a claim to verify.
- **Access** describes the current path, not what would be ideal.
- **Sensitivity** uses Harborline's internal classification: Public, Internal, Confidential, Restricted.
- **History** is the usable history for a pilot, not the system's full retention.
- A data source can be high quality and still be unusable because access is blocked, sensitive, or stale.

## Core shipment and exception data

| ID | Source | What it contains | Owner | Format / access | Volume | History | Quality | Sensitivity | Notes |
|---|---|---|---|---|---|---|---:|---|---|---|
| D1 | TMS shipment events | Shipment ID, milestones, ETA, carrier, lane, status | IT / Operations | REST API, read | 1,200 exceptions/day; ~90K shipments/month | 24 months | High for structured fields | Confidential | API available; rate limits; no write access in pilot |
| D2 | Exception shared mailbox | Carrier and customer emails, attachments, thread history | Operations | Outlook shared mailbox; export restricted | 1,200/day | 18 months | Medium; duplicates and forwarded chains | Confidential (PII) | No retention policy; no labels; de facto integration layer |
| D3 | Dispatch notes | Free-text notes in TMS; what the dispatcher did | Operations | TMS UI; API field partial | 1,200/day | 24 months | Low; inconsistent, abbreviations, missing outcomes | Confidential | Valuable for resolution patterns; not a clean label source |
| D4 | Carrier emails | Carrier updates, reference numbers, ETA changes | Operations / Procurement | Outlook; carrier-specific threads | ~800/day | 12 months | Low-medium; formats vary by carrier | Confidential | Some carriers use portals, not email |
| D5 | Customer master | Account, tier, contacts, SLA, service history | Sales Operations | CRM API | 3,600 customers | Current | High for account fields | Confidential (PII) | Customer tier is a key prioritization input |
| D6 | Customer calls | Recordings and transcripts for ~30% of calls | Customer Service | Vendor portal; transcript export | 2,400 calls/day; 30% transcribed | 6 months | Medium; ASR errors, redactions | Restricted (PII, some payment data) | Consent and retention constraints |
| D7 | ETA / telematics | Vehicle location, projected arrival, engine faults | Fleet | API, real-time | 1,900 vehicles | 90 days rolling | High for location; medium for ETA | Confidential | Good for "where is it?" not for customer commitment |
| D8 | Historical resolutions | Ticket records, escalation notes, close codes | Operations | Ticketing export | ~90K/year | 12 months | Medium; labels inconsistent | Internal | Potential source of resolution patterns; needs cleaning |
| D9 | Operations SOPs | Escalation rules, playbooks, customer-specific instructions | Operations | SharePoint | 40 docs | Current; some stale | Low-medium; version drift | Internal | Tasha's cheat sheet is more current than the official SOP |
| D10 | Customer SLA / contracts | Response and resolution commitments, service credits | Legal / Sales | PDF; restricted | 3,600 accounts | Current | High | Restricted | Needed to define "high-value" and "breach" |

## Customs document data

| ID | Source | What it contains | Owner | Format / access | Volume | History | Quality | Sensitivity | Notes |
|---|---|---|---|---|---|---|---:|---|---|---|
| D11 | Commercial invoices | Shipper, consignee, value, currency, terms, line items | Compliance | PDF/scan in document management | 300/day | 7 years | Medium; scans vary | Restricted (financial, PII) | Page-level citations required |
| D12 | Packing lists | Quantities, weights, dimensions, package count | Compliance | PDF/scan | 300/day | 7 years | Medium | Confidential | Often disagrees with invoice |
| D13 | Bills of lading | Carrier, origin, destination, weight, reference | Compliance | PDF/scan; some EDI | 300/day | 7 years | Medium-high | Confidential | EDI for some carriers |
| D14 | Certificates of origin | Country of origin, producer, criteria | Compliance | PDF/scan | ~40% of shipments | 7 years | Medium | Restricted | Missing or inconsistent |
| D15 | Tariff classification history | Prior classifications, rulings, broker decisions | Compliance / Finance | ERP read-only; shared spreadsheet | 24 months | 24 months | High for approved codes; low for rationale | Restricted | Human approval required for new codes |
| D16 | Broker portal | Entry status, broker questions, filings | Compliance | Web UI; no API | 300/day | 7 years | High | Restricted | Re-keying required; a handoff constraint |

## Driver support data

| ID | Source | What it contains | Owner | Format / access | Volume | History | Quality | Sensitivity | Notes |
|---|---|---|---|---|---|---|---:|---|---|---|
| D17 | Driver policy knowledge base | Pay, per diem, hours, equipment, safety policies | HR / Operations | SharePoint; 120 articles | Current | Low; last reviewed 2024 | Internal | Contradictory articles; no citation structure |
| D18 | Pay rules and payroll | Pay rates, deductions, settlements | HR / Finance | HR system; restricted API | 1,900 drivers | 24 months | High | Restricted | Pay questions need a human; legal sensitivity |
| D19 | Driver contact transcripts | Calls and emails to driver support | Customer Service | Telephony vendor; 30% transcribed | 600/day | 6 months | Medium | Restricted (PII) | Consent and retention constraints |
| D20 | Driver app events | Logins, route views, document uploads | Product / IT | Event API | 1,900 drivers | 12 months | Medium | Confidential | Behavioral data; surveillance concerns |

## Maintenance data

| ID | Source | What it contains | Owner | Format / access | Volume | History | Quality | Sensitivity | Notes |
|---|---|---|---|---|---|---|---:|---|---|---|
| D21 | Work orders | Fault code, description, classification, vendor, cost | Maintenance | CMMS export | 220/day | 36 months | Medium; free text | Confidential | Labels are inconsistent |
| D22 | Telematics fault codes | Engine and brake faults, severity | Fleet | API | 1,900 vehicles | 90 days | High | Confidential | Codes need mapping to work-order categories |
| D23 | Vendor shop capacity | Shop locations, hours, capacity, rates | Procurement | Spreadsheet / phone | 140 shops | Current | Low; updates by phone | Confidential | Not a system of record |

## Cross-cutting data issues

1. **No common shipment key across email, TMS, and CRM.** Reference numbers appear in different formats. Entity resolution is a real cost.
2. **The exception mailbox is the integration layer.** It contains the truth that the systems do not.
3. **Labels are weak.** "Resolved" means different things to different dispatchers. A model trained on close codes will learn the noise.
4. **PII is everywhere.** Customer names, addresses, phone numbers, driver records, and payment data appear in unstructured text. Redaction is not optional.
5. **Retention is inconsistent.** The mailbox has no policy; call transcripts have a vendor-defined retention; customs documents are kept for seven years.
6. **Access is not the same as permission.** The data team can query the TMS, but the pilot may not have write access, and the vendor may not be allowed to store the data.
7. **The data inventory is incomplete.** There is no owner for the exception mailbox taxonomy, no data dictionary for dispatch notes, and no agreed definition of "high-value customer."

## Minimum viable data set for an exception-triage pilot

A credible pilot does **not** need every source. It needs enough to test the workflow:

- TMS shipment events for the pilot region and period.
- Exception mailbox messages for the same shipments.
- Customer tier and SLA from the CRM.
- A sample of historical resolutions with a human-reviewed label.
- A redaction and retention plan for PII.
- A read-only access path that the CIO approves.

Everything else is a scale decision, not a pilot requirement. The analyst's job is to say what is sufficient, what is blocked, and what would change the answer.
