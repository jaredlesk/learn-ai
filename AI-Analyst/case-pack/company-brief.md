# Harborline Logistics — company brief

> **Synthetic case.** Harborline Logistics is a fictional company created for this curriculum. Every name, number, process, document, and system in this case pack is invented. Do not treat it as a real company, a real data set, or a real vendor recommendation.

## The company

Harborline Logistics is a 28-year-old freight brokerage and warehousing company headquartered in Seattle. It has 4,200 employees, moves freight for 3,600 customers through 14 distribution centers, and works with a network of 1,900 contracted drivers. Revenue is $2.8B. Operating margin is 6.1% — thin enough that small changes in labor, detention, and rework matter.

Harborline's promise is **"no surprises."** Customers should know where their freight is, what changed, and what happens next before they have to ask. The company is good at moving freight. It is not consistently good at communicating about freight when something goes wrong.

## Why the company is looking at AI now

Three pressures landed at once:

1. **Volume growth without proportional headcount.** The board approved a plan to grow volume 20% over two years while adding less than 15% to operations headcount.
2. **Customer SLAs got stricter.** Two of Harborline's five largest customers now require a proactive update within 30 minutes of a known exception and a resolution plan within four hours. Misses carry service credits.
3. **Peak season is breaking the current process.** Exception volume rises from about 1,200 to 1,800 a day in Q4. The dispatch team absorbs it with overtime and a shared inbox.

The board has asked for an "AI strategy." The executive team is skeptical of another technology pilot. A 2025 driver-support chatbot answered policy questions incorrectly 31% of the time, gave no citations, and was abandoned by drivers after six weeks. A 2026 robotic process automation pilot in customs reduced manual entry by 12% but broke whenever a form changed. Leadership has seen demos. It has not seen evidence.

## Strategic goals, 2027

| Goal | Current | Target | Why it matters |
|---|---:|---:|---|
| Cost per shipment | $142 | $131 (-8%) | Margin is 6.1%; cost reduction funds growth |
| On-time in full (OTIF) | 91.2% | 96.0% | Service credits and customer retention |
| Customer satisfaction (CSAT) | 4.1 / 5 | 4.5 / 5 | Differentiator in a commoditized market |
| Driver turnover | 27% | under 20% | Driver capacity is the constraint |
| Volume growth | — | +20% with <15% headcount growth | Board commitment |

## Organization and decision rights

- **Executive committee:** COO (sponsor for operations technology), CFO, CIO, VP Customer Service, Director of Customs Compliance.
- **Operations:** network operations center, 45 dispatchers, 14 distribution centers, 1,900 drivers.
- **Customer service:** 40 agents handling 2,400 calls a day.
- **Customs compliance:** 6 specialists handling 300 import/export shipments a day.
- **IT:** 38 people; a data team of 6; a security team of 4.
- **Procurement and legal:** vendor contracts, data processing agreements, security review.

Any pilot that touches customer data, customs data, or driver data needs sign-off from the CIO and the relevant compliance owner. Any pilot over $150K needs CFO approval. Any pilot that changes a dispatcher or driver workflow needs COO approval and frontline co-design.

## Systems landscape

| System | What lives there | Owner | Notes |
|---|---|---|---|
| TMS | Shipment records, milestones, ETA, dispatch notes | IT / Operations | API available for shipment events; dispatch notes are free text |
| WMS | Warehouse inventory, pick/pack, dock activity | IT / Distribution | Batch extracts only; no real-time API |
| CRM | Customer master, account history, contacts | Sales Operations | API available; contains PII |
| ERP | Invoices, carrier settlements, tariff classifications | Finance / IT | Read-only extracts; restricted |
| Shared mailboxes | Exception inbox, carrier email, customer email | Operations / Customer Service | 18 months of history; no retention policy |
| Telephony | Call recordings, transcripts for ~30% of calls | Customer Service | Vendor-hosted; PII and some payment data |
| SharePoint | SOPs, policies, contracts, rate sheets | Various | 40+ operations SOPs; version control is inconsistent |
| Telematics | Vehicle location, engine faults, driver hours | Fleet | API available; 1,900 vehicles |
| Ticketing | Resolution history, escalations | Operations | 12 months of history; labels are inconsistent |
| Document management | Customs invoices, bills of lading, certificates | Compliance | PDFs and scans; restricted access |

## Constraints and ground rules

- **Data residency:** customer and driver data must stay in the United States.
- **Security:** SOC 2 Type II; annual penetration test; vendor security review required.
- **Privacy:** customer names, addresses, phone numbers, and driver records are PII. Customs documents contain financial and commercial terms.
- **No new headcount for the pilot.** Existing staff must be able to run it.
- **Payback:** CFO expects a credible path to payback within nine months for a pilot, and a three-year view for scale.
- **Change tolerance:** the dispatch team has been burned by tools that add clicks. The COO will not approve a national rollout before a single-region pilot.
- **Vendor posture:** the CIO prefers composition over a single platform; the CFO prefers predictable unit costs over seat licenses.

## The AI question on the table

Harborline does not need a general "AI strategy." It needs a small set of decisions about where AI should change a workflow, what evidence would justify a pilot, and what it would take to operate the result safely.

Your job in this curriculum is not to build the system. Your job is to decide **whether** to build it, **what it must contain**, **what it will cost**, **how you will know it worked**, and **how you will get a decision**.
