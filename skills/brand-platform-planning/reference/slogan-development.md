# Slogan Development

> Knowledge level: judgment | Last updated: 2026-07-02 | Source: westOeast project experience (desensitized)

Use this reference only after the strategic route, brand platform, or campaign proposition has passed evidence, public-communication, vocabulary, and product-truth checks. The slogan is a downstream expression of the route/proposition, not a substitute for it.

## Table of Contents

- Readiness gate
- Slogan ladder
- Slogan territories
- Territory-first generation
- Clustering
- Unexpected-but-inevitable check
- Second-pass repair
- Cross-language slogan handling
- Evaluation criteria
- Output format
- Useful prompts

## Readiness Gate

Do not generate slogans until these inputs are clear:

- Recommended route, platform idea, or campaign proposition
- Audience and communication context
- Product truths / proof pillars
- Vocabulary boundaries
- Claims guardrails
- Tone requirements
- Language requirements, such as Chinese, English, bilingual, formal, warm, industry, media, or campaign style
- Translation mode when the route and final slogan are in different languages

If any input is missing, proceed with assumptions and mark them clearly.

## Slogan Ladder

Move in this order:

```text
Route -> Platform idea or campaign proposition -> Promise / campaign value -> Proof pillars -> Language boundary -> Slogan territory -> Slogan line
```

The slogan should compress the strategy. It should not introduce a new strategy that the route cannot support.

If the user wants different slogan directions, do not begin with a flat list of lines. First generate different slogan territories, then write lines inside each territory.

## Slogan Territories

Generate slogans by territory, not as one undifferentiated list:

| Territory | Best For | Risk |
| --- | --- | --- |
| Corporate theme | Anniversaries, corporate campaigns, leadership communications | Can become too formal or generic |
| Industry scene | B2B, case videos, vertical storytelling | Can become too descriptive |
| Public-communication line | Media, social, broad business audiences, Line of Business stakeholders | Can over-simplify technical value |
| Proof-led line | Technical credibility, sales enablement, industry media | Can feel less emotional |
| Future-facing line | Repositioning, innovation, long-term platform | Can overreach if proof is thin |

## Territory-First Generation

Use this structure for each slogan territory:

```text
Slogan territory:
Parent route or campaign proposition:
Tension compressed:
Language world:
Audience takeaway:
Proof anchor:
Slogan options:
Risk:
```

Different slogan territories must differ in language world and audience takeaway. If they share the same tension, proposition, and metaphor, present them as variations inside one territory.

When the user asks for options that are very different, read `divergent-territory-generation.md` before slogan generation.

## Clustering

After generating raw slogans, cluster them before recommending:

| Cluster | Lines Included | Shared Territory | Keep / Merge / Drop | Reason |
| --- | --- | --- | --- | --- |
|  |  |  |  |  |

Use clustering to avoid mistaking small wording changes for strategic breadth.

Typical action:

- Keep one or two strongest lines per territory.
- Merge lines that use the same metaphor.
- Drop lines that sound good but cannot be supported by proof.
- Add a support line when the main line is memorable but light on proof.

## Unexpected-But-Inevitable Check

For campaign and brainstorming work, the best slogan should not only be correct. It should break category-default language while becoming reasonable through proof.

Check each slogan territory:

| Slogan Territory | Category Default | Surprise Move | Reasonable Anchor | Audience Click |
| --- | --- | --- | --- | --- |
|  |  |  |  |  |

If a line is memorable but unsupported, add proof through the support line or drop it. If a line is fully reasonable but expected, keep it as a conservative backup rather than the lead recommendation.

## Second-Pass Repair

Read `slogan-second-pass.md` when the first slogan set is accurate but flat, or when all options share the same language world.

Do not repair by changing adjectives. Repair by changing the mechanism:

- Old-perception reversal
- Product or event node
- Audience-entry behavior
- Scene or verb compression
- Anti-category stance
- Metaphor switch
- Proof inversion

After the second pass, recommend a brave lead, a balanced lead, and a safe backup. A short metaphorical line should have a proof-bearing support line.

## Cross-Language Slogan Handling

Read `language-mode-and-output-contract.md`, `bilingual-strategy-glossary.md`, and `transcreation-and-english-slogan-check.md` when slogans, campaign lines, route names, or support lines must work across Chinese and English.

Rules:

- Translate facts and proof.
- Transcreate route names, campaign themes, slogans, headlines, and executive quotes.
- Do not use literal translation as the default for English slogans.
- Check English lines for native rhythm, plain meaning, specificity, proof fit, business audience fit, and cultural risk.
- Check Chinese lines for natural phrasing, concrete subject, proof anchor, and over-poetic risk.
- If Chinese and English lines differ in wording, explain their shared strategy meaning.

Output:

| Route | CN Line | EN Line | Shared Meaning | Why Not Literal | Risk |
| --- | --- | --- | --- | --- | --- |

## Evaluation Criteria

Score or comment on:

- Route fit: does it express the chosen route, platform, or campaign proposition?
- Proof fit: can the brand prove it?
- Public-communication fit: can broader audiences understand and repeat it?
- Native-language fit: does it sound written in the target language rather than translated into it?
- Cross-language stability: does the target-language version preserve strategy and claim boundaries?
- Specificity: does it avoid category-generic language?
- Elasticity: can it support several channels or industry stories?
- Memorability: is it concise and distinctive?
- Surprise with proof: does it escape category-average language while staying anchored in evidence?
- Risk: does it overclaim, mislead, sound too technical, or sound too generic?
- Tone: does it fit the brand and proposal context?

## Output Format

Use this format:

| Territory | Parent Strategy | Language World | Audience Takeaway | Example Lines | Risk |
| --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |

Then evaluate individual lines:

| Slogan | Territory | What It Means | Why It Fits | Risk / Guardrail | Best Use |
| --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |

Then recommend 1-2 lead options and explain what to test next.

For bilingual outputs, add:

| Source Line | Target Line | Translation Mode | Native Fit | Claim Boundary | Recommendation |
| --- | --- | --- | --- | --- | --- |

## Useful Prompts

```text
基于已推荐的 route 和 proof pillars，继续推演 slogan。不要重新发散战略方向。请按 corporate theme、industry scene、public-communication line、proof-led line 四类各给 5 条。
```

```text
请筛选这些 slogan：是否承接 route / platform / campaign proposition，是否有产品 truth 支撑，是否适合大众传播，是否容易被企业里的 Line of Business 听懂和转述，是否存在过度承诺。最后推荐 1-2 条主推。
```

```text
请先把这些 slogan 按 territory 聚类。判断哪些只是同一隐喻下的改字，哪些真的代表不同传播方向。每个 territory 最多保留 2 条。
```

```text
请基于同一个 campaign proposition 生成 4 个真正不同的 slogan territories。每个 territory 必须更换 language world 和 audience takeaway，再各写 5 条 slogan。
```

```text
请把推荐 slogan 的语言边界说清楚：它表达什么，不表达什么；适合哪些渠道，不适合哪些渠道；需要哪些证据来支撑。
```

```text
请对这些 slogan 做“意外但必然”检查：它们避开了哪些品类默认说法？意外点在哪里？靠什么 proof 变得合理？听众理解后的 aha 是什么？
```
