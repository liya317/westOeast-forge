# LinkedIn Editor

把中文 B2B 营销材料，改成一篇更适合英文 LinkedIn 的 post，并在交付前做一次独立审稿。

LinkedIn Editor turns Chinese B2B marketing source material into one source-faithful English LinkedIn post, then reviews it before delivery.

它是主入口，也是 orchestrator：它会自动串起 writer 和 reviewer，完成：

```text
Writer draft -> Reviewer repair plan -> Writer exact local fix -> Reviewer final check -> Delivery
```

It is the main entry point. It runs the writer and independent reviewer for you, with bounded repair rounds and a final publish-safety check.

## 它适合谁

适合手里有中文 B2B 材料、想发英文 LinkedIn 的团队，尤其是：

- 中国 B2B 公司出海团队
- 品牌、内容、市场、公关同学
- 已经有中文新闻稿、公众号文章、产品资料、展会稿、案例稿，但不想直接机翻的人
- 想让 AI 写得更自然，但又不能乱编数字、客户、奖项、结果的人

It is for teams that have Chinese B2B source material and need one English LinkedIn feed post without losing the source boundary.

## 它做什么

- 先判断源文最多能诚实支撑什么。
- 再写一篇英文 LinkedIn post。
- 再让独立 reviewer 检查有没有编造、越界、体裁错位。
- 如果能局部修，就只做局部修。
- 如果缺关键证据，就停下来要 proof，不硬编。

It:

- sets a source ceiling before drafting,
- writes one English LinkedIn post,
- checks fact safety and reader appeal separately,
- repairs only bounded local issues,
- asks for proof when the stronger version needs missing evidence.

## 你会得到什么

一次完整运行通常会返回：

- **Final Client Draft**: 一篇干净的英文 LinkedIn post
- **Source Ceiling**: 这份源文最多能诚实支撑什么，不能支撑什么
- **Review Summary**: Publish Safety、Reader Pull、Genre Fit
- **Repair Log**: 修了哪里，为什么修
- **Proof Requests**: 想写得更强，还缺什么证据
- **Optional Angles**: 这份源文还能支撑哪些其他写法

The full pipeline returns the final draft, source ceiling, review summary, repair log, proof requests, and optional source-supported angles.

## 怎么启动

最常见的用法：

```text
Use $linkedin-editor to turn this Chinese B2B source into a reviewed English LinkedIn post.
```

然后粘贴你的中文源文。

Most users should start with the full pipeline:

```text
Use $linkedin-editor to turn this Chinese B2B source into a reviewed English LinkedIn post.
```

## 该用哪个入口

| 你现在有什么 | 用哪个入口 | 你会得到什么 |
|---|---|---|
| 有中文 B2B 源文，想要一篇能发的英文 LinkedIn post | `$linkedin-editor` | 最终稿、Source Ceiling、Review Summary、Repair Log、Proof Requests、Optional Angles |
| 已经有英文稿，想知道有没有编造、越界、体裁错位 | `$linkedin-editor-reviewer` | 发布安全判断、问题列表、Proof Requests、Repair Plan |
| 只想先看这份源文能怎么写，不需要完整审稿 | `$linkedin-editor-writer` | 初稿、Evidence Notes、Craft Notes、Proof Requests、Optional Angles |
| 源文很薄，比如只有获奖新闻或产品公告 | `$linkedin-editor` | 一篇更克制的诚实版本，外加它不能支撑什么 |
| 想让它补公开资料 | 明确说 `research-assisted mode` | 公开资料只能补背景，不能替客户证明结果 |

| Situation | Use | Result |
|---|---|---|
| You have a Chinese B2B source and want one publishable English LinkedIn post | `$linkedin-editor` | Full pipeline output |
| You already have an English draft and want to check whether it overclaims | `$linkedin-editor-reviewer` | Publish-safety review and repair plan |
| You want a first draft and source-supported directions before full review | `$linkedin-editor-writer` | Draft, notes, proof requests, optional angles |
| The source is thin, such as an award note or product announcement | `$linkedin-editor` | A modest honest version plus the source limits |
| You want public context added | Ask for `research-assisted mode` | Public context can add background, but cannot prove the client's own results |

## 它不做什么

它不承诺胜过专业英文写手。  
它不保证 LinkedIn 数据会更好。  
它不把薄材料变成真正的 thought leadership。  
它不替代发布前的人类审稿。  
它也不负责整套内容战略。

It does not beat an expert human writer, claim LinkedIn metrics will improve, turn thin source material into deep thought leadership, replace final human review, or solve the whole content strategy.

## 例子

**输入：** 一篇中文跨境支付产品资料，里面有产品能力、适用市场和一些营销形容词，但没有客户结果数据。

**输出：** 一篇英文 LinkedIn post。它会保留源文里真实的具体信息，去掉无法证明的夸张表达，并说明如果想写得更强，还需要哪些 proof。

**Input:** a Chinese B2B product source with capabilities, target markets, and promotional language, but no customer outcome data.

**Output:** one English LinkedIn post that keeps the real specifics, avoids unsupported claims, and names the proof needed for a stronger version.
