# claims-copilot — the system and the evidence

This folder is yours to build in. The full brief, milestones, deliverables, acceptance criteria, and agent prompts are in [`../lesson.html`](../lesson.html).

## The short version

Contoso Insurance receives about 400 claims a day as free-text emails and PDFs. Build a CLI that supports intake, assessment, drafting, approval, explanation, and evaluation. Use Foundry Models for inference, a prompt or hosted agent for orchestration, Foundry IQ for policy retrieval, and tools for policy lookup, the document checklist, and currency.

```bash
# from this folder
python3 -m venv .venv
source .venv/bin/activate
pip install -e .

claims intake examples/claim-001.eml
claims assess CLM-001
claims draft CLM-001
claims draft CLM-001 --approve
claims explain CLM-001
claims eval
```

The send path must refuse to run without an approval record. Use synthetic data only.

## What goes here

```
project/
├── README.md              <- replace this file with your project README
├── pyproject.toml
├── src/claims_copilot/
│   ├── cli.py
│   ├── intake.py
│   ├── assess.py
│   ├── draft.py
│   ├── approval.py
│   ├── policy.py
│   ├── tools/
│   └── audit.py
├── examples/              # five synthetic claims
├── eval/                  # 30 cases + report
├── docs/
│   ├── architecture.md
│   ├── threat-model.md
│   ├── cost.md
│   ├── runbook.md
│   ├── demo.md
│   └── adr/
└── tests/
```

## Deliverables

| Deliverable | Where |
|---|---|
| Architecture with diagram and trust boundaries | `docs/architecture.md` |
| Three ADRs | `docs/adr/` |
| STRIDE-lite threat model | `docs/threat-model.md` |
| 30-case evaluation report | `eval/report.md` |
| Cost model with assumptions | `docs/cost.md` |
| Runbook and rollback plan | `docs/runbook.md` |
| 10-minute demo and 5-minute Q&A | `docs/demo.md` |
| README and portfolio page | repository root |

## Definition of done

- Five synthetic claims run end to end with an audit record each.
- Every policy statement cites a document id and section; unresolved citations fail.
- `claims draft` creates a draft; `--approve` records the reviewer, time, draft version, and edits; send without approval fails.
- `claims eval` writes a 30-case scorecard with per-slice results and a threshold verdict.
- The cost model shows cost per claim, monthly cost at 400 claims a day, assumptions, and cap headroom.
- The threat model covers all six STRIDE categories with residual risk.
- The 10-minute demo includes one failure story with the trace and the fix.
- No real personal information or secrets appear in the repository, fixtures, logs, or screenshots.

## Rules

- Synthetic data only. Do not paste real claim text, policy text, names, or account numbers into prompts or logs.
- Do not bypass the approval gate for a demo. If the happy path needs a shortcut, the design is wrong.
- Write the three ADRs and the threat model yourself before asking an agent for text.
- Review every agent suggestion against the constraints: PII, auditability, cost cap, approval, and residency.
- Run every command in the README and the demo script exactly as written.
