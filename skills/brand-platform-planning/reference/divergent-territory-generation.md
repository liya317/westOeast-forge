# Divergent Territory Generation

> Knowledge level: judgment | Last updated: 2026-07-02 | Source: westOeast project experience (desensitized)

Use this reference when a user asks for multiple routes, when existing routes feel similar, or when a strong phrase is pulling every option into the same language world. The goal is to create genuinely different strategic territories before writing slogans.

## Table of Contents

- When to trigger
- Territory contract
- Divergence axes
- Generation sequence
- Distance matrix
- Unexpected-but-inevitable check
- De-anchoring
- Clustering
- Red team
- Output format

## When To Trigger

Use this module when:

- The user asks for "truly different" routes, directions, or slogan territories.
- Multiple options share the same tension, proof base, metaphor, or audience takeaway.
- A previous phrase is anchoring the work too strongly.
- A B2B technical product needs public-communication routes, not just technical claim variations.
- The brief is thin and the work relies heavily on desktop research.

Do not run the full module for simple copy polishing or one-off line refinement unless the user asks for a broader reframe.

## Territory Contract

A territory is not a slogan. A territory is a strategic world with its own problem, brand role, proof base, language metaphor, and audience memory.

Each territory must declare:

```text
Territory name:
Tension:
Brand role:
Campaign proposition or platform implication:
Proof base:
Language world:
Audience takeaway:
Best endpoint:
Risk:
```

## Divergence Axes

Generate territories by changing at least three axes at a time:

| Axis | Example Differences |
| --- | --- |
| Tension | invisible value vs business pressure vs category cliche vs proof-story gap |
| Brand role | hidden enabler vs system upgrader vs local partner vs future infrastructure player |
| Proof base | product performance vs local footprint vs customer cases vs service ecosystem vs operations |
| Audience takeaway | "they make hidden systems work" vs "they help us respond to pressure" vs "they understand local scenes" |
| Language world | invisible/visible, pressure/response, partnership/proximity, future/infrastructure, story/proof |
| Time horizon | anniversary moment, launch campaign, three-year platform, future narrative reserve |
| Communication job | corporate credibility, media memorability, sales enablement, customer storytelling |

If the only difference is wording, do not call the outputs different routes.

## Generation Sequence

Use this sequence before recommending:

```text
1. Create a tension bank from research and evidence.
2. Select 4-6 different tensions, not only the strongest one.
3. Turn each tension into one raw territory.
4. Add one counter-territory that rejects the obvious direction.
5. Add one higher-order territory that changes the strategic question.
6. Score territory distance before writing slogans.
7. Check which territories are safe-but-expected versus unexpected-but-reasonable.
8. Merge similar territories into clusters.
9. Generate slogans only inside the surviving territories.
```

For most client-facing work, show 3 territories after clustering. Keep the extra raw territories as internal reasoning unless the user asks for the full exploration.

## Distance Matrix

Before selecting a winner, compare territories across these six mandatory fields:

| Territory | Tension | Brand Role | Proposition | Proof Base | Language Metaphor | Audience Takeaway | Verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| A |  |  |  |  |  |  |  |
| B |  |  |  |  |  |  |  |
| C |  |  |  |  |  |  |  |

Rule:

- At least three fields must differ for two territories to count as different.
- If fewer than three fields differ, merge them as slogan variations under one territory.
- If all territories share the same proof base and language world, regenerate before recommending.

## Unexpected-But-Inevitable Check

After the distance matrix, check whether each surviving territory escapes category-average marketing language while staying credible.

| Territory | Category Default | Surprise Move | Reasonable Anchor | Audience Click | Verdict |
| --- | --- | --- | --- | --- | --- |
| A |  |  |  |  |  |
| B |  |  |  |  |  |
| C |  |  |  |  |  |

Verdicts:

- Strong: unexpected and reasonable.
- Safe: reasonable but not surprising; improve or keep as a support layer.
- Weird: surprising but not reasonable; drop or re-anchor.
- Generic: neither surprising nor distinctive; reject.

If all territories are safe but expected, do not just rewrite slogans. Change the subject, metaphor, brand role, or audience memory while keeping the proof base.

## De-Anchoring

Use de-anchoring when a phrase or prior route is too dominant.

Steps:

1. List the anchoring words and ideas.
2. Ban them for one generation round.
3. Generate territories using different tensions, brand roles, and metaphors.
4. Reintroduce useful proof words only after the territory is clear.

Prompt:

```text
请暂时禁止使用这些词和近义表达：[锚定词]。
基于同一 brief，生成 5 个完全不同的 campaign territories。
每个 territory 必须更换 tension、brand role、proof base、language metaphor 或 audience takeaway 中至少 3 项。
不要写成 slogan 改字，先写战略 territory。
```

Unexpected-but-inevitable prompt:

```text
这个方向目前合理但不意外。请保留它的 product truth，不使用高频品类词，重新改变主语、隐喻或 brand role，生成 5 个“意外但必然”的 territory。每个版本说明 category default、surprise move、reasonable anchor、audience click。
```

Counter-route prompt:

```text
请生成一个反当前主方向的 route。不是反对品牌，而是拒绝当前方向的核心隐喻、价值入口或传播主语。
说明它解决什么不同问题，依靠什么不同 proof，适合什么不同 audience takeaway。
```

## Clustering

After raw generation, cluster territories:

| Cluster | Included Ideas | Shared Tension | Distinct Language World | Keep / Merge / Drop |
| --- | --- | --- | --- | --- |
|  |  |  |  |  |

Use clustering to prevent presenting one territory as several options.

Typical clusters:

- Invisible value
- Business pressure response
- Local partnership / proximity
- Future infrastructure
- Customer proof stories
- Category upgrade
- Counter-category stance

## Red Team

Before final recommendation, ask:

```text
If a competitor copied this tomorrow, what would still belong to the brand?
```

```text
Is this a strategy territory or only attractive language?
```

```text
Does this support the requested endpoint: campaign, brand platform, PR narrative, or route exploration?
```

```text
What evidence would a skeptical client ask for first?
```

## Output Format

```text
Divergence trigger:
Anchoring words / assumptions:
Raw territory set:
Distance matrix:
Unexpected-but-inevitable check:
Merged clusters:
Final territories:
Slogan territories:
Recommended route or next test:
```
