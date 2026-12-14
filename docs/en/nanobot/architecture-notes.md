# HKUDS/nanobot Core Architecture Notes

`HKUDS/nanobot` is roughly 4,000 lines of plain Python across five clean layers:

```text
[1] Channel Adapters (15+ IM platforms -> InboundMessage / OutboundMessage)
          │
          ▼
[2] Core Agent Loop (Context -> LLM -> Tool Dispatch -> SubAgent)
          ├── [3] Memory & Compression (MEMORY.md / HISTORY.md)
          ├── [4] Skills & MCP (Markdown skills + MCP Client)
          └── [5] Scheduler & Presets (CronJob + modelPresets)
```

Channel adapters stay decoupled from agent state, file-based memory maps cleanly to Postgres + object storage, and the Skill/MCP split aligns with per-skill evals. Converting it to multi-tenant SaaS is mostly replacing single-process, local-disk, and in-memory assumptions layer by layer.
