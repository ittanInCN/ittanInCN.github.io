# 记忆并发写冲突与租户级 MCP 挂载

原版用本地 `HISTORY.md` 和 `MEMORY.md` 存记忆，上下文快满时重生成一份 `MEMORY.md`。放到多端并发和后台 Cron 同时触发的线上环境，有两个问题：覆写文件丢更新，以及整篇重写偶尔把旧事实吞掉。

## 记忆存储改造

- 元数据进 Postgres，加 `version` 字段走乐观锁（`UPDATE ... WHERE version = $old`）；长文本进加密对象存储。
- 压缩时不让模型重写整篇 `MEMORY.md`，改成输出结构化 Diff（`ADD / UPDATE / DEPRECATE`），由代码合并。

## 租户级 Skill 与 MCP 运行时

```python
async def build_session_runtime(tenant_id: str, user_id: str) -> SessionRuntime:
    skill_catalog = await skill_registry.get_catalog(tenant_id)
    mcp_clients = await mcp_pool.acquire_for_tenant(tenant_id, user_id)
    return SessionRuntime(skill_catalog=skill_catalog, mcp_clients=mcp_clients)
```

不要在共享控制面进程里按租户 `subprocess.Popen` 起本地 stdio MCP，僵尸进程和内存泄漏很快会把节点拖垮；远程工具统一走池化的 Streamable HTTP，高风险执行下沉到独立沙箱 Worker。
