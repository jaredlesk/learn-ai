# Harborline Logistics — AI opportunity longlist

> Synthetic case. This is a longlist, not a recommendation. The numbers are estimates supplied by sponsors. Your job is to test them, not repeat them.

## How to use this

Each opportunity has a sponsor, a process, a hypothesized value, a data dependency, and a constraint. Some are strong. Some are weak. Some are not really AI problems. Score them against explicit criteria and show your work.

## The longlist

### O1 — Exception triage and response copilot

- **Sponsor:** Tasha Brooks / Elena Ruiz
- **Process:** Shipment exception handling
- **What it would do:** Read the exception email and TMS event, classify severity, recommend a priority, draft a customer update, and suggest the next action. Human reviews and sends.
- **Hypothesized value:** Reduce handle time from 12 to 9 minutes; cut rework from 22% to 15%; increase proactive updates from ~40% to 80%; reduce response time below 30 minutes.
- **Data:** D1, D2, D3, D5, D8, D9, D10. The mailbox and dispatch notes are unstructured; labels are weak.
- **Constraints:** Customer PII; no write-back to TMS in the pilot; dispatcher adoption; 24/7 support; 30-minute SLA.
- **Current workaround:** Dispatchers reconcile TMS, carrier email, and customer portal by hand; escalation rules live in a cheat sheet.
- **Signal:** High pain, high volume, executive sponsor, clear baseline. Also high integration and change complexity.

### O2 — Customs document extraction and completeness check

- **Sponsor:** Priya Nair
- **Process:** Customs document review
- **What it would do:** Extract fields from invoices, packing lists, bills of lading, and certificates of origin; compare values across documents; flag missing or inconsistent fields with page citations. Human approves.
- **Hypothesized value:** Reduce review time from 25 to 15 minutes; reduce document exception rate from 18% to 12%; avoid detention and broker delays.
- **Data:** D11, D12, D13, D14, D15, D16. PDFs and scans; restricted data; no broker API.
- **Constraints:** Legal determination of tariff codes stays human; seven-year retention; vendor cannot train on documents; audit trail required.
- **Current workaround:** Specialists read documents, compare fields by eye, email the customer, and re-key into the broker portal.
- **Signal:** Clear value, strong compliance sponsor, bounded scope. But extraction quality on messy scans is uncertain, and the handoff may re-key anyway.

### O3 — Driver policy assistant with citations

- **Sponsor:** Marcus Chen
- **Process:** Driver support
- **What it would do:** Answer driver questions about pay, per diem, hours, equipment, and paperwork using the policy knowledge base, with citations and an escalation path. No pay calculations or legal advice.
- **Hypothesized value:** Reduce repeat contacts from 31% to 20%; reduce average handle time from 8 to 6 minutes; improve driver CSAT from 3.6 to 4.0.
- **Data:** D17, D19, D20. The policy base is stale and contradictory; transcripts are sensitive.
- **Constraints:** 2025 chatbot failure; drivers do not trust AI; pay questions need human review; policy owners must approve answers.
- **Current workaround:** Agents search SharePoint or ask a supervisor; drivers call back.
- **Signal:** High user pain and a clear pattern (RAG), but the knowledge base is not ready, and trust is low. A pilot would need a content cleanup first.

### O4 — Proactive customer ETA update assistant

- **Sponsor:** Marcus Chen
- **Process:** Customer service / exception communication
- **What it would do:** Draft proactive ETA updates for at-risk shipments, using TMS events, carrier email, and customer tier. Human reviews; send via existing channels.
- **Hypothesized value:** Increase proactive updates; reduce "where is my shipment?" calls by 15%; improve CSAT.
- **Data:** D1, D2, D5, D6, D10. Customer contact and consent data; channel integration.
- **Constraints:** Customer-facing; brand risk; no spam; opt-in and consent; must not promise an ETA the carrier cannot support.
- **Current workaround:** Dispatchers send updates when they have time; customer service reacts to calls.
- **Signal:** Adjacent to O1; could be a feature of O1 rather than a separate project. Good portfolio test: is this a distinct opportunity or a duplicate?

### O5 — Carrier onboarding document check

- **Sponsor:** Procurement
- **Process:** Carrier onboarding
- **What it would do:** Check insurance certificates, operating authority, safety scores, and contract documents for completeness before a carrier is activated.
- **Hypothesized value:** Reduce onboarding time from 6 days to 3; reduce compliance exceptions.
- **Data:** Carrier documents, procurement spreadsheets, public authority data. Mostly structured or semi-structured.
- **Constraints:** Legal review; public data; vendor risk; low volume relative to O1/O2.
- **Current workaround:** Manual checklist and email follow-up.
- **Signal:** Lower volume, lower executive attention. Could be a good "quick win" but may not justify a pilot.

### O6 — Maintenance work order classification

- **Sponsor:** Maintenance
- **Process:** Maintenance intake
- **What it would do:** Classify work orders (preventive, repair, accident, warranty) from fault codes and driver descriptions; suggest a vendor category.
- **Hypothesized value:** Reduce misclassification from 14% to 7%; reduce coordinator time by 2 minutes per order.
- **Data:** D21, D22, D23. Labels are inconsistent; vendor capacity is not a system.
- **Constraints:** Safety-critical; warranty and cost implications; union/technician input.
- **Current workaround:** Coordinators read codes and call shops.
- **Signal:** Clear classification pattern, but labels are weak and the value is modest. A rules engine might be enough for part of it.

### O7 — Procurement spend classification

- **Sponsor:** Finance
- **Process:** Procurement / accounts payable
- **What it would do:** Classify spend into categories from invoice descriptions and vendor names for reporting and savings analysis.
- **Hypothesized value:** Faster close; better category visibility; 1-2% savings on addressable spend.
- **Data:** ERP invoices, vendor master, purchase orders. Mostly structured.
- **Constraints:** Finance data is restricted; categories are political; low process pain.
- **Current workaround:** Analysts map spend in spreadsheets.
- **Signal:** This is often classical ML or rules, not generative AI. A good test of whether the analyst can say "this is not the right pattern."

### O8 — Safety incident summarization

- **Sponsor:** Safety / Legal
- **Process:** Incident reporting
- **What it would do:** Summarize incident reports and call notes for the safety review board; flag missing facts.
- **Hypothesized value:** Reduce review preparation time; improve consistency; faster corrective actions.
- **Data:** Incident reports, call transcripts, photos. Highly sensitive; legal privilege.
- **Constraints:** Legal discovery; privacy; union; no automated decisions.
- **Current workaround:** Safety team reads reports and writes summaries.
- **Signal:** High risk, low volume, legal sensitivity. A summarization demo is easy; a production pilot is hard. Good test of governance judgment.

### O9 — Sales proposal response assistant

- **Sponsor:** Sales
- **Process:** RFP / proposal response
- **What it would do:** Draft responses to customer RFPs using approved content, past proposals, and rate sheets.
- **Hypothesized value:** Reduce proposal turnaround; improve win rate; free sales time.
- **Data:** Past proposals, rate sheets, CRM. Content may be outdated; pricing is sensitive.
- **Constraints:** Brand and pricing accuracy; sales ownership; no guarantee on win rate.
- **Current workaround:** Sales copies from old proposals.
- **Signal:** A classic RAG use case, but benefits are soft and attribution is hard. Good test of value discipline.

### O10 — Warehouse slotting optimization

- **Sponsor:** Distribution
- **Process:** Warehouse operations
- **What it would do:** Recommend slotting changes based on pick frequency, cube, and travel time.
- **Hypothesized value:** 3-5% pick productivity; reduced travel.
- **Data:** WMS batch extracts, SKU master, order history. Structured; no real-time API.
- **Constraints:** Physical re-slotting labor; union; safety; WMS constraints.
- **Current workaround:** Supervisors use experience and periodic reviews.
- **Signal:** This is classical optimization/ML, not an LLM or agent. Good test of pattern literacy.

### O11 — Invoice discrepancy detection

- **Sponsor:** Finance
- **Process:** Carrier settlement / accounts payable
- **What it would do:** Flag invoice line items that deviate from contracted rates, accessorial rules, or shipment records.
- **Hypothesized value:** Recover 1-2% of freight spend; reduce manual audit.
- **Data:** ERP invoices, carrier contracts, TMS shipments. Structured but rules-heavy.
- **Constraints:** Contract terms; dispute process; false positives create work.
- **Current workaround:** Sample-based manual audit.
- **Signal:** Potentially high value, but likely a rules/ML problem with a human dispute workflow. Need to check data quality and contract structure.

### O12 — Executive weekly operations brief

- **Sponsor:** Elena Ruiz
- **Process:** Executive reporting
- **What it would do:** Summarize the week's exceptions, OTIF, cost, and customer issues into a one-page brief with links to source dashboards.
- **Hypothesized value:** Save 2 hours a week for the COO's chief of staff; faster decisions.
- **Data:** Dashboards, TMS, customer service metrics. Mostly structured plus narrative.
- **Constraints:** Low volume; high visibility; risk of plausible but wrong summaries.
- **Current workaround:** Chief of staff assembles a slide deck manually.
- **Signal:** Low volume and low direct value; a tempting "AI for executives" demo. Good test of whether the analyst can say no.

## Longlist summary

| ID | Opportunity | Sponsor | Primary pattern | Volume | Value hypothesis | Data risk | Change risk |
|---|---|---|---|---|---:|---|---|---|
| O1 | Exception triage copilot | COO / Dispatch | Classify + draft + agentic workflow | High | High | Medium-high | High |
| O2 | Customs document check | Compliance | Extract + validate | Medium | High | High | Medium |
| O3 | Driver policy assistant | Customer Service | Retrieve + answer | High | Medium | Medium | High (trust) |
| O4 | Proactive ETA updates | Customer Service | Draft + workflow | High | Medium | Medium | Medium |
| O5 | Carrier onboarding check | Procurement | Extract + checklist | Low | Low-medium | Low | Low |
| O6 | Maintenance classification | Maintenance | Classify | Medium | Medium | Medium | Medium |
| O7 | Procurement spend classification | Finance | Classify (classical ML) | Low | Medium | Low | Low |
| O8 | Safety incident summary | Safety / Legal | Summarize | Low | Medium | Very high | High |
| O9 | Sales proposal assistant | Sales | Retrieve + draft | Low | Soft | Low | Low |
| O10 | Warehouse slotting | Distribution | Optimize (classical) | Medium | Medium | Low | High |
| O11 | Invoice discrepancy | Finance | Rules + classify | High | High | Medium | Medium |
| O12 | Executive ops brief | COO | Summarize | Low | Low | Low | Low |

## Questions the longlist should provoke

- Which opportunities are really the same workflow with different names?
- Which ones are AI problems at all, versus rules, RPA, classical ML, or process redesign?
- Which have a baseline that can be measured in the pilot window?
- Which require data that Harborline does not own or cannot access?
- Which have a sponsor with budget and a process owner with time?
- Which would still be worth doing if the model were only 80% accurate?
- Which would fail in a way that hurts a customer, a driver, or a regulator?
- Which one can be killed cheaply if the evidence is bad?
