# BYOK 编程 Agent 与滚动配额网关

日常用 Codex、ZCode、Antigravity 配合 `context-mode`、`rtk` 这类工具，加上多租户网关同时支持平台池和用户 BYOK Key 时，最常撞的是各供应商的 RPM / TPM 滚动窗口限流——编码 Agent 一次重构能连续发几十个长上下文请求，很容易触发 `429`。

## Redis Lua 滑动窗口预扣

按 `(tenant_id, provider, key_hash)` 在 Redis 里维护滑动窗口，用 Lua 脚本原子预扣，流结束后按真实 `usage` 结算退差额：

```lua
local now = tonumber(ARGV[1])
local window = tonumber(ARGV[2])
local limit = tonumber(ARGV[3])
local est_tokens = tonumber(ARGV[4])
redis.call('ZREMRANGEBYSCORE', KEYS[1], 0, now - window)
local used = 0
for _, v in ipairs(redis.call('ZRANGE', KEYS[1], 0, -1)) do
  used = used + tonumber(string.match(v, ':(%d+)$'))
end
if used + est_tokens > limit then return 0 end
redis.call('ZADD', KEYS[1], now, ARGV[5] .. ':' .. est_tokens)
return 1
```

## 几个实用约束

- 前台交互池和后台 Cron/Sub-Agent 池隔离，至少给前台保留 40% 配额水位，后台撞软阈值直接排队降速。
- 网关错误码拆清：`BYOK_KEY_INVALID`（Key 失效）、`PROVIDER_QUOTA_EXHAUSTED`（配额用尽，附恢复时间或切备池）、`UPSTREAM_5XX`（自动退避重试），别全吞成“系统繁忙”。
