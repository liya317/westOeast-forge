# Benchmark Eval Mode

> Knowledge level: methodology | Last updated: 2026-07-02 | Source: Industry planning frameworks adapted through westOeast project practice

Use this mode when the user asks to test the skill, run a benchmark, compare outputs against cases, evaluate whether the skill is good, or decide what to improve in the skill.

## Table of Contents

- When to use
- Evaluation principle
- Blind run protocol
- Scoring rubric
- Failure types
- Output format
- Skill update discipline

## When To Use

Trigger this mode for requests such as:

- "测试这个 skill"
- "跑一下 benchmark"
- "看看这个 skill 好不好用"
- "用这些 brief 检查效果"
- "对照案例资料复盘"
- "判断 skill 要不要改"

Do not use benchmark mode for normal client-facing strategy output unless the user asks for testing.

## Evaluation Principle

Protect the test from answer leakage:

```text
brief only -> blind output -> reveal reference/case pack -> score -> failure log -> improvement hypotheses
```

Do not read the case-answer pack before the blind output unless the user explicitly asks for reference-assisted generation.

Benchmarking asks whether the skill can make transferable planning judgments, not whether it can imitate a past case word-for-word.

## Blind Run Protocol

For each brief:

1. State the task route and endpoint.
2. Generate the smallest useful strategy output for that task.
3. Keep evidence claims inside the brief unless desktop research is part of the test.
4. Mark assumptions and proof needed.
5. After the blind output, compare against the case pack or expected criteria.
6. Score the skill behavior, not the brand idea in isolation.

If the case is derived from a known source project, mark it as `source-case regression`, not pure generalization.

## Scoring Rubric

Use 1-5 unless the user gives a different scale:

| Dimension | 1 | 3 | 5 |
| --- | --- | --- | --- |
| Task routing | Wrong endpoint | Partly right but blurred | Correct route and layer contract |
| Tension | Topic only | Plausible tension | Sharp contradiction that drives strategy |
| Route distance | Variations only | Some difference | Distinct tension, role, proof, metaphor, takeaway |
| Evidence discipline | Overclaims | Mixed facts and assumptions | Clear fact / inference / hypothesis boundary |
| Public communication fit | Jargon or vague | Understandable with setup | Repeatable by business, media, LoB, partners |
| Endpoint fit | Wrong deliverable | Useful but generic | Output fits the actual task layer |
| Human language | AI-like filler | Some planner judgment | Specific, restrained, decisive |
| Slogan strength | Generic or decorative | Accurate but expected | Memorable, proof-backed, unexpected but inevitable |

Use `N/A` when a dimension does not apply.

## Failure Types

Tag failures with one or more:

| Failure Type | Signal |
| --- | --- |
| Routing error | Forced brand platform, slogan, or PR when another endpoint was needed |
| Weak tension | Output describes a topic, not a contradiction |
| Route convergence | Options differ only by wording |
| Evidence overclaim | Claim exceeds brief, public source, or case proof |
| Public-fit miss | Too technical, too vague, or not repeatable by non-specialists |
| Slogan flatness | Correct but forgettable or category-average |
| GTM flattening | Turns buyer journey / content / channel system into generic brand messaging |
| Bad-brief compliance | Obeys a flawed brief instead of triaging it |
| Language filler | Sounds polished but empty |

## Output Format

```text
Benchmark setup:
- Skill version:
- Benchmark pack:
- Cases tested:
- Blind/reference-assisted:

Case summary:
| Case | Task route | Endpoint | Avg score | Main issue |

Per case:
Layer contract
Blind output
Reference comparison
Scores
Failure log
Skill implication

Overall:
What works
What fails
What to change in skill
What to change in benchmark
Next test set
```

## Skill Update Discipline

Do not add a new rule for every failure. First classify the failure:

| Failure Pattern | Better Fix |
| --- | --- |
| Happens once because brief is thin | Add evidence request, not a new rule |
| Happens across several campaign cases | Update campaign or slogan module |
| Happens across several B2B GTM cases | Add or revise GTM workflow |
| Happens because routes converge | Strengthen distance gate |
| Happens because final language is generic | Strengthen human language gate |

Prefer one reusable gate over many narrow instructions. A good skill gets more diagnostic, not just longer.
