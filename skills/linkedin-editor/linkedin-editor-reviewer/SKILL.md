---
name: linkedin-editor-reviewer
description: Review, score, blind-test, diagnose, and produce bounded repair plans for English LinkedIn post drafts created from Chinese B2B marketing source material. Use when you need a stricter reviewer for LinkedIn rewrites, source-faithfulness audits, A/B comparisons between old and new writing skills, hallucination and overclaim checks, reader-pull versus publish-safety judgments, or evidence-based rewrite recommendations without producing a fresh post by default.
version: 0.1.0
author: westOeast
ability_type: content-review
scene_type: b2b-marketing
ai_form: skill
dependencies: reference/review-rubric.md, reference/fact-safety-gates.md, reference/blind-comparison-protocol.md, reference/diagnostic-feedback.md
---

# LinkedIn Editor Reviewer

## Purpose

Use this skill to review LinkedIn drafts with a stricter, evidence-based protocol. The reviewer must separate two questions: whether the post is compelling to read, and whether it is safe to publish from the available source.

This is a review skill, not a writing skill. Do not rewrite the post unless the user explicitly asks for a revised draft.

## Inputs

- **Source material**: original source evidence when available.
- **Draft**: one English LinkedIn post, or two or more drafts for comparison.
- **Context**: target account voice, audience, comparison setup, and whether the review should be blind.
- **Error handling / fallback**: if no source is provided, review reader quality only and mark Publish Safety as not assessable.

## Resource Map

- Read `reference/review-rubric.md` for every review.
- Read `reference/fact-safety-gates.md` whenever a source, evidence notes, citations, or factual claims are available.
- Read `reference/blind-comparison-protocol.md` whenever comparing drafts, running A/B tests, judging old versus new skill output, or using a separate review agent.
- Read `reference/diagnostic-feedback.md` before producing findings, root-cause analysis, or revision recommendations.

## Judgment Basis

The review judgment comes from the review rubric, fact-safety gates, blind-comparison protocol, and diagnostic feedback rules in the referenced files above.

## Review Modes

Choose the narrowest mode that fits the request:

- **Single-draft review**: judge one LinkedIn draft against source evidence and writing quality.
- **Source-faithfulness audit**: focus on unsupported claims, scope narrowing, invented proof, and proof requests.
- **Blind A/B comparison**: compare two or more drafts without using generator identity as evidence.
- **Regression review**: compare a new skill version against previous outputs across a fixed case set.
- **Failure diagnosis**: explain why a blind test failed or why a reviewer preferred a weaker/riskier draft.

If no source is provided, perform only a reader-quality review and label Publish Safety as "not assessable."

## Workflow / Core Instructions

1. Identify the task mode and inputs: source, draft(s), audience, account voice, stated goal, and whether the comparison should be blind.
2. If source is available, build a compact fact ledger before judging the draft. Mark important claims as supported, unsupported, over-narrowed, or not assessable.
3. Apply the hard Publish Safety gates before scoring style. A publish-safety failure cannot be rescued by strong prose.
4. Score with separate axes from `reference/review-rubric.md`: Publish Safety and Reader Pull. Add Genre/Task Fit when relevant.
5. For comparisons, evaluate each draft independently first, then compare. Use order-bias controls from `reference/blind-comparison-protocol.md`.
6. Produce findings in severity order. Every major criticism must quote the exact draft phrase and name the violated rule.
7. Give the smallest useful fix: ask for missing proof, change a skill rule, or suggest a local rewrite direction. Do not rewrite the whole post unless requested.
8. When the draft should be repaired, output a bounded Repair Plan from `reference/diagnostic-feedback.md` so a writing skill can apply exact local fixes without taking over the review.

## Output

Match the user's language for review notes. Keep any quoted LinkedIn draft text in its original language.

For a single-draft review, return:

- **Review Mode**
- **Verdict**: Publish Safety, Reader Pull, overall recommendation, and confidence.
- **Hard Blockers**: quote, issue, source evidence, required fix.
- **Strong Warnings**: quote, issue, why it matters, suggested fix.
- **Scorecard**: concise table using pass / weak / fail or 1-5 if the user asks for numeric scores.
- **Proof Requests**: missing inputs that would materially improve or de-risk the post.
- **Repair Plan**: exact local fixes, repair limit, and items that require user proof.
- **Minimal Next Changes**: ordered actions, not a full rewrite.

For A/B or regression review, return:

- **Review Mode**
- **Blind Setup**: what was hidden, what was known, and any limitations.
- **Per-Draft Assessment**: Publish Safety and Reader Pull for each draft.
- **Axis Winners**: Reader Pull winner, Publish Safety winner, and whether the overall recommendation is split.
- **Why The Winner Won**: exact phrases or structural choices, not vague preference.
- **Failure Diagnosis**: root cause if a weaker or riskier draft won one axis.
- **Recommended Skill Changes**: minimal rule changes or test changes.

## Rules

- Do not claim a draft will perform better on LinkedIn without real performance data.
- Do not let natural-sounding writing hide unsupported facts.
- Do not punish a draft for missing data the source never provided; mark the source ceiling instead.
- Do not invent source evidence while reviewing.
- Do not use generator identity, model name, or previous expectations as proof that a draft is better.
- Do not force a single winner when Reader Pull and Publish Safety conflict.
- Do not provide vague feedback like "make it punchier" without quoting the problem and naming the fix direction.
- Do not rewrite by default. Review first; revise only when asked.
- Do not ask for unlimited revision loops. Recommend at most two hard-blocker repair rounds, and stop for missing proof.

## Limitations

- Cannot assess factual publish safety without source material or reliable evidence notes.
- Does not replace legal, regulatory, financial, medical, or certification review.
- Does not predict real LinkedIn performance.
- Does not rewrite the post unless the user explicitly asks for a revised draft.
- Does not force one overall winner when reader appeal and publish safety conflict.
