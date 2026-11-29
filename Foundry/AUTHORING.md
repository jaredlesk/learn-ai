# Authoring standard — Foundry Foundations lessons

This file keeps the fifteen lessons structurally identical so the progress
engine, the table of contents, and the visual system work everywhere. Read
`lessons/01-mental-model/lesson.html` before writing a new lesson; it is the
reference implementation.

## Folder contract

```
lessons/<NN-slug>/
├── lesson.html          # the article + project brief + completion control
└── project/
    └── README.md        # the build brief; the learner replaces it
```

Every lesson folder must exist for the root `index.html` to link correctly.
Do not put solution code in `project/` — only the starter README.

## Required page skeleton

```html
<!DOCTYPE html>
<html lang="en" data-lesson-id="07" data-lesson-hours="10">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Lesson 07 · Title · Foundry Foundations</title>
  <meta name="description" content="One sentence.">
  <link rel="stylesheet" href="../../assets/styles.css">
</head>
<body class="phase-3">
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="topbar">...</header>
  <main id="main" class="lesson-shell">
    <header class="lesson-hero phase-3">
      <div class="wrap">
        <div class="crumbs">...</div>
        <div class="lesson-hero__meta">
          <span class="phase-tag">Phase 3 · Azure &amp; Microsoft Foundry</span>
          <span class="pill">10 hours</span>
          <span class="status-chip" data-lesson-chip>Not started</span>
        </div>
        <h1>Title</h1>
        <p class="lede">...</p>
        <div class="lesson-hero__facts">...</div>
      </div>
    </header>
    <div class="wrap lesson-layout">
      <aside class="toc">...</aside>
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
        <nav class="lesson-nav">...</nav>
      </article>
    </div>
  </main>
  <footer class="site-footer">...</footer>
  <script src="../../assets/progress.js"></script>
  <script>
    FoundryProgress.mountLesson({ id: '07', title: 'Title', hours: 10 });
  </script>
</body>
</html>
```

The body phase class (`phase-1` … `phase-5`) is required. It supplies the
`--phase`, `--phase-ink`, `--phase-wash`, and `--phase-track` variables used by
timelines, callouts, tags, and meters throughout the article.

## Required sections (ids and order)

| id | Content |
|---|---|
| `why` | Why the lesson exists, in 2–3 paragraphs. Name the failure mode it prevents. |
| `model` | The mental model first. One primary idea, an analogy, a diagram, and the consequences. |
| `concepts` | 6–10 terms in a `<dl class="concept-grid">` with `<div class="concept"><dt>…</dt><dd>…</dd></div>`. |
| `foundry` | How this maps to Microsoft Foundry. Name exact current products and link Microsoft Learn. |
| `check` | 5 questions in `<div class="quiz">` using `<details><summary>…</summary><p>…</p></details>`. |
| `project` | Scenario, what to build, requirements, time-boxed milestones, acceptance criteria, proof, stuck list. |
| `agent` | 5–8 prompt cards plus a rule about when *not* to delegate. |
| `ship` | Commit/README/test checklist. |
| `reflect` | 3 written questions + a 90-second demo script + interview connection. |
| `resources` | 4–8 links, Microsoft Learn first, then official docs. |

The TOC must link to all ten ids, in order.

## Component vocabulary

Use these existing classes; do not invent new ones unless the shared stylesheet
already covers the need.

- Hero meta: `.phase-tag`, `.pill`, `.status-chip[data-lesson-chip]`
- Facts row: `.lesson-hero__facts > div > span + strong`
- Section head: `<h2>`, `<h3>`
- Callouts: `.callout` plus `--tip`, `--warn`, `--danger`, `--foundry`
  (label: `<span class="callout__label">…</span>`)
- Diagram: `.diagram`, `.flow`, `.flow__node` (+ `--model`, `--tool`, `--data`),
  `.flow__arrow`, `.flow--col`, `.flow--loop`, `<figcaption>`
- ASCII: `<pre class="ascii">…</pre>`
- Concept cards: `.concept-grid` + `.concept`
- Tables: wrap in `.table-wrap`; use `.table-strong`, `.table-num` where useful
- Requirements: `.req` + `.req__item` + `.req__badge--must|should|stretch`
- Milestones: `<ul class="timeline">` + `<span class="timeline__time">0:45</span>`
- Acceptance: `<ul class="checklist">` (add `checklist--done` only for evidence already done)
- Prompt cards: `.prompt-card` with `__head`, `__tag`, `copy-btn[data-copy]`,
  `<pre>`, `__why`, `__check`
- Quiz: `.quiz` + `<details>`
- Resources: `.resource-list`
- Status control: exactly one `<div data-status-mount></div>` before the lesson nav
- Lesson nav: `.lesson-nav` with previous/next links

## Content standards

- **Mental model first.** The article explains the idea before naming products.
  Product names are evidence, not the structure of the lesson.
- **One primary idea per lesson.** If you cannot state it in one sentence, cut.
- **Explain the failure mode.** Every concept earns its place by preventing a
  specific mistake: loops that never stop, prompts that leak secrets, RAG that
  cites the wrong paragraph, evals that flatter the model.
- **Concrete over comprehensive.** Prefer one worked example to five bullet
  lists. Prefer a real command to a description of a command.
- **No invented syntax.** If a CLI flag or SDK method is not in the brief or a
  linked Microsoft Learn page, do not state it as fact. Say “check `--help`”
  or link the page.
- **Current names.** Microsoft Foundry (not Azure AI Foundry), Foundry Models,
  Foundry Agent Service, Foundry IQ, Toolbox, Foundry control plane,
  `azure-ai-projects` 2.x, `azd ai`. Mention legacy names only when explaining
  the transition.
- **Reality check.** Add one `.callout--foundry` or `.callout--warn` noting that
  preview status, SDK versions, and role names change, and pointing to the
  linked docs. Do not bury this at the bottom.
- **Security and cost are not an appendix.** Every project that touches a cloud
  or a model names its secrets, permissions, spend caps, and failure behavior.
- **Voice.** Direct, second person, practical, no hype. Short paragraphs.
  Define a term the first time it appears. Never use “simply,” “just,” or
  “obviously.”

## Prompt-card standard

Each card must have:

1. A tag that names the move: `Plan`, `Build`, `Debug`, `Test`, `Review`,
   `Explain`, `Document`, or `Design`.
2. A prompt that a real learner could paste. Include file names, constraints,
   the desired output, and whether the agent may edit. Avoid “make it better.”
3. **Why it works** — the delegation principle it teaches.
4. **Verify** — the check the learner must perform before accepting the result.

Include at least one card that asks the agent to *not* edit, one that asks for
a failing test, and one that asks for an explanation tied to specific lines.
Add a callout naming the part of the project the learner should type
themselves, because it is the skill being assessed.

## Accuracy anchors

Verified November 2026 against Microsoft Learn. Re-check before publishing.

- Foundry overview: https://learn.microsoft.com/en-us/azure/foundry/what-is-foundry
- Capability map: https://learn.microsoft.com/en-us/azure/foundry/concepts/capabilities
- Developer environment: https://learn.microsoft.com/en-us/azure/foundry/how-to/develop/install-cli-sdk
- SDK quickstart: https://learn.microsoft.com/en-us/azure/foundry/quickstarts/get-started-code
- Resource setup: https://learn.microsoft.com/en-us/azure/foundry/tutorials/quickstart-create-foundry-resources
- RBAC: https://learn.microsoft.com/en-us/azure/foundry/concepts/rbac-foundry
- azd agent workflow: https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/cli-agent-development
- Foundry IQ: https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/what-is-foundry-iq
- Foundry Skill: https://learn.microsoft.com/en-us/azure/foundry/how-to/develop/use-microsoft-foundry-skill
- Evaluation: https://learn.microsoft.com/en-us/azure/foundry/how-to/evaluate-generative-ai-app
- Observability: https://learn.microsoft.com/en-us/azure/foundry/concepts/observability
- Control plane: https://learn.microsoft.com/en-us/azure/foundry/control-plane/overview
- Guardrails: https://learn.microsoft.com/en-us/azure/foundry/guardrails/guardrails-overview

Known facts to reuse:

- Project endpoint shape: `https://<resource>.services.ai.azure.com/api/projects/<project>`
- Python: `pip install "azure-ai-projects>=2.3.0"`, `DefaultAzureCredential`,
  `AIProjectClient(endpoint=..., credential=...)`,
  `project.get_openai_client()`, `openai.responses.create(...)`
- Prompt agent: `project.agents.create_version(agent_name=..., definition=PromptAgentDefinition(model=..., instructions=...))`
- Foundry roles: Foundry User (`53ca6127-db72-4b80-b1b0-d745d6d5456d`),
  Foundry Owner, Foundry Account Owner, Foundry Project Manager,
  Foundry Agent Consumer. CLI-created resources do **not** auto-assign
  Foundry User; assign it explicitly.
- Provisioning (Azure CLI 2.80+): `az cognitiveservices account create --kind AIServices --sku S0 --custom-domain <unique> --assign-identity --allow-project-management true`,
  then `az cognitiveservices account project create`.
- `azd` loop: `azd ai agent init`, `azd ai agent run`,
  `azd ai agent invoke --local "…"`, `azd up`, `azd down`,
  `azd ai agent eval generate`, `azd ai agent eval run`.
- Local, zero-Azure model path: Ollama at `http://localhost:11434/v1`,
  `api_key="ollama"`, OpenAI-compatible chat completions, tools supported,
  `tool_choice` not supported. Use the `openai` Python package.

## Build-time checks

Before finishing a lesson:

- [ ] `data-lesson-id` and `data-lesson-hours` match the root index card.
- [ ] `body class="phase-N"` matches the phase.
- [ ] All ten section ids exist and the TOC links to each.
- [ ] Exactly one `data-status-mount`, one `data-lesson-chip`, and one
      `FoundryProgress.mountLesson` call with the correct id/title/hours.
- [ ] Relative paths are `../../assets/…`, `../../index.html`, and
      `../<next-folder>/lesson.html`.
- [ ] No external scripts, fonts, or images; the page works offline.
- [ ] Every prompt card has Why and Verify.
- [ ] Project milestones sum to the lesson hours.
- [ ] Requirements use Must / Should / Stretch and include at least one
      security or failure-path requirement.
- [ ] No placeholder text, TODO, lorem ipsum, or invented CLI commands.
- [ ] HTML parses cleanly (see the check command below).

```bash
python3 - <<'PY'
from html.parser import HTMLParser
from pathlib import Path
class P(HTMLParser):
    def error(self, message): raise RuntimeError(message)
for f in sorted(Path('lessons').glob('*/lesson.html')):
    P().feed(f.read_text())
    print('ok', f)
PY
```
