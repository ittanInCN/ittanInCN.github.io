# Skill 级评测与过程指标

Agent 挂了十几个工具和技能后，单看全局端到端通过率很容易失真。如果某个低频核心技能（比如占流量 4% 的阶梯计费）在特定条件下全挂，只要高频问答表现正常，全局均值依然能维持在 88% 左右。

另外一种常见情况是最终回答蒙对了，但中间瞎调了五六个无关工具、参数反复报错重试、烧掉两万多 Token。只看终态文本根本发现不了。

## OTel 按 Skill 归因

在执行层给 OpenTelemetry Span 统一加 `skill.name` 和 `skill.version` 属性，离线评测和线上看板就能直接按技能拆失败率、步数和重试率：

```python
with tracer.start_as_current_span("agent.skill.execute") as span:
    span.set_attribute("skill.name", skill.name)
    span.set_attribute("skill.version", skill.version)
    span.set_attribute("gen_ai.request.model", model_name)
    result = await skill.run(ctx)
    span.set_attribute("skill.tool_calls", len(result.tool_calls))
    span.set_attribute("skill.redundant_retries", result.redundant_retries)
```

## 不同类型 Skill 的侧重点

- 检索/调研类：核心源召回、引用是否忠实原文、多源冲突有没有写出来。
- 工具/执行类：Tool Correctness（选对工具）、Argument Correctness（参数无幻觉、类型和时区合法）、Step Efficiency（多余重试比例）。
- 文档/交付类：结构完整、Schema 合规、代码/表格可用、不泄露内部路径。

## CI 阈值配置

按 Skill 单独设卡点，改单个 `SKILL.md` 时只跑该 Skill 的用例加一组路由冒烟，PR 回归可以压在 3 分钟内：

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
