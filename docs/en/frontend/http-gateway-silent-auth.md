# HTTP Gateway SDK: Single-Flight 401 Refresh & Retries

## Single-Flight Token Refresh

Coalesce concurrent `401` responses behind one shared refresh promise:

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

## Retries & Cancellation

Retry `GET`/`HEAD`/`OPTIONS` up to 2x on timeouts and `502/503/504` with exponential backoff + jitter; never retry `POST`/`PUT`/`PATCH` unless an explicit `Idempotency-Key` is set. Bind `AbortController` to route/filter lifecycles to drop stale in-flight requests.
