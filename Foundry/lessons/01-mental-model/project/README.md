# loop-lab — build the agent loop by hand

This folder is yours to build in. The full brief, milestones, acceptance criteria, and suggested agent prompts are in [`../lesson.html`](../lesson.html).

## The short version

Build a Python package called `loop_lab` that runs three **scripted** agent scenarios and writes a JSONL trace. No network, no API key, no third-party packages.

```bash
# from this folder
python3 -m venv .venv
source .venv/bin/activate
python -m loop_lab list
python -m loop_lab run two_tools --trace run.jsonl
python -m loop_lab replay run.jsonl
```

## What goes here

```
project/
├── README.md          <- replace this file with your project README
├── loop_lab/
│   ├── __main__.py
│   ├── model.py
│   ├── tools.py
│   ├── agent.py
│   ├── trace.py
│   └── scenarios/
└── tests/
```

## Definition of done

- Three scenarios run deterministically: `plain_answer`, `one_tool`, `two_tools`.
- Every run writes a JSONL trace, and `replay` prints a readable timeline.
- `read_note` refuses paths outside the `notes/` sandbox.
- A looping script stops at six steps with a clear error.
- Tests cover the sandbox escape and the step limit.
- The README explains the loop in your own words and includes a diagram.

## Rules

- Standard library only.
- Do not commit `.venv/`, `__pycache__/`, or generated trace files.
- Type the core loop yourself before asking an agent to change it.
- Review every agent-proposed diff; run every command the agent claims works.
