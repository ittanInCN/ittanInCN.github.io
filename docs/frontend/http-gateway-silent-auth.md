# 请求网关 SDK：并发 401 单飞锁与幂等重试

业务项目各自写 Axios 拦截器，最常出三类问题：并发请求同时 401 引发刷新风暴、非幂等接口误重试导致重复提交、筛选条件切太快导致旧请求晚归覆写新数据。

## 并发 401 单飞锁

页面初始化同时发 8 个请求刚好撞上 Token 过期，不加锁会触发 8 次 `refreshToken`，后面几次还会把刚换回来的新 Token 顶失效。用同一个 Promise 锁住刷新：

```ts
let refreshPromise: Promise<string> | null = null;

export async function handleUnauthorized<T>(
  retryFn: (token: string) => Promise<T>,
  refreshFn: () => Promise<string>,
): Promise<T> {
  if (!refreshPromise) {
    refreshPromise = refreshFn().finally(() => {
      refreshPromise = null;
    });
  }
  const freshToken = await refreshPromise;
  return retryFn(freshToken);
}
```

并发期间只发 1 次刷新请求，其余 401 挂起等结果后重放；只有刷新接口本身失败才触发统一登出。

## 重试规则与请求取消

| 方法 / 状态码 | 重试策略 | 备注 |
| :--- | :--- | :--- |
| `GET` / `HEAD` / `OPTIONS` | 最多 2 次 | 仅限网络超时、断连、`502/503/504` |
| `POST` / `PUT` / `PATCH` | 默认不重试 | 显式带 `Idempotency-Key` 才允许 |
| 其余 `4xx`（除 `401/429`） | 不重试 | 直接透传业务错误码 |

退避间隔用 `baseDelay * 2^attempt + jitter` 防惊群；列表筛选或路由切换时用 `AbortController` 按 `requestKey` 自动取消前序未决请求。
