# 团队 Skill 库目录规范与版本锁定

Skill 数量超过二三十个以后，散放 Markdown 很快会乱：触发词互相抢流量、有人改了工具返回结构搞挂别人、线上出问题查不到当时跑的是哪一版指令。

## 按代码包结构管理

```text
skills/
  └── billing-reconciliation/
      ├── SKILL.md           # 触发条件、负向排除边界、执行约束
      ├── eval/
      │   ├── golden.jsonl   # 专属回归集
      │   └── assertions.py  # 状态与轨迹断言
      ├── scripts/           # 能用脚本确定的不写进 Prompt
      └── CHANGELOG.md
```

Frontmatter 强制要求写 `name`、`version`、`owner`、`trigger_when` 和 `do_not_trigger_when`。把负向排除条件写清楚，能直接省掉一半路由冲突。

## 冲突检查与版本锁

- PR 提交流水线里把所有 Skill 的 `description` 做一次近邻相似度检查，并重放历史路由测试集，抢了已有 Skill 样本直接报错。
- 线上不直接读 `main` 分支最新文本，通过 `skill_manifest.lock.json` 锁死每个 Skill 的版本号和 SHA-256 哈希。新版本先放 10% 租户灰度，看 OTel 步数和报错率没异常再推全量，出问题改版本号秒级回滚。
