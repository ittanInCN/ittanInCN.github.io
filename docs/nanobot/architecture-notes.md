# HKUDS/nanobot 内核结构拆解

`HKUDS/nanobot` 核心代码大概 4,000 行 Python，没有多层抽象工厂，整条执行链路一个下午就能看明白。

## 五层结构

```text
[1] Channel Adapters (15+ IM 渠道 -> 统一 InboundMessage / OutboundMessage)
          │
          ▼
[2] Core Agent Loop (Context 组装 -> LLM -> Tool Dispatch -> SubAgent)
          ├── [3] Memory & Compression (MEMORY.md / HISTORY.md 周期压缩)
          ├── [4] Skills & MCP (Markdown 技能加载 + MCP Client)
          └── [5] Scheduler & Presets (CronJob + modelPresets)
```

## 方便二开的几个边界

- 渠道适配器只管把不同 IM 事件转成统一消息，不碰 Agent 状态。后面把内存总线换成 Redis Streams 时主循环基本不用动。
- 记忆直接落在 `MEMORY.md` 和 `HISTORY.md` 两个文件里，字段简单，往多租户 Postgres + 对象存储迁时映射很直白。
- 外部能力走 MCP，流程指令走 Markdown Skill，和独立 Skill 评测好对接。

原版按单用户本地助手设计（单进程、本地盘、进程内定时器和 WebSocket），转多租户 SaaS 主要就是把这几处单机假设逐个换掉。
