# Frontend Observability & Telemetry SDK

Two invariants: zero main-thread jank and complete fault isolation from the host app.

- Collect `LCP`, `INP`, `CLS`, `TTFB`, and Long Tasks (>50ms) via `PerformanceObserver`; capture `window.onerror`, `unhandledrejection`, and resource errors with 20 breadcrumbs and build `release` IDs for server-side SourceMap resolution.
- Batch normal events in memory and flush via `requestIdleCallback`.
- On page hide (`visibilitychange` / `pagehide`), flush with `navigator.sendBeacon` (splitting payloads near the ~64KB limit or falling back to `fetch(..., { keepalive: true })`).
- Buffer offline failures in a size-capped IndexedDB ring buffer (e.g., 500 entries + TTL), wrap all SDK entry points in `try/catch`, and deduplicate identical error stacks over 60s windows.
