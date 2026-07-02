<!--
知识层级: 方法论层 (methodology)
最后更新: 2026-06-27
来源: westOeast / linkedin-editor
-->

# Repair Policy

Use this before applying reviewer findings.

## Core Principle

Repair is a bounded QA loop, not another drafting phase.

The writer should repair only the issue named by the reviewer, using the smallest source-safe change.

## Limits

| Issue type | Auto repair limit | Stop condition |
|---|---:|---|
| Hard blocker | 2 rounds | Same blocker remains after round 2 |
| Strong warning | 1 round | Warning would require new evidence |
| Reader Pull weak, Publish Safety pass | 1 targeted prose pass | Prose improvement would change facts |
| Style note | 0 standalone rounds | Only fix while touching adjacent text |
| Missing proof | 0 rounds | Ask user for proof or permission |

## Allowed Fixes

- Delete unsupported detail.
- Broaden a narrowed category.
- Soften proof into signal or discussion.
- Replace invented scene with source-contained scene.
- Move a source-supported anchor into the opening.
- Preserve a source-supported narrative chain.
- Smooth only the sentence affected by the factual fix.
- Move unsupported stronger claims into Proof Requests.

## Reader Pull Targeted Prose Pass

Use this only when the reviewer says Publish Safety passes and Reader Pull is weak.

The pass is not a new draft. Send the writer only:

- original source,
- current Client Draft,
- Evidence Notes,
- Craft Notes if present,
- reviewer finding and repair plan.

Allowed changes are limited to at most three local areas:

1. opening: move an existing source-supported anchor earlier,
2. middle: restore one source-supported chain or compress one dull feature list,
3. ending: add one source-supported implication, decision question, or soft CTA.

Stop instead of repairing when:

- the stronger version needs a customer metric, private scene, proof, or public research,
- the writer would need to add new facts, new causality, or new buyer psychology,
- the source ceiling is Level E,
- the draft is already the strongest honest version of a thin source.

After the prose pass, run reviewer final check again. Publish Safety still overrides Reader Pull.

## Disallowed Fixes

- Full rewrite for a local issue.
- New facts, customer scenes, outcomes, numbers, or capabilities.
- Public research unless user approved research-assisted mode.
- Stronger claims just to improve Reader Pull.
- Repeating repair after limit is exhausted.

## Repair Log Format

Use this format:

| Round | Finding | Action | Applied | Remaining risk |
|---|---|---|---|---|

Keep the log concise. The user needs to know what changed, not every internal step.

## Human Stop

Stop and ask the user when:

- The only fix needs missing first-party proof.
- The reviewer asks for public research but the user has not approved it.
- A legal, financial, regulatory, medical, safety, or certification claim is involved.
- Repair would remove the central claim and leave no useful post.
- The same hard blocker remains after two rounds.
