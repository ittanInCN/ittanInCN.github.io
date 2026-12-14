# BYOK Coding Agents & Rolling Quota Gateways

Pairing coding harnesses (Codex, ZCode, Antigravity) and context tools (`context-mode`, `rtk`) with BYOK keys quickly hits provider RPM/TPM rolling limits during refactors.

## Redis Lua Sliding-Window Pre-Auth

Track `(tenant_id, provider, key_hash)` in Redis with atomic pre-authorization and post-stream reconciliation:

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

Reserve >=40% headroom for interactive chat turns so background cron/sub-agents throttle first, and separate `BYOK_KEY_INVALID`, `PROVIDER_QUOTA_EXHAUSTED`, and `UPSTREAM_5XX` error codes.
