# Micro-Frontend & Embedded SDK Isolation

| Approach | Strength | Watch Out For |
| :--- | :--- | :--- |
| CSS Modules / Prefix | Medium | Global resets and third-party modals |
| Shadow DOM | Strong | Portals mounted to `document.body` escape shadow styles |
| Iframe / WebComponent | Very Strong | Serialization overhead and cross-frame modal positioning |

Isolate globals via Proxy-backed `fakeWindow` sandboxes, use namespaced Typed EventBus instances instead of raw `window` events, and enforce symmetric `mount()` / `unmount()` cleanup (abort requests, detach listeners/observers, dispose WebGL contexts—verified via zero Detached DOM nodes across 10 mount/unmount cycles in DevTools Heap Snapshots).
