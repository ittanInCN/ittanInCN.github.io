# Notes on alibaba/skill-up: Declarative Eval & skill-upper

[`alibaba/skill-up`](https://github.com/alibaba/skill-up) (Go, Apache 2.0) is a declarative CLI for evaluating Agent Skills, paired with an in-repo meta-skill (`skill-upper`) that turns failed evals into targeted fixes and regression runs.

## Layout

Replaces ad-hoc scripts with `eval.yaml` + `cases/*.yaml`, and imports Anthropic's `evals.json` via `skill-up import --auto`:

```text
my-skill/
  ├── SKILL.md
  └── evals/
      ├── eval.yaml
      ├── cases/
      │   ├── basic-test.yaml
      │   └── edge-case.yaml
      └── fixtures/
          ├── repos/
          └── scripts/
```

## Key Mechanics

- Multi-engine: built-in `codex`, `claude_code`, `qodercli`, `qwen_code`, `opencode`, plus `engine.custom` (local command or HTTP) for custom agents.
- Judging & roles: `rule_based`, `script`, and `agent_judge`; Evaluated Agent, Agent Judge, and User Simulator can use separate models for multi-turn evaluation.
- Outputs: Anthropic-compatible `grading.json` and `benchmark.json`, plus `result.json`, JUnit XML, HTML reports, and a pre-baked GitHub Action (`action.yml`).

```bash
skill-up run ./evals/eval.yaml --baseline --parallelism 4
skill-up run ./evals/eval.yaml --iteration 3 --format json --format html --format junit
```

## skill-upper Loop

`skill-upper` reads `SKILL.md`, scaffolds eval cases, runs baseline comparisons, patches failures, and compares original vs. candidate. If a candidate lacks evidence-backed improvement, keeping the original is explicitly treated as a valid outcome. Pairing its `script` grader with deterministic sandbox assertions and bridging internal harnesses via `engine.custom` works cleanly for local dev and cross-engine PR checks.
