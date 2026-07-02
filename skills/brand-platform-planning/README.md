# Brand Platform Planning

把复杂的 B2B 品牌、传播、campaign 或 GTM brief，整理成可以进入提案的品牌平台、campaign proposition、slogan routes、PR/content narrative 或 B2B GTM strategy routes。

Brand Platform Planning turns complex briefs into proposal-ready brand platform, campaign proposition, slogan, PR/content narrative, or B2B GTM strategy routes — in Chinese, English, or bilingual contexts.

## 它为什么存在

很多 B2B 出海项目的问题，不是“缺一句好听的 slogan”，而是 brief 里的任务层级混在一起：

- 品牌平台、campaign proposition、slogan、message house 混成一句话
- 技术产品事实很硬，但对外表达听起来像内部材料
- 客户一上来要 slogan，但还没有 tension、audience meaning 和 proof base
- 中文策略能讲通，英文表达却像直译
- 路线看似很多，其实只是同一个意思的不同措辞

这个 skill 的作用，是先判断任务层级，再生成真正不同的策略路线，并把每条路线放回证据、受众、表达和提案角色里检查。

The skill exists because many B2B strategy briefs are not just copy requests. They need task routing, tension mining, evidence discipline, route divergence, public-communication translation, and bilingual strategy judgment before final wording.

## 什么时候用

适合这些任务：

- 品牌平台、定位、re-branding 路线生成
- Campaign proposition、campaign theme、slogan / tagline development
- PR/content narrative、message house、talking points
- B2B GTM、demand generation、buyer journey、channel architecture
- 把技术产品、材料、软件、基础设施能力翻译成更容易被业务、媒体、伙伴和非技术受众理解的表达
- 中英双语策略、英文 slogan、transcreation
- 比较多条策略路线，判断哪条更适合进入提案

Use it for brand platform, positioning, campaign proposition, slogan routes, PR/content narrative, B2B GTM planning, public-communication translation for technical products, bilingual strategy, and route evaluation.

## 什么时候不要用

不适合这些任务：

- 大批量最终 copy production
- 视觉识别、media plan、预算排期
- 商标、法律、合规、事实实时核验
- 一手用户研究本身
- 非中英语言对的深度 transcreation

It does not replace legal review, live fact-checking, primary research, visual identity work, or final production copy at scale.

## 怎么用

**Codex / compatible skill runners:**

```bash
mkdir -p ~/.codex/skills
cp -R skills/brand-platform-planning ~/.codex/skills/brand-platform-planning
```

Then in a new session:

```text
Use brand-platform-planning to classify this brief and generate route options.
```

**Claude / ChatGPT / other web AI:**

Upload or paste `SKILL.md`, and include the relevant `reference/` files as project knowledge or conversation context when the task needs deeper rules.

你可以这样启动：

```text
Use brand-platform-planning to classify this brief, identify the real planning task, and generate 3 distinct strategy routes.
Output in Chinese, with English route name options.

[paste brief]
```

Provide:

- Brief or source material
- Basic product/business facts
- Target audience or buyer role, if known
- Desired endpoint: brand platform, campaign proposition, slogan, PR narrative, GTM plan, or route comparison
- Language mode: Chinese, English, bilingual, translation, or transcreation

## 你会得到什么

一次完整输出通常会包括：

- **Task route**: 这到底是品牌、campaign、PR/content、GTM、slogan，还是 route exploration
- **Brief health**: brief 是否缺证据、任务层级是否混乱、是否 slogan-first
- **Evidence map**: 哪些是事实、合理推断、假设和不能说的 claim
- **Strategic routes**: 多条真正不同的路线，每条有 tension、audience meaning、proof base、claim class、risk 和 proposal role
- **Recommendation**: 哪条路线最值得推进，为什么
- **Language / transcreation notes**: 如果涉及中英双语，说明哪些词应该翻译，哪些需要 transcreate
- **Proof requests**: 想把路线做实，还需要补什么证据

The output is designed for planners: route classification, evidence boundaries, divergent strategic territories, recommendation logic, language notes, and proof requests.

## Example

**Input (abridged brief):**

> Industrial sensor manufacturer, 90% of revenue from OEM contracts, launching first branded product line for factory-automation integrators in Europe. Founder wants "a slogan like Intel Inside." Product facts: 10-year field failure rate below 0.1%, certified for explosive environments, 48-hour replacement guarantee. No audience research available.

**Output (abridged):**

> **Brief health:** slogan requested before strategy — running bad-brief triage. Working assumption: real task is a brand platform for the branded line, slogan comes after route validation.
> **Task route:** branding (new branded product line), endpoint = brand platform + slogan territories.
> **Route A — "Uptime is the product":** tension = integrators are paid for uptime but sensor failures are invisible until they are catastrophic; proof base = 0.1% 10-year failure rate (verified fact), 48h replacement (verified fact); public-communication translation = "the sensor you never think about again"; proposal role = main platform candidate.
> **Route B / Route C:** [two genuinely different territories with tension, proof base, claim class, risks]
> **Recommendation:** Route A wins on ownability and evidence; "Intel Inside" analogy rejected because ingredient-brand strategy requires end-customer pull the brief shows no evidence for. **Evidence still needed:** integrator interviews on switching triggers; competitor warranty benchmarks.

## Files

- `SKILL.md` — core instructions: Purpose, Inputs, Rules, Workflow, Output, Limitations
- `reference/` — methodology-layer and judgment-layer rule files
- `tests/` — 3 test cases, each with `input.md` and `expected.md`
- `SPEC.md` — acceptance spec for reviewers
- `agents/openai.yaml` — agent runner metadata
