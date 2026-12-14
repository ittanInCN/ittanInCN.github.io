# Platform SDK Layering & Tree-Shaking

Coupling shared SDKs directly to `window`, `localStorage`, or a specific UI framework breaks as soon as Node SSR, Electron, or micro-frontends need to integrate.

## Layering

```text
@scope/platform-sdk
  ├── core/          # Pure TS logic, state machines, types (zero DOM/BOM)
  ├── adapters/      # BrowserFetchAdapter / NodeAdapter / StorageAdapter
  └── bindings/      # Thin React/Vue wrappers (peerDependencies)
```

Keep `core/` free of globals and inject I/O via adapters so unit tests run directly in Node/Vitest.

## Exports & Tree-Shaking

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

Avoid top-level side effects (no auto-`init()` on import), split subpaths by domain, and enforce gzip ceilings via `size-limit` in CI. Use named `Options` objects, keep `@deprecated` shims for at least two major cycles, and export stable `ErrorCode` enums.
