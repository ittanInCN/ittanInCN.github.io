# Prompt Regression Suites & Layered Grading

Tweaking prompts by eyeballing ten examples routinely introduces silent regressions—broken JSON, shifted refusal thresholds, or dropped constraints under longer context. Start with a version-controlled `golden.jsonl`.

## Dataset Split

200 high-signal cases usually outperform 5,000 synthetic prompts. Keep a rough 5:3:2 split:

- 50% core production traffic (anonymized and clustered)
- 30% edge and adversarial cases (nulls, truncation, conflicting instructions, prompt injection)
- 20% historical production bugs promoted to permanent regression cases

```json
{
  "case_id": "sql_gen_014",
  "stratum": "prod_regression",
  "input": "Top 5 active tenants by token usage in the last 7 days, excluding test tenants",
  "hard_constraints": [
    "valid_postgres_syntax",
    "must_filter_test_tenants",
    "no_select_star",
    "limit_5"
  ],
  "reference_notes": "Filter via tenant_type != 'sandbox', not name matching"
}
```

## Layered Funnel

Run cheap deterministic checks first and stop early on failure:

1. Deterministic rules (<5ms): JSON Schema, SQL/code syntax parsing, required keys, placeholder bans (`[TBD]`).
2. Grounding checks (~20ms): verify cited IDs exist in retrieved context.
3. Semantic judge: only runs on samples passing layers 1 and 2.

## Judge Calibration Notes

- Avoid 1–10 continuous scales (scores cluster around 7–9); use discrete `0 / 1` or `0 / 1 / 2`.
- Swap `(A, B)` and `(B, A)` in pairwise checks to cancel position bias:

```python
def unbiased_pairwise(judge_fn, query: str, ans_a: str, ans_b: str) -> str:
    r1 = judge_fn(query, ans_a, ans_b)
    r2 = judge_fn(query, ans_b, ans_a)
    if r1 == "A" and r2 == "B":
        return "A"
    if r1 == "B" and r2 == "A":
        return "B"
    return "TIE"
```

- Check Cohen's Kappa against 30–50 human anchors whenever changing judge models or rubrics; below 0.85, fix the rubric first.
