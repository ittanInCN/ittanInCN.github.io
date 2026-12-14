# Long-Horizon Runs: Pointer Offloading & SSE Reconnects

Intercept tool outputs `>32 KB` before they hit LangGraph checkpointers, upload payloads to S3/OSS, and keep only compact pointers in state (cutting average checkpoints from 18 MB to `<120 KB`):

```json
{
  "artifact_id": "art_8f2c9a",
  "uri": "s3://agent-artifacts/t_102/run_441/raw_crawl.json",
  "sha256": "e3b0c442...",
  "size_bytes": 482910,
  "preview": "First 500 chars preview..."
}
```

Attach monotonic `seq_id` values to all streamed events in Redis Streams (24h TTL) so SSE clients resume cleanly via `Last-Event-ID`.
