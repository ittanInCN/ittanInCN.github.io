# 前端构建优化：分包、缓存与 SourceMap 隔离

## 按变更频率拆 Chunk

全打进一个 `vendor.js` 改一行业务代码就击穿缓存，拆太碎又会引发请求瀑布流。按变更频率分三层比较稳：

```ts
manualChunks(id) {
  if (id.includes('node_modules')) {
    if (id.includes('react') || id.includes('scheduler')) return 'framework';
    if (id.includes('echarts') || id.includes('three')) return 'viz-heavy';
    return 'vendor-common';
  }
}
```

- 框架内核走强缓存：`Cache-Control: public, max-age=31536000, immutable`。
- 图表、3D、富文本、PDF 预览走动态 `import()` 移出首屏。
- `index.html` 必须配 `no-cache` 协商缓存，发版后立刻拉新清单。

## 几个容易忽略的点

- 清理深层 Barrel File（`index.ts` 到处 `export *`），模块图小了以后冷启动和 HMR 速度快一截。
- 生产构建用 `hidden-source-map`，产物里去掉 `sourceMappingURL` 注释，`.map` 文件只传内网监控平台，别发到公网 CDN。
- CI 每次产出 `stats.json` 体积对比，防误引全量 `moment`、`lodash` 或重复多版本包。
