# brief — a measured summarizer CLI

This folder is yours to build in. The full brief, milestones, acceptance criteria, and suggested agent prompts are in [`../lesson.html`](../lesson.html).

## The short version

Build a Python CLI that summarizes a Markdown or text file with a local Ollama model. Print the summary and a footer with token counts, latency, and estimated cost. The model call is stateless, bounded by a timeout, and retried once.

```bash
# from this folder
python3 -m venv .venv
source .venv/bin/activate
python -m pip install openai pytest

# confirm the model tag first
ollama list

# create .env from the example, then edit the two values
cp .env.example .env

python -m brief summarize docs/intro.md --dry-run
python -m brief summarize docs/intro.md --style bullets --max-words 120
python -m brief summarize docs/intro.md --stream
```

The local OpenAI-compatible endpoint is `http://localhost:11434/v1` and the SDK key is the string `ollama`. No cloud account is needed.

## What goes here

```
project/
├── README.md          <- replace this file with your project README
├── .env.example
├── .gitignore
├── brief/
│   ├── __init__.py
│   ├── __main__.py
│   ├── cli.py
│   ├── config.py
│   ├── prompt.py
│   ├── client.py
│   └── usage.py
└── tests/
    ├── test_prompt.py
    └── test_client.py
```

## Configuration

`.env` holds `OLLAMA_BASE_URL` and `OLLAMA_MODEL`. Commit `.env.example`, never `.env`. If a required value is missing, the CLI fails with a message that names it.

## Definition of done

- `summarize` prints a summary and a footer with tokens, latency, and cost.
- `--dry-run` prints the exact system and user messages with the server stopped.
- `--stream` prints chunks as they arrive and still assembles the full text.
- A missing or non-UTF-8 file exits non-zero with a clear message.
- A timeout triggers exactly one retry; a second timeout fails cleanly.
- Usage is read from the response when present; otherwise the estimate is labeled.
- Tests use a fake client and never touch the network.
- `docs/cost.md` shows 100-run and 1,000-run projections with every assumption stated.

## Rules

- Type the request construction, streaming accumulator, and retry loop yourself.
- Delimit document text and instruct the model to treat it as data, not instructions.
- Never hardcode an endpoint or key in source; never commit `.env`.
- Do not commit `.venv/`, `__pycache__/`, or generated summaries.
- Review every agent-proposed diff; run every command the agent claims works.
