# 微前端与嵌入式 SDK 隔离要点

多个异构子应用（React / Vue / 老系统）跑在同一个工作台，或者把通用挂件嵌进第三方页面时，出问题基本集中在样式污染、全局变量覆盖和卸载内存泄漏。

## 样式隔离

| 方式 | 隔离度 | 常见坑 |
| :--- | :--- | :--- |
| CSS Modules / 前缀命名空间 | 中 | 挡不住子应用自带的全局 Reset 和第三方弹窗样式 |
| Shadow DOM | 强 | 弹窗挂到 `document.body` 会脱离样式作用域，要改挂载容器 |
| Iframe / WebComponent 混合 | 极强 | 通信序列化、路由同步和跨界弹窗定位要额外桥接 |

## 运行时与卸载清理

- JS 侧用 Proxy 沙箱把子应用写入的全局变量收在 `fakeWindow` 里，卸载整表丢弃；跨应用通信走带命名空间的 Typed EventBus，别直接往 `window` 派裸事件。
- 嵌入式 SDK 强制对称实现 `mount(container, props)` 和 `unmount()`：`unmount` 里统一 `AbortController.abort()`、解绑 `window/document` 监听、销毁 `ResizeObserver/IntersectionObserver` 和 WebGL Context，用 Chrome Heap Snapshot 测连续挂卸 10 次确认 Detached DOM 归零。
