# Internal Private Packages & pnpm Monorepo

Managing a dozen internal packages across separate repos leads to manual release chains and brittle `npm link` setups. `pnpm Workspace + Turborepo + Changesets` keeps versioning predictable.

## Dependency Hygiene

- Strict `pnpm` isolation blocks phantom dependencies.
- Put host frameworks (`react`, `vue`) strictly in `peerDependencies` to prevent duplicate runtime instances.
- Link internal packages via `"workspace:*"` locally; `pnpm publish` resolves exact semver ranges on release.

## Release Gate

Run lint, TypeScript Project References, Vitest, **API Extractor** (`.api.md` diff to catch undeclared breaking changes), and `.changeset/*.md` checks on every PR. Ship risky changes under `0.0.0-canary.<sha>` or `next` first, and cache upstream public packages in Verdaccio/Nexus for air-gapped CI reliability.
