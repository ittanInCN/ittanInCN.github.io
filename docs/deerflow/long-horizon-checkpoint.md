# 长程任务：Checkpoint 指针卸载与 SSE 断线重连

## 大对象指针卸载

跑 20~60 分钟的长程任务时，如果把抓回来的几百 KB HTML、CSV 直接写进 LangGraph State，每走一步 Checkpointer 都要序列化十几 MB 进 Postgres。

在工具输出写进 State 前拦截超过 `32 KB` 的内容，转存 S3/OSS，State 里只存指针和短预览：

```json
{
  "artifact_id": "art_8f2c9a",
  "uri": "s3://agent-artifacts/t_102/run_441/raw_crawl.json",
  "sha256": "e3b0c442...",
  "size_bytes": 482910,
  "preview": "前 500 字符摘要，用于判断是否需要分段读取..."
}
```

单步 Checkpoint 体积可以从平均 18 MB 压到 `<120 KB`。

## SSE `Last-Event-ID` 断线续传

给每条流式 Token 和工具状态事件编单调递增 `seq_id`，缓存进 Redis Stream（TTL 24 小时）。客户端切后台或断网重连时带 `Last-Event-ID`，网关从断点补推漏掉的事件，不中断后台跑图。
