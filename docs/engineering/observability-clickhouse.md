# Agent Span 观测：OTel GenAI + ClickHouse 冷热分离

Agent Trace 嵌套深、单条 Prompt/Response 动辄几百 KB，直接全量塞进 ES 或关系库存储成本太高。比较划算的做法是冷热分离：

- OTel Collector 拦截超过 4KB 的 Prompt/Response 报文，脱敏后写进 S3/OSS，Span 上只留 `blob_uri`。
- ClickHouse 只存聚合查询需要的窄字段，按天分区，90 天 TTL。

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

大文本剥离后 ClickHouse 存储能省 80% 以上，百万级 Span 下钻依然亚秒级。日常主要盯四个数：Prompt Cache 命中率（跌破 60% 查前缀变动）、工具报错与重试率、单任务中位/P95 Token 成本、TTFT 与沙箱启动耗时。
