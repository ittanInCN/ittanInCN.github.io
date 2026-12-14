# DeerFlow 2.0 架构拆解

`bytedance/deer-flow` 的 2.0 版本把 v1 偏固定的 Deep Research 编排流重写成了基于 **LangGraph** 的通用 Agent Harness。

## 核心组件

- LangGraph StateGraph + Checkpointing：显式状态机，支持暂停恢复、HITL 中断和节点回放（Time Travel）。
- Dynamic Sub-Agents：主 Agent 运行时按需派生隔离的子 Agent 并行跑调研或编码，不污染主线程上下文。
- Markdown Skills（`SKILL.md`）：领域工作流拆成可版本化的 Markdown 手册按需加载。
- Pluggable Sandboxes：支持 Local、Docker、Kubernetes 三档沙箱。
- Standard Mode / Gateway Mode 分离：网关层管鉴权和会话，执行层专注跑图。

## 公网多租户改造前必改的四处

上游文档明确写了默认本地部署假设**受信任环境**。直接挂公网会撞四个问题：
1. K8s Pod 按需冷启动 8~15 秒，等待时间太长。
2. 默认沙箱网络能打到内网和云 Metadata。
3. 小时级任务把大报文塞进 Graph State 会把 Checkpoint 撑爆。
4. 缺少按租户和子 Agent 的硬步数/Token 预算熔断。
