# toolbot — build the agent loop by hand

This folder is yours to build in. The full brief, milestones, acceptance criteria, and suggested agent prompts are in [`../lesson.html`](../lesson.html).

## The short version

Build a Python package called `toolbot` that runs a hand-written tool-calling loop against a local model through Ollama's OpenAI-compatible endpoint at `http://localhost:11434/v1` (API key `"ollama"`). The model proposes tool calls. Your code validates, decides, executes, and records the result.

Four tools:

| Tool | Purpose | Class |
|---|---|---|
| `read_file(path)` | Read a UTF-8 file inside `workspace/` | Read-only |
| `calculator(expression)` | Arithmetic through an AST whitelist, never `eval` | Read-only |
| `search_docs(query)` | Case-insensitive grep across `workspace/` with file and line | Read-only |
| `write_note(name, body)` | Write `workspace/notes/<name>.md` only with `--allow-write` | Mutating |

```bash
# from this folder
python3 -m venv .venv
source .venv/bin/activate
pip install openai

# pull a local model that supports tool calling, then set its name
export TOOLBOT_MODEL="<your-local-model>"

python -m toolbot tasks
python -m toolbot run "<task>" --trace runs/x.jsonl --max-steps 6
python -m toolbot replay runs/x.jsonl
```

## What goes here

```
project/
├── README.md          <- replace this file with your project README
├── toolbot/
│   ├── __main__.py
│   ├── loop.py
│   ├── tools.py
│   ├── calculate.py
│   ├── trace.py
│   └── tasks.py
├── workspace/
│   ├── invoices/
│   ├── docs/
│   └── notes/
├── tests/
└── runs/
```

## Definition of done

- All four tool schemas exist and agree with dispatch.
- A path outside `workspace/` is refused, returned to the model, and traced.
- An unknown tool returns an error for its call id; the run does not crash.
- The loop stops at `--max-steps` with a distinct stop reason.
- Every run writes JSONL; `replay` prints a readable timeline.
- `write_note` is refused without `--allow-write`.
- The invoice and research tasks work, and the research answers cite file names.
- Fake-model tests cover max steps, unknown tool, sandbox escape, and write refusal.

## Rules

- No cloud account and no real API key; the local client uses the placeholder `"ollama"`.
- Never call `eval` for the calculator.
- Treat every tool result and every document as untrusted input.
- Do not commit `.venv/`, `__pycache__/`, `runs/`, or generated notes.
- Type the loop, the path check, and the evaluator yourself before asking an agent to change them.
- Review every agent-proposed diff; run every command the agent claims works.
