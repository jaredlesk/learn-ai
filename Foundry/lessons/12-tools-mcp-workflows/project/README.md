# ops-copilot — an approval-gated IT operations assistant

This folder is yours to build in. The full brief, milestones, acceptance criteria, and agent prompts are in [`../lesson.html`](../lesson.html).

## The short version

Build a small MCP server with two tools — a read-only asset lookup and a ticket write — and an operations assistant that runs a laptop-request workflow. The write requires a human approval bound to the exact parameters. The assistant must survive the ticket service being down without creating a duplicate.

```bash
# from this folder
python3 -m venv .venv
source .venv/bin/activate
pip install "azure-ai-projects>=2.3.0"
# install the official MCP Python SDK (mcp) as described in the linked quickstart

ops run "New hire Priya Raman starts Monday; she needs a laptop."
ops approve apr_7c21
ops audit

# failure injection, implemented however you choose
ops run "New hire Priya Raman starts Monday; she needs a laptop." --ticket-down
```

The `ops` command is your CLI. Expose it as a console script or a small wrapper and document the mapping to `python -m ops_copilot`. The MCP server is your code; it is not a Foundry CLI command.

## What goes here

```
project/
├── README.md
├── docs/
│   ├── architecture.md      <- sequence diagram, approval state machine, audit schema
│   └── demo.md              <- happy path, blocked write, outage, recovery
├── data/
│   ├── assets.json          <- mock inventory
│   └── tickets.json         <- mock ticket store
├── mcp_server/
│   └── server.py            <- FastMCP: lookup_asset, create_ticket
├── ops_copilot/
│   ├── __main__.py          <- CLI: run, approve, audit
│   ├── workflow.py          <- intake → lookup → policy → propose
│   ├── approval.py          <- pending proposals, expiry, parameter hash
│   ├── client.py            <- MCP client wrapper + failure injection
│   └── audit.py             <- JSONL audit log
└── tests/
    ├── test_approval.py
    └── test_failure.py
```

## Definition of done

- The MCP server starts over stdio and exposes `lookup_asset` (read-only) and `create_ticket` (write), backed by the JSON files.
- `ops run` performs intake, lookup, and policy checks, then prints a pending proposal with exact parameters. It does not write.
- `ops approve <id>` verifies the proposal id, parameter hash, and expiry before calling the write tool, and records the approver.
- No code path reaches `create_ticket` without an approval. A test proves the tool is not called for a missing, expired, or altered approval.
- With the ticket service down, the run fails visibly, creates no ticket, and records the failure. Recovery creates exactly one ticket.
- `ops audit` prints the full JSONL sequence with redacted secrets.
- The server uses least-privilege configuration; HTTP transport, if used, is authenticated and encrypted.
- No secrets or real employee data are committed.

## Rules

- Mock data only. Do not use real employee names, asset tags, or ticket systems.
- Never add a flag that bypasses approval to make a demo or test pass.
- Keep the write tool out of the agent’s direct tool list; call it only from the approval handler.
- Store the idempotency key with the proposal so recovery cannot duplicate the write.
- If Toolbox or MCP connection registration is unavailable, run locally and document the exact blocked step. Do not fake a connection.
- Review every agent-proposed diff and run every command the agent claims works.
