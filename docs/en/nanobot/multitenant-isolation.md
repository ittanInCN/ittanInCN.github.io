# Multi-Tenant Isolation & Postgres RLS

Key changes to eliminate single-user assumptions:
- Ephemeral per-session container workspaces synced to `s3://bucket/{tenant_id}/{session_id}` on pause.
- Zero `subprocess` execution on the control plane; dispatch shell tools to unprivileged sandboxes.
- KMS-backed secrets injected only at the LLM gateway hop; transparent egress proxy blocking private CIDRs and cloud metadata.

Enforce data isolation directly in Postgres via RLS:

```sql
ALTER TABLE agent_memories ENABLE ROW LEVEL SECURITY;

CREATE POLICY tenant_isolation_policy ON agent_memories
  USING (tenant_id = current_setting('app.current_tenant_id', true)::uuid)
  WITH CHECK (tenant_id = current_setting('app.current_tenant_id', true)::uuid);
```

Set `SET LOCAL app.current_tenant_id` at transaction start on every pooled connection.
