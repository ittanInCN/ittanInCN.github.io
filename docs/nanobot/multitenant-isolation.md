# 多租户隔离与 Postgres RLS

把单机 Agent 改成公网多租户，重点是把代码里所有隐式单例清干净：

- 文件系统：去掉全局工作区，每会话独立临时容器目录，暂停时同步到 `s3://bucket/{tenant_id}/{session_id}`。
- 工具执行：控制面不跑 `subprocess`，脚本和 bash 任务经 RPC 派发到无特权容器。
- 密钥：从 `config.json` / `.env` 迁到 KMS，只在 LLM 网关出口注入，沙箱环境变量里不放明文 Key。
- 出口流量：沙箱禁公网直连，统一走带租户头的透明 Egress Proxy，封禁内网段和云 Metadata。

## Postgres RLS 兜底

应用层靠手写 `WHERE tenant_id = ?` 迟早会漏，直接在数据库层开 Row-Level Security：

```sql
ALTER TABLE agent_memories ENABLE ROW LEVEL SECURITY;

CREATE POLICY tenant_isolation_policy ON agent_memories
  USING (tenant_id = current_setting('app.current_tenant_id', true)::uuid)
  WITH CHECK (tenant_id = current_setting('app.current_tenant_id', true)::uuid);
```

连接池拿到连接后在事务开头执行 `SET LOCAL app.current_tenant_id = '...'`，漏加过滤条件时数据库直接返回空集，不会串租户数据。
