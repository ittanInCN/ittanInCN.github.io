# BYOK Model Pools, Two-Phase Quota & Circuit Breakers

Abstract calls into `fast`, `balanced`, and `reasoning` tiers so tenants can override specific tiers with BYOK keys while falling back to platform pools cleanly:

```yaml
tier_routing:
  balanced:
    tenant_byok_first: true
    fallback_chain:
      - provider: anthropic_primary
        model: claude-sonnet-4
        timeout_ms: 25000
      - provider: google_vertex_backup
        model: gemini-2.5-pro
        timeout_ms: 25000
```

Pre-authorize `input_tokens + 0.5 * max_output_tokens` atomically in Redis (`402` on insufficient balance), reconcile exact usage on stream close, and trip per-`(provider, region)` circuit breakers when rolling 60s 5xx/timeout rates cross 15%.
