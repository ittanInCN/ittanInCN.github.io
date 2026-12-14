# Production MCP Server Notes

## Transport

- Local CLI/IDE (`stdio`): never `print()` or log to `stdout`; send all diagnostics to `stderr` or JSON-RPC framing breaks.
- Remote multi-tenant: use Streamable HTTP backed by Redis session state rather than in-memory pod state.

## Schemas, Errors & Auth

- Group fragmented CRUD verbs into intent-level tools; specify exact date formats and JSON Schema `enum` values.
- Return short actionable errors instead of 50-line stack traces.
- Never accept `tenant_id` as an LLM-supplied tool argument; always pass tenant identity from the authenticated gateway:

```python
@mcp.tool()
async def query_orders(tenant_ctx: TenantContext, order_id: str) -> dict:
    if not tenant_ctx.can_read("orders"):
        return {"error": "FORBIDDEN", "hint": "Missing order read scope"}
    rows = await asyncio.wait_for(db.fetch_order(tenant_ctx.id, order_id), timeout=8.0)
    return truncate_payload(rows, max_chars=12000)
```
