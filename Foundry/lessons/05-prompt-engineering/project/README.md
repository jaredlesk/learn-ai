# triage — a measured classification baseline

This folder is yours to build in. The full brief, milestones, acceptance criteria, and suggested agent prompts are in [`../lesson.html`](../lesson.html).

## The short version

Build a Python CLI that classifies support tickets into a closed schema, validates the output with Pydantic, repairs one invalid response, and scores two prompt versions against a hand-labeled golden set.

```bash
# from this folder
python3 -m venv .venv
source .venv/bin/activate
python -m pip install openai pydantic pytest

cp .env.example .env

python -m triage run data/tickets.csv --out results.jsonl
python -m triage eval --golden data/golden.csv
python -m triage explain T-017
```

## What goes here

```
project/
├── README.md          <- replace this file with your project README
├── .env.example
├── .gitignore
├── prompts/
│   ├── triage.v1.md
│   └── triage.v2.md
├── data/
│   ├── tickets.csv    # id,text
│   └── golden.csv     # id,text,category,priority,sentiment
├── triage/
│   ├── __init__.py
│   ├── __main__.py
│   ├── cli.py
│   ├── schema.py
│   ├── prompts.py
│   ├── model.py
│   ├── evaluate.py
│   └── report.py
└── tests/
    ├── test_schema.py
    └── test_evaluate.py
```

## Output schema

```text
category    billing | technical | account | other
priority    P1 | P2 | P3 | P4
sentiment   negative | neutral | positive
summary     1–280 characters
confidence  0.0–1.0
rationale   1–500 characters
```

Each result row also records `id`, `prompt_version`, `model`, `raw_output`, `attempts`, `validation_ok`, `error`, and `latency_ms`.

## Prompt selection

Set `TRIAGE_PROMPT` in `.env`. The default is `prompts/triage.v1.md`; point it at `prompts/triage.v2.md` to compare. Every prompt file records its version, model, temperature, schema, examples, and the hypothesis for the change.

## Definition of done

- Invalid JSON or a bad category triggers exactly one repair with the validation error.
- A failed repair is written as a row with `validation_ok: false`; the batch continues.
- 20 golden tickets are hand-labeled before the model runs.
- `eval` reports exact-match accuracy, per-field accuracy, per-class precision and recall with support, a confusion matrix, and invalid-output rate for v1 and v2.
- 10 adversarial tickets have expected labels written before they run.
- `docs/eval-report.md` includes failures and the limits of a 20-item set.
- No secrets, no real customer data, no endpoints committed.

## Rules

- Write the schema, validation/repair loop, and metric functions yourself.
- Label the golden set yourself; the agent must not decide correctness.
- Ticket text goes inside a labeled data block, never in the system message.
- The model gets no tools and no actions in this project.
- Review every agent-proposed diff; rerun every metric you report.
