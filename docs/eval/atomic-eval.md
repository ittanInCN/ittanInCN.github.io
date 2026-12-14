# 原子化评测（Atomic Evaluation）

多步 Agent 跑完十几步后，只给一条 Skill 总结分还是看不出具体坏在哪一步。而且模型很会写看似合理的总结——回复里说“已修复 YAML 配置并跑通测试”，进沙箱看其实写错了路径，或者压根没跑测试。

原子化评测的思路很直接：少看模型嘴上怎么说，把验收条件拆成一组独立的布尔断言，直接验沙箱状态和工具轨迹。

## 断言分层

1. 沙箱终态断言：文件是否存在、AST 语法是否合法、Diff 有没有改到不该改的目录、数据库写入行数、单测命令真实退出码（`exit_code == 0`）。
2. 工具轨迹断言：必调工具是否触发、高危工具是否未调用、参数 Schema 校验、Token 与步数预算。
3. 残余语义断言：只有无法代码化的点（比如冲突披露、语气）才交给模型判。

代码和配置修改类任务里，70% 以上的检查都能下沉到第 1 层。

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

## 失败聚类与分级裁判

拆成原子断言后，跑完回归直接按断言名聚合失败数（比如 11 条挂在 `grounded_citations`，5 条挂在 `within_token_budget`），定位比看总分快得多。

语义断言在 CI 里跑两级：先用本地部署的 8B~14B 小模型（SLM Judge）做二元判定（单条 <120ms），置信度低于 `0.78` 的边界样本再升级给大模型复核。
