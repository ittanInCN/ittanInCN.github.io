# Agent Tracing with OTel GenAI + ClickHouse

Offload >4KB prompt/response payloads to S3/OSS in the OTel Collector (storing only `blob_uri`) and keep narrow structured span columns in ClickHouse:

```sql
CREATE TABLE agent_spans (
    ts DateTime64(3),
    trace_id String,
    span_id String,
    parent_span_id String,
    tenant_id LowCardinality(String),
    skill_name LowCardinality(String),
    tool_name LowCardinality(String),
    model LowCardinality(String),
    prompt_tokens UInt32,
    completion_tokens UInt32,
    cache_read_tokens UInt32,
    latency_ms UInt32,
    status_code LowCardinality(String),
    blob_uri String
) ENGINE = MergeTree()
PARTITION BY toYYYYMMDD(ts)
ORDER BY (tenant_id, skill_name, ts, trace_id)
TTL ts + INTERVAL 90 DAY;
```

This cuts storage cost by >80% while keeping sub-second slices on cache hit rate, tool retry loops, per-task token cost, and TTFT.
