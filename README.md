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

## 如何使用 Skills

每个 skill 是一个可复制使用的工作流包，通常包含 AI 指令、判断规则、测试用例和可选示例。使用前，**下载整个 skill 文件夹或 package 文件夹**（不只是单个文件）。

**方式 A：Claude.ai / ChatGPT / 其他网页 AI**

1. 打开 skill 文件夹，复制 `SKILL.md` 的全部内容
2. 新建一个 Project / GPT / 长上下文对话
3. 把 `SKILL.md` 放进 instructions；如果该 skill 有 `reference/`，也把相关文件作为 knowledge / context 上传
4. 在对话框输入你的实际素材，开始使用

**方式 B：Codex / Claude Code / 本地 agent**

1. 把 skill 文件夹或 package 里的子 skill 文件夹放进你的 agent skills 目录
2. 对 agent 说 `Use <skill-name> ...`
3. 对于 package 型 skill，例如 `linkedin-editor`，请保留整个 package，或把其中的 companion skills 一起安装

> Forge skills 不是最终答案，是可复用的判断工作流。输出结果仍需你结合业务场景判断。

## 三条路径

| 你想做什么 | 去哪里 |
|---|---|
| 理解我们为什么做 Forge | [`MANIFESTO.md`](./MANIFESTO.md) |
| 阅读核心方法论 | [`methodology/`](./methodology/) |
| 使用 skills | [`skills/`](./skills/) 和 [`docs/how-to-use-a-skill.md`](./docs/how-to-use-a-skill.md) |
| 贡献 skills / 查看标准 | [`CONTRIBUTING.md`](./CONTRIBUTING.md)、[`docs/how-to-submit-a-skill.md`](./docs/how-to-submit-a-skill.md)、[`docs/skill-review-standards.md`](./docs/skill-review-standards.md) |
| 判断公开边界 | [`docs/open-source-boundary.md`](./docs/open-source-boundary.md) |

## 首批 Skills

| Skill | 做什么 | 入口 |
|---|---|---|
| LinkedIn Editor | 三件套 package：改写、审校并修复中文 B2B 出海内容为英文 LinkedIn feed post | [`skills/linkedin-editor/`](./skills/linkedin-editor/) |
| Brand Platform Planning | 从 B2B 品牌/传播 brief 规划品牌平台、campaign proposition 与 slogan routes | [`skills/brand-platform-planning/`](./skills/brand-platform-planning/) |

更多 skills 会逐步开放。也欢迎提交你的出海营销 skill idea。

## 如何贡献

如果你想提交一个 skill，请先阅读 [`CONTRIBUTING.md`](./CONTRIBUTING.md)。这里是唯一的贡献标准入口，包含 Jun2026 Skill Standard。

一个好的 Forge skill 不只是 prompt。它必须有可检查的结构、测试用例、清楚的判断来源和公开/内部边界；脱敏 example 强烈建议提供，但没有真实素材时不要编造。

## License

- 文档、方法论、README: [`LICENSE-docs`](./LICENSE-docs)
- 代码、skills、可执行脚本: [`LICENSE-code`](./LICENSE-code)

## About westOeast

westOeast 是一家专注 B2B 高价值品牌全球化的营销服务机构，长期服务中国企业在全球市场中的品牌建设、市场进入与增长转化。

<div align="center">
<sub>Created by westOeast · 东西互动</sub>
</div>
