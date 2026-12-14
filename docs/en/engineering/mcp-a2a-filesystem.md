# Choosing Between MCP, A2A, and Shared Filesystems

| Pattern | Best Fit | Common Misuse |
| :--- | :--- | :--- |
| MCP | Agent -> tools & data sources | Multi-turn negotiation between long-running agents |
| A2A | Cross-trust / cross-org delegation | Wrapping same-sandbox sub-agents in A2A boilerplate |
| Shared Filesystem | Same-sandbox collaborative sub-agents | Cross-org services without shared volumes |

For same-sandbox sub-agents, writing structured artifacts (`plan.md`, `research/pricing.json`, `output/patch.diff`) to a shared workspace keeps lead-agent context clean, makes debugging trivial (`ls` / `cat`), and lets atomic evals assert directly on files.
