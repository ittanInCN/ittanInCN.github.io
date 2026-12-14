# Stateless WebSocket Edge & Distributed Cron

Decouple WS Edge pods from Agent Workers via Redis Streams so reconnecting clients resume from their last `event_id` across deploys. Replace in-process timers with `FOR UPDATE SKIP LOCKED` claims and `idempotency_key = hash(job_id + scheduled_minute)`:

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
