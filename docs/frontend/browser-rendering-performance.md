# 浏览器渲染性能与 3D/Canvas 帧率控制

## 守住 16.6ms 帧预算

- 避免强制同步布局（Layout Thrashing）：别在循环里交替写样式和读 `offsetHeight` / `getBoundingClientRect`，把读操作批量前置，写操作放 `requestAnimationFrame`，动画只动 `transform` 和 `opacity`。
- 超过 500 行的表格和日志流直接上虚拟滚动，真实 DOM 节点压在 50 个以内。
- 大 JSON 解析、前端排序筛选和 Diff 挪进 Web Worker，大块二进制用 `Transferable Objects`（`ArrayBuffer`）零拷贝移交，保住主线程 `INP < 200ms`。

## 3D / Canvas 7×24 运行要点

- 几何体走 Draco 压缩，贴图走 KTX2 / Basis 硬件纹理压缩，控住中低配大屏主机的显存峰值。
- 重复静态物件用 `InstancedMesh` 合批，单帧 Draw Call 压在 150 以内。
- 切场景或销毁模型时显式调 `geometry.dispose()`、`material.dispose()`、`texture.dispose()`，防止长时间运行 OOM。
- 实时 IoT 数据流加节流与离线缓存，接口断流时画面不白屏。
