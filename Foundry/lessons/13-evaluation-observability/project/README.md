# quality-gate — turn three demos into evidence

This folder is yours to build in. The full brief, milestones, acceptance criteria, and agent prompts are in [`../lesson.html`](../lesson.html).

## The short version

Build a reusable evaluation harness for three artifacts you already made: `triage` (Lesson 05), `support-agent` (Lesson 10), and `kb` (Lesson 11). The harness runs labeled cases, scores them with code checks and an LLM judge, writes a scorecard, traces one CLI, and fails the build when quality drops.

```bash
# from this folder
python3 -m venv .venv
source .venv/bin/activate
pip install -e .
gate run --suite triage
gate run --suite support
gate run --suite kb
gate run --suite redteam
gate report
gate trace <run>
```

`gate run` exits 1 when a suite is below threshold, 0 when it passes, and 2 when the harness itself fails. Wire those codes into your CI step unchanged.

## What goes here

```
project/
├── README.md           <- replace this file with your project README
├── pyproject.toml
├── quality_gate/
│   ├── cli.py
│   ├── runner.py
│   ├── adapters/       # one per prior artifact
│   ├── evaluators/     # code checks + judge
│   ├── scorecard.py
│   ├── tracing.py
│   └── datasets/
│       ├── triage.jsonl
│       ├── support.jsonl
│       ├── kb.jsonl
│       └── redteam.jsonl
├── scorecards/         # generated; commit one pass and one fail as examples
└── tests/
```

## Definition of done

- Three golden datasets with at least 30 labeled items each, including hard and adversarial slices.
- Two code-based metrics and one judge, with judge agreement recorded against 10 hand labels.
- A JSON scorecard and Markdown summary per run, with n, per-metric counts, threshold, verdict, failures, commit, and model identifiers.
- `gate run` exits 1 below threshold and 0 at or above; a broken prompt proves it.
- A red-team suite of 10 injection and exfiltration probes with expected refusals.
- JSONL spans for one CLI with conversation id, step, latency, tokens, and tool calls; `gate trace` prints p50, p95, tokens, and cost.
- A README section that explains what would make each metric misleading.
- Tests pass without network access.

## Rules

- Synthetic data only. No customer records, credentials, or real personal information in datasets, traces, or fixtures.
- Do not lower a threshold to make a run pass. Fix the system or record the failure.
- Write the rubric and thresholds yourself before asking an agent for code.
- Review every diff. Run every command an agent claims works.
- Do not commit `.venv/`, `__pycache__/`, or large trace files.
