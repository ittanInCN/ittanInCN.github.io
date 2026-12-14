# Separating Prompt, Context, Harness, and Loop

When debugging agent systems, it helps to separate four layers:

- Prompt: single-turn wording, output format, few-shot examples. Fragile once many tools are attached.
- Context: what enters the window, when it enters, and how it compacts without breaking KV cache.
- Harness: deterministic infrastructure around the model—sandboxes, schema validation, HITL approval cards, checkpoints, and step/token budgets.
- Loop: verifiable feedback cycles (`pytest`, `tsc --noEmit`, SQL `EXPLAIN`) so the model self-corrects against concrete error signals.

Models set the capability ceiling; harness and loop discipline set your production SLA floor.
