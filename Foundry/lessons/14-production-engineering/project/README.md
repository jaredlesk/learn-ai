# shipkit — make it someone else's problem

This folder is yours to build in. The full brief, milestones, acceptance criteria, and agent prompts are in [`../lesson.html`](../lesson.html).

## The short version

Pick `kb` (Lesson 11) or `ops-copilot` (Lesson 12). Turn it into an installable, configured, tested, deployable CLI. Then deploy it as a hosted agent with `azd`, or document the blocker with the exact command and error.

```bash
# from this folder
python3 -m venv .venv
source .venv/bin/activate
pip install -e .
pipx install .
kb --version

pytest -q
gh workflow view ci
```

Deployment uses the `azd` agent loop. Check each command against the current docs before running it:

```bash
azd ai agent init
azd ai agent run
azd ai agent invoke --local "..."
azd up
```

## What goes here

```
project/
├── README.md           <- replace this file with your project README
├── pyproject.toml
├── azure.yaml
├── src/shipkit/
│   ├── cli.py
│   ├── config.py
│   ├── logging.py
│   ├── errors.py
│   ├── retry.py
│   ├── model_client.py
│   └── fakes.py
├── tests/
├── scripts/smoke.sh
├── .github/workflows/ci.yml
└── docs/runbook.md
```

## Definition of done

- `pipx install .` succeeds from a clean checkout and the console command prints its version.
- Configuration resolves in a documented order, fails fast on missing values, and redacts secrets.
- Logs are JSON events with a correlation id; errors map to documented exit codes.
- Retries apply to transient errors only, with backoff, jitter, a maximum attempt count, and a timeout.
- The default test suite passes with the network disabled and no secrets.
- CI is green on a fork with no repository secrets.
- The hosted agent is deployed, or the blocker file records the exact failed command, error, and next step.
- `scripts/smoke.sh` passes against the deployed endpoint and fails when the endpoint is wrong.
- `docs/runbook.md` covers five failure scenarios, escalation, rollback, and a cost cap.
- No secret appears in git history, logs, or test fixtures.

## Rules

- Do not commit `.env`, `.venv/`, `__pycache__/`, or deployment state.
- Do not retry a write without an idempotency key.
- Do not mark a deployment complete because `azd up` returned success; run the smoke test and check the logs.
- Type the configuration schema and the five runbook scenarios yourself.
- Review every agent diff and run every command it claims works.
