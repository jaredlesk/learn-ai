# foundry-port — move `brief` from a local endpoint to a Foundry project

This folder is yours to build in. The full brief, milestones, acceptance criteria, and suggested agent prompts are in [`../lesson.html`](../lesson.html).

## The short version

Provision a Foundry resource and project, deploy a model, assign Foundry User, retrieve the project endpoint, make a Python call, and add `--provider local|foundry` to the `brief` CLI from Lesson 04.

```bash
# Azure CLI 2.80.0+ required
az group create --name rg-foundry-lab-dev --location eastus

az cognitiveservices account create \
  --name <unique> \
  --resource-group rg-foundry-lab-dev \
  --kind AIServices \
  --sku S0 \
  --location eastus \
  --custom-domain <unique> \
  --assign-identity \
  --allow-project-management true

az cognitiveservices account project create \
  --name <resource> \
  --resource-group rg-foundry-lab-dev \
  --project-name foundry-lab \
  --location eastus

# List versions and SKUs in the region before deploying
az cognitiveservices model list \
  --location eastus \
  --query "[?model.name=='gpt-5-mini'].{version:model.version,skus:join(',',model.skus[].name)}" \
  --output table

# Deploy with the version returned above
az cognitiveservices account deployment create \
  --name <resource> \
  --resource-group rg-foundry-lab-dev \
  --deployment-name gpt-5-mini \
  --model-name gpt-5-mini \
  --model-version <version from the list> \
  --model-format OpenAI \
  --sku-capacity 10 \
  --sku-name GlobalStandard

# Assign Foundry User at project scope; the CLI does not do this for you
az role assignment create \
  --role "53ca6127-db72-4b80-b1b0-d745d6d5456d" \
  --assignee <you> \
  --assignee-principal-type User \
  --scope <project-resource-id>

# Retrieve the project endpoint
az cognitiveservices account project show \
  --name <resource> \
  --resource-group rg-foundry-lab-dev \
  --project-name foundry-lab \
  --query 'properties.endpoints."AI Foundry API"' \
  --output tsv
```

Python dependencies:

```bash
pip install "azure-ai-projects>=2.3.0"
```

The call uses `AIProjectClient(endpoint=..., credential=DefaultAzureCredential())`, then `project.get_openai_client()` and `openai.responses.create(...)`. No API key belongs in the code.

## What goes here

```
project/
├── README.md          <- replace this file with your project README
├── brief/
│   ├── __main__.py
│   ├── clients.py
│   └── prompt.py
├── docs/
│   ├── port.md
│   ├── comparison.md
│   └── provisioning.md
└── tests/
    └── test_provider_switch.py
```

## Definition of done

- The resource and `foundry-lab` project exist in `rg-foundry-lab-dev`.
- A model is deployed with a version taken from the region’s model list.
- Foundry User is assigned at the project scope and the assignment is visible.
- The endpoint query returns the project URL.
- The Python call works with `DefaultAzureCredential` and no key.
- `brief --provider local` still works against Ollama.
- `brief --provider foundry` works against the project endpoint.
- `docs/port.md` shows the exact diff and the four gotchas.
- `docs/comparison.md` compares latency, cost, and quality on three documents.
- A budget alert exists on the Foundry resource or its resource group.

## Rules

- Use a custom domain that is globally unique and a resource name that is not already taken.
- Keep `--assign-identity` and `--allow-project-management true`; the latter cannot change after creation.
- Model versions and SKUs vary by region. Query the list rather than guessing.
- Do not commit keys, endpoint secrets, or personal object IDs.
- Run provisioning and role-assignment commands yourself after reviewing them; an agent may inspect, but you approve the state change.
- Set a budget before you run the comparison.
