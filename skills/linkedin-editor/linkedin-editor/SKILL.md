---
name: linkedin-editor
description: Orchestrate an automated LinkedIn rewriting pipeline for Chinese B2B marketing source material by sequencing a writer skill, a reviewer skill, bounded repair rounds, and a final publishability check. Use when you need a reviewed and repaired English LinkedIn post from Chinese articles, PR announcements, trade-show recaps, product cases, brochures, or thought-leadership sources without manually invoking writer and reviewer skills separately.
version: 0.1.0
author: westOeast
ability_type: content-generation
scene_type: b2b-marketing
ai_form: workflow
dependencies: linkedin-editor-writer, linkedin-editor-reviewer
---

# LinkedIn Editor

## Purpose

Use this skill to run the production workflow:

`Writer v1 -> Reviewer Repair Plan -> Writer local repair -> Reviewer final check -> Delivery`

This skill is an orchestrator. It does not replace the writer or reviewer. Keep writing rules inside `linkedin-editor-writer` and review rules inside `linkedin-editor-reviewer`.

## Inputs

- **Source material**: one Chinese (or English) B2B marketing piece — article, PR announcement, trade-show recap, product case, brochure, or thought-leadership draft.
- **Task brief**: the target is one English LinkedIn post; specify source-only or research-assisted mode.
- **Format**: plain text or Markdown pasted in, or a file path.
- **Error handling / fallback**: if the source is too thin, missing, or unreadable, the pipeline stops and asks for more input rather than inventing detail. Missing proof is never a license to fabricate.

## Required Companion Skills

Use these companion skills when available:

- Writer: `linkedin-editor-writer`
- Reviewer: `linkedin-editor-reviewer`

If the companion skills are not installed or supplied, ask the user for their paths or use the best available equivalent while preserving the same role split.

## Resource Map

- Read `reference/pipeline-workflow.md` for every pipeline run.
- Read `reference/repair-policy.md` before applying reviewer findings.

## Workflow / Core Instructions

1. Load the source and task brief. Identify whether the user wants source-only or research-assisted mode.
2. Run the writer role first. The writer produces Source Ceiling, Client Draft, Evidence Notes, Craft Notes, Proof Requests, and Optional Angles.
3. Run the reviewer role on the writer output and source. The reviewer returns a Verdict, findings, and a bounded Repair Plan.
4. If the reviewer finds no hard blockers and no material strong warnings, deliver the draft with the review summary.
5. If the reviewer provides a Repair Plan, send only the source, current draft, Evidence Notes, Craft Notes (if present), and Repair Plan back to the writer role.
6. Let the writer apply exact local fixes only. Do not request a full rewrite unless the reviewer identifies a structural hard blocker.
7. Run reviewer final check.
8. Stop when the draft passes Publish Safety, or when the repair limit is exhausted, or when missing proof blocks progress.

## Repair Limit

- Hard blockers: at most 2 repair rounds.
- Strong warnings: at most 1 repair round.
- Reader Pull weak with Publish Safety pass: at most 1 targeted prose pass.
- Style notes: no standalone repair round.
- Missing proof: stop and ask for proof; do not let the writer invent evidence.

## Output

Match the user's language for orchestration notes. Keep the LinkedIn Client Draft in English unless the user asks otherwise.

Return:

- **Pipeline Status**: passed, repaired, needs proof, or blocked.
- **Final Client Draft**: clean English LinkedIn post.
- **Source Ceiling**: from the writer.
- **Review Summary**: Publish Safety, Reader Pull, Genre Fit, and confidence.
- **Repair Log**: rounds used, fixes applied, fixes skipped, and stop reason.
- **Proof Requests**: only proof that materially affects publishability or strength.
- **Optional Angles**: source-supported alternate angles from the writer, when useful; do not turn them into a portfolio strategy.
- **Files/Artifacts**: if files were written.

## Rules

- Do not blend writer and reviewer roles in the first draft.
- Do not let the reviewer rewrite the post by default.
- Do not let the writer ignore hard publish-safety findings.
- Do not exceed the repair limit.
- Do not use missing proof as permission to browse or invent unless the user approved research-assisted mode.
- Do not collapse Reader Pull and Publish Safety into one hidden score.
- Do not keep looping after the same hard blocker appears twice.

## Judgment Basis

This skill is an orchestrator; the domain judgment lives in its companion skills, not here. Writing judgment (source ceiling, genre and voice routing, evidence discipline) comes from `linkedin-editor-writer`. Review judgment (fact-safety gates, Reader Pull vs Publish Safety, repair planning) comes from `linkedin-editor-reviewer`. The pipeline only sequences them and enforces the repair limit.

## Limitations

- Does not outperform an expert human English writer; it improves on a naked LLM prompt, not on a strong human draft.
- Does not invent claims, numbers, customers, outcomes, or award names beyond what the source supports.
- Does not turn thin source material into deep thought leadership; thin sources get the best honest version within their genre.
- Does not claim LinkedIn metrics will improve or judge real market performance.
- Does not replace final human review before publication.
- Not built for consumer or B2C viral social posts.
