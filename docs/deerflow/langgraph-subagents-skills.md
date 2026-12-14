# LangGraph 状态归约与动态 Sub-Agent 预算控制

## 并发分支的幂等 Reducer

主 Agent 同时派生多个并行 Sub-Agent 时，如果 `artifacts` 或状态列表没写好 Reducer，后返回的分支会把先返回的覆盖掉。给并发聚合字段挂按 ID 去重的合并函数：

```python
def merge_artifacts(existing: list[ArtifactRef], incoming: list[ArtifactRef]) -> list[ArtifactRef]:
    by_id = {item.id: item for item in existing}
    for item in incoming:
        by_id[item.id] = item
    return list(by_id.values())
```

## Sub-Agent 预算切分

放任子 Agent 自由跑很容易把单任务账单打爆，派生层加三条硬约束：
- 主任务带总上限（如 `max_steps=40, max_tokens=120k`），派生时按子任务切分额度（如每子 Agent 最多 10 步、25k Token）。
- 禁止子 Agent 递归派生孙 Agent。
- 子 Agent 结束只回传短摘要和落盘文件路径，不把子线程完整对话拼回主线程。

## Skill 两段式加载

首轮只在系统提示里放 Skill 名称和触发条件，命中后再把对应 `SKILL.md` 和辅助脚本挂载进沙箱工作区。
