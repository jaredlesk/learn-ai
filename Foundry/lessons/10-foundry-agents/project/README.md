# support-agent — a versioned support agent for Northwind Desk

This folder is yours to build in. The full brief, milestones, acceptance criteria, and agent prompts are in [`../lesson.html`](../lesson.html).

## The short version

Build a Python CLI named `support` around a Foundry prompt agent for a fictional SaaS support desk. Ship two versions of the agent, hold a multi-turn conversation, compare the versions on five fixed prompts, and roll back.

```bash
# from this folder
python3 -m venv .venv
source .venv/bin/activate
pip install "azure-ai-projects>=2.3.0"

support create --version v1
support chat
support versions
support smoke
support rollback v1
```

The `support` command is your CLI. Expose it as a console script or a small wrapper and document the mapping to `python -m support_agent` in your README. The Foundry SDK calls live inside it; the command names above are part of the brief, not Foundry CLI syntax.

## What goes here

```
project/
├── README.md              <- replace this file with your project README
├── docs/
│   ├── agent-tests.md     <- 5 cases: input, expected behavior, failure signal
│   └── architecture.md    <- version table, endpoint, identity, rollback
├── support_agent/
│   ├── __main__.py        <- CLI: create, chat, versions, rollback, smoke
│   ├── agent.py           <- create_version + conversations/responses
│   ├── instructions.py    <- v1 and v2 instruction text
│   ├── version_store.py   <- local record of versions and active version
│   └── smoke.py           <- 5 prompts with pass/fail evidence
└── tests/
    └── test_smoke.py
```

## Definition of done

- A prompt agent is created through `project.agents.create_version` with a `PromptAgentDefinition`, and its `id`, `name`, and `version` are recorded.
- Two versions exist, created from the same instructions module, with a documented improvement.
- `support chat` holds at least three turns in one conversation, and a new conversation starts clean.
- `support versions` shows both versions and the active one; `support rollback` restores the earlier version.
- `support smoke` runs five cases covering in-scope help, out-of-scope refusal, cross-customer data, billing escalation, and prompt injection.
- `docs/agent-tests.md` states the expected behavior before the results, and the observed results match the code.
- The refusal and escalation behavior works, and a missing credential or unknown version fails with a clear message.
- No keys, endpoints, or `.env` files are committed.

## Rules

- Use the fictional Northwind Desk details; do not use real customer data.
- Authenticate with `DefaultAzureCredential`. Do not paste keys into source or the README.
- Confirm your identity has Foundry User on the project; CLI-created resources do not auto-assign it.
- Type the v1 and v2 instruction text yourself. Use a coding agent to critique it, not to author it.
- If you deploy a hosted agent for the stretch, finish with `azd down`.
- Review every agent-proposed diff and run every command the agent claims works.
