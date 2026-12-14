# MCP、A2A 与共享文件系统选型

多 Agent 协作不需要上来就叠满协议，按边界选三种模式就够了：

| 模式 | 适用边界 | 常见误用 |
| :--- | :--- | :--- |
| MCP | Agent 调工具与数据源 | 硬拿 MCP 做两个长程 Agent 之间的多轮协商 |
| A2A | 跨信任域 / 跨团队 Agent 委派 | 同沙箱父子 Sub-Agent 硬套 A2A，徒增序列化开销 |
| 共享文件系统 | 同沙箱内多个 Sub-Agent 协作 | 无共享卷的跨组织分布式服务 |

同沙箱内跑主 Agent 和子 Agent 时，直接挂载同一个工作目录传结构化文件最省事：

```text
/workspace/task_9042/
  ├── plan.md           # 任务状态清单
  ├── research/
  │   ├── pricing.json  # 调研子 Agent 落盘的事实与来源 URL
  │   └── risks.md
  └── output/
      └── patch.diff    # 编码子 Agent 产出的补丁
```

主 Agent 按需读结果文件，不用吞子线程几万字中间对话；排障直接 `ls` / `cat`；单测和原子评测直接断言工作区文件状态即可。
