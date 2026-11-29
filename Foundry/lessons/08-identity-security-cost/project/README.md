# vaultcheck — replace a secret with an identity, then prove the cost

This folder is yours to build in. The full brief, milestones, acceptance criteria, and suggested agent prompts are in [`../lesson.html`](../lesson.html).

## The short version

Build a Key Vault demo, retrieve a fake secret with identity instead of a stored key, block a fake key with a pre-commit scanner, audit the repository, and model the capstone’s monthly cost.

```bash
# Key Vault with RBAC authorization
az keyvault create \
  --name <vault-name> \
  --resource-group rg-foundry-lab-dev \
  --location eastus \
  --enable-rbac-authorization true

# Store and read a fake secret
az keyvault secret set \
  --vault-name <vault-name> \
  --name demo-secret \
  --value "not-a-real-secret"

az keyvault secret show \
  --vault-name <vault-name> \
  --name demo-secret \
  --query value \
  --output tsv

# Python client dependencies
pip install azure-identity azure-keyvault-secrets
```

After creating the vault, assign yourself a data-plane role that can read secrets in Access control (IAM). A control-plane role that lets you see the vault does not automatically let you read its secrets.

## What goes here

```
project/
├── README.md          <- replace this file with your project README
├── scripts/
│   ├── read_secret.py
│   └── secret_scan.py
├── docs/
│   ├── identity-decision.md
│   ├── audit.md
│   ├── cost-model.md
│   └── scope-diagram.md
└── .pre-commit-config.yaml   # or your hook wiring
```

## Definition of done

- The vault uses RBAC authorization, and the fake secret is readable from the CLI and Python.
- The Python script uses `SecretClient` and `DefaultAzureCredential`; no credential is hardcoded.
- A staged fake key is blocked by the pre-commit hook, and the same commit succeeds after removal.
- `docs/identity-decision.md` compares `.env` keys with identity and states a recommendation plus an exception.
- `docs/audit.md` has finding, severity, evidence, and fix, including an over-privileged role and a secret issue.
- `docs/cost-model.md` states tokens per request, requests per day, input and output prices, a monthly estimate, and five levers.
- No real secret, credential, or personal identifier is committed.

## Rules

- Use only fake values in the lab. If a real key ever lands in the repo, rotate it before cleaning history.
- Do not paste secrets into prompts, logs, traces, screenshots, or command examples.
- A scanner is a backstop, not proof that the repository is clean.
- Check current Azure pricing; never invent a price to make the model look complete.
- Review any agent-proposed role assignment before applying it, and prefer the narrowest scope that works.
