# DeerFlow 2.0 Architecture Notes

`bytedance/deer-flow` 2.0 rewrites v1's fixed research flow into a LangGraph-based Agent Harness:

- LangGraph StateGraph + Checkpointing (pause/resume, HITL interrupts, time-travel replay)
- Dynamic Sub-Agents for isolated parallel research/coding
- Markdown Skills (`SKILL.md`) loaded progressively
- Pluggable Sandboxes (Local / Docker / Kubernetes)
- Standard Mode vs. Gateway Mode separation

Upstream explicitly assumes a trusted local environment. Before public multi-tenant use, four things need work: pod cold starts (8–15s), sandbox egress isolation, checkpoint state bloat on hour-long runs, and per-tenant step/token caps.
