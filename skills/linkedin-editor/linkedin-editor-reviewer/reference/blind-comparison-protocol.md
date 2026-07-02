<!--
知识层级: 判断层 (judgment)
最后更新: 2026-06-27
来源: westOeast / linkedin-editor
-->

# Blind Comparison Protocol

Use this when comparing two or more drafts, testing old versus new skill output, or asking a separate agent to judge drafts.

## Setup

Prepare the comparison so the reviewer judges drafts, not identities.

- Label drafts as A, B, C, etc.
- Hide generator names, model names, skill versions, and prior conclusions.
- Keep the same source and task brief visible to all drafts.
- Remove signatures only if they reveal generator identity and are not part of the writing quality being tested.
- Preserve factual content that may affect Publish Safety.

If identity could not be hidden, state that limitation.

## Independent First Pass

Evaluate each draft independently before choosing a winner.

For each draft, record:

- Publish Safety: pass / weak / fail.
- Reader Pull: pass / weak / fail.
- Genre/Task Fit: pass / weak / fail when relevant.
- One strongest sentence or structural choice.
- One highest-risk sentence or structural flaw.

Only compare after this first pass.

## Order-Bias Control

LLM judges can be sensitive to presentation order. Use a lightweight control:

1. Judge in the presented order.
2. Re-read with the order mentally reversed.
3. Ask whether the verdict changes when Draft B is considered before Draft A.
4. If the winner changes or confidence drops, mark the result as unstable.

When possible, ask a separate agent to run the reversed order without seeing the first verdict.

## Winner Logic

Do not force one winner when axes disagree.

- **Reader Pull winner**: more native, memorable, and useful to read.
- **Publish Safety winner**: more faithful, less risky, and better bounded by evidence.
- **Overall publish recommendation**: the draft that should be posted or revised first.

Publish Safety hard blockers override Reader Pull for external publication. A riskier draft can win Reader Pull and still lose the overall publish recommendation.

## Tie And Split Rules

Use these outcomes:

- **Clear win**: one draft wins both axes with no hard blocker.
- **Split win**: one draft reads better; another is safer.
- **Safety override**: a readable draft loses because it invents or overclaims.
- **Unstable**: small differences, order sensitivity, or insufficient source evidence.
- **No publishable winner**: all drafts have hard blockers.

## Comparison Output

Return:

- **Blind Setup**: what was hidden and what was available.
- **Per-Draft Assessment**: short table with Publish Safety, Reader Pull, Genre Fit, confidence.
- **Axis Winners**: Reader Pull, Publish Safety, overall publish recommendation.
- **Evidence For Verdict**: exact quoted phrases or structural choices.
- **Risk Notes**: unsupported claims, category narrowing, or source-ceiling violations.
- **Next Test Change**: how to improve the eval if the result is unclear.

## What Not To Do

- Do not reward a draft for making unsupported claims sound natural.
- Do not penalize a safe draft merely because it refuses to invent missing data.
- Do not use "more polished" as a verdict without quoting why.
- Do not infer which draft came from which skill.
- Do not average the axes into one hidden score.
