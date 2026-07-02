<!--
知识层级: 判断层 (judgment)
最后更新: 2026-06-27
来源: westOeast / linkedin-editor
-->

# Diagnostic Feedback

Use this before producing review findings, root-cause analysis, or recommended changes.

## Finding Format

Every major finding must be actionable and evidence-linked.

Use this structure:

- **Severity**: hard blocker, strong warning, or style note.
- **Quote**: exact phrase or sentence from the draft.
- **Issue**: what failed.
- **Evidence**: source basis or missing source basis.
- **Why it matters**: reader, brand, legal, credibility, or evaluation risk.
- **Minimal fix**: delete, broaden, soften, reorder, request proof, or change skill rule.

Do not give vague feedback without a quote.

## Root-Cause Categories

Use these categories when explaining why a draft or skill failed:

- **Source fitness failure**: the source was too thin for the requested ambition.
- **Evidence overreach**: the draft added facts, outcomes, or proof not in source.
- **Scope narrowing**: the draft converted broad categories into narrow ones.
- **Unsupported vividness**: the draft invented scenes, buyer behavior, or field conditions.
- **Over-compression**: the draft removed the source's real argument chain.
- **Safe-summary drift**: the draft is accurate but reads like a report summary.
- **Hook formula leakage**: the draft uses formulaic tension, "not X but Y," or generic AI phrasing.
- **Genre mismatch**: the draft turns PR, event recap, or product copy into the wrong LinkedIn genre.
- **Voice mismatch**: the draft uses founder/expert/first-person voice without support.
- **Translation residue**: English syntax or structure still follows Chinese PR habits.
- **Evaluation flaw**: the review rewarded readability while ignoring source risk, or suffered from order bias.

## Recommendation Types

Choose the smallest useful recommendation:

- **Input request**: ask for missing customer proof, result numbers, source links, voice samples, or account type.
- **Local draft fix**: change one sentence, broaden a category, remove unsupported vividness, or move proof requests outside the post.
- **Skill rule fix**: add or adjust a rule only when the failure repeats across cases.
- **Eval protocol fix**: blind labels, reverse order, split axes, or add a source-fidelity audit.
- **No change**: when the critique is only stylistic preference and the draft already meets the task.

## Repair Plan

When the draft should be revised, output a bounded Repair Plan. The plan is for the writer to apply; the reviewer should not rewrite the full post by default.

Use this structure:

- **Repair Limit**: hard blockers up to 2 rounds; strong warnings up to 1 round; style notes only if adjacent to another fix.
- **Apply Now**: exact local fixes that should be made in the next writer pass.
- **Do Not Auto-Fix**: items that need proof, user approval, public research permission, or brand/legal confirmation.
- **Optional Reader Pull Fix**: one targeted prose improvement only if Publish Safety already passes.
- **Stop Condition**: when to stop and ask the user instead of continuing.

### Repair Limit Rules

- Hard blocker: must repair; allow at most 2 writer repair rounds.
- Strong warning: usually repair once; do not keep iterating unless it becomes a hard blocker.
- Reader Pull weak, Publish Safety pass: allow one targeted prose pass.
- Style note: do not start a repair round for style alone.
- Missing evidence: request proof; do not ask the writer to invent a safer substitute.

### Apply Now Format

For each fix, provide:

- `severity`: hard blocker, strong warning, or reader-pull fix.
- `quote`: exact draft phrase.
- `action`: delete, broaden, soften, replace with source wording, move anchor, or preserve chain.
- `replacement`: exact replacement when obvious.
- `round`: 1 or 2.

If the replacement is not obvious, write `replacement: needs writer local rewrite within same fact scope`.

## Minimal Fix Language

Use precise verbs:

- **Delete** unsupported details.
- **Broaden** narrowed categories back to source wording.
- **Soften** claims from proof to signal, interest, or discussion.
- **Preserve** a source-supported narrative chain.
- **Anchor** the hook in a source-contained scene.
- **Request proof** when a stronger version needs missing evidence.

Avoid:

- "Make it more engaging."
- "Add more data."
- "Sound more human."
- "Be more LinkedIn-native."

Replace those with a specific fix:

- "Move the source-supported buyer action into the first line."
- "Ask for one customer result number before claiming adoption."
- "Replace 'banks' with 'financial institutions.'"
- "Keep the WTO/Mingyang example because it carries the source's argument."

## Confidence Labels

Use confidence labels:

- **High**: source evidence is clear and verdict is stable.
- **Medium**: enough evidence, but genre or taste judgment matters.
- **Low**: missing source, unstable A/B result, or ambiguous task brief.

State what would raise confidence.
