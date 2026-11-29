# foundry-lab — a monorepo you can review

This folder is yours to build in. The full brief, milestones, acceptance criteria, and suggested agent prompts are in [`../lesson.html`](../lesson.html).

## The short version

Turn your two earlier projects into one repository with a readable history, a feature branch, a reviewed pull request, and one honest revert. The agent can help you draft and review; you run every Git command and write every commit message.

```bash
# from this folder
git init
mkdir -p projects docs

# copy your existing projects in (adjust the source paths if needed)
cp -R ../../01-mental-model/project/loop-lab projects/loop-lab
cp -R ../../02-python-for-ai/project/docpipe projects/docpipe

# never commit an environment or cache
rm -rf projects/loop-lab/.venv projects/loop-lab/__pycache__
rm -rf projects/docpipe/.venv projects/docpipe/__pycache__

git status
git add .
git commit -m "chore: create foundry-lab monorepo"
```

## What goes here

```
project/
├── README.md          <- replace this file with your project README
├── .gitignore
├── AGENTS.md
├── docs/
│   ├── agent-workflow.md
│   └── decisions.md
└── projects/
    ├── loop-lab/
    └── docpipe/
```

Each project keeps its own README, tests, and `.venv/`. Run tests from inside each project folder.

## Branch and pull request

```bash
git switch -c feature/docpipe-json
# add JSON output to docpipe, commit in small steps
git switch main

# with a GitHub remote
git push -u origin feature/docpipe-json
# open the pull request in GitHub, review, merge

# without a remote: review the branch diff locally
git diff main...feature/docpipe-json
git merge feature/docpipe-json
```

## Foundry Skill

Install it now; Foundry operations fail until Lesson 09 because there is no project endpoint or credential.

```text
# Claude Code
/plugin install azure@claude-plugins-official

# Copilot CLI
/plugin marketplace add microsoft/azure-skills
/plugin install azure@azure-skills

# Skill-only install
npx skills add https://github.com/microsoft/azure-skills --skill microsoft-foundry
```

These are agent-interface commands, not shell commands. Confirm the install in the agent’s plugin or skill listing.

## Definition of done

- `git log --oneline` shows at least ten coherent commits.
- Both projects’ tests pass from their new locations.
- `.gitignore` covers `.venv/`, `__pycache__/`, `.env`, and generated traces or reports.
- `AGENTS.md` has five numbered, checkable rules.
- `docs/agent-workflow.md` records the six-step loop and one real review finding.
- `feature/docpipe-json` is reviewed and merged; the review log has three findings with decisions.
- One deliberate bad change is visible in history and reversed with `git revert`.
- No secrets are tracked. A fake `.env` stays untracked.
- The Foundry Skill is installed and visible to the agent.

## Rules

- Run Git commands and write commit messages yourself. The agent may propose, not commit.
- One logical change per commit; explain the why.
- If a secret is ever exposed, rotate it first. Deleting the commit is not enough.
- Do not push a scratch branch containing a fake secret, even for practice.
- Review every agent-proposed diff; rerun every command the agent claims works.
