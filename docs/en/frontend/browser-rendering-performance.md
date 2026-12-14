# Browser Rendering & 3D/Canvas Frame Budgets

- Avoid layout thrashing by batching DOM reads before `requestAnimationFrame` writes and animating only `transform` / `opacity`.
- Virtualize tables and log streams >500 rows (<50 active DOM nodes).
- Offload heavy JSON parsing, sorting, and diffs to Web Workers using `Transferable` `ArrayBuffer`s (`INP < 200ms`).
- For 24/7 WebGL / Three.js displays: use Draco geometry + KTX2/Basis textures, batch static meshes with `InstancedMesh` (<150 draw calls/frame), explicitly call `.dispose()` on geometries/materials/textures, and throttle/cache flaky IoT feeds.
