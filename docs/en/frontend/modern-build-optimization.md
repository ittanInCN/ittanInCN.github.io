# Frontend Build Optimization: Chunks, Cache & SourceMaps

Split bundles by change frequency:

```ts
manualChunks(id) {
  if (id.includes('node_modules')) {
    if (id.includes('react') || id.includes('scheduler')) return 'framework';
    if (id.includes('echarts') || id.includes('three')) return 'viz-heavy';
    return 'vendor-common';
  }
}
```

- Serve hashed framework/vendor assets with `Cache-Control: public, max-age=31536000, immutable` and HTML entries with `no-cache`.
- Lazy-load charts, 3D engines, rich text, and PDF viewers off the critical path.
- Trim deep barrel files (`export *`) to speed up HMR, emit `hidden-source-map` (upload `.map` files only to internal error tracking, never public CDNs), and diff `stats.json` in CI.
