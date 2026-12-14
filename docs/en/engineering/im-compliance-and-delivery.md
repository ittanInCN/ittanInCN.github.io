# IM Compliance, Agent SaaS Security & 3D Delivery Checklist

## IM Channels

- Official APIs only (WeCom, Feishu, Slack); avoid unofficial hooks or RPA.
- Return HTTP 200 immediately within 3–5s webhook timeouts, push execution to a queue, and update progress cards asynchronously.
- Require explicit HITL confirmation cards for external mutations.

## Agent SaaS Security

1. Block RFC 1918 CIDRs, cloud metadata (`169.254.169.254`), and K8s APIs via NetworkPolicy + egress proxy.
2. Keep raw API keys/OAuth tokens in the control-plane proxy, never inside sandbox env vars.
3. Run non-root with `readOnlyRootFilesystem: true` and strict CPU/memory/PID cgroups.
4. Enforce authorization deterministically outside the LLM.

## 3D / 2.5D Displays

Set polygon, Draco/KTX2 compression, and draw-call ceilings before asset production, and decouple rendering from live IoT feeds with local caching and reconnect fallbacks for 24/7 uptime.
