# Concurrency-Safe Memory & Tenant MCP Mounting

Concurrent mobile/web turns and cron jobs break flat `MEMORY.md` overwrites, and full-file rewrites during compaction occasionally drop older facts.

- Move metadata to Postgres with optimistic locking (`UPDATE ... WHERE version = $old`) and encrypted blobs to object storage.
- Have compaction emit structured diffs (`ADD / UPDATE / DEPRECATE`) merged in code.
- Load tenant-scoped skill catalogs and pooled Streamable HTTP MCP clients per session—never spawn per-tenant `stdio` subprocesses on the shared control plane:

```python
async def build_session_runtime(tenant_id: str, user_id: str) -> SessionRuntime:
    skill_catalog = await skill_registry.get_catalog(tenant_id)
    mcp_clients = await mcp_pool.acquire_for_tenant(tenant_id, user_id)
    return SessionRuntime(skill_catalog=skill_catalog, mcp_clients=mcp_clients)
```
