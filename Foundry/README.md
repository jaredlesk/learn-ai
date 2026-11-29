# Foundry Foundations

A 12-week, 150-hour applied AI curriculum for a college student with no Azure
account and limited programming experience. It takes you from the agent loop on
a laptop to CLI-driven solutions on Microsoft Foundry, with a portfolio you can
demo and defend in a Summer 2027 internship interview.

**Open [`index.html`](index.html) first.** It contains the outcomes, the Foundry
pathway, the 12-week schedule, every lesson, and a progress dashboard.

## Start here

The curriculum is a static site. It works when opened directly, but progress
saving is most reliable when served over HTTP:

```bash
cd /Users/jaredlesk/Documents/Dev/Learn/Foundry
python3 -m http.server 8000
# open http://localhost:8000
```

Or run the included helper:

```bash
./serve.sh
```

You need no Azure account for Lessons 01–06. You need Python 3.10+, Git, VS
Code, a coding agent, and Ollama for a local model. Azure for Students is
activated in Week 5, when Lesson 07 needs it.

## How it is organized

```
.
├── index.html                 # overview, pathway, schedule, progress dashboard
├── README.md
├── AUTHORING.md               # how to extend the curriculum consistently
├── serve.sh
├── assets/
│   ├── styles.css             # shared design system, light + dark
│   └── progress.js            # lesson status, dashboard, export/import
└── lessons/
    ├── 01-mental-model/
    │   ├── lesson.html        # article + mental model + project brief + prompts
    │   └── project/           # your build folder (starts with a README)
    ├── 02-python-for-ai/
    ├── ...
    └── 15-capstone/
```

Each lesson page has the same shape: why it exists, the mental model, key
concepts, where it fits in Foundry, a comprehension check, a project with
time-boxed milestones and acceptance criteria, prompt cards for directing a
coding agent, a ship checklist, reflection questions, and resources.

## The three principles

1. **Mental model before product.** Understand the model, context, tools,
   retrieval, and loop before learning which button to click.
2. **Build continuously.** About 70% of the time is building, testing, and
   debugging. Microsoft Learn is the map, not the activity.
3. **Agentic coding from day one.** Use a coding agent to plan, write, test, and
   explain — but inspect the diff, run the tests, and be able to account for
   every change.

## Progress tracking

Each lesson page owns its status. The checkbox at the bottom writes a record to
the browser's local storage under `foundry-curriculum:v1:lesson:<id>`. The root
`index.html` reads those records and derives the lesson count, hours, phase
meters, and the next lesson. Nothing is hard-coded.

- **Export progress** on the home page downloads a JSON file.
- **Import progress** restores it on another browser or machine.
- **Reset progress** clears only this curriculum's keys.

Progress is per browser and per origin. If you open the HTML files directly
from disk, some browsers isolate storage per file; use the local server for
reliable tracking.

## Portfolio

Five progressive builds plus one enterprise capstone:

| Build | Lessons | What it proves |
|---|---|---|
| `loop-lab` | 01–03 | The agent loop, Python, Git, and agent workflow |
| `brief` + `triage` | 04–05 | Model calls, structured output, measured prompting |
| `toolbot` | 06 | Tool calling, sandboxing, traces, failure handling |
| `support-agent` + `kb` | 09–11 | Foundry agents, versions, grounding, citations |
| `quality-gate` | 13–14 | Evaluation, observability, CI, production discipline |
| `claims-copilot` | 15 | Enterprise architecture, security, cost, demo |

A single well-organized monorepo is acceptable. Each artifact needs a README,
an architecture diagram, a working demo command, and evidence of testing.

## Accuracy and maintenance

Product names, SDK versions, role names, and preview status change. The lessons
were verified against Microsoft Learn in November 2026, anchored on
[What is Microsoft Foundry?](https://learn.microsoft.com/en-us/azure/foundry/what-is-foundry).
Every lesson links to the current documentation and includes a reality-check
note where syntax may drift. When a command fails, read the linked page and run
it with `--help` before assuming the project is broken.

To add or revise a lesson, follow [`AUTHORING.md`](AUTHORING.md). It defines the
folder contract, required sections, CSS components, prompt-card standard, and a
build-time checklist.

## A note on tools

The curriculum is agent-agnostic: GitHub Copilot, Claude Code, or another
agentic coding tool can be used. The prompts are written to work in any of them.
Install the Microsoft Foundry Skill when you reach Lesson 03; it gives your
coding agent Foundry-specific workflows and MCP tools for the Azure phase.
