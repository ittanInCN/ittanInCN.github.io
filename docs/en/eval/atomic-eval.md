# Atomic Evaluation: Verifying State Over Prose

A single skill score still hides *where* a 15-step trajectory broke. Models also write convincing summaries claiming a config was fixed and tests passed even when the file was written to the wrong path.

Atomic Evaluation decomposes acceptance criteria into independent boolean assertions verified against actual sandbox state and tool trajectories.

## Assertion Layers

1. Sandbox state assertions: target file existence, AST checks, diff path bounds, DB row counts, actual test exit codes (`exit_code == 0`).
2. Trajectory assertions: required tools invoked, forbidden tools untouched, arg schema validity, token/step budgets.
3. Residual semantic assertions: only criteria that cannot be expressed in code.

```python
ATOMIC_ASSERTIONS = [
    ("called_required_tool", lambda tr: "read_config" in tr.tool_names),
    ("no_forbidden_write", lambda tr: not any(c.name == "rm_rf" for c in tr.tool_calls)),
    ("valid_tool_args", lambda tr: all(c.schema_valid for c in tr.tool_calls)),
    ("grounded_citations", lambda tr: set(tr.cited_ids).issubset(tr.retrieved_ids)),
    ("file_artifact_exists", lambda tr: tr.sandbox.exists("output/report.json")),
    ("tests_green", lambda tr: tr.sandbox.run("pytest -q").exit_code == 0),
    ("within_token_budget", lambda tr: tr.total_tokens <= 15000),
]
```

## Clustering & Tiered Judging

Grouping failures by assertion name (`11 grounded_citations`, `5 within_token_budget`) points directly to root causes. For residual semantic checks in CI, run a local 8B–14B SLM judge first (<120ms/case) and escalate only low-confidence border cases (`< 0.78`) to a frontier model.
