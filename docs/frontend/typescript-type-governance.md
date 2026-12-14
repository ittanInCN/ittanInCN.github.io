# 大型前端项目的 TypeScript 契约与编译性能

## 契约生成与边界校验

手写后端 DTO 类型迟早跟服务端脱节。直接用 OpenAPI 3.x / JSON Schema / Protobuf 生成请求响应类型；外部不可信输入（API 响应、URL Query、localStorage）在边界层用 `zod` / `valibot` 校验收窄，内部代码就能少写一堆 `?.` 和 `as any`。

## 用判别联合代替松散布尔值

避免 `isLoading`、`isError`、`data` 组合出非法中间态：

```ts
type AsyncState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; code: string; message: string };
```

`switch (state.status)` 配 `never` 穷尽检查，加新状态时编译器直接报漏处理的分支。

## `tsc` 变慢时的排查项

- Monorepo 开启 Project References + `composite: true`，按包缓存 `.tsbuildinfo`。
- SDK 公开导出函数显式写返回类型，避免编译器跨模块深推巨型联合类型。
- 定期跑 `tsc --generateTrace` 找耗时最长的条件类型或过深交叉类型（`&` 链），保持 `strict: true` 和 `noUncheckedIndexedAccess: true` 下的秒级反馈。
