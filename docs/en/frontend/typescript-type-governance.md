# TypeScript Contracts & Compiler Performance

Generate DTO types from OpenAPI 3.x / JSON Schema / Protobuf rather than hand-maintaining them, and narrow untrusted boundary inputs (`zod` / `valibot`) at the edge.

Model async state machines with discriminated unions instead of loose boolean flags:

```ts
type AsyncState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; code: string; message: string };
```

For large monorepos, enable Project References (`composite: true`), add explicit return types to exported SDK functions, and profile slow type instantiations with `tsc --generateTrace`.
