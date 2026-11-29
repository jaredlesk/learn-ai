# Harborline Logistics — glossary

> Synthetic case. Use this glossary to speak the business's language, not to memorize vendor terminology.

## Operations and logistics

| Term | Meaning in this case |
|---|---|
| **TMS** | Transportation management system. Holds shipment records, milestones, ETA, carrier assignment, and dispatch notes. |
| **WMS** | Warehouse management system. Holds inventory, pick/pack, and dock activity. Batch extracts only. |
| **ETA** | Estimated time of arrival. A prediction, not a commitment; the customer may treat it as one. |
| **OTIF** | On-time in full. The percentage of shipments delivered on time and complete. Harborline is at 91.2%. |
| **Exception** | A shipment that deviates from plan: late, damaged, held, missing documents, refused, or at risk. |
| **Detention** | Charges for keeping a carrier's trailer beyond the allowed time. |
| **Demurrage** | Charges for keeping freight at a port or terminal beyond the allowed time. |
| **Drayage** | Short-haul movement of containers, often between a port and a warehouse. |
| **Reefer** | Refrigerated trailer or container. Temperature-sensitive freight. |
| **POD** | Proof of delivery. A signed document or image showing the delivery was completed. |
| **LTL / FTL** | Less-than-truckload / full-truckload. Different pricing and handling models. |
| **Linehaul** | The long-distance movement between terminals, as opposed to local pickup and delivery. |
| **Accessorial** | An extra charge beyond the base rate: liftgate, detention, inside delivery, fuel, etc. |
| **Tender** | An offer of freight to a carrier. Acceptance creates a commitment. |
| **Broker** | An intermediary that arranges transportation between shippers and carriers. Harborline is a broker and a warehouse operator. |
| **3PL** | Third-party logistics provider. |
| **SLA** | Service-level agreement. A contractual commitment, often with service credits. |
| **CSAT** | Customer satisfaction score. Harborline uses a 1-5 scale. |
| **AHT** | Average handle time. The average time to resolve a contact. |
| **FCR** | First-contact resolution. The percentage of contacts resolved without a follow-up. |
| **Rework** | Work that has to be repeated because the first attempt was wrong, incomplete, or rejected. |

## Customs and trade compliance

| Term | Meaning in this case |
|---|---|
| **Commercial invoice** | The seller's document describing goods, value, currency, terms, and parties. |
| **Packing list** | The document describing quantities, weights, dimensions, and package counts. |
| **Bill of lading (BOL)** | The carrier's receipt and contract for the movement of goods. |
| **Certificate of origin** | A document certifying where goods were produced, used for duty treatment. |
| **Tariff code** | The classification code used to determine duty and restrictions. A legal determination, not a guess. |
| **Customs broker** | A licensed intermediary that files entries with customs. |
| **Entry** | The customs filing for a shipment. |
| **HTS** | Harmonized Tariff Schedule. The code system used in the United States. |
| **Classification** | Assigning a tariff code to a product. High-stakes and human-owned in this case. |
| **Audit trail** | A record of who did what, when, and why. Required for compliance changes. |
| **Data processing agreement (DPA)** | A contract governing how a vendor handles personal or confidential data. |

## AI and analytics

| Term | Meaning in this case |
|---|---|
| **Model** | A system that produces a prediction, classification, extraction, or generated text from inputs. |
| **Agent** | A model plus instructions, tools, and a loop that can take multiple steps toward a goal. |
| **Tool** | A function or API the model can call: look up a shipment, check a policy, create a draft. |
| **RAG** | Retrieval-augmented generation. Retrieve relevant documents, then generate an answer grounded in them. |
| **Knowledge base** | The curated documents or data a retrieval system searches. |
| **Prompt** | The instructions and context given to a model. |
| **Context** | The information supplied to the model for a specific task. |
| **Structured output** | A response constrained to a schema, such as JSON with defined fields. |
| **Classification** | Assigning an input to a category (severity, intent, work-order type). |
| **Extraction** | Pulling fields from unstructured content (documents, emails) into a schema. |
| **Summarization** | Condensing content while preserving the facts that matter. |
| **Human-in-the-loop** | A human reviews, approves, corrects, or overrides an AI output. |
| **Automation bias** | The tendency to trust an automated recommendation more than the evidence warrants. |
| **Hallucination** | A confident output that is not grounded in the source or is factually wrong. |
| **Guardrail** | A control that limits what a model can do or say: filters, allowlists, approval gates, schema validation. |
| **Evaluation** | A structured test of quality against defined criteria and a test set. |
| **Golden set** | A human-reviewed set of cases with known correct or acceptable outputs. |
| **Baseline** | The current performance before the change. Without it, there is no evidence of improvement. |
| **Business metric** | A measure of the outcome the business cares about: resolution time, rework, CSAT, cost per case. |
| **Model metric** | A measure of the model's behavior: accuracy, precision, recall, citation rate, latency. |
| **Pilot** | A bounded test designed to produce evidence for a scale or stop decision. |
| **Kill criteria** | Pre-agreed conditions under which the pilot stops. |
| **Unit economics** | The cost and value of one unit of work, such as one exception or one document. |
| **TCO** | Total cost of ownership: build, integrate, run, support, change, and exit. |
| **Payback** | The time it takes for benefits to cover the investment. |
| **Sensitivity analysis** | Testing how the answer changes when assumptions change. |
| **System of record** | The authoritative system for a piece of data or a decision. |
| **Data contract** | An agreement on the fields, format, quality, and ownership of data exchanged between systems. |
| **Acceptance criteria** | Testable conditions that define whether a requirement is met. |
| **UAT** | User acceptance testing. Testing with the people who will use the system. |
| **Observability** | The ability to see what the system did: logs, traces, metrics, evaluations. |
| **RBAC** | Role-based access control. Permissions assigned by role. |
| **Residual risk** | The risk that remains after controls are applied. |
| **Go/no-go** | A decision point with explicit criteria. |

## Foundry vocabulary you should recognize (not operate)

| Term | What it means for an analyst |
|---|---|
| **Microsoft Foundry** | A platform for building, evaluating, and operating AI applications with models, agents, tools, knowledge, and governance. |
| **Foundry project** | The container for an AI application's agents, connections, evaluations, and assets. |
| **Foundry Models** | A catalog of models from Microsoft, OpenAI, Anthropic, Meta, and others. Model choice is a cost, quality, and risk decision. |
| **Foundry Agent Service** | The service for creating and running agents, including prompt agents and hosted agents. |
| **Foundry IQ** | Knowledge and retrieval capabilities built on Azure AI Search, with citations and permission-aware retrieval. |
| **Toolbox / MCP** | Ways to give an agent tools and connect it to external systems. |
| **Foundry Evaluations** | Tools for testing quality, safety, and groundedness against a test set. |
| **Foundry Observability** | Tracing, monitoring, and operational visibility for AI applications. |
| **Guardrails** | Controls for content, behavior, and safety. |
| **Control plane** | The management layer for identity, policy, networking, and governance. |
| **Prompt agent** | An agent defined by instructions and a model, without custom hosted code. |
| **Hosted agent** | An agent packaged as a container and hosted by the platform. |
| **Evaluation dataset** | The cases used to test an AI application. |
| **Trace** | A record of the steps an AI application took, including model calls and tool use. |

> Foundry capabilities evolve. Use this glossary to ask better questions, not to make procurement commitments. Verify names and limits against current Microsoft documentation before a real decision.
