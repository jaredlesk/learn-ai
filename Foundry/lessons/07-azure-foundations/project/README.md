# azure-sandbox — prove you can create and remove an Azure environment

This folder is yours to build in. The full brief, milestones, acceptance criteria, and suggested agent prompts are in [`../lesson.html`](../lesson.html).

## The short version

Build a small, tagged Azure sandbox with Bicep, preview it with what-if, set two budget alerts, inspect it, and delete it. The deliverable is the evidence trail, not the storage account.

1. Activate Azure for Students ($100 credit, 12 months, no credit card, verified full-time students aged 18+). Sign in with a personal Microsoft account and verify with your school email.
2. Select the subscription:
   ```bash
   az login
   az account show
   az account set --subscription <id>
   ```
3. Create `rg-foundry-lab-dev` in `eastus` with owner, purpose, and expiry tags.
4. Write `infra/storage.bicep` for one storage account with HTTPS only, minimum TLS 1.2, and public blob access disabled.
5. Preview, save the output, then deploy:
   ```bash
   az deployment group what-if --resource-group rg-foundry-lab-dev --template-file infra/storage.bicep
   az deployment group create --resource-group rg-foundry-lab-dev --template-file infra/storage.bicep
   ```
6. Add $5 and $10 budget alerts in the portal under Cost Management + Billing → Budgets. Budgets are notifications, not hard caps.
7. Inspect with `az resource list` and `az group show`; check Cost analysis filtered by the resource group.
8. Delete and verify:
   ```bash
   az group delete --name rg-foundry-lab-dev --yes
   az group exists --name rg-foundry-lab-dev
   ```

## What goes here

```
project/
├── README.md          <- replace this file with your project README
├── infra/
│   ├── storage.bicep
│   └── dev.bicepparam      # optional, for the Should requirement
├── docs/
│   ├── azure-map.md
│   ├── what-if.txt
│   └── runbook.md
└── .gitignore
```

## Definition of done

- The Bicep template deploys with secure defaults and no portal cleanup.
- What-if output is committed before the deployment.
- The resource group carries owner, purpose, and expiry tags.
- Two budget alerts exist, and the README says they do not stop spending.
- The environment is deleted and `az group exists` returns `false`.
- `docs/azure-map.md` maps Foundry resource → project → model deployment to Azure scopes and includes a diagram.
- `docs/runbook.md` lets another student repeat create, inspect, delete, and verify.
- No secrets or credentials are committed.

## Rules

- Read every what-if line before you run `az deployment group create`.
- Keep lab resources in one resource group so cleanup is one operation.
- Never commit subscription credentials, keys, connection strings, or personal identifiers.
- Treat an agent’s deployment command as a proposal. You run it, and you check the target subscription first.
- Delete the resource group at the end of the lesson; a sandbox you cannot remove is not finished.
