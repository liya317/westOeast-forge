# LinkedIn Editor

把中文 B2B 营销材料，改成一篇更适合英文 LinkedIn 的 post。

这不是一个“把内容一键写到满分”的工具。它是 westOeast Forge（铸能计划）里的一个开放技能：把我们在跨市场 B2B 内容工作里的隐性判断，变成可以使用、可以测试、可以被别人 fork 和改进的工作系统。

LinkedIn Editor turns Chinese B2B marketing source material into one English LinkedIn feed post. It is not a promise of perfect writing. It is an open skill that makes part of westOeast's cross-market B2B content judgment visible, reusable, testable, and improvable.

**Version:** v0.1.0  
**Updated:** 2026-06-27

---

## 它为什么存在

中国 B2B 公司手里常常有很多内容：新闻稿、公众号文章、产品资料、展会回顾、案例文章、白皮书、销售材料。

这些内容不能简单翻译成英文就发出去。

英文 B2B 内容生态和中文内容生态不一样。海外市场里，一家公司被理解和被信任，往往发生在很多分散的内容场景里：

- LinkedIn 上的专业讨论和个人/公司账号内容
- Newsletter、Substack、Medium 这类长内容
- Reddit 和垂直社区里的真实问题讨论
- YouTube 长视频、webinar、podcast 里的解释和观点
- Wikipedia、行业报告、合作伙伴材料、媒体报道等知识和信任入口

这些渠道不是同一种写法。它们对证据、观点、语气、来源、买家相关性和可信度的要求都不同。

所以问题不只是“中文翻英文”。真正的问题是：一份中文材料，在英文 B2B 内容市场里，应该怎么被重新组织，才能让买家理解它、相信它，并知道它和自己有什么关系？

LinkedIn Editor 先从最小的一步开始：把一份中文 B2B 源文，改成一篇英文 LinkedIn feed post。

这是起点，不是终点。

Chinese B2B teams often start with materials written for a different content environment: company announcements, WeChat articles, product brochures, event recaps, case stories, white papers, and sales materials.

English B2B content works through a more distributed set of trust channels: LinkedIn, newsletters, vertical communities, long-form video, podcasts, public knowledge surfaces, analyst materials, partner content, and industry media.

That means the task is not just translation. The task is adaptation: what should this source become in this channel, what evidence can it safely carry, what should stay out, and what would the buyer actually need to understand?

---

## 它属于铸能计划

westOeast Forge（铸能计划）想做的事，是把 B2B marketing 里的专业判断，变成开放的、可测试的 AI skills。

我们说的 skill，不是一个提示词，也不是一个模板。它应该包含：

- 任务边界：它做什么，不做什么
- 判断方式：它怎么判断一份材料该怎么处理
- 失败经验：什么情况下模型容易乱写
- 评估方式：怎么知道它有没有真的变好
- 真实案例：从真实工作里提炼出来的输入、输出、修改和审稿理由

LinkedIn Editor 是这个计划里的一个小技能。它展示的是一个很具体的判断：中文 B2B 源文进入英文 LinkedIn 时，怎样在可读性和事实边界之间取得更稳的平衡。

我们开放方法、流程、判断维度和脱敏案例。我们不开放客户特定情境下的完整答案。

简单说：

**开放 how to think，保护 what to answer。**

westOeast Forge is an effort to turn professional B2B marketing judgment into open, testable AI skills.

A skill is not just a prompt. It is a bounded work system: task scope, judgment rules, failure cases, examples, evaluation standards, and lessons from real work.

LinkedIn Editor is one small skill in that larger effort.

---

## 它做什么

这是一个三件套：

| Skill | 白话解释 | What it does |
|---|---|---|
| `linkedin-editor-writer` | 先判断源文能支撑什么，再写稿 | Reads the source, sets a source ceiling, then drafts one English LinkedIn post |
| `linkedin-editor-reviewer` | 独立审稿，专门抓编造、越界和体裁错位 | Reviews the draft against the source, checking fact safety and reader appeal separately |
| `linkedin-editor` | 把写手和审稿串起来 | Runs writer -> reviewer -> local repair -> final review |

为什么要拆开？

因为同一个模型自己写、自己审，很容易看不见自己的问题。这里让 writer 先写，再让 reviewer 从源文出发检查：有没有编数字、编客户、编结果、乱翻奖项名、把宽泛行业说窄，或把薄材料吹成深洞察。

The writer drafts. The reviewer checks. The main skill runs writing, review, repair, and final check in a bounded loop. That separation is the main safety mechanism.

---

## 你会得到什么

一次运行通常会返回：

- 一篇英文 LinkedIn post
- Source Ceiling：这份源文最多能诚实支撑什么
- Review Summary：能不能安全发，读起来是否有吸引力，体裁是否合适
- Repair Log：哪里被修过，为什么修
- Proof Requests：如果想写得更强，还需要补什么证据
- Optional Angles：这份源文还能支撑哪些其他写法，方便你 fork 或继续判断

它适合：

- 中文 B2B 新闻稿、案例、产品资料、展会回顾、长文观点稿
- 想把内容改成英文 LinkedIn post，但不想让模型乱编
- 想知道“这份源文最多能写到什么程度”
- 想把一个行业里的写作判断 fork 成自己的版本

It is useful when you have a real source and want one English LinkedIn post that is more channel-aware while staying inside the evidence boundary.

---

## 它不做什么

它不承诺胜过专业英文写手。  
它不保证 LinkedIn 数据会更好。  
它不把薄材料变成真正的 thought leadership。  
它不替代发布前的人类审稿。  
它也不负责整套内容战略。

LinkedIn 只是第一站。Newsletter、Reddit、Wikipedia、YouTube、podcast、Medium、垂直社区，都需要不同的判断。这个 skill 只处理其中一个最常见、也最容易开始测试的场景：一篇英文 LinkedIn feed post。

It does not claim to beat an expert human writer, claim LinkedIn metrics will improve, or solve the whole content strategy. It handles one channel and one post.

---

## 我们目前学到了什么

早期测试给我们的判断是：

**事实安全是它更强的地方。可读性目前是“不牺牲”，不是“稳赢”。**

在小规模真人盲测里，skill 版和普通 prompt 版整体打平：12 个已回收判断里，选择是 **6 : 6**。很多胜负都发生在开头 hook。

但逐句对源文查事实时，普通 prompt 版在 7 个案例里出现了 3 处走样，skill 版是 0 处。比如：

- 把奖项名和奖项类别翻错
- 编了一个源文没有的成本削减结果
- 把“行业专家”说窄成“工程师”

这不是统计证明，也不是巨大鸿沟。7 个案例太少，而且 4 个普通 prompt 稿本来也干净。更准确的说法是：

**它不是更会写爆款，而是更不容易为了好看而编。**

Early evidence:

- Human blind test: 12 completed reads, overall preference **6 : 6** between skill output and plain-prompt output.
- Fact-safety audit: in 7 cases, the plain-prompt drafts drifted in 3 cases; the skill output drifted in 0.
- Caveat: this is a small sample. The edge is real but narrow, and strongest on thin or culturally specific sources.

---

## 怎么用

推荐直接用入口：

```text
Use $linkedin-editor to turn this Chinese B2B source into a reviewed English LinkedIn post.
```

如果你不确定该用哪个入口，可以这样选：

| 你现在有什么 | 用哪个入口 | 你会得到什么 |
|---|---|---|
| 有中文 B2B 源文，想要一篇能发的英文 LinkedIn post | `$linkedin-editor` | 最终稿、Source Ceiling、Review Summary、Repair Log、Proof Requests、Optional Angles |
| 已经有英文稿，想知道有没有编造、越界、体裁错位 | `$linkedin-editor-reviewer` | 发布安全判断、问题列表、Proof Requests、Repair Plan |
| 只想先看这份源文能怎么写，不需要完整审稿 | `$linkedin-editor-writer` | 初稿、证据说明、写法说明、Proof Requests、Optional Angles |
| 源文很薄，比如只有获奖新闻或产品公告 | `$linkedin-editor` | 一篇更克制的诚实版本，外加它不能支撑什么 |
| 想让它补公开资料 | 明确说 `research-assisted mode` | 公开资料只能补背景，不能替客户证明结果 |

也可以拆开调用：

```text
Use $linkedin-editor-writer to draft from this source.
Use $linkedin-editor-reviewer to review this draft against the source.
```

In short: use `$linkedin-editor` for the full pipeline, `$linkedin-editor-writer` for drafting and source-supported angles, and `$linkedin-editor-reviewer` for auditing an existing draft.

安装时，请保留整个 `skills/linkedin-editor/` package。它里面包含三个 child skills：

```text
skills/linkedin-editor/
├── linkedin-editor/
├── linkedin-editor-writer/
└── linkedin-editor-reviewer/
```

如果你的 agent 平台只支持平铺 skills，再把这三个 child folders 一起复制到该平台的 skills 目录。

The three skills are platform-neutral. The writing and review logic lives in `SKILL.md` and `reference/`. `agents/openai.yaml` is included as an OpenAI adapter.

---

## 欢迎怎么共建

我们最欢迎的不是抽象建议，而是真实任务。

比如：

- 一份被 AI 改坏的中文材料
- 一篇听起来顺、但没有说清楚价值的英文稿
- 一个有证据、但买家相关性不够的客户案例
- 一个行业里常见、但模型总是误解的表达问题
- 一组你自己改过的 AI 初稿和修改理由

这些材料可以被脱敏。重要的是保留判断痕迹：为什么删掉这句，为什么换开头，为什么这个数字不能用，为什么这份源文不适合写成深度观点。

你可以 fork 这个 skill 到自己的行业里，补案例、补规则、补失败样本，也可以指出它在哪些任务上还不够好。

早期版本一定不完美。开源的意义不在于假装它已经完美，而是让更多真实使用把它推近理想状态。

We welcome contributors who bring real tasks: source material, AI drafts, human edits, comments, failures, and judgment notes. The goal is to turn real professional work into shared capability.

---

## 下一步

公开版本接下来会继续补：

- 更多脱敏案例
- 更清楚的安装和使用说明
- 更严格的事实安全测试
- 更好的 opening / hook 处理
- 更多行业 fork 和场景适配

Public next steps: more de-identified examples, clearer usage docs, stronger faithfulness checks, better opening handling, and more industry-specific forks.

---

## License

License pending before public release.

---

## Project background

`linkedin-editor` started as the LinkedIn writing skill inside the broader westOeast Forge effort. westOeast Forge is the public umbrella project name; this leaf skill keeps a plain name: LinkedIn Editor.

The design history is in `DESIGN-AND-FORK-LOG.md`. The blind test and safety audit are in the dated files in this folder.
