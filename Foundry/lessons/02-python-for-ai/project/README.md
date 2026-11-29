# docpipe — a document inventory CLI

This folder is yours to build in. The full brief, milestones, acceptance criteria, and suggested agent prompts are in [`../lesson.html`](../lesson.html).

## The short version

Build a Python package called `docpipe` that scans a folder of Markdown and text files, counts words and lines, finds top terms, and writes a deterministic JSON report. Runtime code uses the standard library only; tests use pytest.

```bash
# from this folder
python3 -m venv .venv
source .venv/bin/activate
python -m pip install pytest

python -m docpipe scan docs
python -m docpipe report docs --out report.json
python -m docpipe stats docs/guides/intro.md
```

On Windows, activate with the script under `.venv\Scripts\`.

## What goes here

```
project/
├── README.md          <- replace this file with your project README
├── docpipe/
│   ├── __init__.py
│   ├── __main__.py
│   ├── cli.py
│   ├── discover.py
│   ├── text.py
│   └── report.py
└── tests/
    ├── test_text.py
    └── test_report.py
```

## Report shape

`schema_version` starts at 1. The top level also has `root`, `files`, `totals`, and `skipped`. Each file entry has `path`, `words`, `lines`, and `top_terms`. Each skip has `path` and `reason`. Files are sorted by relative POSIX path; terms by count descending, then term ascending. No timestamps.

## Definition of done

- `scan` prints a sorted table and totals.
- `report --out report.json` writes valid JSON matching the documented schema.
- Two runs on unchanged input produce identical bytes.
- A missing folder exits non-zero with a clear message; an empty folder exits 0 with zero totals.
- A symlink that leaves the scan root is recorded as skipped and its target is not read.
- A non-UTF-8 file is recorded as skipped and does not abort the scan.
- Tests cover tokenization, the schema, ordering, the missing folder, and one escape attempt.
- The README documents every command from real `--help` output.

## Rules

- Standard library at runtime. pytest is a test-only dependency.
- Do not commit `.venv/`, `__pycache__/`, `.pytest_cache/`, or generated reports.
- Write the tokenizer, discovery walk, and path-containment check yourself.
- Review every agent-proposed diff; run every command the agent claims works.
