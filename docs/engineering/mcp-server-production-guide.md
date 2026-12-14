# MCP Server 开发与线上避坑备忘

## 传输层

- 本地 IDE / CLI 用 `stdio`：严禁往 `stdout` 打 `print()` 或日志，诊断日志一律走 `stderr`，否则 JSON-RPC 帧解析直接崩。
- 远程多租户用 Streamable HTTP：Session 状态放 Redis，别绑死在单机进程内存里，不然 K8s 滚动发布直接把在线会话踢断。

## Tool Schema 与报错

- 别把 CRUD 拆成几十个碎工具，按高频意图合并。
- 日期参数直接写明格式（如 `YYYY-MM-DD (UTC+8)`），有限取值用标准 `enum`。
- 报错别甩 50 行 Traceback，返回短结构化错误（错误码 + 缺什么字段 + 建议动作），方便模型自修。

## 鉴权与截断

租户身份只能从认证网关 Header 透传，绝不能作为 Tool 参数让模型自己传：

```python
@mcp.tool()
async def query_orders(tenant_ctx: TenantContext, order_id: str) -> dict:
    if not tenant_ctx.can_read("orders"):
        return {"error": "FORBIDDEN", "hint": "无订单读取权限"}
    rows = await asyncio.wait_for(db.fetch_order(tenant_ctx.id, order_id), timeout=8.0)
    return truncate_payload(rows, max_chars=12000)
```

所有查询必须带硬超时和返回体积截断，防止单次大结果直接把调用方上下文撑爆。
