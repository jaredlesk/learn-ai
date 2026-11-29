# From Opportunity to Pilot

A standalone, case-based curriculum for someone who wants to **find, frame, specify, evaluate, and pitch AI opportunities** — not become the engineer who builds them.

- **Core:** 12 modules × 10 hours = 120 hours across 12 weeks.
- **Optional extension:** a 30-hour pilot shadow = 150 hours across 15 weeks.
- **Format:** one HTML article per module, a no-code `project/` folder with an artifact template and rubric, and a root dashboard that derives completion from each module page.
- **Case:** Harborline Logistics, a fictional 4,200-person freight company. All data is synthetic.

This directory is a sibling of the Foundry Foundations engineering curriculum. It does not modify or depend on that curriculum. The two share a design system and a learning philosophy, but they teach different work and produce different evidence.

## Run it

```bash
cd /Users/jaredlesk/Documents/Dev/Learn/AI-Analyst
./serve.sh
# open http://localhost:8000
```

Or:

```bash
python3 -m http.server 8000
```

Opening `index.html` directly from disk works for reading, but some browsers isolate local storage per file. Use the local server if you want module completion to roll up into the dashboard reliably.

## What is here

```
AI-Analyst/
├── index.html                 overview, outcomes, schedule, progress dashboard
├── README.md                  this file
├── AUTHORING.md               lesson and artifact contract
├── serve.sh                   local static server
├── favicon.ico
├── assets/
│   ├── styles.css             shared design system
│   └── progress.js            per-module localStorage + dashboard + export/import
├── case-pack/                 Harborline Logistics: company, people, process, data, opportunities
└── lessons/
    ├── 01-opportunity-mindset/
    │   ├── lesson.html
    │   └── project/{README,TEMPLATE,RUBRIC}.md
    ├── 02-discovery-and-process/
    ├── 03-data-readiness/
    ├── 04-opportunity-scoring/
    ├── 05-solution-patterns/
    ├── 06-solution-blueprint/
    ├── 07-evidence-and-evaluation/
    ├── 08-cost-and-value/
    ├── 09-risk-and-governance/
    ├── 10-handoff-and-vendors/
    ├── 11-executive-communication/
    ├── 12-capstone/
    └── 13-pilot-shadow/
```

## The 13 modules

| # | Module | Phase | Artifact |
|---|---|---|---:|
| 01 | The Opportunity Mindset | Discover | Opportunity thesis |
| 02 | Discovery & Process Mapping | Discover | Discovery pack |
| 03 | Data Readiness & Constraints | Discover | Data readiness scorecard |
| 04 | Opportunity Scoring & Portfolio | Define | Opportunity portfolio |
| 05 | Solution Patterns & Composition | Define | Pattern selection memo |
| 06 | Solution Blueprint & Requirements | Define | Blueprint + requirements |
| 07 | Evidence & Evaluation Design | Validate | Evaluation + pilot plan |
| 08 | Cost, Value & Operating Model | Validate | Cost model + business case |
| 09 | Risk, Governance & Responsible AI | Validate | Risk register + controls |
| 10 | Handoff & Vendor Evaluation | Pitch | Handoff pack + vendor scorecard |
| 11 | Executive Communication & Change | Pitch | Executive readout + demo script |
| 12 | Capstone: The Investment Committee | Pitch | Pilot-ready package + defense |
| 13 | Pilot Shadow (optional) | Extend | Pilot observatory |

The 12 core modules total 120 hours. Module 13 is 30 hours and is optional. The dashboard counts all 150 hours, with the optional module labeled.

## The case

Harborline Logistics is a fictional freight brokerage and warehousing company. It has 3,600 customers, 14 distribution centers, 1,900 drivers, and a "no surprises" promise that its manual exception process cannot keep. The case pack contains:

- A company brief with strategy, systems, constraints, and decision rights.
- Seven stakeholder profiles with competing incentives.
- Current-state notes for exception handling, customs documents, driver support, and maintenance.
- Six synthetic discovery interviews with quotes and contradictions.
- A 23-source data inventory with owners, quality, access, and sensitivity.
- A 12-opportunity longlist.
- Three synthetic operational documents.
- Stakeholder simulation scripts, rubrics, and weak-vs-strong evidence examples.

Start with [`case-pack/README.md`](case-pack/README.md).

## Learning design

- **Problem before pattern.** Every module starts with a business decision, not a technology.
- **Evidence before demo.** A baseline, a test set, and a kill criterion precede the pilot.
- **Technical fluency, not proficiency.** You learn what to ask an engineer, not how to be one.
- **Artifacts are the portfolio.** Five artifacts plus a capstone, not six code repositories.
- **Human-in-the-loop is a design material.** The review, override, and escalation steps are specified.
- **Kill bad ideas cheaply.** Every artifact includes a stop condition and a simpler alternative.

The prompt cards are **agentic-analysis prompts**, not coding prompts. They teach you to give an AI assistant a source boundary, ask it to extract and trace evidence, steel-man the opposite case, build a scorecard or sensitivity table, draft an artifact, and verify every claim. The goal is leverage with judgment, not delegation without review.

## Progress behavior

Each module page stores a record under:

```text
ai-analyst-curriculum:v1:lesson:<id>
```

Shape:

```json
{
  "completed": true,
  "completedAt": "2026-11-28T18:00:00.000Z",
  "note": "",
  "updatedAt": "2026-11-28T18:00:00.000Z"
}
```

The root dashboard scans `.lesson-card[data-lesson-id]`, reads those records, and derives module count, hours, percent, phase meters, the next module, and the continue link. Export writes `ai-analyst-progress.json`; import accepts that format and reloads. Reset clears only the `ai-analyst-curriculum:v1:` keys.

Progress is browser- and origin-scoped. Run the local server and export before changing machines.

## What this curriculum is not

- It is not a Foundry engineering course. It does not teach Python, SDKs, provisioning, deployment, or CI/CD.
- It is not a vendor certification. Foundry capability names are used to frame questions, not to sell a product.
- It is not a substitute for legal, security, privacy, or engineering review.
- It is not based on real company data. Harborline Logistics and every number in the case pack are synthetic.

## Accuracy

Microsoft Foundry names and capabilities are based on Microsoft Learn as of late 2026. Product names, limits, pricing, and features change. Verify current details before a real decision. The case pack's numbers are invented for practice and should not be cited as market data.

## Related

The sibling engineering curriculum is at `../Foundry/`. It takes a learner from zero Azure and limited programming to CLI-driven Foundry solutions in 15 lessons and 150 hours. This analyst track is intentionally separate: same philosophy, different job.
