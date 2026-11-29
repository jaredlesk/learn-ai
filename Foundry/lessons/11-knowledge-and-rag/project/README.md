# kb — a cited, evaluated knowledge assistant

This folder is yours to build in. The full brief, milestones, acceptance criteria, and agent prompts are in [`../lesson.html`](../lesson.html).

## The short version

Build a synthetic corpus of 20–40 Halcyon Systems documents, load it into a Foundry IQ knowledge base, connect the knowledge base to a Foundry agent, and build a CLI that answers with citations and evaluates retrieval against 10 questions with known distractors.

```bash
# from this folder
python3 -m venv .venv
source .venv/bin/activate
pip install "azure-ai-projects>=2.3.0"

kb ingest ./corpus
kb ask "How many weeks of parental leave do I get?" --cite
kb eval
kb compare
```

The `kb` command is your CLI. Expose it as a console script or a small wrapper and document the mapping to `python -m kb`. The knowledge base itself is created through the Foundry IQ setup path: create or connect the search service, add knowledge sources, configure retrieval behavior, and connect the agent. Record every manual portal step in your README.

## What goes here

```
project/
├── README.md
├── corpus/                  <- 20–40 synthetic .md files, all labeled SYNTHETIC
│   └── manifest.csv         <- id, title, owner, date, status, supersedes
├── eval/
│   └── questions.jsonl      <- 10 questions with expected and distractor sources
├── docs/
│   └── rag-evaluation.md    <- method, metrics, comparison, failures, permissions
├── kb/
│   ├── __main__.py          <- CLI: ingest, ask, eval, compare
│   ├── ingest.py            <- upload corpus and report index status
│   ├── ask.py               <- query with citations
│   ├── eval.py              <- per-question citation and claim checks
│   ├── compare.py           <- model-only vs full-context vs Foundry IQ
│   └── report.py            <- metrics and tables
└── tests/
    └── test_eval.py
```

## Definition of done

- The knowledge base exists, has the corpus as a source, and is connected to a Foundry agent.
- `kb ask --cite` returns the answer, source file, and supporting snippet — or an explicit no-evidence result.
- `kb eval` reports citation accuracy and unsupported-claim rate per question and in aggregate.
- `kb compare` runs model-only, full-context stuffing, and Foundry IQ retrieval on the same 10 questions.
- `docs/rag-evaluation.md` contains the comparison table, the interpretation, the support-judging method, and three traced failures.
- The permission note separates platform-enforced ACLs and labels from application responsibilities, and marks preview or untested behavior.
- Every corpus file carries the synthetic label, and the manifest records status and supersession.
- No keys, endpoints, or real company data are committed.

## Rules

- Use Halcyon Systems only. Do not scrape or paste real company policies or personal data.
- Label every generated file before reviewing it; unlabeled files must fail `kb ingest`.
- Do not let the agent answer from model knowledge when retrieval returns nothing. The no-evidence path is part of the product.
- Write the 10 questions and expected sources yourself; an agent may critique them.
- Treat preview permission behavior as unverified until you test it with two identities.
- Review every agent-proposed diff and run every command the agent claims works.
