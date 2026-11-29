# Authoring guide — From Opportunity to Pilot

This document is the contract for every lesson in the AI-Analyst curriculum. It exists so twelve modules written at different times still feel like one program.

## What this curriculum is

A 12-module core (120 hours) plus an optional 30-hour pilot shadow (150 hours total) for a person who will **analyze, frame, specify, evaluate, and pitch AI opportunities** — not build the systems.

The learner is not becoming a software engineer. They are becoming the person who can:

- Find and frame a business problem worth solving with AI.
- Map the process and test the data.
- Choose the right solution pattern and compose the human role.
- Design the evidence, cost, and risk case.
- Hand off to a build team and evaluate vendors.
- Get a decision from executives.

The artifacts are the portfolio. There is no code requirement.

## Folder contract

```
AI-Analyst/
├── index.html
├── README.md
├── AUTHORING.md
├── serve.sh
├── favicon.ico
├── assets/
│   ├── styles.css
│   └── progress.js
├── case-pack/
│   └── *.md
└── lessons/
    └── NN-slug/
        ├── lesson.html
        └── project/
            ├── README.md       starter brief for the artifact
            ├── TEMPLATE.md     fill-in structure for the artifact
            └── RUBRIC.md       artifact-specific assessment rubric
```

Every lesson folder must have exactly one `lesson.html` and one `project/` folder with the three files above. The project folder is the learner's workspace; the templates are starting points, not the deliverable.

## Required HTML skeleton

```html
<!doctype html>
<html lang="en" data-lesson-id="05" data-lesson-hours="10">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Lesson 05 · Solution Patterns &amp; Composition — From Opportunity to Pilot</title>
  <meta name="description" content="...">
  <link rel="icon" href="../../favicon.ico">
  <link rel="stylesheet" href="../../assets/styles.css">
</head>
<body class="phase-2">
  <header class="topbar">...</header>

  <main>
    <section class="lesson-hero">
      <div class="lesson-hero__inner">
        <a class="back-link" href="../../index.html">← All modules</a>
        <div class="lesson-hero__meta">
          <span class="phase-tag phase-2">Phase 2 · Define</span>
          <span class="pill">10 h</span>
          <span class="status-chip" data-lesson-chip>Not started</span>
        </div>
        <h1>Solution Patterns &amp; Composition</h1>
        <p class="lesson-hero__lede">...</p>
        <div class="lesson-facts">
          <div><span>Artifact</span><strong>Pattern selection memo</strong></div>
          <div><span>Case</span><strong>Harborline Logistics</strong></div>
          <div><span>Decision</span><strong>Which pattern, and why not a simpler one?</strong></div>
        </div>
      </div>
    </section>

    <div class="lesson-layout">
      <aside class="toc">... ten links ...</aside>
      <article class="lesson-body">
        <section id="why">...</section>
        <section id="model">...</section>
        <section id="concepts">...</section>
        <section id="foundry">...</section>
        <section id="check">...</section>
        <section id="project">...</section>
        <section id="agent">...</section>
        <section id="ship">...</section>
        <section id="reflect">...</section>
        <section id="resources">...</section>

        <div data-status-mount></div>
      </article>
    </div>

    <nav class="lesson-nav" aria-label="Module navigation">...</nav>
  </main>

  <footer class="site-footer">...</footer>
  <script src="../../assets/progress.js"></script>
  <script>
    AnalystProgress.mountLesson({
      id: '05',
      title: 'Solution Patterns & Composition',
      hours: 10
    });
  </script>
</body>
</html>
```

Notes:

- `<html data-lesson-id>` and `<body class="phase-N">` must agree with the lesson's phase.
- `[data-lesson-chip]` is required for the status chip; `[data-status-mount]` is required exactly once.
- The inline script must call `AnalystProgress.mountLesson`, not `FoundryProgress`.
- Do not add a second progress mount or a second status chip.
- Use the same topbar/footer/nav patterns as the index and Lesson 01.

## The ten sections

| ID | Purpose | Must include |
|---|---|---|
| `why` | The business failure this module prevents | A concrete failure story, the decision the learner will be able to make, and why it matters in an internship |
| `model` | The mental model / framework | A one-sentence model, a diagram or flow, and a "how to use it" walkthrough |
| `concepts` | The vocabulary and distinctions | 6-12 concept cards, each with a definition and a "what it is not" or "failure mode" line |
| `foundry` | Where Microsoft Foundry fits | A composition map: business pattern → Foundry capability → questions to ask. No provisioning labs, no SDK code, no claims that Foundry guarantees an outcome |
| `check` | Comprehension | 5 `<details class="quiz">` questions with answers and explanations |
| `project` | The artifact brief | Scenario, artifact, milestones, Must/Should/Stretch, acceptance checklist, and a link to `project/TEMPLATE.md` |
| `agent` | AI-assisted analysis | 6 prompt cards, one each tagged Frame, Research, Challenge, Draft, Model, Review. Every card has a prompt, "Why it works," and "Verify" |
| `ship` | The definition of done | A `.checklist` with 6-10 testable items and a short "what good looks like" paragraph |
| `reflect` | Stakeholder defense | 5-7 questions a CFO/COO/compliance/IT reviewer would ask, plus a 90-second readout prompt |
| `resources` | Further reading | 4-8 verified links with a one-line note on why each is useful |

### Section standards

- **Length:** 1,800-2,600 words of body prose, excluding prompts and tables. Enough to teach, not enough to pad.
- **Evidence:** Every case number must match the case pack. If you introduce a new number, label it `[assumption]` and say how to validate it.
- **Voice:** Direct, practical, second person. "You are the analyst." No "we" unless referring to the learner and a team.
- **No code:** No Python, no SDKs, no CLI installation. ASCII diagrams, tables, and Markdown templates are fine.
- **No vendor pitch:** Foundry is a composition map, not a product to sell. Mention capabilities; do not claim a demo proves value.
- **No invented facts:** If a Foundry capability is uncertain, use "ask an engineer" or link to Microsoft Learn. Do not invent limits, prices, or SLAs.
- **No real data:** The case is synthetic. Do not add real customer names, real documents, or real personal data.

## Prompt card standard

Six cards per lesson. Tags, in order:

1. **Frame** — define the decision, scope, and what would change it.
2. **Research** — extract and synthesize evidence from the case pack.
3. **Challenge** — red-team the current thinking; steel-man the opposite.
4. **Draft** — produce or improve the artifact.
5. **Model** — build a scorecard, cost model, sensitivity table, or test set.
6. **Review** — critique against the rubric or a stakeholder's objections.

Each card:

```html
<div class="prompt-card">
  <div class="prompt-card__head">
    <span class="prompt-card__tag">Challenge</span>
    <button class="copy-btn" type="button" data-copy>Copy prompt</button>
  </div>
  <pre>Act as the CFO. Using only the attached thesis, list the five assumptions that would change your funding decision. For each, give the evidence you would accept and the threshold that would make you say no. Do not invent numbers; mark missing data as [assumption].</pre>
  <p class="prompt-card__why"><strong>Why it works.</strong> It turns a general critique into decision-relevant thresholds, which is what a real funding review demands.</p>
  <p class="prompt-card__check"><strong>Verify.</strong> Each assumption maps to a line in the artifact, and each threshold is specific enough to test in a pilot.</p>
</div>
```

Rules for prompts:

- Give the AI a role, a source boundary ("use only the case pack and the attached artifact"), an output format, and a verification step.
- Require citations, quotes, or page references where the output could hallucinate.
- Require `[assumption]` labels for missing numbers.
- At least two prompts per lesson must explicitly ask the AI to argue **against** the learner's current recommendation.
- At least one prompt must ask the AI to produce a **source log** or trace every claim.
- No prompt should ask the AI to "write the whole deliverable" without a structure, evidence, and review step.

## Project folder standards

### `README.md`

A short starter brief:

- The artifact and the decision it supports.
- The case materials to use.
- The commands or steps (no code; "open the template, complete sections...").
- The definition of done.
- The rules (synthetic data, source every number, label assumptions, human review).

### `TEMPLATE.md`

A fill-in structure with headings, tables, and prompts. It must be usable as-is. Include:

- A header for the artifact owner, date, version, and decision.
- The required sections for that artifact.
- Placeholders like `[source: ...]`, `[assumption: ...]`, `[decision: ...]`.
- A source log and an assumption log at the end.
- A "what would change my mind" section.

### `RUBRIC.md`

A compact artifact-specific rubric:

- 5 rows, one per criterion (problem framing, data/feasibility, composition, value/cost/risk, communication).
- Columns: criterion, proficient evidence, red flag.
- A "must-pass" line for any non-negotiable (e.g., human approval, sourced numbers, kill criteria).

## Index requirements

`index.html` is the only HTML at the root. It must include:

- A hero with the program promise, total hours (150 = 120 core + 30 optional), module count (13), and artifact count.
- Seven outcomes.
- A progress dashboard with stat tiles, overall meter, five phase meters, continue link, and export/import/reset.
- The analyst role and the "what you will not do" boundary.
- The composition map (business pattern → Foundry capability → analyst question).
- The five design principles.
- A 15-week schedule (12 core + 3 optional).
- Phase sections with 13 lesson cards, each with `data-lesson-id`, `data-hours`, `data-phase`, `data-complete`, a `[data-lesson-status]` mount, a project label, and a link.
- The portfolio table (5 artifacts + capstone + optional pilot observatory).
- The case pack description.
- Assessment and stakeholder simulation description.
- Setup and progress instructions.
- Interview mapping.
- Accuracy and synthetic-case disclaimers.

Lesson card example:

```html
<article class="lesson-card" data-lesson-id="05" data-hours="10" data-phase="2" data-complete="false">
  <div class="lesson-card__top">
    <span class="lesson-card__num">M05</span>
    <span class="pill">10 h</span>
    <span data-lesson-status><span class="status-chip">Not started</span></span>
  </div>
  <h3><a href="lessons/05-solution-patterns/lesson.html">Solution Patterns &amp; Composition</a></h3>
  <p>Choose the pattern before the product: classify, extract, summarize, retrieve, agent, or copilot — and design the human check.</p>
  <div class="lesson-card__project"><span>Artifact</span><code>pattern-selection</code></div>
</article>
```

## The 13 modules

| # | Folder | Title | Phase | Hours | Artifact |
|---|---|---|---|---|---:|---|
| 01 | `01-opportunity-mindset` | The Opportunity Mindset | 1 Discover | 10 | Opportunity thesis |
| 02 | `02-discovery-and-process` | Discovery & Process Mapping | 1 Discover | 10 | Discovery pack |
| 03 | `03-data-readiness` | Data Readiness & Constraints | 1 Discover | 10 | Data readiness scorecard |
| 04 | `04-opportunity-scoring` | Opportunity Scoring & Portfolio | 2 Define | 10 | Opportunity portfolio |
| 05 | `05-solution-patterns` | Solution Patterns & Composition | 2 Define | 10 | Pattern selection memo |
| 06 | `06-solution-blueprint` | Solution Blueprint & Requirements | 2 Define | 10 | Blueprint + requirements |
| 07 | `07-evidence-and-evaluation` | Evidence & Evaluation Design | 3 Validate | 10 | Evaluation & pilot plan |
| 08 | `08-cost-and-value` | Cost, Value & Operating Model | 3 Validate | 10 | Cost model + business case |
| 09 | `09-risk-and-governance` | Risk, Governance & Responsible AI | 3 Validate | 10 | Risk register + governance checklist |
| 10 | `10-handoff-and-vendors` | Handoff & Vendor Evaluation | 4 Pitch | 10 | Handoff pack + vendor scorecard |
| 11 | `11-executive-communication` | Executive Communication & Change | 4 Pitch | 10 | Executive readout + demo script |
| 12 | `12-capstone` | Capstone: The Investment Committee | 4 Pitch | 10 | Pilot-ready capstone package |
| 13 | `13-pilot-shadow` | Pilot Shadow (optional) | 5 Extend | 30 | Pilot observatory |

The core is 12 modules = 120 hours. The optional pilot shadow adds 30 hours for 150 total.

## Accuracy anchors

Use these as the factual baseline. Do not invent beyond them.

- **Microsoft Foundry** unifies models, agents, tools, and knowledge with enterprise capabilities: tracing, monitoring, evaluations, RBAC, networking, policy. It is a platform, not a single model.
- **Foundry resource / project:** a Foundry resource (`Microsoft.CognitiveServices/accounts`, kind `AIServices`) contains projects; projects contain agents, tools, connections, and evaluation assets.
- **Foundry Models:** a catalog of models from Microsoft, OpenAI, Anthropic, Meta, and others. Model choice is a quality, cost, latency, and risk decision.
- **Foundry Agent Service:** supports prompt agents, voice-based prompt agents, and hosted agents. Agents can use tools, knowledge, and workflows.
- **Foundry IQ:** knowledge and retrieval built on Azure AI Search, including knowledge bases, knowledge sources, agentic retrieval, citations, and permission-aware retrieval.
- **Toolbox / MCP:** mechanisms for giving agents tools and connecting external systems.
- **Foundry Evaluations:** evaluation of quality, safety, and groundedness against test sets.
- **Foundry Observability:** tracing, monitoring, and operational visibility.
- **Guardrails and control plane:** content controls, RBAC, policy, networking, and management.
- **Project endpoint format:** `https://<resource>.services.ai.azure.com/api/projects/<project>` (for engineering reference; the analyst does not provision).
- **RBAC roles:** Foundry Agent Consumer, Foundry User, Foundry Project Manager, Foundry Account Owner, Foundry Owner. Role names have changed over time; role IDs are stable. Do not claim a role name without checking current docs.
- **CLI provisioning:** the analyst does not run `az` or `azd`. If a lesson references provisioning, frame it as an engineering dependency and link to Microsoft Learn.
- **Azure for Students:** $100 credit, 12 months, no credit card, 18+, full-time enrollment verification. Not required for this track.
- **GitHub Models:** retired July 30, 2026. Do not reference it as available.
- **Foundry Skill:** an optional engineering aid installed in Claude Code or Copilot CLI. The analyst may use it to ask better questions, but the curriculum does not require it.

## Build-time checks

Before a lesson is considered done:

- [ ] Folder name, `data-lesson-id`, body phase, and index card agree.
- [ ] All ten section IDs appear in order.
- [ ] TOC has ten links and matches the headings.
- [ ] Exactly one `[data-status-mount]` and one `[data-lesson-chip]`.
- [ ] `AnalystProgress.mountLesson` is called with the right id, title, and hours.
- [ ] 6 prompt cards with tags Frame, Research, Challenge, Draft, Model, Review, each with `data-copy`, "Why it works," and "Verify."
- [ ] 6+ concept cards.
- [ ] 5 quiz questions.
- [ ] 4+ external resources with verified links.
- [ ] Must/Should/Stretch requirements.
- [ ] Timeline milestones sum to the lesson hours.
- [ ] Acceptance checklist.
- [ ] `project/README.md`, `project/TEMPLATE.md`, `project/RUBRIC.md` exist.
- [ ] No placeholders like `TODO`, `TBD`, `Lorem`, `[insert`.
- [ ] No stale Foundry-track names (`Contoso`, `claims-copilot`, `loop-lab`, `FoundryProgress`).
- [ ] No real personal data; synthetic case only.
- [ ] All local links resolve; all external links return 200.
- [ ] Page renders in Chrome with no console errors; status card works.

## The standard to hit

A learner should be able to open any lesson, read it in 45-60 minutes, spend 8-9 hours on the artifact, and come out with a document they would be willing to put in front of a manager. If the lesson is entertaining but the artifact is vague, the lesson failed.
