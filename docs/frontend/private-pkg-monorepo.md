# 内网私有包治理与 pnpm Monorepo

同时维护十几个内网基础包（鉴权、请求网关、埋点、公共 Hooks、微前端桥接、设计 Token）时，多仓库改一个底层类型就要手动连发好几个包，联调靠 `npm link` 也经常出问题。切到 `pnpm Workspace + Turborepo + Changesets` 以后顺手很多。

## 依赖隔离

用 `pnpm` 严格依赖隔离挡住幽灵依赖（包里没写依赖，碰巧宿主装了就能跑，换项目直接白屏）：

- 运行时必带放 `dependencies`，宿主框架（`react`、`vue`）严格放 `peerDependencies`，防止打包出两份框架实例。
- 包间依赖写 `"@scope/utils": "workspace:*"`，本地直连源码，`pnpm publish` 时自动替换成精确版本号。
- `turbo.json` 配好 `build -> typecheck -> test` 拓扑缓存，CI 只重编改动影响到的子包。

## 发版与 Breaking Change 检查

```text
PR 提交
  ├── ESLint + TypeScript Project References + Vitest
  ├── API Extractor 导出签名比对（生成 .api.md Diff）
  ├── 校验 .changeset/*.md（patch / minor / major）
  └── 合并 main -> 自动生成 Release PR -> 审批后推送内网 Registry
```

API Extractor 检测到删除导出字段或收窄入参类型时，没写 `major` 变更集和迁移说明直接拦掉。高风险改动先发 `0.0.0-canary.<sha>` 或 `next` tag 给试点项目在预发验证；内网 Verdaccio / Nexus 开启上游公共依赖代理缓存，断外网时 CI 也能照常构建。
