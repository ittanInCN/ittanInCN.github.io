# Team Skill Library Structure & Version Pinning

Past 20–30 shared skills, loose markdown files cause trigger collisions and untraceable production regressions. Manage each skill like a versioned package:

```text
skills/
  └── billing-reconciliation/
      ├── SKILL.md           # Trigger conditions, negative boundaries, constraints
      ├── eval/
      │   ├── golden.jsonl
      │   └── assertions.py
      ├── scripts/           # Deterministic helpers
      └── CHANGELOG.md
```

Require `name`, `version`, `owner`, `trigger_when`, and `do_not_trigger_when` in frontmatter. Explicit negative boundaries prevent roughly half of cross-skill routing collisions.

## Collision Checks & Lockfiles

- Run semantic proximity checks across skill descriptions plus historical routing replays on every PR.
- Never load live `main` markdown in production. Pin exact versions and SHA-256 hashes in `skill_manifest.lock.json`, canary to 10% of tenants first, and roll back via a single version pin if OTel error rates spike.
