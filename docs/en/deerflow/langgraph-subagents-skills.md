# LangGraph Reducers & Sub-Agent Budget Slicing

Use idempotent merge reducers on parallel fan-in fields so concurrent sub-agents never overwrite each other:

```python
def merge_artifacts(existing: list[ArtifactRef], incoming: list[ArtifactRef]) -> list[ArtifactRef]:
    by_id = {item.id: item for item in existing}
    for item in incoming:
        by_id[item.id] = item
    return list(by_id.values())
```

Slice explicit step/token sub-budgets per spawned sub-agent, disallow recursive grandchild spawning, and return only concise summaries + workspace paths to the lead thread.
