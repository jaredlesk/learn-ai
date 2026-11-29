# Harborline Logistics — discovery interview transcripts

> Synthetic case. These transcripts are invented for practice. They contain repetition, contradiction, and opinion — as real interviews do. Do not treat a single quote as a fact. Label what is a claim, what is a metric, and what is an assumption.

## Interview 1 — Tasha Brooks, Dispatch Team Lead

**Interviewer:** Walk me through the last exception you handled.

**Tasha:** It was a reefer load from Seattle to Boise. The TMS said it would make the delivery window. The carrier emailed at 4:10 a.m. and said the trailer was down for a coolant leak. The customer's portal still showed on time. So I had three versions of the truth and one customer who was going to call at 7.

**Interviewer:** What did you do?

**Tasha:** I called the carrier. No answer. I emailed the account manager. I updated the TMS note. Then I called the customer and told them what I knew, which was not much. That's the job. You become the explanation layer.

**Interviewer:** How often does that happen?

**Tasha:** The disagreement? Every day. Maybe a third of the exceptions. The TMS is the source of truth, except when it isn't. The carrier knows more about the truck. The customer portal knows less than everybody. We reconcile it by hand.

**Interviewer:** What takes the most time?

**Tasha:** Copying. I read the email, I copy the reference number, I paste it into the TMS. I write the same update in three places. The shift handoff is a Google Doc that nobody trusts. And the escalation rules are in a PDF that changed last year. I have a cheat sheet taped to my monitor. Tasha's cheat sheet is more current than the SOP.

**Interviewer:** If you had a tool that drafted the customer update, what would it need?

**Tasha:** It would need to show me why. If it says "the carrier is delayed," I need the email. If it says "the customer is high-value," I need the account tier. If it's wrong, I need to fix it before it goes out. And it can't make me open another tab. If it makes me check two systems, it's not helping.

**Interviewer:** What would make you stop using it?

**Tasha:** If it's slow. If it hides the source. If it sends something to a customer without me seeing it. If it watches my keystrokes and my manager uses that in my review. We had a chatbot last year that told a driver the wrong per-diem. Drivers still bring that up.

**Interviewer:** What does success look like?

**Tasha:** I get through the queue without overtime. The customer hears from us before they call. The handoff is accurate. And I can take a lunch.

## Interview 2 — Marcus Chen, VP Customer Service

**Interviewer:** Where does the customer experience break?

**Marcus:** The second late update. The first delay is an event. The second delay is a broken promise. Customers forgive weather. They don't forgive silence. We promise proactive updates, but only about 40% of exception shipments get one before the customer calls. The dispatchers are doing their best. They don't have time.

**Interviewer:** What do customers call about?

**Marcus:** "Where is my shipment?" That's 35% of our volume. Another 20% is exception-related. The agents can see the CRM and the TMS, but they can't see the carrier email. So they call dispatch. Dispatch is already underwater. The customer hears a version of the truth that is 20 minutes old.

**Interviewer:** Would you use an AI assistant for customer updates?

**Marcus:** I would use it to draft. I would not let it send. The customer relationship is ours. If the model sends a confident wrong ETA, we lose the account. I need an escalation path for anger, for high-value accounts, and for anything involving a claim.

**Interviewer:** What would you measure?

**Marcus:** Repeat calls within 48 hours. First-contact resolution. CSAT. And the percentage of exception shipments with a proactive update before the customer calls. Not "agent productivity." I don't want agents rushing people off the phone to hit a number.

**Interviewer:** What about headcount?

**Marcus:** I'm not trying to cut the team. I have 40 agents and 2,400 calls a day. If the tool deflects the "where is my shipment" calls, the agents can handle the complex ones. That's a better job. But if finance uses this to cut heads, the team will sabotage it. You need to be honest about that.

**Interviewer:** What would make this fail?

**Marcus:** A bot on the website that can't escalate. A tool that makes the agent copy information into another system. A pilot that only measures the model's accuracy and not the customer's experience. And a rollout that skips the frontline.

## Interview 3 — Priya Nair, Director of Customs Compliance

**Interviewer:** What is the hardest part of customs document review?

**Priya:** The documents disagree. The invoice says one value, the packing list says another, the bill of lading has a different weight. The customer sends a scan that is rotated 90 degrees. We catch most of it. But 18% of packets have an exception, and every one of them is a delay.

**Interviewer:** Where could AI help?

**Priya:** Extraction and completeness. Read the documents, pull the fields, tell me what is missing or inconsistent. Cite the page. That would save time. Classification is different. A tariff code is a legal determination. A confident wrong code is worse than a slow correct one. I need a human to approve any code.

**Interviewer:** What would you need to see before a pilot?

**Priya:** Where the data goes. Who can see it. How long it is retained. Whether the vendor trains on our documents. The audit trail. The correction process. And a test on documents we have already reviewed, so I can see the error rate. Not a demo on five clean invoices.

**Interviewer:** What about the broker portal?

**Priya:** There is no API. Someone re-keys the data. If the tool extracts the fields but we still re-key them, we have added a step. You have to design the handoff, not just the extraction.

**Interviewer:** What would make you say no?

**Priya:** A model that invents a tariff code. A vendor that wants to send documents to a consumer chatbot. A workflow with no human sign-off. A retention policy that says "forever." Or a pilot that starts before legal reviews the data processing agreement.

## Interview 4 — Sam Patel, CIO

**Interviewer:** What is your read on the data?

**Sam:** The data exists. It is not in one place. TMS events are available through an API. The exception mailbox is an Outlook shared mailbox with 18 months of history and no retention policy. Dispatch notes are free text in the TMS, which means they are both valuable and unreliable. The call transcripts cover about 30% of calls and live with a vendor. The SOPs are in SharePoint, and half of them are older than the process.

**Interviewer:** Can we build a pilot?

**Sam:** Yes, if we scope it. One region. Read-only access to TMS events and the exception mailbox. No customer PII in the prompt logs. A named data owner. A vendor security review. An exit plan. If the pilot needs to write back to the TMS, that is a different project with a different review.

**Interviewer:** What do vendors usually get wrong?

**Sam:** They assume the data is clean. They assume the customer will give them a data dump. They assume the model is the hard part. The model is the easy part. The integration, identity, and support model are the hard part. And they never tell you how to leave.

**Interviewer:** What would you ask an AI vendor in a technical review?

**Sam:** Where does the data live? Is it copied or queried? What identity does the service use? How do we revoke access? What is logged? Can we swap the model? What is the latency? What happens during an outage? Who supports it at 2 a.m.? What is the exit cost? If they can't answer those, the demo doesn't matter.

**Interviewer:** What about Foundry?

**Sam:** I'm not committing to a platform yet. I want the pilot to prove the workflow. If Foundry gives us identity, evaluation, and observability without a data copy, it is a candidate. But I don't want a pilot that is really a platform migration. Show me the composition, not the logo.

## Interview 5 — Karen Liu, CFO

**Interviewer:** What would make you fund an AI pilot?

**Karen:** A unit cost I believe, a baseline I trust, and a payback inside nine months. I don't fund "transformation." I fund a bounded change with a measurable outcome and a kill date.

**Interviewer:** What is the current cost per exception?

**Karen:** Finance says $18 fully loaded. I would challenge that. It includes labor and overtime, but I am not sure it includes rework or the customer service calls. If the pilot reduces dispatch time but moves the work to customer service, the savings are fictional. You need to follow the work.

**Interviewer:** What is the benefit?

**Karen:** Faster resolution, fewer repeat calls, fewer service credits, and maybe retention. Retention is real but hard to attribute. I will accept a range if the assumptions are explicit. I will not accept a single number with no sensitivity.

**Interviewer:** What would make you kill it?

**Karen:** If the pilot needs 30% adoption to break even and only 10% of dispatchers use it. If the vendor's price is per seat and the seat count grows. If the model cost is unpredictable at peak. If the benefits are all "hours saved" that never show up in the budget. And if the team cannot tell me what they would stop doing.

**Interviewer:** What do you want in the business case?

**Karen:** One page. The decision, the cost per case, the benefit, the payback, the top three assumptions, the sensitivity, the risk, and the ask. If I have to read 40 slides to find the number, you have already lost.

## Interview 6 — Elena Ruiz, COO

**Interviewer:** What is your priority for the pilot?

**Elena:** Prove the workflow in one region. The Pacific Northwest has the highest exception volume and the most experienced dispatchers. If it works there, we can talk about scaling. If it doesn't, we stop. I want a kill date before we start.

**Interviewer:** What does "work" mean?

**Elena:** Response time down, rework down, proactive updates up, and dispatchers say it helps. I also want to see what happens when the model is wrong. A demo that only shows the happy path is theater.

**Interviewer:** What is your biggest fear?

**Elena:** Another pilot that becomes a permanent science project. The chatbot was a lesson. We bought a tool, the drivers hated it, and we kept paying for it for a year. I want a named owner, a run plan, and a decision date. And I want the frontline in the design. If Tasha's team doesn't use it, it doesn't work.

**Interviewer:** What would you tell the board?

**Elena:** That we are testing one workflow with clear evidence, not betting the company on AI. If it works, we scale. If it doesn't, we learned something cheap. That is a good story either way.

## Contradiction map

Use this to practice synthesis. These are not necessarily errors; they are different views of the same system.

| Topic | What one person says | What another says | What to verify |
|---|---|---|---|
| Source of truth | Tasha: "The TMS is the source of truth, except when it isn't." | Sam: "Dispatch notes are free text and unreliable." | Which fields are trusted, by whom, for which decision? |
| Proactive updates | Marcus: about 40% of exception shipments get one before the customer calls. | Elena: "We promise proactive updates." | Measure the actual rate by customer tier and exception type. |
| Cost per exception | Karen: $18 fully loaded, but may omit rework and customer service. | Finance estimate includes labor and overtime. | Build a cost model that follows the work end to end. |
| AI readiness | Elena: "Prove the workflow." | Sam: "The model is the easy part." | Separate workflow proof from platform choice. |
| Customer communication | Marcus: draft, don't send. | Tasha: "I need to fix it before it goes out." | Both imply human approval; design the approval step. |
| Data access | Sam: TMS API available. | Priya: broker portal has no API. | Map each system separately. |
| Value | Karen: hard benefits only. | Marcus: retention and CSAT matter. | Present hard and soft benefits separately. |
