# Prompt、Context、Harness 与 Loop 的职责划分

做 Agent 系统时，不同阶段卡住的问题不一样，分四层看比较清楚：

- Prompt：管单轮指令、格式约束和 Few-shot。工具多了以后单靠改措辞非常脆弱。
- Context：管窗口里进什么、什么时候进、什么时候压缩，控制注意力稀释和缓存命中率。
- Harness：管模型外围的确定性底座——沙箱隔离、工具 Schema 校验、高危写操作审批卡、Checkpoint 持久化和步数/Token 预算。
- Loop：把任务接进可验证的反馈闭环里。写代码跑 `pytest` / `tsc --noEmit`，写 SQL 跑 `EXPLAIN`，有客观报错信号时模型自修复的稳定性会高很多。

模型版本决定能力上限，外围 Harness 和验证闭环决定线上能不能稳住 SLA。
