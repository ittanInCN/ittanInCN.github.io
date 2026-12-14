# 通用 SDK 分层与 Tree-Shaking 配置

写给多条业务线复用的公共 SDK，最容易踩的坑是把 `window`、`localStorage`、具体 UI 框架和网络库全揉进核心代码里。后面一旦有 Node SSR、Electron、小程序或微前端子应用要接，基本只能重写。

## 目录分层

```text
@scope/platform-sdk
  ├── core/          # 纯 TS 逻辑、状态机、类型定义（零 DOM/BOM 依赖）
  ├── adapters/      # 宿主适配：BrowserFetchAdapter / NodeAdapter / StorageAdapter
  └── bindings/      # 框架薄封装：React Hooks / Vue Composables（走 peerDependencies）
```

`core/` 不直接碰全局对象，所有 I/O 走接口注入。单测直接跑在纯 Node / Vitest 里，不用起 jsdom。

## package.json 导出与 Tree-Shaking

避免业务方只引一个函数结果把整包打进去，重点配三处：

```json
{
  "name": "@scope/core-sdk",
  "version": "2.4.0",
  "sideEffects": false,
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "import": "./dist/index.mjs",
      "require": "./dist/index.cjs"
    },
    "./auth": {
      "types": "./dist/auth/index.d.ts",
      "import": "./dist/auth/index.mjs",
      "require": "./dist/auth/index.cjs"
    }
  }
}
```

- 模块顶层不执行 `init()`、不挂全局监听、不改原型链，所有初始化由调用方显式 `createClient(options)` 触发。
- 按领域拆子路径（`./auth`、`./telemetry`、`./http`），配合 `tsup` / Rollup 保留边界。
- CI 里挂 `size-limit` 卡 gzip 体积上限。

## API 兼容备忘

- 公开方法统一用 `Options` 对象传参，后续加字段不破坏旧调用。
- 废弃接口留 `@deprecated` 注释 + 开发环境单次告警，至少保两个大版本。
- 错误导出固定 `ErrorCode` 枚举和 `SDKError` 类，别让业务方正则匹配报错文案。
