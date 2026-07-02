<div align="center">

# westOeast Forge

**B2B 出海营销方法论，工程化为开放 AI Skills**

*B2B global marketing judgment, engineered into open AI skills.*

`Manifesto` · `Methodology` · `Skills`

</div>

---

## 这是什么

westOeast Forge 是由 westOeast 发起的开源项目。我们把多年 B2B 出海营销实战中形成的方法论、判断框架和 AI 工作流，整理为可阅读、可使用、可贡献的开放资源。

这个 repo 面向三类人：

- 正在做出海营销的品牌方和市场团队
- 希望把 AI 用进 B2B marketing 工作流的从业者
- 愿意共建出海营销 skills 的开发者、策略人和内容人

## 如何使用一个 Skill

每个 skill 是一个独立文件夹，包含 AI 指令、判断规则和脱敏示例。使用前，**下载整个 skill 文件夹**（不只是单个文件）。

**路径 A：Claude.ai 网页版（无需代码）**

1. 打开 skill 文件夹，复制 `SKILL.md` 的全部内容
2. 进入 [Claude.ai](https://claude.ai) → 新建或打开一个 Project
3. 在 Project 的 **Custom Instructions** 里粘贴内容
4. 在对话框输入你的实际素材，开始使用

**路径 B：Claude Code CLI（开发者）**

1. 把 skill 文件夹复制到 `~/.claude/skills/`
2. 在终端运行 `claude`，直接调用对应 skill

> Forge skills 不是最终答案，是可复用的判断工作流。输出结果仍需你结合业务场景判断。

## 三条路径

| 你想做什么 | 去哪里 |
|---|---|
| 理解我们为什么做 Forge | [`MANIFESTO.md`](./MANIFESTO.md) |
| 阅读核心方法论 | [`methodology/`](./methodology/) |
| 使用或贡献 skills | [`skills/`](./skills/) |

## 首批 Skills

| Skill | 做什么 | 入口 |
|---|---|---|
| LinkedIn Editor | 将中文 B2B 出海内容改写、审校并修复为英文 LinkedIn feed post | [`skills/linkedin-editor/`](./skills/linkedin-editor/) |
| LinkedIn Editor Writer | LinkedIn 改写子 skill，负责 source-faithful 英文草稿 | [`skills/linkedin-editor-writer/`](./skills/linkedin-editor-writer/) |
| LinkedIn Editor Reviewer | LinkedIn 审校子 skill，负责 publish safety、reader pull 和 repair plan | [`skills/linkedin-editor-reviewer/`](./skills/linkedin-editor-reviewer/) |
| Slogan Generator | 基于 B2B message house 逻辑生成 campaign slogan 与方向 | [`skills/slogan-generator/`](./skills/slogan-generator/) |

更多 skills 会逐步开放。也欢迎提交你的出海营销 skill idea。

## 如何贡献

如果你想提交一个 skill，请先阅读：

- [`CONTRIBUTING.md`](./CONTRIBUTING.md)
- [`docs/how-to-submit-a-skill.md`](./docs/how-to-submit-a-skill.md)
- [`docs/open-source-boundary.md`](./docs/open-source-boundary.md)

一个好的 Forge skill 不只是 prompt。它应该包含真实场景、判断规则、脱敏 example，并能说明它比裸模型多了什么业务判断。

## License

- 文档、方法论、README: [`LICENSE-docs`](./LICENSE-docs)
- 代码、skills、可执行脚本: [`LICENSE-code`](./LICENSE-code)

## About westOeast

westOeast 是一家专注 B2B 高价值品牌全球化的营销服务机构，长期服务中国企业在全球市场中的品牌建设、市场进入与增长转化。

<div align="center">
<sub>Created by westOeast · 东西互动</sub>
</div>
