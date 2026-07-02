---
name: skill-evaluator
description: Evaluate whether a proposed skill meets the westOeast skill harness standards for structure, judgment density, testing, and open-source readiness.
version: 0.1.0
author: westOeast
ability_type: strategy-consulting
scene_type: skill-development
ai_form: skill
dependencies:
  - reference/methodology/harness-summary.md
  - reference/judgment/review-rubric.md
---

# Skill Evaluator

## Purpose

Evaluate whether a prompt, workflow, or skill draft is ready to become a reusable westOeast skill.

## Inputs

- Skill draft or folder path
- Intended user and use case
- Any available examples or tests
- Publication goal: internal use, GitHub release, or client-facing delivery

## Workflow

1. Check whether the input is a reusable skill candidate or only a one-off prompt.
2. Review required structure against `reference/methodology/harness-summary.md`.
3. Review judgment density against `reference/judgment/review-rubric.md`.
4. Identify missing fields, missing tests, unclear boundaries, and open-source risk.
5. If the draft is incomplete, return a gap report instead of scoring unsupported areas.
6. Recommend pass, conditional pass, or revise.

## Rules

Use the Jun2026 harness summary in `reference/methodology/harness-summary.md` for formal structure checks. Use `reference/judgment/review-rubric.md` for qualitative review of judgment density, semantic consistency, and knowledge specificity.

## Output

Return:

- Structure compliance summary
- Missing harness items
- Judgment density notes
- Open-source boundary risks
- Test coverage gaps
- Recommendation: pass, conditional pass, or revise

## Limitations

- Does not replace human review for business judgment quality.
- Does not run automated model-vs-skill benchmarks by itself.
- Cannot verify private customer examples unless the user provides sanitized evidence.
