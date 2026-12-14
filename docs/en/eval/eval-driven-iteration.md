# Trace-Driven Skill Iteration & CI Gates

Rewriting an entire `SKILL.md` to fix one bad case causes regressions and bloated, contradictory instructions. Keep edits incremental:

1. Pull the last 7 days of failed traces from ClickHouse grouped by `skill.name`.
2. Turn top recurring root causes into minimal reproducible entries in `golden.jsonl` with explicit atomic assertions.
3. Apply a minimal diff patch inside the specific `SKILL.md` without touching unrelated sections or the global system prompt.
4. Run both the target skill's regression slice and a cross-skill routing check.

## CI Cadence

| Trigger | Scope | Latency Budget | Policy |
| :--- | :--- | :--- | :--- |
| PR on single skill | Target skill + routing smoke (~40 cases) | <2 min | Block on any regression |
| Merge to main / model swap | Core golden set (~250 cases) | <8 min | Block if any skill drops below floor |
| Nightly | Full suite + red-team + fresh prod sample | ~25 min | Trend report + alert |
