# alibaba/skill-up 笔记：声明式 Skill 评测与 skill-upper

[`alibaba/skill-up`](https://github.com/alibaba/skill-up)（Go 编写，Apache 2.0）是一套面向 Agent Skill 的声明式评测 CLI，带一个同仓库的元技能 `skill-upper`，用于把失败报告转成修复和下一轮回归。

## 目录与配置

用 `eval.yaml` + `cases/*.yaml` 替代零散测试脚本，支持通过 `skill-up import --auto` 直接导入 Anthropic 的 `evals.json`：

```text
my-skill/
  ├── SKILL.md
  └── evals/
      ├── eval.yaml          # 环境、引擎、角色模型配置
      ├── cases/
      │   ├── basic-test.yaml
      │   └── edge-case.yaml
      └── fixtures/
          ├── repos/         # 隔离仓库模板
          └── scripts/       # 确定性脚本评分器
```

## 关键能力点

- 多引擎支持：内置 `codex`、`claude_code`、`qodercli`、`qwen_code`、`opencode`，也能用 `engine.custom` 通过本地命令或 HTTP 接自研 Agent。
- 三种评分策略：`rule_based`、`script`、`agent_judge`。被测 Agent、Agent Judge 和 User Simulator 可以分别配不同模型，支持多轮动态对话模拟。
- 产物格式：同时输出 Anthropic 兼容的 `grading.json`、`benchmark.json`，以及 `result.json`、JUnit XML 和 HTML 报告；仓库自带预烤镜像的 GitHub Action（`action.yml`）。

常用命令备忘：

```bash
# 跑全量并对比有无安装 Skill 的基线差异
skill-up run ./evals/eval.yaml --baseline --parallelism 4

# 连续跑 3 轮控方差，输出多格式报告
skill-up run ./evals/eval.yaml --iteration 3 --format json --format html --format junit
```

## skill-upper 闭环逻辑

`skill-upper` 的工作流比较克制：先读 `SKILL.md` 生成用例，驱动 `skill-up` 跑基线，再基于失败报告改 Skill 或补回归用例，最后把原版和候选版放一起对比。其中一条规则很实用：**如果候选版拿不出评测证据证明更好，保留原版就是有效结论**，避免瞎改过拟合。

和现有 OTel + 原子断言体系配合时，可以把沙箱终态检查脚本直接挂到 `script` 评分器里，再用 `engine.custom` 接内部 Harness，本地开发和 PR 跨引擎回归都能复用同一套 YAML。
