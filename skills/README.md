# Skills

Forge skills 把 B2B 出海营销中的判断，整理为可被 AI 调用的工作流。

## 一个好 Skill 应该是什么

一个 Forge skill 不只是 prompt。它应该包含：

- 适用场景和不适用场景
- 输入要求
- 判断规则或方法依据
- 至少三个验证用 test cases
- 建议提供一个脱敏 example
- 可复用的输出格式

> 🔴 **tests 是红线。** `examples/` 用来展示真实效果，`tests/` 用来验证 skill 是否达标。没有结构化测试的 skill 不予准入。

## 首批 Skills

> ⚠️ 首发清单待定。下表 skill 为**结构示意**，最终 highlight 哪几个，以样例确认后为准。
> 原则：highlight 的第一个必须判断密度最高、最像 westOeast，而非最通用、最好做。

| Skill | 类型 | 状态 | 入口 |
|---|---|---|---|
| Skill Evaluator | 元能力 · 判断密度最高（建议门面） | 占位 | [`skill-evaluator/`](./skill-evaluator/) |
| LinkedIn Editor | LinkedIn 改写工作流 | v0.1.0 candidate | [`linkedin-editor/`](./linkedin-editor/) |
| LinkedIn Editor Writer | LinkedIn 改写子 skill | v0.1.0 candidate | [`linkedin-editor-writer/`](./linkedin-editor-writer/) |
| LinkedIn Editor Reviewer | LinkedIn 审校子 skill | v0.1.0 candidate | [`linkedin-editor-reviewer/`](./linkedin-editor-reviewer/) |
| Slogan Generator | 判断 / 生产混合 | 占位 | [`slogan-generator/`](./slogan-generator/) |

未进首发的 skill 进入 **Coming next**，不用半成品占据第一屏。

## 提交新 Skill

请复制 [`_template/`](./_template/) 作为起点，并阅读：

- [`../docs/how-to-submit-a-skill.md`](../docs/how-to-submit-a-skill.md)
- [`../docs/skill-review-standards.md`](../docs/skill-review-standards.md)

## 推荐结构

```text
skills/<skill-name>/
├── README.md
├── SKILL.md
├── SPEC.md
├── reference/     # optional slot; required when SKILL.md references it
├── examples/      # strongly recommended for GitHub publication
├── tests/         # 🔴 at least 3 cases with input + expected
├── assets/        # optional
└── scripts/       # 可选：有可执行逻辑时才需要
```
