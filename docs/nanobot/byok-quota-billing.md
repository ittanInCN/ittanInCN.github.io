# BYOK 模型预设池、两阶段预扣与熔断

把原版 `modelPresets` 扩成多租户路由，抽象成三个逻辑档位（`fast`、`balanced`、`reasoning`），允许租户用 BYOK Key 覆盖指定档位，未配置或超限时按权重回退平台池：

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

## 两阶段配额账本

流式结束后再扣费会在高并发下把余额打成负数：

1. 预扣（Pre-Auth）：请求进网关时按 `input_tokens + max_output_tokens * 0.5` 在 Redis 原子冻结，不够直接返 `402`。
2. 结算（Settle）：流结束拿到精确 `usage` 后按实扣减并退还差额，异步写 Postgres 账单明细。

## 供应商熔断

按 `(provider, region)` 统计 60 秒滑动窗口的 5xx 和超时率，超过 15% 自动熔断 30 秒，新流量切备用区域。
