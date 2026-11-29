# Harborline Logistics — synthetic sample documents

> Synthetic case. These documents are invented. They contain no real people, companies, addresses, or account numbers. Use them for extraction, triage, and communication practice.

## Document 1 — Exception email from a carrier

```text
From: dispatch@northpass-carrier.example
To: exceptions@harborline.example
Cc: tbrooks@harborline.example
Sent: Tuesday, October 14, 2026 4:12 AM
Subject: RE: PRO 8842 / SEA-PDX / reefer / delayed

Tasha,

Unit 4471 is down at the carrier's shop in Tacoma. Coolant leak. Shop opens at 6.
We are trying to transload to unit 4480, but the driver is out of hours
until 09:00. Best case is a 6-hour delay. Worst case is tomorrow morning.

The customer's portal still shows the original 10:30 delivery. Please
advise. The load is 12 pallets of refrigerated dairy; temp is holding at
38F but the reefer unit is cycling.

— Dave M.
Northpass Carrier Dispatch
Reference: NP-4471-1014
```

**Shipment context (from TMS):**

- PRO 8842
- Customer: Cascade Peak Grocers (Tier 1, SLA: proactive update within 30 minutes, resolution plan within 4 hours)
- Origin: Seattle, WA
- Destination: Portland, OR
- Original ETA: October 14, 10:30 AM
- Commodity: refrigerated dairy
- Trailer: 4471
- Driver: not shown in TMS
- Last TMS event: departed Seattle at 3:05 AM
- Current TMS ETA: October 14, 10:30 AM (not updated)
- Exception severity (current rule): high-value customer, temperature-sensitive, 6+ hour potential delay

## Document 2 — Customs packet cover note

```text
From: imports@cascade-grocers.example
To: customs@harborline.example
Sent: Monday, October 13, 2026 2:48 PM
Subject: Entry 7781-US / 3 pallets / commercial invoice + packing list

Priya,

Attached are the commercial invoice and packing list for the shipment
arriving at SEA on Wednesday. The certificate of origin is coming from
the supplier separately. The invoice total is EUR 18,450. The packing
list says 42 cartons, but the invoice says 40. I think the packing list
is right — the supplier added two sample cartons.

The tariff code on the invoice is 2106.90.99. The supplier used the same
code last time, but the broker questioned it. Can you confirm before we
file? We need to avoid another hold.

— Jordan K.
Cascade Peak Grocers — Import Operations
```

**Commercial invoice (excerpt, synthetic):**

| Field | Value |
|---|---|
| Invoice number | CG-2026-1044 |
| Invoice date | October 10, 2026 |
| Shipper | Alpine Specialty Foods GmbH, Zurich, Switzerland |
| Consignee | Cascade Peak Grocers, Portland, OR |
| Country of origin | Switzerland |
| Terms | FOB Zurich |
| Currency | EUR |
| Total value | EUR 18,450.00 |
| Line items | 40 cartons, assorted preserved foods |
| Tariff code | 2106.90.99 |
| Gross weight | 620 kg |
| Net weight | 580 kg |

**Packing list (excerpt, synthetic):**

| Field | Value |
|---|---|
| Packing list number | ASF-PL-8891 |
| Invoice reference | CG-2026-1044 |
| Cartons | 42 |
| Gross weight | 641 kg |
| Net weight | 598 kg |
| Notes | 2 cartons of samples, no commercial value |

**TMS context:**

- Entry: 7781-US
- Mode: ocean freight
- Arrival: Seattle, October 15
- Broker: Cascadia Customs Brokers (portal, no API)
- Prior classification: 2106.90.99, cleared twice in 2025
- Compliance note: a misclassification penalty can reach $10K; a hold adds 1-3 days and detention cost.

## Document 3 — Driver email about per diem

```text
From: maria.lopez.driver@example.com
To: driversupport@harborline.example
Sent: Sunday, October 12, 2026 7:36 PM
Subject: Per diem for Boise layover

Hi,

I was stuck in Boise Friday night because the customer rejected the
delivery. I slept in the truck and bought dinner. The app says my per
diem is $65, but the pay statement shows $40. The policy page says $65
for "unplanned overnight" and $40 for "planned layover." This was not
planned. Can you fix it?

Also, the app still says the load is "in transit." It was delivered
Saturday morning. I uploaded the POD.

Thanks,
Maria Lopez
Driver ID: 11842
Load: PRO 9017
```

**Policy excerpts (synthetic, from the knowledge base):**

- **Per diem — planned layover:** $40 per night when the layover is scheduled at least 24 hours in advance.
- **Per diem — unplanned overnight:** $65 per night when the driver cannot complete the route due to a customer rejection, weather, or equipment failure.
- **Receipts:** receipts are required for the $65 rate; the $40 rate does not require receipts.
- **Pay disputes:** driver support can correct a per diem if the load record supports the unplanned status; otherwise, escalate to payroll.
- **POD:** proof of delivery must be uploaded within 24 hours; the app may lag by one business day.

**TMS context:**

- Load PRO 9017
- Customer: high-volume retail account
- Delivery appointment: Friday, October 10, 4:00 PM
- Customer rejection: Friday, October 10, 5:20 PM (reason: trailer not at the correct dock)
- Re-delivery: Saturday, October 11, 9:10 AM
- POD uploaded: Saturday, October 11, 9:22 AM
- Dispatch note: "customer rejected; driver held overnight; rescheduled AM"
- Pay statement: $40 per diem, processed October 12

## How to use these documents

- **For discovery:** What questions would you ask about the gap between the TMS, the email, and the customer portal?
- **For extraction:** What fields would you extract, and which ones require page-level citations?
- **For evaluation:** What is a "correct" output for each document? Where is the ground truth ambiguous?
- **For risk:** What is the worst plausible error in each document, and who would be harmed?
- **For communication:** Draft the customer update, the compliance response, and the driver reply. What must a human check before sending?
