# Skill-Level Evaluation & Process Metrics

Once an agent uses a dozen tools and skills, an aggregate end-to-end pass rate hides localized outages. A low-frequency billing skill (4% of traffic) can fail 100% of the time while overall pass rate still reads 88%.

Final-answer grading also misses noisy trajectories—calling six irrelevant tools, hitting repeated schema errors, and burning 25k tokens before stumbling onto the right answer.

## Per-Skill OTel Attribution

Attach `skill.name` and `skill.version` to OpenTelemetry spans so offline evals and prod dashboards slice failure rates, step counts, and retries per skill:

```python
with tracer.start_as_current_span("agent.skill.execute") as span:
    span.set_attribute("skill.name", skill.name)
    span.set_attribute("skill.version", skill.version)
    span.set_attribute("gen_ai.request.model", model_name)
    result = await skill.run(ctx)
    span.set_attribute("skill.tool_calls", len(result.tool_calls))
    span.set_attribute("skill.redundant_retries", result.redundant_retries)
```

## Rubric Focus by Skill Type

- Retrieval/research: primary source recall, citation fidelity, explicit surfacing of conflicts.
- Tool/execution: Tool Correctness, Argument Correctness (no hallucinated IDs or missing timezones), Step Efficiency.
- Delivery/generation: structural integrity, schema compliance, runnable outputs, no leaked internal paths.

## Per-Skill CI Thresholds

```yaml
skill_gates:
  query_rewrite:
    min_pass_rate: 0.95
    max_p95_latency_ms: 1800
  mcp_tool_dispatch:
    min_tool_correctness: 0.96
    min_arg_correctness: 0.95
    max_redundant_call_rate: 0.08
  billing_calc_skill:
    min_pass_rate: 0.99
    allow_regression_count: 0
```

PRs editing one `SKILL.md` only run that skill's golden slice plus a routing smoke test, keeping feedback under 3 minutes.
