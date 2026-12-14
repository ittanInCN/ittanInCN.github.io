# Prompt 回归集与分层校验

改 Prompt 最容易出隐蔽回退：修了一个场景，另一个场景的 JSON 格式、拒答边界或字段约束悄悄失效。靠手测十几条基本兜不住，最省事的办法是在仓库里固定一份 `golden.jsonl`。

## 样本分层

评测集不用太大，200 条左右的高覆盖样本够日常回归用，大致按 5:3:2 配比：

- 50% 高频主路径（从线上脱敏日志抽样）
- 30% 边界与对抗样本（空值、超长截断、指令冲突、注入文本）
- 20% 历史线上 Bad Case（修完 bug 顺手沉淀一条，防复发）

单条用例结构：

```json
{
  "case_id": "sql_gen_014",
  "stratum": "prod_regression",
  "input": "统计近7天活跃租户的 Token 消耗 Top 5，排除测试租户",
  "hard_constraints": [
    "valid_postgres_syntax",
    "must_filter_test_tenants",
    "no_select_star",
    "limit_5"
  ],
  "reference_notes": "测试租户用 tenant_type != 'sandbox' 过滤，不要用名称模糊匹配"
}
```

## 分层校验

全量走 LLM-as-a-Judge 又慢又贵，而且模型打分本身有波动。按成本从低到高拆三层，前一层挂了直接返回：

1. 规则层（<5ms）：JSON Schema 校验、SQL/代码语法解析、必填字段检查、正则拦截 `[TBD]` 类占位符。
2. 溯源层（~20ms）：校验输出里引用的 ID 是否确实在检索上下文里，挡住编造引用。
3. 语义裁判层：只跑通过前两层的样本。

## 裁判校准备忘

- 别用 1~10 连续分，模型打分基本挤在 7~9 之间，区分度极差；直接用 `0 / 1` 或 `0 / 1 / 2` 离散档位。
- Pairwise 对比有明显的位置偏置，正反交换位置各跑一次，结论一致才算胜负，否则判平：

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

- 换裁判模型或改 Rubric 后，拉 30~50 条人工标注算一下 Cohen's Kappa，低于 0.85 先调 Rubric。
