# 前端监控与埋点 SDK：Web Vitals、卸载防丢数与自隔离

写监控和埋点 SDK 两条底线：不卡主线程，且自身报错绝不能影响宿主页面。

## 采集项

- 性能：`PerformanceObserver` 采集 `LCP`、`INP`、`CLS`、`TTFB`、慢资源和 Long Task（>50ms）。
- 异常：`window.onerror`、`unhandledrejection`、捕获阶段监听资源加载 `error`，附带最近 20 条行为面包屑和 `release` 版本号，服务端配合构建期上传的私有 SourceMap 还原堆栈。

## 上报与防丢数

- 常规埋点先入内存队列，攒够 20 条或间隔 5 秒走 `requestIdleCallback` 批量发。
- 页面关闭别指望 `unload`（移动端基本不触发），监听 `visibilitychange`（`hidden`）和 `pagehide`，优先 `navigator.sendBeacon`；注意 `sendBeacon` 有约 64KB 负载上限，超限切分或降级 `fetch(..., { keepalive: true })`。
- 断网或上报失败写进 IndexedDB 环状缓冲区（设上限比如 500 条 + TTL），恢复网络后退避补传。
- 所有公开入口和异步回调包 `try/catch`，内部异常静默吞掉；同堆栈指纹 60 秒内合并计数，防死循环打满日志集群。
