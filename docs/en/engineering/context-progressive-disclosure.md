# Context Engineering: Progressive Disclosure, Cache & Compaction

Dumping 40 tool schemas into turn 1 hurts tool accuracy, busts prompt caches, and inflates TTFT.

## Progressive Disclosure

Expose only a lightweight catalog (name + one-line trigger) on turn 1 and expand full tool schemas or `SKILL.md` on demand when the task enters that domain.

## Cache-Friendly Prefix Order

Keep timestamps and dynamic snippets out of the top of the system prompt. Order from static to dynamic:
1. Static system instructions
2. Deterministically sorted tool definitions
3. Session-level cached files
4. Recent conversation turns and current-turn metadata at the end

## Anti-Amnesia Compaction

Naive summarization drops exact file paths, IDs, and failed commands. Enforce four preserved buckets: verified verbatim facts (IDs/URLs/numbers), active files, rejected dead ends with exact errors, and remaining checklist items.
