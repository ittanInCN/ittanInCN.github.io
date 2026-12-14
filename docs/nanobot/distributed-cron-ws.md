# 无状态 WebSocket 网关与分布式 Cron

单机版的进程内 WebSocket 和 `CronJob` 在多副本部署下会直接失效：断线重连落到别的 Pod 接不上流，定时任务会被多个副本同时触发多次。

## 无状态 WS 接入层

把长连接接入层（WS Edge）和 Agent 执行层（Worker）拆开，中间用 Redis Streams 转发：

```text
Client <--WS--> Edge Pod A --publish--> Redis Stream (session:{id}:in)
                                                │
                                          Worker Pod X (Agent Loop)
                                                │
Client <--WS--> Edge Pod B <--subscribe-- Redis Stream (session:{id}:out)
```

Edge Pod 重启后，客户端重连到任意副本带上上次收到的 `event_id` 即可补齐断线期间的流事件，后台推理不受影响。

## 分布式 Cron 抢占

用 Postgres 行锁替代进程内定时器，配合 `idempotency_key = hash(job_id + scheduled_minute)` 保证同一窗口至多执行一次：

```sql
WITH due_jobs AS (
  SELECT id FROM scheduled_jobs
  WHERE status = 'ACTIVE' AND next_run_at <= NOW()
  ORDER BY next_run_at ASC
  LIMIT 20
  FOR UPDATE SKIP LOCKED
)
UPDATE scheduled_jobs
SET status = 'DISPATCHED', locked_at = NOW()
WHERE id IN (SELECT id FROM due_jobs)
RETURNING *;
```
