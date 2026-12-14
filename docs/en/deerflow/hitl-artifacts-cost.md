# Tiered HITL, Artifact Delivery & Unit Cost Control

- Classify tools into L0 read-only (auto), L1 sandbox-local writes (auto), and L2 external/irreversible mutations (LangGraph `interrupt()` + confirmation card).
- Scan sandbox output directories on stage completion, validate files, upload to signed object storage, and render download cards automatically.
- Cut median task cost >55% via model tiering (fast cheap models for sub-agent extraction), static cache-friendly prefixes (>75% cache hit rate), and early-stop breakers on repeated identical errors.
